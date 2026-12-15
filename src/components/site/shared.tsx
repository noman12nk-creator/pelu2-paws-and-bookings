import type { ReactNode } from "react";
import { Star } from "lucide-react";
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

export function Wordmark() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Pelu2 Dog Club — back to top">
      <PawMark className="size-9 shrink-0" />
      <span className="truncate font-serif text-2xl font-semibold leading-none tracking-tight">
        Pelu2 <span className="font-medium italic text-terracotta-deep">Dog Club</span>
      </span>
    </a>
  );
}
