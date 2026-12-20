import Link from "next/link";
import { Hero, poster } from "@/components/home/hero";
import { CtaBand } from "@/components/site/cta-band";
import { FaqList } from "@/components/site/faq-list";
import { OfferCard } from "@/components/site/offer-card";
import { LaunchBonus } from "@/components/offer/launch-bonus";
import { Photo } from "@/components/site/photo";
import { RatingSummary } from "@/components/reviews/rating-summary";
import { FeaturedReview, ReviewCard } from "@/components/reviews/review-card";
import { ReviewRail } from "@/components/reviews/review-rail";
import { ReviewQuote } from "@/components/site/review-quote";
import { Section } from "@/components/site/section";
import { ValueStack } from "@/components/site/value-stack";
import { pageMetadata } from "@/lib/seo";
import { gearPolicy, offers, payment, reviews, water } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Turks & Caicos Bonefishing on North Caicos — Great Bone Fishing",
  absoluteTitle: true,
  description: "Stay on Bottle Creek for four nights, learn the flats with Darrel, then fish by kayak. Compare lodge trips and guided days from Providenciales.",
  image: poster,
  path: "/",
});

const steps = [
  "The first ferry leaves Leeward at 7:30am Monday–Saturday (8:00am Sunday; holidays differ). We meet you at Sandy Point.",
  "Day one is guided with Darrel: the flats, the tides, the safe routes.",
  "Experienced flats anglers can then fish by kayak when the tide is right. Rental is included for the stay.",
  "Need more guiding? Add guided days.",
];

const questions = [
  { q: "What does a trip cost with tax?", a: `The Bottle Creek Flats Trip is $1,400 per angler for two sharing. A guided day is $784 per boat, or $392 each for two. Both include 12% TCI tax. A fishing licence is $15 a day. ${payment.cancellation}` },
  { q: "How do I get there from Provo?", a: "Take the ferry from Leeward to Sandy Point, where we meet you. It’s $70 round trip, no reservation needed. The first ferry leaves at 7:30am Monday–Saturday (8:00am Sunday; holidays differ). Check times before booking flights." },
  { q: "Can I come if I’ve never caught a bonefish?", a: "Start with a guided day. Darrel can help you spot fish and work on your cast. Kayak fishing on your own is for experienced anglers after a guided day." },
  { q: "Is fishing gear included?", a: gearPolicy },
  { q: "When is the best time to see tailing bonefish?", a: "Winter: “The best time for tailing fish. Daytime temperatures in the 70s, night time in the 60s.”" },
];

const trip = offers.find((offer) => offer.featured)!;
const review = (name: string) => reviews.find((item) => item.reviewer === name)!;
const link = "inline-flex min-h-11 items-center font-medium underline underline-offset-4";
const split = "grid items-center gap-8 md:grid-cols-2 lg:gap-16";

export default function Home() {
  return (
    <div className="lg:text-lg [&_h2]:text-balance">
      <Hero />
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
        <h2>How the Flats Trip works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step} className="flex gap-4 lg:flex-col">
              <span aria-hidden className="font-heading text-4xl">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </Section>
      <Section ground="paper">
        <h2>Trips and prices, tax included</h2>
        <p className="mt-4 max-w-[48ch]">Prices are in US dollars. 12% Turks &amp; Caicos tax is shown. Fishing licence $15 a day.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr_1fr] lg:[&>:nth-child(2)]:order-first">
          {[trip, ...offers.filter((offer) => !offer.featured)].map((offer) => (
            <OfferCard key={offer.id} offer={offer} bonus={offer.featured && <LaunchBonus />} />
          ))}
          <div className="mt-6 max-w-prose lg:col-start-2 lg:[&_li]:grid-cols-1 lg:[&_li_span]:col-auto">
            <h3>What’s included in the Bottle Creek Flats Trip</h3>
            <ValueStack items={trip.includes} />
          </div>
        </div>
      </Section>
      <Section>
        <div className={split}>
          <Photo src="/images/gallery/typical-flat-in-better.jpg" width={1400} height={1050} alt="Shallow North Caicos fishing flat" className="aspect-3/2 w-full object-cover" />
          <div className="grid justify-items-start gap-4">
            <h2>Water nobody else is fishing</h2>
            <p>Hard-bottom flats you can wade, minutes from the lodge. Average bonefish 4–5 lb; double figures are possible.</p>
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
            <p>Our primary guide has guided these waters for decades. He’ll put you on fish and fix your cast while he’s at it.</p>
            <ReviewQuote review={review("wheresmatt")} />
            <ReviewQuote review={review("rtailshie")} />
            <Link className={link} href="/fishing/guided-day/">What a guided day looks like</Link>
          </div>
          <Photo src="/images/gallery/darel-bonefishing-on-the-flats.jpg" width={2000} height={1500} alt="Darrel bonefishing on the flats" className="aspect-4/5 w-full object-cover" />
        </div>
      </Section>
      <Section>
        <h2>Wake up on the water</h2>
        <p className="mt-4 max-w-[48ch]">One- and two-bedroom units with air conditioning, a full kitchen and a deck over the creek. Kayaks launch from the property.</p>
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
        <h2>Quick answers</h2>
        <div className="mt-8 max-w-[48ch]">
          <div className="[@media(scripting:none)]:hidden"><FaqList items={questions} /></div>
          <noscript>
            {questions.map(({ q, a }) => <details key={q}><summary className="py-4">{q}</summary>{a}</details>)}
          </noscript>
        </div>
      </Section>
      <CtaBand heading="Tell us your dates. We’ll come back with the tide windows." lead="Let us know how many anglers are coming and whether you’re staying on Provo or Bottle Creek." />
    </div>
  );
}
