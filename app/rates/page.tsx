import Link from "next/link";
import {
  catalog,
  day,
  extras,
  questions,
  trip,
  usd,
} from "@/components/rates/data";
import { CtaBand } from "@/components/site/cta-band";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { OfferCard } from "@/components/site/offer-card";
import { LaunchBonus } from "@/components/offer/launch-bonus";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { ValueStack } from "@/components/site/value-stack";
import { pageMetadata } from "@/lib/seo";
import { addOns, offers, payment } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/rates/",
  title: "Turks & Caicos Bonefishing Trips & Rates",
  description: `Compare North Caicos bonefishing trips: ${usd(day.allInUsd)} per boat for a guided day or ${usd(trip.allInUsd)} per angler sharing for the lodge package, including tax.`,
});

const comparison = ["flats-trip", "day", "flats-week"].map(
  (id) => offers.find((offer) => offer.id === id)!,
);

export default function RatesPage() {
  return (
    <>
      <JsonLd data={catalog} />
      <PageHeader
        title="Trips and rates"
        lead="See what each trip covers and what you’ll pay with 12% Turks & Caicos tax. No surprises at the dock."
      />
      <Section ground="paper">
        <h2 className="sr-only">Compare bonefishing trips</h2>
        <div className="relative grid gap-6 lg:grid-cols-[1fr_1.3fr_1fr]">
          {comparison.map((offer) => (
            <div
              key={offer.id}
              className={`relative lg:contents ${offer.id === "day" ? "lg:[&>*]:order-first" : ""}`}
            >
              <span id={offer.id} className="absolute top-0 scroll-mt-24" />
              <span
                id={
                  offer.id === "day"
                    ? "guided"
                    : offer.featured
                      ? "lodge-packages"
                      : undefined
                }
                className="absolute top-0 scroll-mt-24"
              />
              <OfferCard offer={offer} bonus={offer.featured && <LaunchBonus />} />
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[44ch]">
          {day.includes[0].line} {day.includes[1].line}
        </p>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <h2>What’s included in the {trip.name}?</h2>
          <div className="max-w-[44ch] lg:col-span-2">
            <ValueStack items={trip.includes} />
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
                  With {addOns.taxPercent}% tax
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
                    {total === null ? "—" : usd(total)}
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
      <CtaBand
        heading="When would you like to fish?"
        lead="Tell us your dates and how many anglers are coming. We’ll check the tides before you book."
      />
    </>
  );
}
