import Image from "next/image";
import { guestReviews, tripAdvisorSummary, tripAdvisorUrl } from "../../content";

const reasons = [
  {
    title: "A guide who finds the fish",
    body: "Darrel grew up on Bottle Creek. After decades guiding here, he spots fish at a distance and talks you through the cast.",
    quotes: [
      ["wheresmatt", "spotting bonefish 100' away and instructing us exactly when and where to cast"],
      ["rtailshie", "He took his time to work with us on our casting"],
    ],
    photo: "darel-bonefishing-on-the-flats",
    alt: "Darrel holding a bonefish on the flats",
  },
  {
    title: "Flats nobody else is fishing",
    body: "Wade the hard-bottom flats of Bottle Creek or fish East Bay and the South Cays on a moving tide. Fishing pressure on North Caicos is light. You can fish with no other angler in sight.",
    quotes: [["WanderlustRG", "Lots of places to look for fish and incredible scenery"]],
    photo: "typical-flat-in-better",
    alt: "Shallow water stretching to the mangroves on North Caicos",
  },
  {
    title: "Fish that are worth the trip",
    body: "Double figures are possible.",
    quotes: [
      ["Cullen H", "Hooked 6 and caught five"],
      ["rickt505", "Bonefish are abundant and the size is way above average"],
    ],
    photo: "double-figure-bonefish",
    alt: "A wading angler holding a large bonefish above the water",
  },
];

const source = (name: string) => guestReviews.find((r) => r.reviewer === name)!.source;

export default function WhyCatch() {
  return (
    <section className="py-16 sm:py-20" style={{ background: "var(--card-bg)" }}>
      <div className="section-container">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">Why guests catch fish with us</h2>
        <ol className="divide-y divide-ocean-900/10 border-y border-ocean-900/10">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="grid items-center gap-6 py-8 lg:grid-cols-2 lg:gap-12 lg:py-12">
              <div>
                <h3 className="flex gap-3 text-xl sm:text-2xl font-bold mb-3">
                  <span aria-hidden className="text-ocean-600">0{index + 1}</span>
                  {reason.title}
                </h3>
                <p className="text-slate-600 mb-4">{reason.body}</p>
                <div className="space-y-3">
                  {reason.quotes.map(([name, quote]) => (
                    <blockquote key={name} className="text-slate-600">
                      “{quote}” <cite className="whitespace-nowrap text-sm not-italic text-slate-600">{name}, {source(name)}</cite>
                    </blockquote>
                  ))}
                </div>
              </div>
              <div className={`relative aspect-[4/3] overflow-hidden rounded-xl ${index % 2 ? "lg:order-first" : ""}`}>
                <Image
                  src={`/images/gallery/${reason.photo}.jpg`}
                  alt={reason.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </li>
          ))}
        </ol>
        <a href={tripAdvisorUrl} className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
          Read all {tripAdvisorSummary.reviewCount} reviews on Tripadvisor
        </a>
      </div>
    </section>
  );
}
