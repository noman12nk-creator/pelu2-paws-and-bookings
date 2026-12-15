import { createFileRoute } from "@tanstack/react-router";
import { Faq, Hero, Intro, Process, ReviewsSummary, ServicesOverview, Trust } from "@/components/site/Sections";
import { CtaBand } from "@/components/site/shared";
import { business, siteUrl } from "@/lib/site-content";

const title = "Pelu2 Dog Club | Dog Boarding, Day Care & Walking in Los Angeles";
const description =
  "Pelu2 Dog Club offers dog boarding, dog day care and dog walking at 1427 S La Brea Ave, Los Angeles, CA. Call +1 323-433-4105 or send a booking inquiry.";

// Verified details only: no hours, prices or ratings markup.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  url: `${siteUrl}/`,
  telephone: "+1-323-433-4105",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    addressLocality: business.city,
    addressRegion: business.region,
    postalCode: business.postalCode,
    addressCountry: "US",
  },
  makesOffer: ["Dog Boarding", "Dog Day Care", "Dog Walking"].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, areaServed: "Los Angeles, CA" },
  })),
};

// No og:image here: the hero is a bundled asset (relative URL), so hosting supplies the preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesOverview />
      <Trust />
      <Process />
      <ReviewsSummary />
      <Faq />
      <CtaBand />
    </>
  );
}
