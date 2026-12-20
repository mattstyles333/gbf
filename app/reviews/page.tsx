import { JsonLd } from "@/components/site/json-ld";
import { RatingLine } from "@/components/site/rating-line";
import { ReviewQuote } from "@/components/site/review-quote";
import { Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { pageMetadata } from "@/lib/seo";
import { site, reviews } from "@/lib/site";

const image = "/images/gallery/sightfishing-for-bonefish.jpg";
export const metadata = pageMetadata({
  title: "Guest Reviews — Bonefishing in Turks & Caicos",
  description:
    "Read guest reviews of bonefishing with Darrel on North Caicos, from Google and Tripadvisor.",
  path: "/reviews/",
  image,
});

const reviewsSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: `${site.baseUrl}/reviews/`,
  image: site.baseUrl + image,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bottle Creek",
    addressLocality: "North Caicos",
    addressCountry: "TC",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
    bestRating: "5",
    worstRating: "1",
  },
  review: reviews.map((review) => ({
    "@type": "Review",
    author: { "@type": "Person", name: review.reviewer },
    reviewBody: review.quote,
    reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    publisher: { "@type": "Organization", name: review.source },
  })),
};

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={reviewsSchema} />
      <Section>
        <h1>Guest reviews</h1>
        <div className="mt-6 text-xl md:text-2xl [&_a]:min-h-11 [&_a]:items-center">
          <RatingLine />
        </div>
        <div className="mt-12 max-w-3xl">
          <ReviewQuote review={reviews[0]} size="lg" />
        </div>
      </Section>
      <Section ground="paper">
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {reviews.slice(1).map((review) => (
            <ReviewQuote key={review.reviewer} review={review} />
          ))}
          <a
            href={site.tripAdvisorUrl}
            className="inline-flex min-h-11 items-center self-center justify-self-start underline underline-offset-4 hover:no-underline"
          >
            Read all {site.rating.count} on Tripadvisor
          </a>
        </div>
      </Section>
      <CtaBand
        heading="Fish the North Caicos flats"
        lead="Tell us when you’re coming. We’ll check the tides before you book."
      />
    </>
  );
}
