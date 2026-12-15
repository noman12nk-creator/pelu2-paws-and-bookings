import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetails } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Dog Boarding, Day Care & Walking Services | Pelu2 Dog Club" },
      { name: "description", content: "Details on dog boarding, dog day care and dog walking at Pelu2 Dog Club, 1427 S La Brea Ave, Los Angeles." },
      { property: "og:title", content: "Dog Boarding, Day Care & Walking Services | Pelu2 Dog Club" },
      { property: "og:description", content: "Details on dog boarding, dog day care and dog walking at Pelu2 Dog Club, 1427 S La Brea Ave, Los Angeles." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pelu2-paws-and-bookings.lovable.app/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://pelu2-paws-and-bookings.lovable.app/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Dog boarding, day care and walking in Los Angeles">
        Three services from our La Brea Avenue location. Choose one to send an inquiry about it.
      </PageHeader>
      <ServiceDetails />
      <CtaBand />
    </>
  );
}
