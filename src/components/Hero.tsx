import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ArrowUpRight, ChevronDown, LocateFixed, Search, ShieldCheck, Star, Truck } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { CATEGORIES, byId, type CategoryId } from "../lib/categories";
import { useFinder } from "../lib/finder";
import { photo } from "../lib/images";
import { userIcon } from "./MapView";

/** Illustrative scene around Ikeja, Lagos. Decorative only — not real listings. */
const USER: L.LatLngTuple = [6.6018, 3.3515];

function HeroMap() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!el.current) return;
    const m = L.map(el.current, {
      zoomControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      touchZoom: false,
    });
    m.attributionControl.setPrefix(false);
    const fit = () => {
      // Put the user's dot near the bottom-centre, under the floating card.
      const h = el.current?.clientHeight ?? 500;
      const p = m.project(USER, 15).subtract([0, h * 0.3]);
      m.setView(m.unproject(p, 15), 15, { animate: false });
    };
    m.setView(USER, 15);
    fit();
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      className: "hero-tiles",
      attribution: "© OpenStreetMap",
    }).addTo(m);
    L.marker(USER, { icon: userIcon, keyboard: false, interactive: false }).addTo(m);
    const ro = new ResizeObserver(() => {
      m.invalidateSize();
      fit();
    });
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      m.remove();
    };
  }, []);
  return <div ref={el} className="size-full" aria-hidden />;
}

/** Round photo pins floating over the map (positions in % of the map band). */
const PHOTO_PINS: { id: CategoryId; x: string; y: string; depth: number; cls?: string; delay?: string }[] = [
  { id: "towing", x: "14%", y: "26%", depth: 34 },
  { id: "hospital", x: "84%", y: "18%", depth: 26, delay: "1.2s" },
  { id: "fuel", x: "70%", y: "56%", depth: 40, delay: "0.6s" },
  { id: "ambulance", x: "30%", y: "62%", depth: 22, cls: "hidden sm:block", delay: "1.8s" },
  { id: "tyre", x: "93%", y: "50%", depth: 30, cls: "hidden lg:block", delay: "2.4s" },
];

function PhotoPin({ id, delay }: { id: CategoryId; delay?: string }) {
  const c = byId(id);
  const Icon = c.icon;
  return (
    <div className="relative animate-float" style={{ animationDelay: delay }}>
      <img
        src={c.image.replace("w=900", "w=160")}
        alt=""
        className="size-14 rounded-full object-cover shadow-[0_10px_24px_rgba(7,18,38,.3)] ring-4 ring-white sm:size-16"
        loading="lazy"
      />
      <span
        className={`absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full ring-2 ring-white ${
          c.emergency ? "bg-navy-900 text-lime-accent" : "bg-brand-600 text-white"
        }`}
      >
        <Icon className="size-3" />
      </span>
    </div>
  );
}

function SearchBar() {
  const { search, locate, openFinder, setCategories, setRadiusKm, radiusKm } = useFinder();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setCategories(cat === "all" ? CATEGORIES.map((c) => c.id) : [cat]);
    openFinder();
    if (q.trim()) search(q);
    else locate();
  };

  const seg = "flex min-w-0 flex-1 flex-col justify-center px-5 py-2.5 text-left";
  const label = "text-[10px] font-semibold tracking-[0.12em] text-muted uppercase";
  const control =
    "w-full cursor-pointer appearance-none bg-transparent pr-6 text-[14px] font-semibold text-navy-900 outline-none";

  return (
    <form
      onSubmit={submit}
      className="mx-auto flex w-full max-w-3xl flex-col gap-1 rounded-[28px] bg-white p-2 shadow-[0_24px_60px_-20px_rgba(7,18,38,.45)] sm:flex-row sm:items-center sm:gap-0 sm:rounded-full"
      role="search"
      aria-label="Find help near a location"
    >
      <label className={seg}>
        <span className={label}>Location</span>
        <span className="flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Use my current location"
            className="w-full bg-transparent text-[14px] font-semibold text-navy-900 outline-none placeholder:text-navy-900/80"
          />
          <LocateFixed className="size-4 shrink-0 text-brand-600" />
        </span>
      </label>
      <span className="mx-1 hidden h-9 w-px bg-navy-900/10 sm:block" />
      <label className={`${seg} relative border-t border-navy-900/5 sm:border-0`}>
        <span className={label}>Service</span>
        <select value={cat} onChange={(e) => setCat(e.target.value as CategoryId | "all")} className={control}>
          <option value="all">All services</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-5 bottom-3.5 size-4 text-navy-900/60" />
      </label>
      <span className="mx-1 hidden h-9 w-px bg-navy-900/10 sm:block" />
      <label className={`${seg} relative border-t border-navy-900/5 sm:max-w-[170px] sm:border-0`}>
        <span className={label}>Distance</span>
        <select value={radiusKm} onChange={(e) => setRadiusKm(+e.target.value)} className={control}>
          {[2, 5, 10, 20].map((r) => (
            <option key={r} value={r}>
              Within {r} km
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-5 bottom-3.5 size-4 text-navy-900/60" />
      </label>
      <button
        type="submit"
        aria-label="Find help"
        className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-navy-900 px-5 font-semibold text-white transition hover:bg-brand-700 sm:size-13 sm:px-0"
      >
        <Search className="size-5" />
        <span className="sm:hidden">Find Help Near Me</span>
      </button>
    </form>
  );
}

function CenterCard() {
  return (
    <div className="w-[230px] rounded-[22px] bg-white p-2 shadow-[0_24px_50px_-12px_rgba(7,18,38,.45)]">
      <div className="relative">
        <img
          src={photo("photo-1625047509248-ec889cbff17f", 500)}
          alt=""
          className="h-32 w-full rounded-2xl object-cover"
          loading="lazy"
        />
        <span className="absolute top-2 right-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-navy-900 backdrop-blur">
          Mechanic
        </span>
      </div>
      <div className="px-2 pt-2.5 pb-1.5">
        <div className="flex items-center justify-between">
          <p className="text-[13.5px] font-bold text-navy-900">Sample Auto Workshop</p>
          <ArrowUpRight className="size-4 text-navy-900/50" />
        </div>
        <p className="text-[11px] text-muted">Ikeja, Lagos · 1.2 km · ≈ 6 min</p>
        <p className="mt-1.5 flex items-center gap-1 text-[10.5px] text-muted">
          <Star className="size-3 text-navy-900/30" /> No reviews yet ·{" "}
          <span className="font-semibold text-brand-700">Sample</span>
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="px-3 pt-[84px] sm:px-5">
      <div data-parallax className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#2a63e8]">
        {/* Text on top */}
        <div className="relative z-20 px-5 pt-12 text-center sm:px-10 lg:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 py-1 pr-3 pl-1 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur">
            <span className="grid size-5 place-items-center rounded-full bg-white text-brand-600">
              <LocateFixed className="size-3" strokeWidth={2.6} />
            </span>
            GPS-powered help, built for Nigeria’s roads
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-[2.4rem] leading-[1.1] font-bold tracking-[-0.045em] text-balance text-white sm:text-6xl lg:text-[4.1rem]">
            Help Is Always{" "}
            <span className="relative inline-flex translate-y-[-0.08em] items-center gap-[0.22em] rounded-full border border-white/50 bg-gradient-to-b from-white/35 to-white/10 py-[0.12em] pr-[0.55em] pl-[0.16em] align-middle text-[0.52em] font-semibold tracking-[-0.02em] shadow-[inset_0_1px_0_rgba(255,255,255,.7),inset_0_-1px_0_rgba(255,255,255,.2),0_10px_30px_-8px_rgba(7,18,38,.4)] backdrop-blur-md">
              <span className="grid size-[1.35em] place-items-center rounded-full bg-lime-accent text-navy-900 shadow-[0_0_0_4px_rgba(217,244,91,.25)]">
                <LocateFixed className="size-[0.75em]" strokeWidth={2.5} />
              </span>
              Closer
            </span>{" "}
            Than You Think.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/85 sm:text-[17px]">
            From unexpected breakdowns to medical emergencies, find trusted mechanics, towing services, hospitals and
            essential assistance around you.
          </p>
          <div className="mt-8">
            <SearchBar />
          </div>
        </div>

        {/* Underground map with assets */}
        <div className="relative -mt-24 h-[520px] sm:h-[560px]">
          <div className="absolute inset-0 isolate z-0">
            <HeroMap />
          </div>
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#2a63e8] via-[#2a63e8]/40 via-25% to-transparent to-60%" />
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#2a63e8]/50 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#2a63e8]/50 to-transparent" />

          <div className="absolute inset-0 top-24 z-20">
            {PHOTO_PINS.map((p) => (
              <div
                key={p.id}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${p.cls ?? ""}`}
                style={{ left: p.x, top: p.y }}
              >
                <div data-depth style={{ "--depth": p.depth } as CSSProperties}>
                  <PhotoPin id={p.id} delay={p.delay} />
                </div>
              </div>
            ))}

            {/* centre card, pointing at the user's dot */}
            <div className="absolute top-[18%] left-1/2 -translate-x-1/2">
              <div data-depth style={{ "--depth": 12 } as CSSProperties}>
                <CenterCard />
                <span className="mx-auto -mt-1.5 block size-3 rotate-45 bg-white" />
              </div>
            </div>

            {/* left feature card */}
            <div data-depth style={{ "--depth": 20 } as CSSProperties} className="absolute bottom-8 left-6 hidden w-[230px] rounded-3xl bg-white/90 p-5 shadow-[0_20px_40px_-12px_rgba(7,18,38,.35)] backdrop-blur-md lg:block">
              <span className="grid size-11 place-items-center rounded-xl bg-navy-900 text-lime-accent">
                <ShieldCheck className="size-5" />
              </span>
              <p className="mt-4 text-[15px] font-bold text-navy-900">Verified partners</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                Business and ID checks for providers who join Closa. Coming soon.
              </p>
            </div>

            {/* right feature card */}
            <div data-depth style={{ "--depth": 20 } as CSSProperties} className="absolute right-6 bottom-8 hidden w-[260px] rounded-3xl bg-white/90 p-4 shadow-[0_20px_40px_-12px_rgba(7,18,38,.35)] backdrop-blur-md lg:block">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[13px] font-bold text-navy-900">You</p>
                  <p className="text-[10.5px] text-muted">Allen Ave</p>
                </div>
                <div className="text-right">
                  <p className="text-[13px] font-bold text-navy-900">Provider</p>
                  <p className="text-[10.5px] text-muted">≈ 6 min</p>
                </div>
              </div>
              <div className="mt-2.5 flex items-center">
                <span className="h-1 w-[45%] rounded-full bg-brand-600" />
                <span className="-mx-1 grid size-7 place-items-center rounded-full bg-navy-900 text-lime-accent">
                  <Truck className="size-3.5" />
                </span>
                <span className="h-1 flex-1 rounded-full bg-[repeating-linear-gradient(90deg,#c9d4e5_0_6px,transparent_6px_10px)]" />
              </div>
              <p className="mt-3 text-[15px] font-bold text-navy-900">Track help to your door</p>
              <p className="mt-0.5 text-[12px] text-muted">Live tracking arrives with partner providers.</p>
            </div>

            <span className="absolute right-4 bottom-2 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-navy-900/60 lg:right-1/2 lg:translate-x-1/2">
              Illustrative preview
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
