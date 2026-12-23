import Link from "next/link";
import { ferry, guidedDay } from "../../trip";
import GuidedDayCost from "../GuidedDayCost";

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
        <div className="card p-6 sm:p-8 lg:self-center">
          <h3 className="text-2xl font-bold mb-4">What it costs</h3>
          <GuidedDayCost />
        </div>
      </div>
    </section>
  );
}
