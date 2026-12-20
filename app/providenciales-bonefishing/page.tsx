import Link from "next/link";
import { AnswerBox } from "@/components/site/answer-box";
import { DayCtaBand } from "@/components/provo/day-cta-band";
import { DayEstimate } from "@/components/site/offer-card";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { Photo } from "@/components/site/photo";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema, touristTripSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { addOns, dayAllInForTwo as estimate, ferry, fishingHours, gearPolicy, offers, payment } from "@/lib/site";

const path = "/providenciales-bonefishing/";
const image = "/images/gallery/typical-flat-in-better.jpg";
const day = offers.find(({ id }) => id === "day")!;
const departures = `${ferry.first} (${ferry.sunday} Sunday; holidays differ)`;

export const metadata = pageMetadata({
  path,
  image,
  absoluteTitle: true,
  title: "Bonefishing from Providenciales: Guided Day Trip to North Caicos",
  description: `Take the ferry from Providenciales to fish North Caicos. Guided day: $${day.allInUsd} for two with tax. Estimate $${estimate} with ferry and licences, before card fees.`,
});

const questions = [
  {
    q: "Can you go bonefishing on a day trip from Providenciales?",
    a: `Yes. We meet you at the ${ferry.to} ferry terminal and take you to the boat. Fishing ends around 2pm, in time for the ${ferry.return} ferry.`,
  },
  {
    q: "How much does a bonefishing guide cost in Turks and Caicos?",
    a: `Our guided day costs $${day.priceUsd} per boat for up to two anglers. With 12% tax that’s $${day.allInUsd}, or ${day.perAnglerNote}.`,
  },
  {
    q: "What time is the ferry to North Caicos?",
    a: `The first ferry leaves Leeward at ${departures}. You don’t need a reservation.`,
  },
  { q: "What should I bring on a bonefishing day?", a: `Bring light footwear for wading. ${gearPolicy}` },
  { q: "What if the weather is bad?", a: payment.cancellation },
];

export default function Provo() {
  return (
    <>
      <JsonLd data={touristTripSchema(day)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Bonefishing from Providenciales", path }])} />
      <Section>
        <h1 className="max-w-[22ch] text-balance">Bonefishing from Providenciales</h1>
        <div className="my-6">
          <AnswerBox>
            <p className="mb-2"><strong>${day.allInUsd} per boat</strong> · {day.perAnglerNote}, tax included.</p>
            <DayEstimate />
            <p className="mt-4">
              From Grace Bay: {ferry.driveMinutes} minutes to Leeward, a {ferry.crossingMinutes}-minute ferry.
              Fish {fishingHours}, then take the {ferry.return} ferry back.
            </p>
            <p className="mt-2 text-base">First ferry: {departures}. We meet you at the {ferry.to} ferry terminal. Tackle is included.</p>
          </AnswerBox>
        </div>
        <Button asChild><Link href={day.cta.href}>Check my dates</Link></Button>
        <Photo src={image} alt="Shallow water on the Bottle Creek flats" width={1200} height={600}
          priority className="mt-8 aspect-[4/3] w-full object-cover md:aspect-[2/1]" />
      </Section>
      <Section ground="ocean">
        <div className="grid gap-8 lg:grid-cols-2">
          <h2>Your day, hour by hour</h2>
          <div className="space-y-6">
            <ol className="divide-y divide-current/30 text-lg">
              {[
                ["Grace Bay", "Allow about 10 minutes to drive to Leeward."],
                ["7:30am", "Take the first ferry Monday to Saturday. The crossing takes about 30 minutes."],
                [ferry.to, "We meet you and take you to the boat."],
                ["8am–2pm", "Wade the flats or cast from the skiff. We finish around 2pm."],
                [ferry.return, "Take the ferry back to Providenciales."],
              ].map(([time, text]) => (
                <li key={time} className="grid gap-2 py-4 sm:grid-cols-[9rem_1fr]">
                  <strong>{time}</strong>{text}
                </li>
              ))}
            </ol>
            <p>Sunday starts later with the {ferry.sunday} ferry. Holiday times differ.</p>
            <Link className="inline-flex min-h-11 items-center underline" href="/travel/">Ferry times and transfers →</Link>
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <h2>What it costs for two</h2>
          <div className="space-y-4">
            <table className="w-full text-left tabular-nums">
              <caption className="pb-4 text-left">Estimate using published prices in USD</caption>
              <tbody>
                {[
                  ["Guided day including tax", `$${day.allInUsd}`],
                  ["Round-trip ferry", `$${ferry.roundTripUsd} × 2`],
                  ["Fishing licences", `$${addOns.licencePerDayUsd} × 2`],
                ].map(([label, amount]) => (
                  <tr key={label} className="border-y">
                    <th scope="row" className="py-4 font-normal">{label}</th>
                    <td className="text-right">{amount}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr className="text-xl font-semibold">
                <th scope="row" className="py-4">Estimate for two</th>
                <td className="text-right">${estimate}</td>
              </tr></tfoot>
            </table>
            <p>Before any {payment.electronicFeePercent}% card, PayPal or Venmo fee. {gearPolicy}</p>
          </div>
        </div>
      </Section>
      <Section ground="paper">
        <div className="max-w-prose space-y-6">
          <h2>Why North Caicos, not the Provo flats?</h2>
          <p className="text-lg">Bottle Creek has clear, shallow water, firm ground for wading and little fishing pressure.
            Several ocean inlets feed the flats. One flat can still be draining while another fills.
            Your guide can follow the moving water instead of waiting for the tide to turn.</p>
          <Link href="/fishing/" className="inline-flex min-h-11 items-center underline">Fish with a local guide →</Link>
        </div>
      </Section>
      <Section>
        <div className="max-w-3xl space-y-6">
          <h2>What should I know before booking?</h2>
          <FaqList items={questions} />
        </div>
      </Section>
      <DayCtaBand heading="When are you on Provo?" lead="Tell us your dates and we’ll help match your fishing day to the tides and conditions." />
    </>
  );
}
