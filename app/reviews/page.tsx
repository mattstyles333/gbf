import { JsonLd } from "@/components/site/json-ld";
import { RatingSummary } from "@/components/reviews/rating-summary";
import { FeaturedReview, ReviewCard } from "@/components/reviews/review-card";
import { Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { pageMetadata } from "@/lib/seo";
import { site, reviews } from "@/lib/site";

const image = "/images/gallery/sightfishing-for-bonefish.jpg";
export const metadata = pageMetadata({
  title: "Guest Reviews — Bonefishing in Turks & Caicos",
  description:
    "Read what guests say on Google and Tripadvisor about fishing with Darrel, a Bottle Creek local who has guided the North Caicos flats for decades.",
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
        <div className="grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="grid gap-6">
            <h1>Guest reviews</h1>
            <RatingSummary />
          </div>
          <FeaturedReview review={reviews[0]} />
        </div>
      </Section>
      <Section ground="paper">
        <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {reviews.map((review, index) => (
            <ReviewCard key={review.reviewer} review={review} label={`Review ${index + 1} of ${reviews.length}`} />
          ))}
        </div>
        <a href={site.tripAdvisorUrl} className="mt-8 inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline">
          Read all {site.rating.count} on Tripadvisor
        </a>
      </Section>
      <CtaBand
        heading="Fish the North Caicos flats"
        lead="Tell us when you’re coming. We’ll check the tides before you book."
      />
    </>
  );
}
