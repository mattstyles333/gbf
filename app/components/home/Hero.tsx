import Image from "next/image";
import Link from "next/link";
import { guestReviews, siteConfig, tripAdvisorSummary } from "../../content";
import { dayEstimate, ferry, guidedDay } from "../../trip";

const quotes = [
  { reviewer: "Cullen H", text: "Darrel put me all over fish." },
  { reviewer: "wheresmatt", text: "a ‘bonefish whisperer’" },
];
const source = (name: string) => guestReviews.find((r) => r.reviewer === name)!.source;
const quietLink = "inline-flex min-h-11 items-center underline underline-offset-4 text-white hover:text-sand-200";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/gallery/fishing-along-the-mangroves.jpg"
          alt="Bonefishing along the mangroves of North Caicos"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-ocean-950/70 sm:bg-transparent sm:bg-gradient-to-r sm:from-ocean-950/90 sm:via-ocean-950/70 sm:to-ocean-950/10" />
      <div className="relative z-10 section-container w-full py-6 sm:py-20">
        <div className="max-w-2xl text-white">
          <p className="text-ocean-200 text-sm font-semibold mb-2">
            Guided bonefishing day trips from Providenciales
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-3 sm:mb-5 leading-tight">
            The local guide who puts you on bonefish.
          </h1>
          <p className="text-ocean-100 text-base sm:text-xl leading-normal sm:leading-relaxed mb-3 sm:mb-6">
            Darrel grew up on Bottle Creek and has guided these flats for decades. Two anglers a boat,
            hard-bottom flats and creeks with no other anglers in sight, and a guide who spots the fish
            and tells you when to cast.
          </p>
          <p className="font-semibold leading-snug mb-3">
            Ferry at {ferry.first.split("am")[0]} from Leeward. Fishing at 8. Back on Provo by about 5.
          </p>
          <p className="text-xl sm:text-2xl font-bold leading-snug">
            ${guidedDay.allInUsd} a boat for two, tax included (${guidedDay.eachForTwoUsd} each).
          </p>
          <p className="mt-1 text-sm text-ocean-100 leading-snug">
            About ${dayEstimate(2).totalUsd} for two all in, with ferry and licences. Sundays the first ferry is {ferry.sunday}.
          </p>
          <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Link href="/book/?trip=day" className="btn-primary text-lg px-8 py-3 shrink-0">
              Check my dates
            </Link>
            <p className="text-sm leading-snug">
              Tell us your Provo dates and we&apos;ll pick your best tide day. Nothing to pay now.
            </p>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            <p>
              <Link href="/reviews/" className={`${quietLink} !min-h-6`}>
                ★ {tripAdvisorSummary.rating} · {tripAdvisorSummary.reviewCount} Tripadvisor reviews
              </Link>
            </p>
            {quotes.map((quote) => (
              <blockquote key={quote.reviewer}>
                “{quote.text}” <cite className="not-italic text-ocean-200">{quote.reviewer}, {source(quote.reviewer)}</cite>
              </blockquote>
            ))}
            <p className="pt-1">If we call off your trip for weather, your deposit comes back.</p>
          </div>
          <div className="mt-1 flex flex-wrap gap-x-6 text-sm">
            <Link href="/lodge/" className={quietLink}>Staying longer? Stay on the water →</Link>
            <a href={`tel:${siteConfig.phoneUSA.replace(/[^0-9+]/g, "")}`} className={quietLink}>
              Call {siteConfig.phoneUSA}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
