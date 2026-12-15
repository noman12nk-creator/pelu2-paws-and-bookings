import { createFileRoute } from "@tanstack/react-router";
import { Suites } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/suites-pricing")({
  head: () => ({
    meta: [
      { title: "Boarding Options & Rates | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "Ask Pelu2 Dog Club about boarding options, availability and current rates in Los Angeles." },
      { property: "og:title", content: "Boarding Options & Rates | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "Ask Pelu2 Dog Club about boarding options, availability and current rates in Los Angeles." },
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
      <PageHeader eyebrow="Boarding Information" title="Boarding options & rates">
        Ask the team about available boarding arrangements, what is included and current pricing. Details are confirmed directly so you know what to expect before booking.
      </PageHeader>
      <Suites />
      <CtaBand title="Planning a stay?" text="Tell us your dates and what your dog needs. The team will follow up with current availability and pricing." />
    </>
  );
}
