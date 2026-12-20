import type { Review } from "@/lib/site";
export function ReviewQuote({
  review,
  size = "md",
}: {
  review: Review;
  size?: "lg" | "md";
}) {
  return (
    <figure>
      <blockquote
        className={
          size === "lg" ? "font-heading text-xl md:text-2xl" : "text-lg"
        }
      >
        “{review.quote}”
      </blockquote>
      <figcaption className="mt-4 text-sm">
        {[review.reviewer, review.source, review.location, review.date].filter(Boolean).join(" · ")}
      </figcaption>
    </figure>
  );
}
