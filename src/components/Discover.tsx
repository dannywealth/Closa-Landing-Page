import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Clock3,
  Info,
  List,
  Loader2,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Navigation,
  Phone,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CATEGORIES, byId } from "../lib/categories";
import { useFinder } from "../lib/finder";
import { formatKm } from "../lib/geo";
import { directionsUrl, type Provider } from "../lib/osm";
import { backendConnected, saveRequest } from "../lib/requests";
import MapView from "./MapView";
import { Button, Eyebrow, TwoTone } from "./ui";

const RADII = [2, 5, 10, 20];

function SearchBar() {
  const { locate, locStatus, search, searching, searchResults, choosePlace, locError, place, locSource } =
    useFinder();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (locStatus === "error") inputRef.current?.focus();
  }, [locStatus]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    search(q);
  };

  return (
    <div className="relative">
      <label htmlFor="where" className="mb-2 block text-sm font-semibold text-navy-900">
        Where do you need assistance?
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <form onSubmit={onSubmit} className="relative flex flex-1 items-center" role="search">
          <MapPin className="pointer-events-none absolute left-4 size-5 text-brand-600" />
          <input
            ref={inputRef}
            id="where"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Enter an address or landmark, e.g. Lekki Toll Gate"
            className="h-14 w-full rounded-2xl bg-canvas pr-32 pl-12 text-[15px] font-medium text-navy-900 ring-1 ring-navy-900/5 outline-none placeholder:text-navy-900/40 focus:bg-white focus:ring-2 focus:ring-brand-600"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={searching}
            className="absolute right-2 flex h-10 items-center gap-1.5 rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white disabled:opacity-50"
          >
            {searching ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
            Search
          </button>
        </form>
        <button
          onClick={locate}
          disabled={locStatus === "locating"}
          className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-brand-700 disabled:opacity-70"
        >
          {locStatus === "locating" ? (
            <Loader2 className="size-4.5 animate-spin" />
          ) : (
            <LocateFixed className="size-4.5" />
          )}
          {locStatus === "locating" ? "Detecting…" : "Use my current location"}
        </button>
      </div>

      {searchResults.length > 0 && (
        <ul className="absolute inset-x-0 top-full z-[600] mt-2 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-navy-900/5 sm:right-[230px]">
          {searchResults.map((r, i) => (
            <li key={i}>
              <button
                onClick={() => {
                  choosePlace(r);
                  setQ(r.label);
                }}
                className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-brand-50"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-sm font-semibold text-navy-900">{r.label}</span>
                  <span className="line-clamp-1 text-xs text-muted">{r.full}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 min-h-5 text-[13px]" aria-live="polite">
        {locError ? (
          <p className="flex items-start gap-2 font-medium text-brand-700">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" /> {locError}
          </p>
        ) : place ? (
          <p className="flex items-center gap-2 text-muted">
            <span className="size-2 rounded-full bg-lime-deep" />
            Searching around <strong className="font-semibold text-navy-900">{place.label}</strong>
            {locSource === "gps" ? " (GPS)" : ""}
          </p>
        ) : (
          <p className="text-muted">We only use your location to find help nearby. It isn’t stored on our servers.</p>
        )}
      </div>
    </div>
  );
}

function Filters({ view, setView }: { view: "map" | "list"; setView: (v: "map" | "list") => void }) {
  const { categories, toggleCategory, setCategories, radiusKm, setRadiusKm, open247Only, setOpen247Only } =
    useFinder();
  const all = categories.length === CATEGORIES.length;
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="-mx-1 flex flex-1 gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        <button
          onClick={() => setCategories(CATEGORIES.map((c) => c.id))}
          aria-pressed={all}
          className={`h-10 shrink-0 rounded-full px-4 text-[13px] font-semibold transition ${
            all ? "bg-navy-900 text-white" : "bg-white text-navy-900 ring-1 ring-navy-900/10"
          }`}
        >
          All services
        </button>
        {CATEGORIES.map((c) => {
          const on = !all && categories.includes(c.id);
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              onClick={() => (all ? setCategories([c.id]) : toggleCategory(c.id))}
              aria-pressed={on}
              className={`flex h-10 shrink-0 items-center gap-2 rounded-full pr-4 pl-3 text-[13px] font-semibold transition ${
                on ? "bg-brand-600 text-white" : "bg-white text-navy-900 ring-1 ring-navy-900/10 hover:ring-brand-600/40"
              }`}
            >
              <Icon className="size-4" /> {c.short}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-10 items-center gap-2 rounded-full bg-white pr-2 pl-3.5 text-[13px] font-semibold text-navy-900 ring-1 ring-navy-900/10">
          <SlidersHorizontal className="size-4 text-brand-600" />
          Within
          <select
            value={radiusKm}
            onChange={(e) => setRadiusKm(+e.target.value)}
            className="cursor-pointer rounded-full bg-canvas px-2 py-1 outline-none"
            aria-label="Search distance"
          >
            {RADII.map((r) => (
              <option key={r} value={r}>
                {r} km
              </option>
            ))}
          </select>
        </label>
        <button
          onClick={() => setOpen247Only(!open247Only)}
          aria-pressed={open247Only}
          className={`flex h-10 items-center gap-2 rounded-full px-3.5 text-[13px] font-semibold transition ${
            open247Only ? "bg-lime-accent text-navy-900" : "bg-white text-navy-900 ring-1 ring-navy-900/10"
          }`}
          title="Only show places listed as open 24/7"
        >
          <Clock3 className="size-4" /> 24/7 only
        </button>
        <div className="flex h-10 rounded-full bg-white p-1 ring-1 ring-navy-900/10" role="tablist" aria-label="View">
          {(["map", "list"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`flex items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold capitalize transition ${
                view === v ? "bg-navy-900 text-white" : "text-navy-900/60"
              }`}
            >
              {v === "map" ? <MapIcon className="size-3.5" /> : <List className="size-3.5" />} {v}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProviderRow({ p, active, onClick }: { p: Provider; active: boolean; onClick: () => void }) {
  const c = byId(p.category);
  const Icon = c.icon;
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-start gap-3 rounded-2xl p-3 text-left transition ${
        active ? "bg-brand-50 ring-2 ring-brand-600" : "bg-white ring-1 ring-navy-900/5 hover:ring-brand-600/30"
      }`}
    >
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-xl ${
          c.emergency ? "bg-navy-900 text-lime-accent" : "bg-brand-50 text-brand-600"
        }`}
      >
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-[14px] font-bold ${p.named ? "text-navy-900" : "text-navy-900/50"}`}>
          {p.name}
        </span>
        <span className="mt-0.5 block truncate text-[12px] text-muted">
          {c.short}
          {p.address ? ` · ${p.address}` : ""}
        </span>
        <span className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
          <span className="rounded-full bg-canvas px-2 py-0.5 text-navy-900">{formatKm(p.distanceKm)}</span>
          <span className="rounded-full bg-canvas px-2 py-0.5 text-navy-900">≈ {p.etaMin} min drive</span>
          {p.open247 && <span className="rounded-full bg-lime-accent px-2 py-0.5 text-navy-900">Listed 24/7</span>}
        </span>
      </span>
    </button>
  );
}

function Detail({ p, onBack, onRequest }: { p: Provider; onBack: () => void; onRequest: () => void }) {
  const { origin } = useFinder();
  const c = byId(p.category);
  const Icon = c.icon;
  const rows: [string, string][] = [
    ["Service category", c.label],
    ["Distance", `${formatKm(p.distanceKm)} (straight line)`],
    ["Estimated arrival", `≈ ${p.etaMin} min by road — estimate only`],
    ["Address", p.address ?? "Not listed"],
    ["Operating hours", p.openingHours ?? "Not listed"],
    ["Availability", "Not confirmed — call ahead"],
    ["Contact", p.phone ?? "No phone listed"],
  ];
  return (
    <div className="flex h-full flex-col">
      <button onClick={onBack} className="mb-3 flex items-center gap-1.5 self-start text-[13px] font-semibold text-brand-700">
        <ArrowLeft className="size-4" /> All results
      </button>
      <div className="rounded-2xl bg-white p-4 ring-1 ring-navy-900/5">
        <div className="flex items-start gap-3">
          <span
            className={`grid size-12 shrink-0 place-items-center rounded-xl ${
              c.emergency ? "bg-navy-900 text-lime-accent" : "bg-brand-600 text-white"
            }`}
          >
            <Icon className="size-6" />
          </span>
          <div className="min-w-0">
            <h3 className="text-lg leading-tight font-bold text-navy-900">{p.name}</h3>
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-2 py-0.5 text-navy-900/70">
                <BadgeCheck className="size-3" /> Not yet verified
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-2 py-0.5 text-navy-900/70">
                <Star className="size-3" /> No reviews yet
              </span>
            </div>
          </div>
        </div>
        <dl className="mt-4 divide-y divide-navy-900/5 text-[13px]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[120px_1fr] gap-2 py-2">
              <dt className="text-muted">{k}</dt>
              <dd className="font-medium break-words text-navy-900">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <a
          href={p.phone ? `tel:${p.phone.split(/[;,]/)[0].replace(/\s/g, "")}` : undefined}
          aria-disabled={!p.phone}
          className={`flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold ${
            p.phone ? "bg-navy-900 text-white" : "pointer-events-none bg-navy-900/10 text-navy-900/40"
          }`}
        >
          <Phone className="size-4" /> Call
        </a>
        <a
          href={directionsUrl(p, origin ?? undefined)}
          target="_blank"
          rel="noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10"
        >
          <Navigation className="size-4" /> Directions
        </a>
      </div>
      <Button variant="lime" className="mt-2 w-full justify-between" onClick={onRequest}>
        Request assistance
      </Button>
      {p.source === "demo" ? (
        <p className="mt-3 text-center text-[11px] font-semibold text-brand-700">Demo listing — not a real business</p>
      ) : (
        <a href={p.osmUrl} target="_blank" rel="noreferrer" className="mt-3 text-center text-[11px] text-muted underline">
          Listing source: OpenStreetMap — suggest a correction
        </a>
      )}
    </div>
  );
}

function RequestModal({ p, onClose }: { p: Provider; onClose: () => void }) {
  const { place, origin } = useFinder();
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", issue: "" });
  const c = byId(p.category);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!origin) return;
    saveRequest({
      providerId: p.id,
      providerName: p.name,
      category: c.label,
      ...form,
      location: { ...origin, label: place?.label ?? "" },
    });
    setDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-[1000] grid place-items-end bg-navy-950/50 p-0 backdrop-blur-sm sm:place-items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="req-title"
      onClick={onClose}
    >
      <div className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">{c.label}</p>
            <h3 id="req-title" className="mt-1 text-xl font-bold text-navy-900">
              {done ? "Request saved" : `Request help from ${p.name}`}
            </h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-full bg-canvas">
            <X className="size-4" />
          </button>
        </div>

        {!backendConnected && (
          <div className="mt-4 flex gap-2.5 rounded-2xl bg-brand-50 p-3 text-[12.5px] leading-relaxed text-brand-700">
            <Info className="mt-0.5 size-4 shrink-0" />
            <p>
              <strong>Prototype:</strong> requests are not yet sent to providers. Your request is saved on this device
              only. For immediate help, use <strong>Call</strong> or <strong>Directions</strong>.
            </p>
          </div>
        )}

        {done ? (
          <div className="mt-5 space-y-3 text-sm text-muted">
            <p>We saved your request on this device. {p.phone ? "Call the provider now to confirm they can help:" : "This listing has no phone number — use directions or try another provider."}</p>
            {p.phone && (
              <a
                href={`tel:${p.phone.split(/[;,]/)[0].replace(/\s/g, "")}`}
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-navy-900 font-semibold text-white"
              >
                <Phone className="size-4" /> Call {p.phone.split(/[;,]/)[0]}
              </a>
            )}
            <button onClick={onClose} className="h-12 w-full rounded-full font-semibold text-navy-900 ring-1 ring-navy-900/10">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-3">
            <Field label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field
              label="Phone number"
              type="tel"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
              placeholder="0803 000 0000"
              required
            />
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">What happened?</span>
              <textarea
                value={form.issue}
                onChange={(e) => setForm({ ...form, issue: e.target.value })}
                required
                rows={3}
                placeholder="e.g. Car won't start, flat tyre on the expressway…"
                className="w-full rounded-xl bg-canvas p-3 text-sm ring-1 ring-navy-900/5 outline-none focus:bg-white focus:ring-2 focus:ring-brand-600"
              />
            </label>
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="size-3.5 text-brand-600" /> Location: {place?.label ?? "your selected location"}
            </p>
            <Button type="submit" variant="blue" className="w-full justify-between">
              Save request
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-navy-900">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl bg-canvas px-3 text-sm ring-1 ring-navy-900/5 outline-none focus:bg-white focus:ring-2 focus:ring-brand-600"
      />
    </label>
  );
}

function Results({ onRequest }: { onRequest: (p: Provider) => void }) {
  const { origin, providers, dataStatus, dataError, selectedId, select, locate, retry, locStatus, demoMode, useDemo } =
    useFinder();
  const selected = providers.find((p) => p.id === selectedId);

  if (!origin)
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-8 text-center ring-1 ring-navy-900/5">
        <span className="relative grid size-16 place-items-center rounded-full bg-brand-50 text-brand-600">
          <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-600/20" />
          <LocateFixed className="size-7" />
        </span>
        <h3 className="mt-5 text-lg font-bold text-navy-900">Find help around you</h3>
        <p className="mt-2 max-w-xs text-sm text-muted">
          Share your location or search for an address to see nearby mechanics, towing, hospitals and more.
        </p>
        <Button variant="blue" className="mt-5" onClick={locate} disabled={locStatus === "locating"}>
          {locStatus === "locating" ? "Detecting…" : "Use my location"}
        </Button>
      </div>
    );

  if (selected) return <Detail p={selected} onBack={() => select(null)} onRequest={() => onRequest(selected)} />;

  return (
    <div className="flex h-full flex-col">
      {demoMode && (
        <div className="mb-3 flex items-start gap-2 rounded-2xl border border-dashed border-brand-400 bg-brand-50 p-3 text-[12px] text-brand-700">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          <p>
            <strong>Demo data.</strong> These listings are made up to preview the experience — they are not real
            businesses.{" "}
            <button onClick={retry} className="font-semibold underline">
              Try live data again
            </button>
          </p>
        </div>
      )}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-navy-900">
          {dataStatus === "loading"
            ? "Searching nearby…"
            : dataStatus === "error"
              ? "Results"
              : `${providers.length} place${providers.length === 1 ? "" : "s"} nearby`}
        </p>
        <p className="text-[11px] text-muted">Closest first</p>
      </div>
      <div className="-mr-2 flex-1 space-y-2 overflow-y-auto pr-2">
        {dataStatus === "loading" &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-[92px] animate-pulse rounded-2xl bg-white ring-1 ring-navy-900/5" />
          ))}
        {dataStatus === "error" && (
          <div className="rounded-2xl bg-white p-5 text-sm ring-1 ring-navy-900/5">
            <p className="font-semibold text-navy-900">Couldn’t load nearby places</p>
            <p className="mt-1 text-muted">{dataError}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <button onClick={retry} className="flex items-center gap-1.5 font-semibold text-brand-700">
                <RefreshCw className="size-4" /> Retry
              </button>
              <button onClick={useDemo} className="font-semibold text-navy-900 underline underline-offset-2">
                Preview with demo data
              </button>
            </div>
          </div>
        )}
        {dataStatus === "ready" && providers.length === 0 && (
          <div className="rounded-2xl bg-white p-5 text-sm ring-1 ring-navy-900/5">
            <p className="font-semibold text-navy-900">No listings found in this area yet</p>
            <p className="mt-1 text-muted">
              Try a larger distance or other services. Map coverage varies — some providers aren’t listed online yet.
            </p>
          </div>
        )}
        {dataStatus === "ready" &&
          providers.map((p) => (
            <ProviderRow key={p.id} p={p} active={p.id === selectedId} onClick={() => select(p.id)} />
          ))}
      </div>
    </div>
  );
}

export default function Discover() {
  const [view, setView] = useState<"map" | "list">("map");
  const [requesting, setRequesting] = useState<Provider | null>(null);
  const { selectedId } = useFinder();

  return (
    <section id="discover" className="px-3 py-20 sm:px-5 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 px-1 md:flex-row md:items-end">
          <div>
            <Eyebrow>Live location discovery</Eyebrow>
            <TwoTone className="mt-5 max-w-2xl" muted="See what’s around you," strong="right now." />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            Real places from open map data, sorted by distance from you. Filter by service, distance and opening hours.
          </p>
        </div>

        <div className="mt-10 rounded-[32px] bg-white p-3 shadow-[0_30px_80px_-30px_rgba(11,27,51,.25)] ring-1 ring-navy-900/5 sm:p-5">
          <div className="rounded-3xl bg-canvas/60 p-4 sm:p-5">
            <SearchBar />
            <div className="mt-4">
              <Filters view={view} setView={setView} />
            </div>
          </div>

          <div className="mt-3 grid gap-3 lg:h-[640px] lg:grid-cols-[400px_1fr]">
            <div className={`rounded-3xl bg-canvas p-3 lg:block lg:h-full lg:min-h-0 ${view === "list" ? "block h-[600px]" : "hidden"}`}>
              <Results onRequest={setRequesting} />
            </div>
            <div
              className={`relative h-[520px] overflow-hidden rounded-3xl lg:block lg:h-full ${view === "map" ? "block" : "hidden"}`}
            >
              <MapView />
              {/* On mobile map view, show selected provider summary */}
              {selectedId && view === "map" && (
                <button
                  onClick={() => setView("list")}
                  className="absolute inset-x-3 bottom-3 z-[500] rounded-2xl bg-white p-3 text-left text-sm font-semibold text-navy-900 shadow-xl lg:hidden"
                >
                  View provider details →
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 flex items-start gap-2 px-2 text-[12px] leading-relaxed text-muted">
            <Info className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
            Listings come from OpenStreetMap community data and are not yet verified by Closa. Availability isn’t live,
            and arrival times are estimates from distance. Always call ahead to confirm.
          </p>
        </div>
      </div>

      {requesting && <RequestModal p={requesting} onClose={() => setRequesting(null)} />}
    </section>
  );
}
