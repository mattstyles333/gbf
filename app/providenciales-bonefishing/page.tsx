import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "../components/PageHero";
import JsonLd from "../components/JsonLd";
import { breadcrumbList, dayTripSchema, faqPageJsonLd } from "../schema";
import { siteConfig } from "../content";
import { cancellationPolicy, costs, dayEstimate, ferry, gearPolicy, guidedDay, lodgeTrip } from "../trip";

const path = "/providenciales-bonefishing/";
const image = "/images/gallery/typical-flat-in-better.jpg";
const estimate = dayEstimate(2);
const departures = `${ferry.first} (${ferry.sunday} Sunday; holidays differ)`;

const title = "Bonefishing Day Trip from Providenciales | North Caicos";
const description = `Ferry from Providenciales to a guided bonefishing day on North Caicos: $${guidedDay.allInUsd} per boat for up to two with tax, about $${estimate.totalUsd} with ferry and licences.`;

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
    images: [{ url: image, alt: "Shallow water on the Bottle Creek flats" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "Can you go bonefishing on a day trip from Providenciales?",
    answer: `Yes. We meet you at the ${ferry.to} ferry terminal on North Caicos and take you to the boat. Fishing ends around 2pm, in time for the ${ferry.return} ferry back.`,
  },
  {
    question: "How much does a guided bonefishing day cost?",
    answer: `$${guidedDay.priceUsd} per boat for up to ${guidedDay.anglersPerBoat} anglers. With ${costs.taxPercent}% TCI tax that is $${guidedDay.allInUsd}, or $${guidedDay.eachForTwoUsd} each for two.`,
  },
  {
    question: "What time is the ferry to North Caicos?",
    answer: `The first ferry leaves ${ferry.from} at ${departures}. You don’t need a reservation.`,
  },
  {
    question: "What should I bring on a bonefishing day?",
    answer: `Bring light footwear for wading, a hat, sunscreen and polarised sunglasses. ${gearPolicy}`,
  },
  { question: "What if the weather is bad?", answer: cancellationPolicy },
];

const timeline = [
  ["Grace Bay", `Allow about ${ferry.driveMinutes} minutes to drive to Leeward.`],
  ["7:30am", `Take the first ferry, Monday to Saturday. The crossing takes about ${ferry.crossingMinutes} minutes.`],
  [ferry.to, "We meet you at the ferry terminal and take you to the boat."],
  ["8am–2pm", "Wade the flats or cast from the skiff."],
  [ferry.return, "Take the ferry back to Providenciales."],
];

const costRows = [
  [`Guided day for two, with ${costs.taxPercent}% TCI tax`, estimate.guideUsd],
  [`Round-trip ferry, $${costs.ferryRoundTripUsd} × 2`, estimate.ferryUsd],
  [`Fishing licences, $${costs.licencePerDayUsd} × 2`, estimate.licencesUsd],
] as const;

const linkClass = "inline-flex min-h-11 items-center font-semibold text-ocean-700 hover:underline";

export default function ProvidencialesBonefishingPage() {
  return (
    <>
      <JsonLd data={dayTripSchema} />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={breadcrumbList([{ name: "Home", path: "/" }, { name: "Bonefishing from Providenciales", path }])} />
      <PageHero title="Bonefishing from Providenciales" subtitle="A guided day on the North Caicos flats, ferry out and back." />

      <section className="py-12 sm:py-16">
        <div className="section-container grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-lg leading-relaxed">
              Take the ferry from Providenciales to North Caicos and fish with a guide from {guidedDay.hours}.{" "}
              <strong>
                ${guidedDay.allInUsd} per boat for up to {guidedDay.anglersPerBoat} anglers
              </strong>
              , tax included (${guidedDay.priceUsd} plus {costs.taxPercent}% TCI tax). With ferry and licences, budget
              about ${estimate.totalUsd} for two.
            </p>
            <p className="mt-4 text-slate-600">
              First ferry: {departures}. We meet you at the {ferry.to} ferry terminal. {gearPolicy}
            </p>
            <Link href="/book/?trip=day" className="btn-primary mt-6">
              Check my dates
            </Link>
          </div>
          <div className="relative h-72 overflow-hidden rounded-xl sm:h-96">
            <Image
              src={image}
              alt="Shallow water on the Bottle Creek flats"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ background: "var(--card-bg)" }}>
        <div className="section-container grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold">How does the day run?</h2>
            <ol className="divide-y divide-slate-200">
              {timeline.map(([time, text]) => (
                <li key={time} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <strong>{time}</strong>
                  <span className="text-slate-600">{text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-slate-600">
              Sunday starts later, with the {ferry.sunday} ferry. Holiday times differ, so check before you book flights.
            </p>
            <Link href="/travel/" className={linkClass}>
              Ferry times and transfers &rarr;
            </Link>
          </div>
          <div>
            <h2 className="mb-6 text-3xl font-bold">What does it cost for two?</h2>
            <table className="w-full text-left tabular-nums">
              <caption className="sr-only">Estimated cost in US dollars for two anglers</caption>
              <tbody>
                {costRows.map(([label, amount]) => (
                  <tr key={label} className="border-b border-slate-200">
                    <th scope="row" className="py-4 pr-4 font-normal">{label}</th>
                    <td className="text-right">${amount}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="text-xl font-semibold">
                  <th scope="row" className="py-4 pr-4">Estimate for two</th>
                  <td className="text-right">${estimate.totalUsd}</td>
                </tr>
              </tfoot>
            </table>
            <p className="text-slate-600">
              Before fly gear hire (${costs.flyGearUsd} + tax), taxis and the {costs.electronicFeePercent}% fee if you pay
              the balance by card, PayPal or Venmo.
            </p>
            <Link href="/rates/" className={linkClass}>
              All trip rates &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="section-container max-w-4xl">
          <h2 className="mb-4 text-3xl font-bold">Why fish North Caicos from Provo?</h2>
          <p className="text-lg text-slate-600">
            Bottle Creek has clear, shallow water, firm ground for wading and little fishing pressure. One flat can still be
            draining while another fills, so your guide can follow the moving water.
          </p>
          <p className="mt-4 text-slate-600">
            Staying longer? The lodge trip is 4 nights with 1 guided day: ${lodgeTrip.priceUsd.toLocaleString("en-US")} per
            angler, 2 sharing, plus {costs.taxPercent}% TCI tax (${lodgeTrip.allInUsd.toLocaleString("en-US")}).
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6">
            <Link href="/fishing/" className={linkClass}>Fish with a local guide</Link>
            <Link href="/fishing/guided-day/" className={linkClass}>What to expect on a guided day</Link>
            <Link href="/lodge/" className={linkClass}>The Bottle Creek lodge</Link>
            <Link href="/flyfishing-in-the-turks-and-caicos/" className={linkClass}>Fly fishing in Turks &amp; Caicos</Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ background: "var(--card-bg)" }}>
        <div className="section-container max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold">Questions before you book</h2>
          <div className="space-y-6">
            {faqs.map((item) => (
              <div key={item.question}>
                <h3 className="mb-2 text-xl font-bold">{item.question}</h3>
                <p className="text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 mb-4 text-lg">When are you on Providenciales? Send your dates and we’ll match them to the tides.</p>
          <Link href="/book/?trip=day" className="btn-primary">
            Check my dates
          </Link>
        </div>
      </section>
    </>
  );
}
