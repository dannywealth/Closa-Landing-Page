import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useFinder } from "../lib/finder";
import { Button, Logo } from "./ui";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#how", label: "How It Works" },
  { href: "#services", label: "Services" },
  { href: "#providers", label: "For Service Providers" },
  { href: "#about", label: "About Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openFinder } = useFinder();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-3 pl-4 transition-all duration-300 ${
          scrolled || open
            ? "bg-white/85 shadow-[0_8px_30px_rgba(11,27,51,.08)] ring-1 ring-navy-900/5 backdrop-blur-xl"
            : "bg-white/70 backdrop-blur-md"
        }`}
        aria-label="Primary"
      >
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-navy-900/70 transition hover:bg-brand-50 hover:text-navy-900"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="#signin"
            onClick={(e) => e.preventDefault()}
            title="Accounts are coming soon"
            className="rounded-full px-4 py-2 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10 transition hover:ring-navy-900/25"
          >
            Sign In
          </a>
          <Button variant="blue" onClick={() => openFinder({ locate: true })}>
            Get Started
          </Button>
        </div>
        <button
          className="grid size-11 place-items-center rounded-xl text-navy-900 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-navy-900/5 transition-all duration-300 lg:hidden ${
          open ? "max-h-[80vh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="p-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3.5 text-base font-semibold text-navy-900 hover:bg-brand-50"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 border-t border-navy-900/5 p-4">
          <Button
            variant="lime"
            size="lg"
            className="justify-between"
            onClick={() => {
              setOpen(false);
              openFinder({ locate: true });
            }}
          >
            Find Help Near Me
          </Button>
          <button className="h-12 rounded-full text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
}
