import { createFileRoute } from "@tanstack/react-router";
import { Suites } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/suites-pricing")({
  head: () => ({
    meta: [
      { title: "Suites & Pricing | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "Suite options and pricing for dog boarding at Pelu2 Dog Club in Los Angeles. Call +1 323-433-4105 for current rates." },
      { property: "og:title", content: "Suites & Pricing | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "Suite options and pricing for dog boarding at Pelu2 Dog Club in Los Angeles. Call +1 323-433-4105 for current rates." },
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
      <PageHeader eyebrow="Suites & Pricing" title="Suites and rates">
        Accommodation options and prices will be listed here once Pelu2 Dog Club confirms them.
      </PageHeader>
      <Suites />
      <CtaBand title="Want current rates?" text="Call us or send an inquiry and we'll share today's options and pricing." />
    </>
  );
}
