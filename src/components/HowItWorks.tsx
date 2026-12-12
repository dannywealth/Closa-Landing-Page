import { BadgeCheck, Car, Hospital, LocateFixed, Navigation, Send, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { Eyebrow, TwoTone } from "./ui";

function Shot({ children }: { children: ReactNode }) {
  return (
    <div className="grid-dots relative grid h-52 place-items-center overflow-hidden rounded-2xl bg-gradient-to-b from-brand-50 to-white ring-1 ring-navy-900/5">
      {children}
    </div>
  );
}

const STEPS: { title: string; text: string; art: ReactNode }[] = [
  {
    title: "Share Your Location",
    text: "Enable GPS to automatically identify your current location.",
    art: (
      <Shot>
        <div className="relative grid size-28 place-items-center">
          <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-600/20" />
          <span className="absolute inset-4 rounded-full bg-brand-600/15" />
          <span className="relative grid size-14 place-items-center rounded-full bg-brand-600 text-white shadow-lg">
            <LocateFixed className="size-6" />
          </span>
        </div>
        <span className="absolute bottom-4 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-navy-900 shadow">
          Allow location access?
        </span>
      </Shot>
    ),
  },
  {
    title: "Discover Nearby Services",
    text: "Explore mechanics, towing companies, hospitals and other providers around you.",
    art: (
      <Shot>
        <div className="w-[78%] space-y-2">
          {[
            [Wrench, "Mechanic", "0.8 km"],
            [Hospital, "Hospital", "2.1 km"],
            [Car, "Towing", "3.5 km"],
          ].map(([I, l, d], i) => {
            const Icon = I as typeof Wrench;
            return (
              <div
                key={i}
                className={`flex items-center gap-2.5 rounded-xl bg-white p-2 shadow-sm ring-1 ring-navy-900/5 ${i === 0 ? "ring-brand-600/40" : ""}`}
              >
                <span className="grid size-7 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon className="size-3.5" />
                </span>
                <span className="text-[12px] font-semibold text-navy-900">{l as string}</span>
                <span className="ml-auto text-[11px] font-medium text-muted">{d as string}</span>
              </div>
            );
          })}
        </div>
      </Shot>
    ),
  },
  {
    title: "Request Assistance",
    text: "Choose a provider, view their details and send a service request.",
    art: (
      <Shot>
        <div className="w-[78%] rounded-xl bg-white p-3 shadow-sm ring-1 ring-navy-900/5">
          <div className="h-2 w-2/3 rounded bg-navy-900/10" />
          <div className="mt-2 h-7 rounded-lg bg-canvas" />
          <div className="mt-2 h-7 rounded-lg bg-canvas" />
          <div className="mt-3 flex h-8 items-center justify-center gap-1.5 rounded-full bg-brand-600 text-[11px] font-semibold text-white">
            <Send className="size-3" /> Send request
          </div>
        </div>
      </Shot>
    ),
  },
  {
    title: "Get the Help You Need",
    text: "Track the provider’s journey and receive assistance at your location.",
    art: (
      <Shot>
        <svg viewBox="0 0 200 120" className="absolute inset-0 size-full" aria-hidden>
          <path d="M30 95 C 70 90, 90 40, 170 28" stroke="#2563EB" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" fill="none" />
        </svg>
        <span className="absolute top-[18%] right-[12%] grid size-9 place-items-center rounded-full bg-navy-900 text-lime-accent shadow-lg">
          <Navigation className="size-4" />
        </span>
        <span className="absolute bottom-[16%] left-[11%] grid size-9 place-items-center rounded-full bg-brand-600 text-white shadow-lg ring-4 ring-white">
          <span className="size-2.5 rounded-full bg-white" />
        </span>
        <span className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-lime-accent px-2.5 py-1 text-[11px] font-bold text-navy-900">
          <BadgeCheck className="size-3" /> Arriving soon
        </span>
      </Shot>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="max-w-2xl">
        <Eyebrow>How it works</Eyebrow>
        <TwoTone className="mt-5" muted="Four simple steps." strong="From stranded to sorted." />
      </div>
      <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="motion-card rounded-3xl bg-white p-3 ring-1 ring-navy-900/5">
            {s.art}
            <div className="p-3 pt-5">
              <span className="text-xs font-bold tracking-widest text-brand-600">STEP 0{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-navy-900">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-xs text-muted">
        Live provider tracking (step 4) becomes available as partner providers join the network.
      </p>
    </section>
  );
}
