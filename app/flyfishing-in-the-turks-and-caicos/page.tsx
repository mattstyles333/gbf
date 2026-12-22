import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import JsonLd from "../components/JsonLd";
import { breadcrumbList, faqPageJsonLd } from "../schema";
import { siteConfig } from "../content";
import { costs, ferry, gearPolicy, guidedDay, lodgeTrip } from "../trip";

const path = "/flyfishing-in-the-turks-and-caicos/";
const image = "/images/gallery/tailing-bonefish.jpg";

const title = "Fly Fishing in Turks & Caicos: Day Trips, When & Cost";
const description = `Guided fly fishing for bonefish on North Caicos, a day trip from Providenciales: $${guidedDay.allInUsd} per boat for up to two with tax. Where, when and flies.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    type: "website",
    siteName: siteConfig.name,
    images: [{ url: image, alt: "A bonefish tailing in shallow water" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  { question: "Do I need to wade?", answer: "No. Cast from the skiff, or wade ankle- to calf-deep water over firm sand." },
  {
    question: "What should I wear on my feet?",
    answer: "Light sandals and neoprene socks protect against patches of shell and coral.",
  },
  { question: "Can I hire fly gear?", answer: gearPolicy },
  { question: "How much is a fishing licence?", answer: `A fishing licence costs $${costs.licencePerDayUsd} per day.` },
];

const linkClass = "inline-flex min-h-11 items-center font-semibold text-ocean-700 hover:underline";

export default function FlyFishingPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbList([{ name: "Home", path: "/" }, { name: "Fly Fishing in Turks & Caicos", path }])} />
      <PageHero title="Fly fishing in Turks & Caicos" subtitle="Sight-fishing for bonefish on the flats of North Caicos." />

      <section className="py-12 sm:py-16">
        <div className="section-container grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-lg leading-relaxed">
              Sight-fish for bonefish on the clear, hard-bottom flats of Bottle Creek, North Caicos, as a day trip from
              Providenciales or from our lodge.{" "}
              <strong>
                A guided day costs ${guidedDay.allInUsd} per boat for up to {guidedDay.anglersPerBoat} anglers
              </strong>
              , including {costs.taxPercent}% TCI tax. Winter is the best time for tailing fish.
            </p>
            <Link href="/book/?trip=day" className="btn-primary mt-6">
              Check my dates
            </Link>
          </div>
          <div className="relative h-72 overflow-hidden rounded-xl sm:h-96">
            <Image
              src={image}
              alt="A bonefish tailing in shallow water"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ background: "var(--card-bg)" }}>
        <div className="section-container max-w-4xl space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Where should I base a fly fishing trip?</h2>
            <p className="text-slate-600">
              <strong className="text-slate-900">Providenciales.</strong> Take the ferry from Leeward to {ferry.to} for a
              day on North Caicos. The round trip costs ${costs.ferryRoundTripUsd} per person.
            </p>
            <p className="text-slate-600">
              <strong className="text-slate-900">North Caicos.</strong> Stay on Bottle Creek, with flats minutes from the
              lodge. Several inlets feed them, so you can follow moving water from one area to another.
            </p>
            <p className="text-slate-600">
              <strong className="text-slate-900">Middle and South Caicos.</strong> The ferry route and prices on
              this page are for Bottle Creek on North Caicos only.
            </p>
            <div className="flex flex-wrap gap-x-6">
              <Link href="/providenciales-bonefishing/" className={linkClass}>Day trip from Provo</Link>
              <Link href="/travel/" className={linkClass}>Ferry and transfers</Link>
              <Link href="/where-to-bonefish-turks-caicos/" className={linkClass}>Where to bonefish</Link>
              <Link href="/fishing/bottle-creek/" className={linkClass}>Bottle Creek flats</Link>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-bold">When can I spot tailing bonefish?</h2>
            <p className="text-slate-600">
              Winter is the best time for tailing fish, and the falling tide is often the most visual. Send your dates and
              we’ll match them to the tides before you book.
            </p>
            <div className="flex flex-wrap gap-x-6">
              <Link href="/learn/seasons/" className={linkClass}>Fishing seasons</Link>
              <Link href="/fishing/tides/" className={linkClass}>Tide stages</Link>
            </div>
          </div>

          <div className="grid items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-10">
            <Image
              src="/images/gbf/Crazy-Charlie.jpg"
              alt="A pink Crazy Charlie fly"
              width={640}
              height={480}
              className="w-full rounded-xl"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">What tackle and flies do I need?</h2>
              <p className="text-slate-600">{gearPolicy}</p>
              <div className="flex flex-wrap gap-x-6">
                <Link href="/learn/tackle-and-gear/" className={linkClass}>Rods, lines and leaders</Link>
                <Link href="/learn/bonefish-flies/" className={linkClass}>Bonefish fly patterns</Link>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Should I fish with a guide or by kayak?</h2>
            <p className="text-slate-600">
              Start with a guide to learn the flats, tides and safe routes. Experienced anglers can then launch a kayak from
              the lodge when conditions suit.
            </p>
            <div className="flex flex-wrap gap-x-6">
              <Link href="/fishing/" className={linkClass}>Guided fishing</Link>
              <Link href="/fishing/guided-day/" className={linkClass}>A guided day, hour by hour</Link>
              <Link href="/diy/" className={linkClass}>Kayak access</Link>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-3xl font-bold">What does fly fishing cost on North Caicos?</h2>
            <dl className="divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-4">
                <dt className="text-lg font-semibold">Guided day: ${guidedDay.allInUsd} per boat</dt>
                <dd className="text-slate-600">
                  ${guidedDay.priceUsd} plus {costs.taxPercent}% TCI tax, up to {guidedDay.anglersPerBoat} anglers. Not
                  included: fishing licence ${costs.licencePerDayUsd}/day; ferry ${costs.ferryRoundTripUsd} round trip from
                  Providenciales; {costs.electronicFeePercent}% fee if you pay the balance by card, PayPal or Venmo.
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-lg font-semibold">
                  Lodge trip, 4 nights with 1 guided day: ${lodgeTrip.allInUsd.toLocaleString("en-US")} per angler
                </dt>
                <dd className="text-slate-600">
                  ${lodgeTrip.priceUsd.toLocaleString("en-US")} plus {costs.taxPercent}% TCI tax, 2 sharing. Not included:
                  fishing licence ${costs.licencePerDayUsd}/day; extra guided days; {costs.electronicFeePercent}% fee on
                  card, PayPal or Venmo payments.
                </dd>
              </div>
            </dl>
            <Link href="/rates/" className={linkClass}>Trip rates and inclusions &rarr;</Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="section-container max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold">Fly fishing questions</h2>
          <div className="space-y-6">
            {faqs.map((item) => (
              <div key={item.question}>
                <h3 className="mb-2 text-xl font-bold">{item.question}</h3>
                <p className="text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
          <Link href="/book/?trip=day" className="btn-primary mt-10">
            Check my dates
          </Link>
        </div>
      </section>
    </>
  );
}
