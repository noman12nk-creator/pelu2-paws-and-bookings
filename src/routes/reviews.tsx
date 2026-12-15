import { createFileRoute } from "@tanstack/react-router";
import { Reviews } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "Pelu2 Dog Club in Los Angeles holds a 5.0-star rating. Genuine customer reviews are shown here as they are verified." },
      { property: "og:title", content: "Reviews | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "Pelu2 Dog Club in Los Angeles holds a 5.0-star rating. Genuine customer reviews are shown here as they are verified." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pelu2-paws-and-bookings.lovable.app/reviews" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://pelu2-paws-and-bookings.lovable.app/reviews" }],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <PageHeader eyebrow="Reviews" title="Client Love">
        Only genuine, verified customer reviews appear on this page.
      </PageHeader>
      <Reviews />
      <CtaBand />
    </>
  );
}
