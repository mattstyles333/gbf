import Link from "next/link";
import { AnswerBox } from "@/components/site/answer-box";
import {
  catalog,
  day,
  extras,
  questions,
  trip,
  usd,
} from "@/components/rates/data";
import { DayCtaBand } from "@/components/provo/day-cta-band";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { DayEstimate, OfferCard } from "@/components/site/offer-card";
import { LaunchBonus } from "@/components/offer/launch-bonus";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { ValueStack } from "@/components/site/value-stack";
import { pageMetadata } from "@/lib/seo";
import { addOns, ferry, fishingHours, offers, payment } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/rates/",
  absoluteTitle: true,
  title: "Turks & Caicos Bonefishing Prices: Guided Day $700 a Boat",
  description: `A guided day on North Caicos costs ${usd(day.allInUsd)} for two with tax. Compare boat and lodge prices, ferry fares, licences, fly gear hire and payment options.`,
});

const week = offers.find(({ id }) => id === "flats-week")!;
const comparison = [
  day,
  {
    ...trip,
    summary: "Stay on the water. Experienced flats anglers can fish from the lodge by kayak after the guided day. Kayak rental is included. You can also add guided days.",
  },
  { ...week, name: `Proposed: ${week.name}` },
];

export default function RatesPage() {
  return (
    <>
      <JsonLd data={catalog} />
      <PageHeader
        title="Trips and rates"
        lead={`Guided day: ${usd(day.allInUsd)} per boat · ${day.perAnglerNote}, tax included.`}
      />
      <Section ground="paper">
        <h2 className="mb-4">How much does a bonefishing guide cost in Turks and Caicos?</h2>
        <div className="mb-8">
          <AnswerBox>
            <DayEstimate />
            <p className="mt-4">
              From Grace Bay: {ferry.driveMinutes} minutes to Leeward, a {ferry.crossingMinutes}-minute ferry.
              Fish {fishingHours}, then take the {ferry.return} ferry back.
            </p>
            <p className="mt-2 text-base">First ferry: {ferry.first} ({ferry.sunday} Sunday; holidays differ). Tackle is included.</p>
          </AnswerBox>
        </div>
        <div className="relative grid gap-6 lg:grid-cols-[1fr_1.3fr_1fr]">
          {comparison.map((offer) => (
            <div
              key={offer.id}
              className={`relative lg:grid lg:row-span-7 lg:grid-rows-subgrid ${offer.id === "flats-trip" ? "lg:order-first" : ""}`}
            >
              <span id={offer.id} className="absolute top-0 scroll-mt-24" />
              <span
                id={
                  offer.id === "day"
                    ? "guided"
                    : offer.id === "flats-trip"
                      ? "lodge-packages"
                      : undefined
                }
                className="absolute top-0 scroll-mt-24"
              />
              <OfferCard offer={offer} bonus={offer.id === "flats-trip" && <LaunchBonus />} />
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[44ch]">
          <Link className="inline-flex min-h-11 items-center underline" href="/providenciales-bonefishing/">
            See the day trip estimate with ferry and licences →
          </Link>
        </p>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <h2>What’s included in the {trip.name}?</h2>
          <div className="max-w-[44ch] lg:col-span-2">
            <ValueStack items={trip.includes.filter(item => !item.proposed)} />
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="max-w-[44ch]">
            <h2>Add-ons</h2>
            <p className="mt-4">Kayak access: {addOns.kayakAccess}</p>
            <p className="mt-4">
              Prices in US dollars, rounded to the nearest dollar.
            </p>
          </div>
          <table className="w-full text-right tabular-nums lg:col-span-2">
            <thead>
              <tr className="border-b">
                <th scope="col" className="pb-4 text-left">
                  Extra
                </th>
                <th scope="col" className="px-3 pb-4">
                  Before tax
                </th>
                <th scope="col" className="pb-4">
                  Tax or total
                </th>
              </tr>
            </thead>
            <tbody>
              {extras.map(({ name, price, total, unit, id }) => (
                <tr key={name} id={id} className="scroll-mt-24 border-b">
                  <th scope="row" className="py-4 text-left font-medium">
                    {name}
                    {unit && (
                      <span className="block text-sm font-normal text-muted-foreground">
                        {unit}
                      </span>
                    )}
                  </th>
                  <td className="px-3">{usd(price)}</td>
                  <td className="font-semibold">
                    {total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section ground="paper">
        <div className="grid gap-8 lg:grid-cols-3">
          <h2>How payment works</h2>
          <ol className="grid max-w-[44ch] list-decimal gap-6 pl-6 text-lg lg:col-span-2">
            <li>
              <Link
                href={payment.depositPath}
                className="inline-flex min-h-11 items-center underline"
              >
                Pay a {usd(payment.depositUsd)} deposit
              </Link>{" "}
              by {payment.depositMethods.join(" or ")} to confirm your trip.
              <p>{payment.cancellation}</p>
            </li>
            <li>
              Pay the balance. {payment.balance} Venmo, card and PayPal add{" "}
              {payment.electronicFeePercent}%. Our Venmo is {payment.venmo}.
            </li>
          </ol>
        </div>
      </Section>
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <h2>If plans change</h2>
          <div className="grid max-w-[44ch] gap-4 text-lg lg:col-span-2">
            <p>
              If your dates have poor tides, we’ll tell you before you pay a
              deposit.
            </p>
            <p>{payment.cancellation}</p>
          </div>
        </div>
      </Section>
      <Section ground="paper">
        <div className="grid gap-8 lg:grid-cols-3">
          <h2>Questions about rates</h2>
          <div className="max-w-[44ch] lg:col-span-2">
            <FaqList items={questions} />
          </div>
        </div>
      </Section>
      <DayCtaBand
        heading="When would you like to fish?"
        lead="Tell us your dates and how many anglers are coming. We’ll check the tides before you book."
      />
    </>
  );
}
