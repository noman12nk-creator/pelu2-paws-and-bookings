import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "Pelu2 Dog Club is a dog care business at 1427 S La Brea Ave, Los Angeles, offering dog boarding, day care and walking." },
      { property: "og:title", content: "About Us | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "Pelu2 Dog Club is a dog care business at 1427 S La Brea Ave, Los Angeles, offering dog boarding, day care and walking." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pelu2-paws-and-bookings.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://pelu2-paws-and-bookings.lovable.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="About Pelu2 Dog Club">
        Dog care on South La Brea Avenue, Los Angeles.
      </PageHeader>
      <About />
      <CtaBand />
    </>
  );
}
