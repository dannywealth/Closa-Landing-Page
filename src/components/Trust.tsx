import { BadgeCheck, FileCheck2, Lock, MessageSquareQuote, ShieldCheck, UserRound } from "lucide-react";
import { DemoTag, Eyebrow, TwoTone } from "./ui";

const SLOTS = [
  { who: "Customer story", role: "Driver · Lagos–Ibadan Expressway" },
  { who: "Provider story", role: "Mechanic workshop · Abuja" },
  { who: "Customer story", role: "Commuter · Port Harcourt" },
];

const COMMITMENTS = [
  {
    icon: BadgeCheck,
    title: "Provider verification",
    text: "Partners will submit business registration (CAC), ID and location checks before receiving a verified badge.",
  },
  {
    icon: Lock,
    title: "Location privacy",
    text: "Your location is used only for your search, on your device. We never sell location data.",
  },
  {
    icon: FileCheck2,
    title: "Honest information",
    text: "No fake reviews or inflated numbers. Ratings appear only once real customers leave them.",
  },
  {
    icon: ShieldCheck,
    title: "Safety first",
    text: "Emergency guidance always points to official services like 112 before anything else.",
  },
];

export default function Trust() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <Eyebrow>Testimonials & trust</Eyebrow>
          <TwoTone
            className="mx-auto mt-5 max-w-3xl"
            muted="Journeys worth sharing,"
            strong="voices worth hearing."
          />
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted">
            We’re just getting started. These spaces are reserved for genuine stories from customers and partners — no
            invented reviews.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {SLOTS.map((s, i) => (
            <figure
              key={i}
              className={`motion-card flex flex-col justify-between rounded-3xl p-6 ${
                i === 1 ? "bg-brand-600 text-white" : "bg-canvas text-navy-900"
              }`}
            >
              <div className="flex items-center justify-between">
                <MessageSquareQuote className={`size-8 ${i === 1 ? "text-lime-accent" : "text-brand-600"}`} />
                <DemoTag className={i === 1 ? "border-white/50 bg-white/15 text-white" : ""}>Placeholder</DemoTag>
              </div>
              <blockquote className={`mt-8 text-lg leading-snug font-medium ${i === 1 ? "text-white/90" : "text-navy-900/60"}`}>
                “Your story could be here. Real testimonials will appear once customers and providers share their
                experience with Closa.”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span
                  className={`grid size-11 place-items-center rounded-full border-2 border-dashed ${
                    i === 1 ? "border-white/50" : "border-navy-900/20"
                  }`}
                >
                  <UserRound className="size-5 opacity-60" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{s.who}</span>
                  <span className={`block text-xs ${i === 1 ? "text-white/70" : "text-muted"}`}>{s.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMMITMENTS.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="motion-card rounded-3xl p-6 ring-1 ring-navy-900/8">
                <Icon className="size-6 text-brand-600" />
                <h3 className="mt-4 font-bold text-navy-900">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
