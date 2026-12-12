import { LocateFixed } from "lucide-react";
import { useFinder } from "../lib/finder";
import { IMAGES } from "../lib/images";
import { Button, Logo } from "./ui";

export function FinalCta() {
  const { openFinder } = useFinder();
  return (
    <section className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-brand-600">
        <img src={IMAGES.highway} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-700/70 via-brand-600/50 to-brand-700/80" />
        <div className="relative px-6 py-20 text-center sm:px-10 lg:py-28">
          <h2 className="mx-auto max-w-3xl text-[2.2rem] leading-[1.05] font-bold tracking-[-0.04em] text-balance text-white sm:text-6xl">
            Wherever Life Takes You,{" "}
            <span className="font-serif font-normal text-lime-accent italic">Help Goes With You.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-white/85 sm:text-lg">
            Find nearby assistance and travel with greater peace of mind.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button variant="lime" size="lg" icon={<LocateFixed className="size-4.5" />} onClick={() => openFinder({ locate: true })}>
              Find Help Near Me
            </Button>
            <Button
              variant="glass"
              size="lg"
              onClick={() => document.getElementById("providers")?.scrollIntoView({ behavior: "smooth" })}
            >
              Join as a Service Provider
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const COLS: { title: string; links: [string, string][] }[] = [
  {
    title: "Explore Services",
    links: [
      ["Mechanics", "#services"],
      ["Towing", "#services"],
      ["Hospitals & Clinics", "#services"],
      ["Ambulance", "#services"],
      ["Fuel & Battery", "#services"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "#about"],
      ["How It Works", "#how"],
      ["Become a Provider", "#providers"],
      ["Contact", "mailto:hello@closa.example"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Help Centre", "#faq"],
      ["Emergency info", "#emergency"],
      ["Privacy Policy", "#privacy"],
      ["Terms and Conditions", "#terms"],
    ],
  },
];

const SOCIALS: { label: string; path: string }[] = [
  { label: "X", path: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" },
  { label: "Instagram", path: "M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2ZM17 6a1.1 1.1 0 1 0 0 2.2A1.1 1.1 0 0 0 17 6ZM12 3c-2.4 0-2.7 0-3.7.06C5.6 3.2 3.2 5.6 3.06 8.3 3 9.3 3 9.6 3 12s0 2.7.06 3.7c.14 2.7 2.54 5.1 5.24 5.24 1 .06 1.3.06 3.7.06s2.7 0 3.7-.06c2.7-.14 5.1-2.54 5.24-5.24.06-1 .06-1.3.06-3.7s0-2.7-.06-3.7C20.8 5.6 18.4 3.2 15.7 3.06 14.7 3 14.4 3 12 3Z" },
  { label: "LinkedIn", path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm7 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.6-2.64-1.62 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z" },
  { label: "Facebook", path: "M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.97v2.23H8v3h2.5V21h3Z" },
];

export default function Footer() {
  return (
    <footer className="mt-24 overflow-hidden bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Closa connects people to nearby mechanics, towing, hospitals, pharmacies and essential services — wherever
              they are. Built in Nigeria, for Africa’s roads.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full bg-white/8 text-white/80 transition hover:bg-lime-accent hover:text-navy-900"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map(([l, h]) => (
                    <li key={l}>
                      <a href={h} className="text-sm text-white/55 transition hover:text-lime-accent">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Closa. Prototype — not an emergency service. In an emergency call 112.</p>
          <p>Map data © OpenStreetMap contributors · Photos via Unsplash</p>
        </div>
      </div>
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.22em] text-center text-[27vw] leading-none font-extrabold tracking-[-0.06em] text-white/[.04] select-none"
      >
        Closa
      </p>
    </footer>
  );
}
