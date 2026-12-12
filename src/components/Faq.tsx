import { Plus } from "lucide-react";
import { useState } from "react";
import { Eyebrow, TwoTone } from "./ui";

const FAQS: [string, string][] = [
  [
    "How does the platform detect my location?",
    "When you tap “Find Help Near Me”, your browser asks for permission to share your location. If you allow it, we use your device’s GPS (or network location) to centre the map on you. We don’t request your location before you ask, and we don’t store it on our servers.",
  ],
  [
    "Can I find mechanics while travelling?",
    "Yes. Search works anywhere you have a mobile data connection — in your city, on the highway or in a town you’ve never visited. You can also search around a landmark or address ahead of your journey.",
  ],
  [
    "What happens if GPS is unavailable?",
    "If location access is blocked or a GPS fix isn’t possible, simply type an address, area or landmark (e.g. “Berger Bus Stop”) and we’ll search around that point instead.",
  ],
  [
    "How do I request a towing service?",
    "Choose “Towing” in the finder, select a provider to view their details, then call them directly or use “Request assistance”. In this early version requests are saved on your device and not yet sent to providers, so calling is the fastest option.",
  ],
  [
    "Can I see how far a service provider is?",
    "Yes. Every result shows its distance from you and an estimated drive time. Estimates are calculated from distance and typical traffic speeds, so actual arrival times may vary.",
  ],
  [
    "Are service providers verified?",
    "Not yet. Current listings come from OpenStreetMap community data and are clearly marked “Not yet verified”. Partner providers who join Closa will go through business and identity checks before receiving a verified badge.",
  ],
  [
    "Can hospitals and pharmacies register?",
    "Absolutely. Hospitals, clinics, pharmacies, ambulance operators, mechanics, towing companies and roadside businesses can join the partner waitlist via “Become a Partner”.",
  ],
  [
    "Is the platform available across Nigeria?",
    "You can search anywhere in Nigeria today. How many listings you’ll see depends on local map coverage, which is strongest in larger cities and growing as more providers are added.",
  ],
  [
    "How can I become a service provider?",
    "Tap “Become a Partner”, share your business details and we’ll contact you as onboarding opens in your area.",
  ],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
      <div>
        <Eyebrow>FAQ</Eyebrow>
        <TwoTone className="mt-5" muted="Questions," strong="answered." />
        <p className="mt-4 max-w-sm text-[15px] text-muted">
          Can’t find what you’re looking for? Reach us at{" "}
          <a className="font-semibold text-brand-700 underline" href="mailto:hello@closa.example">
            hello@closa.example
          </a>
          .
        </p>
      </div>
      <div className="space-y-3">
        {FAQS.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <div key={q} className={`rounded-2xl transition ${isOpen ? "bg-white shadow-sm ring-1 ring-navy-900/5" : "bg-white/60"}`}>
              <h3>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-[15px] font-semibold text-navy-900"
                >
                  {q}
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition ${
                      isOpen ? "rotate-45 bg-brand-600 text-white" : "bg-canvas text-navy-900"
                    }`}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-${i}`}
                className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden px-5 text-sm leading-relaxed text-muted">
                  <span className="block pb-5">{a}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
