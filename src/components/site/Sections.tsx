import { Link } from "@tanstack/react-router";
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
  intro,
  services,
  steps,
  suites,
  testimonialSlots,
  testimonials,
  trustCards,
} from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { Eyebrow, PlaceholderTag, SectionHeading, Stars, btn, section, wrap } from "./shared";

const textLink =
  "inline-flex items-center gap-2 text-sm font-semibold text-terracotta-deep underline-offset-4 hover:underline";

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
    <section className="relative overflow-hidden">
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
            <Link to="/contact" className={`${btn.accent} px-7 py-3.5`}>
              Schedule a Tour / Book Now
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/suites-pricing" className={`${btn.outline} px-7 py-3.5`}>
              View Suites
            </Link>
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

/** Home: short business introduction from verified facts only. */
export function Intro() {
  return (
    <section className={`${section} border-y border-border bg-card`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <div>
          <Eyebrow>Welcome</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Dog care on La Brea Avenue</h2>
        </div>
        <div>
          <p className="font-serif text-2xl leading-snug sm:text-3xl">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/about" className={textLink}>
              About Pelu2 Dog Club
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a href={business.directionsHref} target="_blank" rel="noreferrer" className={textLink}>
              Get directions
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const trustIcons = { shield: ShieldCheck, camera: Camera, trees: Trees, award: Award };

export function Trust() {
  return (
    <section className={`${section} border-y border-border bg-card`}>
      <div className={wrap}>
        <SectionHeading eyebrow="Why Choose Us" title="Why pet parents trust us">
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

/** Home: three service cards, each opening its block on the Services page. */
export function ServicesOverview() {
  return (
    <section className={section}>
      <div className={wrap}>
        <SectionHeading eyebrow="Our Services" title="Dog care in Los Angeles, three ways">
          Dog boarding, dog day care and dog walking from our La Brea Avenue location.
        </SectionHeading>
        <ul className="mt-14 grid gap-7 md:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.id}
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
                <Link to="/services" hash={s.id} className={`${textLink} mt-6`}>
                  Learn more about {s.title.toLowerCase()}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link to="/services" className={btn.dark}>
            View all services
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Services page: one full block per service. */
export function ServiceDetails() {
  return (
    <div>
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={cn(section, i % 2 === 1 && "border-y border-border bg-card")}>
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
            <img
              src={s.image}
              alt={s.alt}
              width={1400}
              height={1050}
              {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              className={cn(
                "aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift",
                i % 2 === 1 && "lg:order-2",
              )}
            />
            <div>
              <Eyebrow>Service {i + 1} of {services.length}</Eyebrow>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">{s.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{s.description}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{s.details}</p>
              <p className="mt-6 rounded-2xl border border-dashed border-input bg-background/60 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                Pricing, hours and what's included for {s.title.toLowerCase()} haven't been published
                yet — please ask when you get in touch.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/contact" search={{ service: s.title }} className={btn.accent}>
                  Inquire about {s.title.toLowerCase()}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <a href={business.phoneHref} className={btn.outline}>
                  <Phone aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function Suites() {
  return (
    <section className={section}>
      <div className={wrap}>
        <p className="max-w-2xl rounded-2xl border border-dashed border-terracotta-deep/50 bg-terracotta-soft px-5 py-4 text-sm leading-relaxed text-foreground">
          <strong className="font-semibold">Not yet available:</strong> suite names, details and prices
          haven't been provided by Pelu2 Dog Club. The cards below are placeholders, not real
          offers. For current options and rates, call or send an inquiry.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {suites.map((s) => (
            <li
              key={s.name}
              className="flex flex-col rounded-3xl border border-dashed border-input bg-card p-8 shadow-soft"
            >
              <div><PlaceholderTag>Placeholder</PlaceholderTag></div>
              <h2 className="mt-6 text-3xl">{s.name}</h2>
              <p className="mt-2 font-serif text-2xl italic text-muted-foreground">{s.price}</p>
              <p className="mt-6 flex-1 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
                Suite details to be provided by the business.
              </p>
              <Link to="/contact" search={{ service: "Dog Boarding" }} className={`${textLink} mt-6`}>
                Ask about availability
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RatingCard() {
  return (
    <div className="flex w-full max-w-md flex-col items-center rounded-3xl border border-border bg-card px-8 py-8 text-center shadow-soft">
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
  );
}

/** Home: rating only, linking to the Reviews page. */
export function ReviewsSummary() {
  return (
    <section className={section}>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <Eyebrow>Reviews</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Client Love</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Pelu2 Dog Club holds a {business.rating}-star rating. Individual customer reviews will
            be shown here once verified ones are provided.
          </p>
          <Link to="/reviews" className={`${btn.outline} mt-7`}>
            Go to reviews
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="flex justify-center lg:justify-end">
          <RatingCard />
        </div>
      </div>
    </section>
  );
}

/** Reviews page: rating plus genuine reviews, or marked empty slots. */
export function Reviews() {
  const empty = Math.max(0, testimonialSlots - testimonials.length);
  return (
    <section className={section}>
      <div className={wrap}>
        <div className="flex justify-center">
          <RatingCard />
        </div>
        {testimonials.length === 0 ? (
          <p className="mx-auto mt-10 max-w-xl text-center leading-relaxed text-muted-foreground">
            No customer reviews are published on this site yet. Only genuine, verified reviews
            will be added — the spaces below are reserved for them.
          </p>
        ) : null}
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
              <p className="flex-1 font-serif text-xl italic leading-snug text-muted-foreground">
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
    <section className={`${section} border-y border-border bg-card`}>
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
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className={section}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <div>
          <h2 className="text-4xl leading-tight sm:text-5xl">Still have a question?</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Call us or send a message and we'll help.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={business.phoneHref} className={btn.outline}>
              <Phone aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <Link to="/contact" className={btn.dark}>
              Contact us
            </Link>
          </div>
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

/** About page: verified introduction, plus honest "not provided yet" blocks. */
export function About() {
  const pending = [
    { title: "Our team", text: "Team details haven't been provided by the business yet." },
    { title: "Our facilities", text: "Facility details haven't been provided by the business yet." },
  ];
  return (
    <>
      <section className={section}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <p className="mt-5 font-serif text-2xl leading-snug sm:text-3xl">{intro}</p>
            <h2 className="mt-12 text-3xl">What we offer</h2>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    hash={s.id}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-terracotta-deep"
                  >
                    <span className="font-serif text-2xl">{s.title}</span>
                    <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="text-3xl">Visit or call</h2>
            <address className="mt-6 space-y-5 not-italic">
              <a href={business.directionsHref} target="_blank" rel="noreferrer" className="group flex items-start gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-terracotta-deep" aria-hidden="true" />
                <span className="leading-relaxed">
                  {business.street},<br />
                  {business.city}, {business.region} {business.postalCode},<br />
                  {business.country}
                  <span className="mt-1 block text-sm font-semibold text-terracotta-deep underline-offset-4 group-hover:underline">
                    Get directions
                  </span>
                </span>
              </a>
              <a href={business.phoneHref} className="group flex items-center gap-4">
                <Phone className="size-5 shrink-0 text-terracotta-deep" aria-hidden="true" />
                <span className="group-hover:text-terracotta-deep">{business.phoneDisplay}</span>
              </a>
            </address>
            <p className="mt-6 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
              Opening hours aren't published yet — please call before visiting.
            </p>
          </aside>
        </div>
      </section>
      <section className={`${section} border-t border-border bg-card`}>
        <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
          {pending.map((p) => (
            <div key={p.title} className="rounded-3xl border border-dashed border-input bg-background/60 p-8">
              <PlaceholderTag>Awaiting details from the business</PlaceholderTag>
              <h2 className="mt-6 text-3xl">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
