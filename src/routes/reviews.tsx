import { createFileRoute } from "@tanstack/react-router";
import { Reviews } from "@/components/site/Sections";
import { CtaBand, PageHeader } from "@/components/site/shared";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Feedback | Pelu2 Dog Club Los Angeles" },
      { name: "description", content: "See the publicly listed rating context for Pelu2 Dog Club in Los Angeles. Individual customer reviews are not reproduced on this website." },
      { property: "og:title", content: "Customer Feedback | Pelu2 Dog Club Los Angeles" },
      { property: "og:description", content: "See the publicly listed rating context for Pelu2 Dog Club in Los Angeles. Individual customer reviews are not reproduced on this website." },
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
      <PageHeader eyebrow="Customer Feedback" title="Customer feedback">
        We only publish genuine, verified customer reviews. Individual reviews are not reproduced on this website yet.
      </PageHeader>
      <Reviews />
      <CtaBand />
    </>
  );
}
