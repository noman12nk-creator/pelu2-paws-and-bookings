import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone, Star } from "lucide-react";
import { business } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0";

export const btn = {
  accent: cn(base, "bg-terracotta text-foreground shadow-soft hover:-translate-y-0.5 hover:shadow-lift"),
  dark: cn(base, "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-primary/90"),
  outline: cn(base, "border border-foreground/20 bg-transparent text-foreground hover:border-foreground/50 hover:bg-card"),
};

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-deep">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  center = true,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-4xl leading-tight text-balance sm:text-5xl">{title}</h2>
      {children ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</p>
      ) : null}
    </div>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 text-terracotta", className)} role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden="true" />
      ))}
    </span>
  );
}

export function PlaceholderTag({ children = "Placeholder — to be confirmed" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-terracotta-deep/50 bg-terracotta-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-terracotta-deep">
      {children}
    </span>
  );
}

export function PawMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <g className="fill-terracotta">
        <ellipse cx="32" cy="41" rx="11" ry="9" />
        <ellipse cx="17.5" cy="29" rx="4.5" ry="6" />
        <ellipse cx="26.5" cy="20" rx="4.5" ry="6" />
        <ellipse cx="37.5" cy="20" rx="4.5" ry="6" />
        <ellipse cx="46.5" cy="29" rx="4.5" ry="6" />
      </g>
    </svg>
  );
}

export function Wordmark({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      to="/"
      {...(onNavigate ? { onClick: onNavigate } : {})}
      className="flex min-w-0 items-center gap-3"
      aria-label="Pelu2 Dog Club — home"
    >
      <PawMark className="size-9 shrink-0" />
      <span className="truncate font-serif text-2xl font-semibold leading-none tracking-tight">
        Pelu2 <span className="font-medium italic text-terracotta-deep">Dog Club</span>
      </span>
    </Link>
  );
}

export const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
export const section = "py-20 sm:py-28";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-card">
      <div className={`${wrap} py-16 sm:py-24`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] text-balance sm:text-6xl">{title}</h1>
        {children ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</p>
        ) : null}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Ready to plan your dog's stay?",
  text = "Send a booking inquiry or call us — we'll follow up with you directly.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className={`${wrap} flex flex-col items-start gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between`}>
        <div className="max-w-xl">
          <h2 className="text-4xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-4 leading-relaxed text-primary-foreground/70">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link to="/contact" className={btn.accent}>
            Book a Stay
            <ArrowRight aria-hidden="true" />
          </Link>
          <a
            href={business.phoneHref}
            className={`${btn.outline} border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground/60 hover:bg-primary-foreground/10`}
          >
            <Phone aria-hidden="true" />
            {business.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
