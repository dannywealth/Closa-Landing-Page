import { ArrowUpRight } from "lucide-react";
import { SERVICE_CARDS } from "../lib/categories";
import { useFinder } from "../lib/finder";
import { Eyebrow, TwoTone } from "./ui";

export default function Services() {
  const { openFinder } = useFinder();
  return (
    <section id="services" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Services</Eyebrow>
            <TwoTone className="mt-5 max-w-2xl" muted="What do you" strong="need help with?" />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            Pick a service and we’ll search around your current location — or any address or landmark you choose.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CARDS.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.id}
                className="group relative flex h-[420px] flex-col overflow-hidden rounded-[26px] bg-brand-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(11,27,51,.16)]"
              >
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-navy-900/10 via-transparent to-navy-900/55" />
                {s.emergency && (
                  <span className="absolute top-4 left-4 rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold tracking-wide text-lime-accent uppercase">
                    Emergency
                  </span>
                )}
                <div className="relative mt-auto p-3">
                  <div className="rounded-2xl bg-white p-4">
                    <div className="flex items-start gap-3">
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-xl ${
                          s.emergency ? "bg-navy-900 text-lime-accent" : "bg-brand-50 text-brand-600"
                        }`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <h3 className="text-[17px] font-bold tracking-tight text-navy-900">{s.label}</h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">{s.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => openFinder({ category: s.id, locate: true })}
                      className="mt-4 flex h-10 w-full items-center justify-between rounded-full bg-canvas pr-1 pl-4 text-[13px] font-semibold text-navy-900 transition group-hover:bg-brand-600 group-hover:text-white"
                    >
                      Find Nearby
                      <span className="grid size-8 place-items-center rounded-full bg-white text-brand-600">
                        <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
