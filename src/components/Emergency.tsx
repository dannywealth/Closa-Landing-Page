import { Ambulance, Hospital, PhoneCall, ShieldAlert, Truck, Wrench } from "lucide-react";
import type { CategoryId } from "../lib/categories";
import { useFinder } from "../lib/finder";
import { IMAGES } from "../lib/images";

const ACTIONS: { label: string; id: CategoryId; icon: typeof Hospital; primary?: boolean }[] = [
  { label: "Find Emergency Hospital", id: "hospital", icon: Hospital, primary: true },
  { label: "Find Ambulance", id: "ambulance", icon: Ambulance, primary: true },
  { label: "Request Towing", id: "towing", icon: Truck },
  { label: "Find a Mechanic", id: "mechanic", icon: Wrench },
];

export default function Emergency() {
  const { openFinder } = useFinder();
  return (
    <section id="emergency" className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-navy-950 text-white">
        <img src={IMAGES.emergency} alt="" className="absolute inset-0 size-full object-cover opacity-40 mix-blend-luminosity" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/40" />

        <div className="relative grid gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:px-14 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-lime-accent px-3 py-1.5 text-xs font-bold tracking-wide text-navy-900 uppercase">
              <ShieldAlert className="size-4" /> Emergency assistance
            </span>
            <h2 className="mt-6 text-[2.2rem] leading-[1.05] font-bold tracking-[-0.04em] text-balance sm:text-5xl lg:text-[3.6rem]">
              Unexpected Situations Don’t Wait.{" "}
              <span className="font-serif font-normal text-lime-accent italic">Neither Should Help.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-white/75">
              Whether it’s a vehicle breakdown, an accident or an urgent medical situation, quickly discover the services
              that can help.
            </p>

            <div className="mt-8 flex max-w-lg gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
              <PhoneCall className="mt-0.5 size-5 shrink-0 text-lime-accent" />
              <p className="text-[13px] leading-relaxed text-white/85">
                <strong className="text-white">Life-threatening emergency? Call 112 first</strong> — Nigeria’s national
                toll-free emergency number. Closa helps you discover nearby services; it does not replace official
                emergency response, dispatch ambulances or guarantee provider availability.
              </p>
            </div>
          </div>

          <div className="grid content-center gap-3 sm:grid-cols-2">
            <a
              href="tel:112"
              className="flex items-center justify-between gap-3 rounded-2xl bg-lime-accent p-5 text-navy-900 transition hover:bg-lime-deep sm:col-span-2"
            >
              <span>
                <span className="block text-xs font-bold tracking-wide uppercase opacity-70">Official emergency line</span>
                <span className="mt-1 block text-2xl font-bold">Call 112</span>
              </span>
              <span className="grid size-12 place-items-center rounded-full bg-navy-900 text-lime-accent">
                <PhoneCall className="size-5" />
              </span>
            </a>
            {ACTIONS.map((a) => {
              const Icon = a.icon;
              return (
                <button
                  key={a.label}
                  onClick={() => openFinder({ category: a.id, locate: true })}
                  className={`group flex min-h-[132px] flex-col justify-between rounded-2xl p-5 text-left transition ${
                    a.primary ? "bg-white text-navy-900 hover:bg-brand-50" : "glass text-white hover:bg-white/20"
                  }`}
                >
                  <span
                    className={`grid size-11 place-items-center rounded-xl ${
                      a.primary ? "bg-navy-900 text-lime-accent" : "bg-white/15 text-white"
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="mt-4 text-[15px] font-bold">{a.label} →</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
