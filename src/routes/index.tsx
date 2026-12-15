import { createFileRoute } from "@tanstack/react-router";
import { Booking } from "@/components/site/Booking";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Faq, Hero, Process, Reviews, Services, Suites, Trust } from "@/components/site/Sections";
import { business } from "@/lib/site-content";

const title = "Pelu2 Dog Club | Dog Boarding, Day Care & Walking in Los Angeles";
const description =
  "Pelu2 Dog Club offers dog boarding, dog day care and dog walking at 1427 S La Brea Ave, Los Angeles, CA. Call +1 323-433-4105 or send a booking inquiry.";

// Verified details only: no hours, prices or ratings markup.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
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
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Suites />
        <Reviews />
        <Process />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
