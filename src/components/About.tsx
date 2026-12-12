import { Clock3, LocateFixed, MapPinned, Route, ShieldCheck } from "lucide-react";
import { CATEGORIES } from "../lib/categories";
import { photo } from "../lib/images";
import { Eyebrow } from "./ui";

const CITIES = [
  "Lagos",
  "Abuja",
  "Port Harcourt",
  "Ibadan",
  "Kano",
  "Enugu",
  "Benin City",
  "Kaduna",
  "Abeokuta",
  "Owerri",
  "Jos",
  "Uyo",
];

export function Marquee() {
  const row = [...CITIES, ...CITIES];
  return (
    <div className="relative mx-auto mt-8 max-w-7xl overflow-hidden px-3 sm:px-5">
      <p className="mb-4 text-center text-xs font-semibold tracking-[0.2em] text-muted uppercase">
        Search by GPS or landmark, from Lagos to Kano and beyond
      </p>
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-10">
          {row.map((c, i) => (
            <span key={i} className="flex items-center gap-2 text-lg font-bold tracking-tight text-navy-900/30">
              <MapPinned className="size-5" /> {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="text-center">
        <Eyebrow>About Closa</Eyebrow>
        <h2 className="mx-auto mt-5 max-w-4xl text-[2rem] leading-[1.12] font-bold tracking-[-0.035em] text-balance text-navy-900 sm:text-5xl">
          A digital assistance companion that finds{" "}
          <span className="inline-grid size-10 translate-y-1 place-items-center rounded-full bg-brand-600 align-baseline text-white sm:size-12">
            <LocateFixed className="size-5 sm:size-6" />
          </span>{" "}
          nearby help{" "}
          <span className="text-navy-900/35">
            and gets you{" "}
            <span className="inline-grid size-10 translate-y-1 place-items-center rounded-full bg-lime-accent align-baseline text-navy-900 sm:size-12">
              <Route className="size-5 sm:size-6" />
            </span>{" "}
            moving again
          </span>
        </h2>
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr]">
        {/* image card */}
        <div className="motion-card relative min-h-[320px] overflow-hidden rounded-3xl bg-brand-600 lg:row-span-2">
          <img
            src={photo("photo-1625047509248-ec889cbff17f", 1000)}
            alt="Mechanic inspecting a car engine"
            className="absolute inset-0 size-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-700/90 via-brand-600/30 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-5">
            <p className="text-5xl font-bold tracking-tight text-navy-900">{CATEGORIES.length}</p>
            <p className="mt-1 text-sm text-muted">
              Service types in one search — from mechanics and vulcanisers to hospitals and pharmacies.
            </p>
          </div>
        </div>

        <div className="motion-card flex flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-navy-900/5">
          <p className="text-sm font-medium text-muted">Built around one journey</p>
          <div>
            <p className="mt-6 text-2xl leading-snug font-bold tracking-tight text-navy-900">
              Open. Detect. Discover. Request. Get help.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Designed so someone stranded on a highway knows exactly what to do within seconds.
            </p>
          </div>
        </div>

        <div className="motion-card flex flex-col justify-between rounded-3xl bg-lime-accent p-6">
          <p className="text-sm font-semibold text-navy-900/70">Search anytime</p>
          <div>
            <p className="mt-6 flex items-end gap-2 text-5xl font-bold tracking-tight text-navy-900">
              24/7 <Clock3 className="mb-2 size-7" />
            </p>
            <p className="mt-2 text-sm text-navy-900/75">
              The finder works day or night from any phone browser — no app download required.
            </p>
          </div>
        </div>

        <div className="motion-card flex items-center justify-between gap-6 rounded-3xl bg-navy-900 p-6 text-white md:col-span-2">
          <div>
            <p className="text-sm text-white/60">Privacy by default</p>
            <p className="mt-2 max-w-md text-xl leading-snug font-semibold">
              Your location is only requested when you tap “Find Help” — and never stored on our servers.
            </p>
          </div>
          <ShieldCheck className="size-14 shrink-0 text-lime-accent" strokeWidth={1.5} />
        </div>
      </div>
    </section>
  );
}
