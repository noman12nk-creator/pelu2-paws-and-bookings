import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { business, navLinks } from "@/lib/site-content";
import { Wordmark, btn } from "./shared";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Wordmark onNavigate={close} />
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="whitespace-nowrap text-sm font-medium text-foreground/75 transition-colors hover:text-terracotta-deep"
              activeProps={{ className: "text-terracotta-deep underline underline-offset-8 decoration-terracotta" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link to="/contact" onClick={close} className={`${btn.accent} px-5 py-2.5 max-sm:hidden`}>
            Book a Stay
          </Link>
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
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 pt-2 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col">
            <li>
              <Link to="/" onClick={close} className="block border-b border-border/70 py-3.5 font-serif text-2xl">
                Home
              </Link>
            </li>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={close}
                  className="block border-b border-border/70 py-3.5 font-serif text-2xl"
                  activeProps={{ className: "text-terracotta-deep" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3">
            <Link to="/contact" onClick={close} className={btn.accent}>
              Book a Stay
            </Link>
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
