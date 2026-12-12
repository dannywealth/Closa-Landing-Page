import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "lime" | "dark" | "blue" | "glass" | "light" | "outline";

const variants: Record<Variant, string> = {
  lime: "bg-lime-accent text-navy-900 hover:bg-lime-deep",
  dark: "bg-navy-900 text-white hover:bg-navy-800",
  blue: "bg-brand-600 text-white hover:bg-brand-700",
  glass: "glass text-white hover:bg-white/25",
  light: "bg-white text-navy-900 hover:bg-brand-50",
  outline: "bg-white text-navy-900 ring-1 ring-navy-900/10 hover:ring-navy-900/25",
};

const dot: Record<Variant, string> = {
  lime: "bg-navy-900 text-lime-accent",
  dark: "bg-lime-accent text-navy-900",
  blue: "bg-white text-brand-600",
  glass: "bg-white text-brand-600",
  light: "bg-brand-600 text-white",
  outline: "bg-navy-900 text-white",
};

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  arrow?: boolean;
  icon?: ReactNode;
  size?: "md" | "lg";
}

/** Pill button with optional arrow "orb" — the signature CTA from the references. */
export function Button({
  variant = "blue",
  arrow = true,
  icon,
  size = "md",
  className = "",
  children,
  ...rest
}: BtnProps) {
  const pad = size === "lg" ? "h-13 pl-6 text-[15px]" : "h-11 pl-5 text-sm";
  return (
    <button
      {...rest}
      className={`group inline-flex items-center gap-3 rounded-full font-semibold transition-all duration-200 active:scale-[.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${pad} ${
        arrow || icon ? (size === "lg" ? "pr-1.5" : "pr-1.5") : "pr-5"
      } ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      {(arrow || icon) && (
        <span
          className={`grid place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
            size === "lg" ? "size-10" : "size-8"
          } ${dot[variant]}`}
        >
          {icon ?? <ArrowUpRight className="size-4" strokeWidth={2.4} />}
        </span>
      )}
    </button>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "glass";
  className?: string;
}) {
  const t =
    tone === "dark"
      ? "bg-white/10 text-white ring-white/15"
      : tone === "glass"
        ? "glass text-white"
        : "bg-white text-navy-900 ring-navy-900/8";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide ring-1 ${t} ${className}`}
    >
      <span className="size-1.5 rounded-full bg-brand-600" />
      {children}
    </span>
  );
}

/** Two-tone heading: muted lead + strong follow-up line. */
export function TwoTone({
  muted,
  strong,
  className = "",
  dark = false,
  as: Tag = "h2",
}: {
  muted: ReactNode;
  strong: ReactNode;
  className?: string;
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      className={`text-balance text-[2rem] leading-[1.08] font-bold tracking-[-0.035em] sm:text-5xl ${className}`}
    >
      <span className={dark ? "text-white/45" : "text-navy-900/35"}>{muted}</span>{" "}
      <span className={dark ? "text-white" : "text-navy-900"}>{strong}</span>
    </Tag>
  );
}

/** Closa mark: two angled bars and a tab, traced from the brand logo. */
export function LogoMark({ className = "", color = "#0050FE" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 294 212" className={className} aria-hidden fill={color}>
      <g stroke={color} strokeWidth="14" strokeLinejoin="round">
        <path d="M118 9H233L282 55H70Z" />
        <path d="M70 157H282L233 203H118Z" />
      </g>
      <rect x="0" y="77" width="90" height="62" rx="15" />
    </svg>
  );
}

/**
 * Logo with contrast-safe tones:
 *  - "light": on white/light surfaces — brand blue mark, near-black wordmark.
 *  - "dark":  on navy surfaces — brightened blue mark (≥4.5:1 on navy), white wordmark.
 *  - "blue":  on brand-blue surfaces — all white.
 */
export function Logo({ tone = "light", size = "md" }: { tone?: "light" | "dark" | "blue"; size?: "md" | "lg" }) {
  const mark = tone === "light" ? "#0050FE" : tone === "dark" ? "#4D8BFF" : "#FFFFFF";
  const text = tone === "light" ? "text-[#0A0F1C]" : "text-white";
  const lg = size === "lg";
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Closa home">
      <LogoMark color={mark} className={lg ? "h-9 w-auto" : "h-[26px] w-auto"} />
      <span className={`${lg ? "text-[34px]" : "text-[25px]"} leading-none font-extrabold tracking-[-0.045em] ${text}`}>Closa</span>
    </a>
  );
}

export function DemoTag({ children = "Sample content", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-brand-400 bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-700 ${className}`}
    >
      {children}
    </span>
  );
}
