import { createFileRoute } from "@tanstack/react-router";
import { Booking } from "@/components/site/Booking";
import { Process } from "@/components/site/Sections";
import { PageHeader } from "@/components/site/shared";
import { serviceNames } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  // ?service=Dog+Boarding pre-selects the service in the inquiry form.
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = search["service"];
    return typeof service === "string" && (serviceNames as readonly string[]).includes(service)
      ? { service }
      : {};
  },
  head: () => ({
    meta: [
      { title: "Contact & Booking | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "Call +1 323-433-4105, get directions to 1427 S La Brea Ave, Los Angeles, or send Pelu2 Dog Club a booking inquiry." },
      { property: "og:title", content: "Contact & Booking | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "Call +1 323-433-4105, get directions to 1427 S La Brea Ave, Los Angeles, or send Pelu2 Dog Club a booking inquiry." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pelu2-paws-and-bookings.lovable.app/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://pelu2-paws-and-bookings.lovable.app/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { service } = Route.useSearch();
  return (
    <>
      <PageHeader eyebrow="Contact & Booking" title="Get in touch or request a stay">
        Call us, find us on La Brea Avenue, or send a booking inquiry below.
      </PageHeader>
      <Booking key={service ?? "none"} defaultService={service ?? ""} />
      <Process />
    </>
  );
}
