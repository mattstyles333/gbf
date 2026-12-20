import Link from "next/link";
import { Hero, poster } from "@/components/home/hero";
import { CtaBand } from "@/components/site/cta-band";
import { FaqList } from "@/components/site/faq-list";
import { OfferCard } from "@/components/site/offer-card";
import { DayBonus } from "@/components/home/day-bonus";
import { JsonLd } from "@/components/site/json-ld";
import { localBusinessSchema, touristTripSchema } from "@/lib/schema";
import { Photo } from "@/components/site/photo";
import { RatingSummary } from "@/components/reviews/rating-summary";
import { FeaturedReview, ReviewCard } from "@/components/reviews/review-card";
import { ReviewRail } from "@/components/reviews/review-rail";
import { ReviewQuote } from "@/components/site/review-quote";
import { Section } from "@/components/site/section";
import { ValueStack } from "@/components/site/value-stack";
import { pageMetadata } from "@/lib/seo";
import { addOns, ferry, fishingHours, gearPolicy, lodge, offers, payment, reviews, site, water } from "@/lib/site";

const trip = offers.find(offer => offer.id === "day")!;
const schema = touristTripSchema(trip);
const itinerary = [ferry.from, `${ferry.to}, North Caicos`, "North Caicos flats", ferry.from];

export const metadata = pageMetadata({
  title: "Turks & Caicos Bonefishing: Guided Day Trips from Providenciales",
  absoluteTitle: true,
  description: `Fish the North Caicos flats on a guided day trip from Providenciales. $${trip.allInUsd} per boat, ${trip.perAnglerNote} with tax. Check dates and ferry times.`,
  image: poster,
  path: "/",
});

const departure = `The first ferry leaves Leeward at ${ferry.first} (${ferry.sunday} Sunday; holidays differ).`;
const steps = [
  departure,
  `We meet you at the ${ferry.to} ferry terminal and take you to the skiff.`,
  `Wade and pole the flats with Darrel or another local guide. A typical day runs from ${fishingHours}.`,
  `Catch the ${ferry.return} ferry back to Providenciales in time for dinner.`,
];

const questions = [
  { q: "Can you go bonefishing on a day trip from Providenciales?", a: `Yes. We meet you at the ${ferry.to} ferry terminal on North Caicos. A typical guided day runs from ${fishingHours}. Send your Provo dates and we’ll suggest a day based on tides and conditions.` },
  { q: "How much does a bonefishing guide cost in Turks and Caicos?", a: `Our guided day is $${trip.priceUsd} ${trip.priceUnit} plus ${addOns.taxPercent}% TCI tax. That’s $${trip.allInUsd} with tax, or ${trip.perAnglerNote}. ${trip.exclusions}` },
  { q: "What time is the ferry to North Caicos?", a: `${departure} The crossing takes about ${ferry.crossingMinutes} minutes. Return at ${ferry.return}. It’s $${ferry.roundTripUsd} round trip, no reservation needed.` },
  { q: "What should I bring on a bonefishing day?", a: gearPolicy },
  { q: "What if the weather is bad?", a: payment.cancellation },
];

const review = (name: string) => reviews.find((item) => item.reviewer === name)!;
const link = "inline-flex min-h-11 items-center font-medium underline underline-offset-4";
const split = "grid items-center gap-8 md:grid-cols-2 lg:gap-16";

const reasons = [
  {
    title: "A guide who finds the fish",
    body: "Darrel grew up on Bottle Creek. After decades guiding here, he spots fish at a distance and talks you through the cast.",
    quotes: [
      ["wheresmatt", "spotting bonefish 100' away and instructing us exactly when and where to cast"],
      ["rtailshie", "He took his time to work with us on our casting"],
    ],
    photo: "darel-bonefishing-on-the-flats", alt: "Darrel holding a bonefish on the flats",
  },
  {
    title: "Flats nobody else is fishing",
    body: "Wade the hard-bottom flats of Bottle Creek or fish East Bay and the South Cays on a moving tide. Fishing pressure on North Caicos is light. You can fish with no other angler in sight.",
    quotes: [["WanderlustRG", "Lots of places to look for fish and incredible scenery"]],
    photo: "typical-flat-in-better", alt: "Shallow water stretching to the mangroves on North Caicos",
  },
  {
    title: "Fish that are worth the trip",
    body: "Bonefish here average 4–5 lb. Double figures are possible.",
    quotes: [
      ["Cullen H", "Hooked 6 and caught five"],
      ["rickt505", "Bonefish are abundant and the size is way above average"],
    ],
    photo: "double-figure-bonefish", alt: "A wading angler holding a large bonefish above the water",
  },
];

export default function Home() {
  return (
    <div className="lg:text-lg [&_h2]:text-balance">
      <Hero />
      {schema && <JsonLd data={{
        ...schema,
        provider: localBusinessSchema(),
        itinerary: {
          "@type": "ItemList",
          itemListElement: itinerary.map((name, index) => ({
            "@type": "ListItem", position: index + 1, item: { "@type": "Place", name },
          })),
        },
        offers: {
          ...schema.offers,
          price: trip.priceUsd,
          description: `${trip.priceUnit} plus ${addOns.taxPercent}% TCI tax ($${trip.allInUsd} with tax).`,
        },
      }} />}
      <Section ground="paper">
        <h2>Why guests catch fish with us</h2>
        <ol className="mt-8 divide-y border-y">
          {reasons.map(({ title, body, quotes, photo, alt }, index) => (
            <li key={title} className={`${split} py-8 lg:py-12`}>
              <div className="grid gap-4">
                <h3 className="flex gap-4 text-2xl">
                  <span aria-hidden className="text-muted-foreground">0{index + 1}</span>{title}
                </h3>
                <p>{body}</p>
                {quotes.map(([name, quote]) => (
                  <blockquote key={name} className="text-base">
                    “{quote}” <cite className="whitespace-nowrap text-sm text-muted-foreground not-italic">{name}, {review(name).source}</cite>
                  </blockquote>
                ))}
              </div>
              <div className={index % 2 ? "md:order-first" : undefined}>
                <Photo src={`/images/gallery/${photo}.jpg`} alt={alt} width={800} height={600}
                  sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              </div>
            </li>
          ))}
        </ol>
        <a className={`${link} mt-4`} href={site.tripAdvisorUrl}>Read all {site.rating.count} reviews on Tripadvisor</a>
      </Section>
      <Section>
        <div className="mb-12 grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="grid gap-6">
            <h2>What anglers say about fishing on North Caicos</h2>
            <RatingSummary />
          </div>
          <div role="group" aria-label={`Review 1 of ${reviews.length}`}>
            <FeaturedReview review={review("Cullen H")} />
          </div>
        </div>
        <ReviewRail link={<Link className={link} href="/reviews/">Read all reviews</Link>}>
          {reviews.filter(item => item.reviewer !== "Cullen H").map((item, index) => (
            <ReviewCard key={item.reviewer} review={item} rail label={`Review ${index + 2} of ${reviews.length}`} />
          ))}
        </ReviewRail>
      </Section>
      <Section ground="ocean">
        <h2>How your day works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step} className="flex gap-4 lg:flex-col">
              <span aria-hidden className="font-heading text-4xl">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <Link className={`${link} mt-6`} href="/providenciales-bonefishing/">Plan your day trip from Providenciales →</Link>
      </Section>
      <Section ground="paper">
        <h2>How much does a guided day cost?</h2>
        <p className="mt-4 max-w-[48ch]">Prices in US dollars include {addOns.taxPercent}% TCI tax. A fishing licence costs ${addOns.licencePerDayUsd} a day.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr_1fr] lg:[&>:nth-child(2)]:order-first">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer.proposed ? { ...offer, name: `Proposed: ${offer.name}` } : offer} bonus={offer.id === "day" && <DayBonus />} />
          ))}
        </div>
        <div className="mt-12 max-w-prose">
          <h3>Planning your guided day</h3>
          <ValueStack items={trip.includes} />
        </div>
      </Section>
      <Section>
        <div className={split}>
          <Photo src="/images/gallery/typical-flat-in-better.jpg" width={1400} height={1050} alt="Shallow North Caicos fishing flat" className="aspect-3/2 w-full object-cover" />
          <div className="grid justify-items-start gap-4">
            <h2>Water nobody else is fishing</h2>
            <ul className="grid gap-3">
              {water.map((area) => <li key={area.slug}><strong>{area.name}:</strong> {area.description}</li>)}
            </ul>
            <Link className={link} href="/fishing/">See where we fish</Link>
          </div>
        </div>
      </Section>
      <Section ground="paper">
        <div className={split}>
          <div className="grid justify-items-start gap-6">
            <h2>Darrel grew up on Bottle Creek</h2>
            <p>Darrel has guided these waters for decades. He can help you spot bonefish and work on your cast.</p>
            <ReviewQuote review={review("wheresmatt")} />
            <ReviewQuote review={review("rtailshie")} />
            <Link className={link} href="/fishing/guided-day/">What a guided day looks like</Link>
          </div>
          <Photo src="/images/gallery/darel-bonefishing-on-the-flats.jpg" width={2000} height={1500} alt="Darrel bonefishing on the flats" className="aspect-4/5 w-full object-cover" />
        </div>
      </Section>
      <Section>
        <h2>Stay on the water</h2>
        <p className="mt-4 max-w-[48ch]">{lodge.description} Kayaks launch from the property.</p>
        <div className="mt-8 mb-4 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 [&_img]:size-full [&_img]:object-cover">
          <Photo src="/images/gbf/Balcony.jpg" width={640} height={427} className="col-span-2 md:row-span-2" alt="Lodge deck overlooking Bottle Creek" />
          <Photo src="/images/gbf/Lodge-Bedroom-1.jpg" width={6629} height={4417} alt="Bedroom at the Bottle Creek lodge" />
          <Photo src="/images/gbf/Double-Room.jpg" width={640} height={419} alt="Double room at the lodge" />
        </div>
        <Link className={link} href="/lodge/">See the lodge</Link>
      </Section>
      <Section ground="paper">
        <div className="grid max-w-[48ch] gap-6">
          <h2>If the weather or the tides don’t cooperate</h2>
          <p>If your dates have poor tides, we’ll tell you before you pay a deposit.</p>
          <p>{payment.cancellation}</p>
          <p>Two anglers per boat, never more.</p>
        </div>
      </Section>
      <Section>
        <h2>Questions about day trips from Provo</h2>
        <div className="mt-8 max-w-[48ch]">
          <div className="[@media(scripting:none)]:hidden"><FaqList items={questions} /></div>
          <noscript>
            {questions.map(({ q, a }) => <details key={q}><summary className="py-4">{q}</summary>{a}</details>)}
          </noscript>
        </div>
      </Section>
      <CtaBand heading="When are you on Providenciales?" lead="Tell us your dates and how many anglers are coming. We’ll suggest a day based on tides and conditions." />
    </div>
  );
}
