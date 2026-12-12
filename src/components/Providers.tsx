import { Bell, Check, Info, MapPin, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { IMAGES } from "../lib/images";
import { backendConnected, savePartnerLead } from "../lib/requests";
import { Button, DemoTag, Eyebrow } from "./ui";

const AUDIENCE = [
  "Mechanics",
  "Towing companies",
  "Hospitals",
  "Clinics",
  "Pharmacies",
  "Ambulance operators",
  "Roadside assistance",
];
const BENEFITS = [
  "Reach customers near you",
  "Receive service requests",
  "Manage your availability",
  "Build your reputation",
  "Grow your business",
];

function PartnerModal({ onClose }: { onClose: () => void }) {
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ business: "", type: AUDIENCE[0], city: "", contact: "" });
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    savePartnerLead(f);
    setDone(true);
  };
  const input =
    "h-11 w-full rounded-xl bg-canvas px-3 text-sm ring-1 ring-navy-900/5 outline-none focus:bg-white focus:ring-2 focus:ring-brand-600";
  return (
    <div
      className="fixed inset-0 z-[1000] grid place-items-end bg-navy-950/50 backdrop-blur-sm sm:place-items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-title"
      onClick={onClose}
    >
      <div className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <h3 id="partner-title" className="text-xl font-bold text-navy-900">
            {done ? "Thanks — you’re on the list" : "Become a Partner"}
          </h3>
          <button onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-full bg-canvas">
            <X className="size-4" />
          </button>
        </div>
        {!backendConnected && (
          <p className="mt-3 flex gap-2 rounded-2xl bg-brand-50 p-3 text-[12.5px] text-brand-700">
            <Info className="mt-0.5 size-4 shrink-0" /> Prototype: details are saved on this device only until partner
            onboarding opens.
          </p>
        )}
        {done ? (
          <button onClick={onClose} className="mt-5 h-12 w-full rounded-full bg-navy-900 font-semibold text-white">
            Close
          </button>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-3">
            <input className={input} placeholder="Business name" required value={f.business} onChange={(e) => setF({ ...f, business: e.target.value })} />
            <select className={input} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} aria-label="Business type">
              {AUDIENCE.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
            <input className={input} placeholder="City / State" required value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} />
            <input className={input} placeholder="Phone or email" required value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} />
            <Button type="submit" variant="blue" className="w-full justify-between">
              Join the waitlist
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Providers() {
  const [open, setOpen] = useState(false);
  return (
    <section id="providers" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="grid overflow-hidden rounded-[32px] bg-white ring-1 ring-navy-900/5 lg:grid-cols-2">
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:border-r lg:border-navy-900/5">
          <Eyebrow>For service providers</Eyebrow>
          <h2 className="mt-5 text-[2rem] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.75rem]">
            Get Discovered by People Who Need Your Services.
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            Join our growing network of service providers and connect with customers looking for reliable assistance
            around them.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {AUDIENCE.map((a) => (
              <span key={a} className="rounded-full bg-canvas px-3 py-1.5 text-[12px] font-semibold text-navy-900/70">
                {a}
              </span>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-[15px] font-medium text-navy-900">
                <span className="grid size-6 place-items-center rounded-full bg-navy-900 text-lime-accent">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button variant="lime" size="lg" onClick={() => setOpen(true)}>
              Become a Partner
            </Button>
          </div>
        </div>

        <div className="relative min-h-[460px] bg-brand-100">
          <img src={IMAGES.workshop} alt="Mechanics working in a bright workshop" className="absolute inset-0 size-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
          {/* Floating sample dashboard card */}
          <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/40 bg-white/90 p-4 shadow-2xl backdrop-blur-xl sm:right-auto sm:left-6 sm:w-[320px]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[13px] font-bold text-navy-900">
                <Bell className="size-4 text-brand-600" /> New service request
              </span>
              <DemoTag>Sample</DemoTag>
            </div>
            <div className="mt-3 rounded-xl bg-canvas p-3">
              <p className="text-[13px] font-semibold text-navy-900">Car won’t start — battery issue</p>
              <p className="mt-1 flex items-center gap-1 text-[12px] text-muted">
                <MapPin className="size-3.5" /> 2.4 km away · ≈ 9 min
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-white p-2.5 ring-1 ring-navy-900/5">
              <span className="text-[12px] font-semibold text-navy-900">Available for requests</span>
              <span className="flex h-6 w-11 items-center rounded-full bg-brand-600 p-0.5">
                <span className="ml-auto size-5 rounded-full bg-lime-accent" />
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <span className="flex h-9 items-center justify-center rounded-full bg-white text-[12px] font-semibold text-navy-900 ring-1 ring-navy-900/10">
                Decline
              </span>
              <span className="flex h-9 items-center justify-center rounded-full bg-navy-900 text-[12px] font-semibold text-white">
                Accept
              </span>
            </div>
          </div>
        </div>
      </div>
      {open && <PartnerModal onClose={() => setOpen(false)} />}
    </section>
  );
}
