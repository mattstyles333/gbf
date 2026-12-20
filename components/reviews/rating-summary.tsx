import { site } from "@/lib/site";
import { Tripadvisor } from "./glyphs";

export function RatingSummary() {
  const { value, count } = site.rating;
  return (
    <div>
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="font-heading text-6xl leading-none font-semibold">{value}</span>
        <svg role="img" aria-label={`Rated ${value} out of 5`} width="120" height="24" viewBox="0 0 120 24">
          {[0, 1, 2, 3, 4].map((index) => (
            <svg key={index} x={24 * index} width="24" height="24">
              <path fill="currentColor" className="text-border" d="M12 1 15.4 8 23 9 17.5 14.5 19 22 12 18.5 5 22 6.5 14.5 1 9 8.6 8Z" />
              <svg width={24 * Math.min(1, Math.max(0, value - index))} height="24" overflow="hidden">
                <path fill="currentColor" d="M12 1 15.4 8 23 9 17.5 14.5 19 22 12 18.5 5 22 6.5 14.5 1 9 8.6 8Z" />
              </svg>
            </svg>
          ))}
        </svg>
      </div>
      <a href={site.tripAdvisorUrl} className="inline-flex min-h-11 items-center gap-2 text-base underline underline-offset-4 hover:no-underline">
        <Tripadvisor /> {count} reviews on Tripadvisor
      </a>
    </div>
  );
}
