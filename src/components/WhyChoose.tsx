import { BadgeCheck, Eye, Layers, LocateFixed, MapPinned, Zap } from "lucide-react";
import { Eyebrow, TwoTone } from "./ui";

const ITEMS = [
  {
    icon: LocateFixed,
    title: "GPS-Powered Discovery",
    text: "Automatically find services around your current location — no typing needed when every second counts.",
  },
  { icon: Zap, title: "Faster Assistance", text: "Connect with nearby service providers instead of calling around." },
  {
    icon: BadgeCheck,
    title: "Verified Providers",
    text: "Partner providers go through identity and business checks before earning a verified badge.",
  },
  {
    icon: Eye,
    title: "Transparent Information",
    text: "See provider profiles, distance, opening hours and estimated arrival — and genuine ratings as they come in.",
  },
  { icon: Layers, title: "Multiple Services", text: "Mechanics, towing, hospitals, pharmacies and more in one platform." },
  {
    icon: MapPinned,
    title: "Convenient Anywhere",
    text: "At home, on the highway or in an unfamiliar town — get assistance wherever you are.",
  },
];

export default function WhyChoose() {
  const [first, ...rest] = ITEMS;
  const FirstIcon = first.icon;
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="text-center">
        <Eyebrow>Why Closa</Eyebrow>
        <TwoTone className="mx-auto mt-5 max-w-3xl" muted="Built for the moments" strong="you hope never happen." />
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="sky-bg relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl p-7 text-white md:row-span-2">
          <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-600">
            <FirstIcon className="size-7" />
          </span>
          <div className="relative">
            <h3 className="text-3xl font-bold tracking-tight">{first.title}</h3>
            <p className="mt-3 max-w-sm text-white/85">{first.text}</p>
          </div>
          <div className="pointer-events-none absolute -right-16 -bottom-16 size-64 rounded-full border border-white/30" />
          <div className="pointer-events-none absolute -right-4 -bottom-4 size-40 rounded-full border border-white/40" />
        </div>
        {rest.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.title}
              className="group rounded-3xl bg-white p-6 ring-1 ring-navy-900/5 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(11,27,51,.08)]"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-lime-accent group-hover:text-navy-900">
                <Icon className="size-5.5" />
              </span>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-navy-900">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
