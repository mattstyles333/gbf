import { site } from "@/lib/site";
export function RatingLine() {
  return (
    <a
      href={site.tripAdvisorUrl}
      className="inline-flex min-h-6 underline underline-offset-4"
    >
      ★ {site.rating.value} · {site.rating.count} Tripadvisor reviews
    </a>
  );
}
