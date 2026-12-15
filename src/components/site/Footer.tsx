import { Link } from "@tanstack/react-router";
import { business, navLinks, services } from "@/lib/site-content";
import { PawMark } from "./shared";

export function Footer() {
  const link = "text-primary-foreground/70 transition-colors hover:text-terracotta";
  const head = "text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/50";
  return (
    <footer className="border-t border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="flex items-center gap-3" aria-label="Pelu2 Dog Club — home">
            <PawMark className="size-9 rounded-xl ring-1 ring-primary-foreground/20" />
            <span className="font-serif text-2xl font-semibold">
              Pelu2 <span className="font-medium italic text-terracotta">Dog Club</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            Dog boarding, dog day care and dog walking in Los Angeles, California.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className={head}>Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/" className={link}>
                Home
              </Link>
            </li>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={link}>
                  {l.label === "Contact" ? "Contact & Booking" : l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer services">
          <p className={head}>Services</p>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link to="/services" hash={s.id} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={head}>Contact</p>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <a href={business.directionsHref} target="_blank" rel="noreferrer" className={`${link} block leading-relaxed`}>
              {business.street},<br />
              {business.city}, {business.region} {business.postalCode},<br />
              {business.country}
            </a>
            <a href={business.phoneHref} className={`${link} block`}>
              {business.phoneDisplay}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-primary-foreground/50 sm:px-8">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
