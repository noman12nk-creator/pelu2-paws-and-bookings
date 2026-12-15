import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business, navLinks } from "@/lib/site-content";
import { Wordmark, btn } from "./shared";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-terracotta-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={business.phoneHref}
            className="hidden items-center gap-2 text-sm font-medium text-foreground/80 hover:text-terracotta-deep xl:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
          <a href="#book" className={`${btn.accent} px-5 py-2.5 max-sm:hidden`}>
            Book a Stay
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-border bg-background px-5 pb-6 pt-2 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/70 py-4 font-serif text-2xl"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3">
            <a href="#book" onClick={() => setOpen(false)} className={btn.accent}>
              Book a Stay
            </a>
            <a href={business.phoneHref} className={btn.outline}>
              <Phone aria-hidden="true" />
              Call {business.phoneDisplay}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
