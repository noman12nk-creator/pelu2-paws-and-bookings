import { ArrowRight, Award, Camera, MapPin, Phone, ShieldCheck, Trees } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  business,
  faqs,
  heroImage,
  services,
  steps,
  suites,
  testimonialSlots,
  testimonials,
  trustCards,
} from "@/lib/site-content";
import { Eyebrow, PlaceholderTag, SectionHeading, Stars, btn } from "./shared";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const section = "py-20 sm:py-28";

function RatingBadge() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 shadow-soft">
      <Stars />
      <span className="text-sm font-medium">
        {business.rating}-star rating
        {business.reviewCount !== null ? (
          <span className="text-muted-foreground"> · {business.reviewCount} reviews</span>
        ) : null}
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className={`${wrap} grid items-center gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-20`}>
        <div>
          <RatingBadge />
          <h1 className="mt-7 text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
            Where Every Dog Feels <em className="text-terracotta-deep">at Home.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Thoughtful dog boarding, daycare, and walking services in Los Angeles.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#book" className={`${btn.accent} px-7 py-3.5`}>
              Schedule a Tour / Book Now
              <ArrowRight aria-hidden="true" />
            </a>
            <a href="#suites" className={`${btn.outline} px-7 py-3.5`}>
              View Suites
            </a>
          </div>
          <dl className="mt-10 grid gap-4 border-t border-border pt-7 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-terracotta-deep" aria-hidden="true" />
              <div>
                <dt className="sr-only">Address</dt>
                <dd>
                  <a href={business.directionsHref} target="_blank" rel="noreferrer" className="hover:text-terracotta-deep">
                    {business.street}, {business.city}, {business.region} {business.postalCode}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-terracotta-deep" aria-hidden="true" />
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a href={business.phoneHref} className="hover:text-terracotta-deep">
                    {business.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute -right-5 -top-5 h-full w-full rounded-[2.5rem] border border-terracotta/50 sm:-right-7 sm:-top-7" />
          <img
            src={heroImage}
            alt="A happy golden retriever resting on a cream dog bed in a bright, welcoming room"
            width={1120}
            height={1400}
            fetchPriority="high"
            className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-lift"
          />
          <div className="absolute -bottom-6 left-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-lift sm:-left-8">
            <p className="font-serif text-4xl leading-none">{business.rating}</p>
            <Stars className="mt-2" />
            <p className="mt-1 text-xs text-muted-foreground">
              {business.reviewCount !== null ? `from ${business.reviewCount} reviews` : "star rating"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const trustIcons = { shield: ShieldCheck, camera: Camera, trees: Trees, award: Award };

export function Trust() {
  return (
    <section id="why" className={`${section} border-y border-border bg-card`}>
      <div className={wrap}>
        <SectionHeading eyebrow="Why Pet Parents Trust Us" title="Care you can feel good about">
          These four highlights are placeholders awaiting confirmation from Pelu2 Dog Club — they
          are not yet stated facts about the business.
        </SectionHeading>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustCards.map((c) => {
            const Icon = trustIcons[c.icon];
            return (
              <li
                key={c.title}
                className="group flex flex-col rounded-3xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta-deep transition-colors group-hover:bg-terracotta group-hover:text-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl leading-snug">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Description to be provided by the business.
                </p>
                <div className="mt-5">
                  <PlaceholderTag />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className={section}>
      <div className={wrap}>
        <SectionHeading eyebrow="Signature Services" title="Dog care in Los Angeles, three ways">
          Dog boarding, dog day care and dog walking from our La Brea Avenue location.
        </SectionHeading>
        <ul className="mt-14 grid gap-7 md:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.id}
              id={`service-${s.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="overflow-hidden">
                <img
                  src={s.image}
                  alt={s.alt}
                  width={1400}
                  height={1050}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-3xl">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                <a
                  href="#book"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-terracotta-deep underline-offset-4 hover:underline"
                >
                  Contact us about {s.title.toLowerCase()}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Suites() {
  return (
    <section id="suites" className={`${section} bg-primary text-primary-foreground`}>
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">Suites &amp; Pricing</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Suites and rates</h2>
            <p className="mt-5 leading-relaxed text-primary-foreground/70">
              Suite names and prices haven't been published yet. The cards here are placeholders,
              ready for Pelu2 Dog Club's real details. For current rates, call or send an inquiry.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href="#book" className={btn.accent}>
                Ask about pricing
              </a>
              <a
                href={business.phoneHref}
                className={`${btn.outline} border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground/60 hover:bg-primary-foreground/10`}
              >
                <Phone aria-hidden="true" />
                {business.phoneDisplay}
              </a>
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-3">
            {suites.map((s) => (
              <li
                key={s.name}
                className="flex flex-col rounded-3xl border border-dashed border-primary-foreground/25 bg-primary-foreground/5 p-6"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                  Placeholder
                </span>
                <h3 className="mt-4 text-2xl">{s.name}</h3>
                <p className="mt-2 font-serif text-xl italic text-primary-foreground/70">{s.price}</p>
                <p className="mt-5 flex-1 border-t border-primary-foreground/15 pt-5 text-sm leading-relaxed text-primary-foreground/60">
                  Suite details to be provided by the business.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const empty = Math.max(0, testimonialSlots - testimonials.length);
  return (
    <section id="reviews" className={section}>
      <div className={wrap}>
        <SectionHeading eyebrow="Reviews" title="Client Love" />
        <div className="mx-auto mt-10 flex max-w-md flex-col items-center rounded-3xl border border-border bg-card px-8 py-8 text-center shadow-soft">
          <p className="font-serif text-7xl leading-none">{business.rating}</p>
          <Stars className="mt-4 [&_svg]:size-5" />
          <p className="mt-3 text-sm text-muted-foreground">
            {business.reviewCount !== null
              ? `Star rating from ${business.reviewCount} reviews`
              : "Out of 5 stars"}
          </p>
          {business.reviewsUrl ? (
            <a
              href={business.reviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 text-sm font-semibold text-terracotta-deep underline-offset-4 hover:underline"
            >
              Read the reviews
            </a>
          ) : null}
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name + t.text.slice(0, 12)} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
              <Stars />
              <blockquote className="mt-5 flex-1 font-serif text-xl leading-snug">“{t.text}”</blockquote>
              <p className="mt-6 text-sm font-semibold">{t.name}</p>
            </li>
          ))}
          {Array.from({ length: empty }, (_, i) => (
            <li
              key={`slot-${i}`}
              className="flex flex-col rounded-3xl border border-dashed border-input bg-card/60 p-7"
            >
              <Stars className="opacity-40" />
              <p className="mt-5 flex-1 font-serif text-xl italic leading-snug text-muted-foreground">
                Space reserved for a genuine customer review.
              </p>
              <div className="mt-6">
                <PlaceholderTag>Review placeholder</PlaceholderTag>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className={`${section} border-y border-border bg-card`}>
      <div className={wrap}>
        <SectionHeading eyebrow="How It Works" title="A simple three-step booking process">
          A proposed journey — the team will confirm the details when you get in touch.
        </SectionHeading>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          <div aria-hidden="true" className="absolute left-[16.6%] right-[16.6%] top-7 hidden h-px bg-border md:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
              <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full border border-terracotta bg-background font-serif text-2xl text-terracotta-deep">
                {i + 1}
              </span>
              <div className="md:mt-6">
                <h3 className="text-2xl leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:mx-auto md:max-w-xs">
                  {s.description}
                </p>
                {s.placeholder ? (
                  <div className="mt-4">
                    <PlaceholderTag>To be confirmed by the business</PlaceholderTag>
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <a href="#book" className={btn.dark}>
            Start with an inquiry
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className={section}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Questions, answered</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Can't find what you need? Call us and we'll help.
          </p>
          <a href={business.phoneHref} className={`${btn.outline} mt-7`}>
            <Phone aria-hidden="true" />
            {business.phoneDisplay}
          </a>
        </div>
        <Accordion type="single" collapsible className="rounded-3xl border border-border bg-card px-6 shadow-soft sm:px-8">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="last:border-b-0">
              <AccordionTrigger className="py-6 font-serif text-xl hover:no-underline sm:text-2xl">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
