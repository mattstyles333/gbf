import Link from "next/link";
import { costs, dayEstimate, ferry, gearPolicy, guidedDay } from "../../trip";

const steps = [
  {
    time: ferry.first.split(" ")[0],
    text: `Ferry from ${ferry.from}, Monday to Saturday (${ferry.sunday} Sunday; holidays differ). No reservation needed.`,
  },
  {
    time: `About ${ferry.crossingMinutes} minutes`,
    text: `We meet you at the ${ferry.to} ferry terminal on North Caicos and take you to the boat.`,
  },
  { time: guidedDay.hours, text: "Wade and pole the flats from a classic flats skiff with your guide." },
  { time: ferry.return, text: "Ferry back to Providenciales." },
];

export default function YourDay() {
  const estimate = dayEstimate(2);
  const lines = [
    [`Guided boat, $${guidedDay.priceUsd} + ${costs.taxPercent}% TCI tax`, estimate.guideUsd],
    [`Ferry, 2 × $${costs.ferryRoundTripUsd} round trip`, estimate.ferryUsd],
    [`Fishing licences, 2 × $${costs.licencePerDayUsd}`, estimate.licencesUsd],
  ] as const;

  return (
    <section className="py-16 sm:py-20" style={{ background: "var(--background)" }}>
      <div className="section-container grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Your day from Providenciales</h2>
          <ol className="divide-y divide-ocean-900/10 border-y border-ocean-900/10">
            {steps.map((step) => (
              <li key={step.time} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <span className="font-semibold text-ocean-700">{step.time}</span>
                <span className="text-slate-600">{step.text}</span>
              </li>
            ))}
          </ol>
          <Link href="/providenciales-bonefishing/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-ocean-700 hover:underline">
            Bonefishing from Providenciales &rarr;
          </Link>
        </div>
        <div className="card p-6 sm:p-8">
          <h3 className="text-2xl font-bold mb-4">What two people pay</h3>
          <dl className="divide-y divide-ocean-900/10">
            {lines.map(([label, usd]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="text-slate-600">{label}</dt>
                <dd className="font-semibold">${usd}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-3 text-xl font-bold">
              <dt>Total for two</dt>
              <dd className="whitespace-nowrap">About ${estimate.totalUsd}</dd>
            </div>
          </dl>
          <p className="text-sm text-slate-600 mb-3">
            Not included: fly gear hire, taxis and card fees ({costs.electronicFeePercent}% if you pay by card, PayPal or Venmo).
          </p>
          <p className="text-sm text-slate-600 mb-6">{gearPolicy}</p>
          <Link href="/book/?trip=day" className="btn-primary">Check my dates</Link>
        </div>
      </div>
    </section>
  );
}
