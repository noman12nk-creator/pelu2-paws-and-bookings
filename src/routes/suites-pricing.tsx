import { createFileRoute } from "@tanstack/react-router";
import { Suites } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/suites-pricing")({
  head: () => ({
    meta: [
      { title: "Pricing & Availability | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "Request current pricing and availability for dog day care, overnight boarding and dog walking at Pelu2 Dog Club in Los Angeles." },
      { property: "og:title", content: "Pricing & Availability | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "Request current pricing and availability for dog day care, overnight boarding and dog walking at Pelu2 Dog Club in Los Angeles." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pelu2-paws-and-bookings.lovable.app/suites-pricing" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://pelu2-paws-and-bookings.lovable.app/suites-pricing" }],
  }),
  component: SuitesPricingPage,
});

function SuitesPricingPage() {
  return (
    <>
      <PageHeader eyebrow="Pricing & Availability" title="Pricing for the care you need">
        Explore pricing inquiries for day care, overnight boarding and dog walking. The team confirms current rates and availability directly so you know what to expect before booking.
      </PageHeader>
      <Suites />
      <CtaBand title="Need a current quote?" text="Tell us which service you need and when. The team will follow up with current availability and pricing." />
    </>
  );
}
