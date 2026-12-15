import { createFileRoute } from "@tanstack/react-router";
import { Faq } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "Answers to common questions about Pelu2 Dog Club: services, location, how to book, pricing and hours." },
      { property: "og:title", content: "FAQ | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "Answers to common questions about Pelu2 Dog Club: services, location, how to book, pricing and hours." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pelu2-paws-and-bookings.lovable.app/faq" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://pelu2-paws-and-bookings.lovable.app/faq" }],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="FAQ" title="Questions, answered">
        The essentials about our services, location and how to book.
      </PageHeader>
      <Faq />
      <CtaBand />
    </>
  );
}
