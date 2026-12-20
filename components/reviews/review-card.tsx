import type { Review } from "@/lib/site";
import { Google, Tripadvisor } from "./glyphs";

function Attribution({ review }: { review: Review }) {
  const { reviewer, source, location, date } = review;
  const Glyph = source === "Google" ? Google : Tripadvisor;
  return (
    <div className="flex items-start gap-3 text-sm leading-normal">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-muted font-semibold text-muted-foreground">
        {reviewer.split(" ").map(part => part[0]).join("").toUpperCase()}
      </span>
      <div>
        <div className="flex flex-wrap items-center gap-x-3">
          <strong className="text-base font-semibold">{reviewer}</strong>
          <span className="inline-flex items-center gap-1 leading-6 text-muted-foreground"><Glyph />{source}</span>
        </div>
        <p className="text-muted-foreground">{location && `${location} · `}<span className="whitespace-nowrap">{date}</span></p>
      </div>
    </div>
  );
}

function Quote({ review }: { review: Review }) {
  const [before, after] = review.quote.split(review.highlight);
  return <blockquote>“{before}<strong className="font-semibold text-foreground">{review.highlight}</strong>{after}”</blockquote>;
}

export function FeaturedReview({ review }: { review: Review }) {
  return (
    <figure className="grid gap-6 [&_blockquote]:font-heading [&_blockquote]:font-[500] [&_blockquote]:text-xl [&_blockquote]:leading-snug lg:[&_blockquote]:text-2xl">
      <Quote review={review} />
      <figcaption><Attribution review={review} /></figcaption>
    </figure>
  );
}

export function ReviewCard({ review, rail = false, label }: { review: Review; rail?: boolean; label: string }) {
  return (
    <div role="group" aria-label={label} className={`grid gap-4 rounded-xl border bg-card p-6 text-base text-card-foreground ${rail ? "row-span-3 grid-rows-subgrid snap-start" : "break-inside-avoid"}`}>
      {rail ? (
        <h3 className="text-xl leading-tight">{review.highlight}</h3>
      ) : (
        <p aria-hidden="true" className="font-heading text-xl leading-tight font-medium">“{review.highlight}”</p>
      )}
      <div className="text-pretty text-muted-foreground"><Quote review={review} /></div>
      <div className="self-end pt-2"><Attribution review={review} /></div>
    </div>
  );
}
