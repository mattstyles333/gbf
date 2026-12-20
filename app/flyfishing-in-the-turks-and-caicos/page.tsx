import { Guide, Note } from "@/components/fishing/guide";
import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { offers, addOns, ferry, payment } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const image = "/images/gallery/tailing-bonefish.jpg";
const day = offers.find((offer) => offer.id === "day")!;
const trip = offers.find((offer) => offer.id === "flats-trip")!;
export const metadata = pageMetadata({
  title: "Fly Fishing in Turks & Caicos: Where, When & What It Costs",
  description:
    "Compare fishing from Providenciales with staying on Bottle Creek. Plan around tailing bonefish, tides, tackle and the cost of a guided day.",
  path: "/flyfishing-in-the-turks-and-caicos/",
  image,
});

export default function FlyFishing() {
  return (
    <Guide
      title="Fly fishing in Turks & Caicos"
      image={image}
      alt="A bonefish tailing in shallow water"
      answer={`Sight-fish for bonefish on the clear, hard-bottom flats of Bottle Creek. Fly into Providenciales, take the ferry to North Caicos, and we meet you at Sandy Point. Winter is the best time for tailing fish. A guided day costs $${day.allInUsd} per boat for up to two anglers, including tax.`}
      faq={[
        {
          q: "Do I need to wade?",
          a: "No. Cast from the skiff or wade ankle- to calf-deep water over firm sand.",
        },
        {
          q: "What should I wear on my feet?",
          a: "Light sandals and neoprene socks protect against patches of shell and coral.",
        },
        {
          q: "How big are the bonefish?",
          a: "Bonefish average 4–5 lb. Double figures are possible.",
        },
        {
          q: "Can I hire fly gear?",
          a: `All tackle and equipment included. Fly gear hire $${addOns.flyGearUsd} + tax.`,
        },
        {
          q: "How much is a fishing licence?",
          a: `A fishing licence costs $${addOns.licencePerDayUsd} per day.`,
        },
      ]}
    >
      <Note
        title="Where should I base a fly fishing trip?"
        links={[
          ["Where to bonefish", "/where-to-bonefish-turks-caicos/"],
          ["Bottle Creek flats", "/fishing/bottle-creek/"],
        ]}
      >
        <p>
          <strong>North Caicos.</strong> Stay on Bottle Creek for flats minutes
          from the lodge. Several inlets feed the flats, so you can follow
          moving water from one area to another.
        </p>
        <p>
          <strong>Providenciales.</strong> If you’re staying here, take the
          ferry from Leeward to Sandy Point for a day on North Caicos. The round
          trip costs ${ferry.roundTripUsd}.
        </p>
        <p>
          <strong>Middle and South Caicos.</strong> Planning to fish either
          island? The tide windows, ferry route and prices here apply to Bottle
          Creek on North Caicos.
        </p>
      </Note>
      <Note
        title="When can I spot tailing bonefish?"
        links={[
          ["Fishing seasons", "/learn/seasons/"],
          ["Tide stages", "/fishing/tides/"],
        ]}
      >
        <p>
          Winter is “the best time for tailing fish.” Look for tails in just six
          inches of water. The falling tide is often the most visual.
        </p>
        <p>
          <Link href="/book/">Send your dates.</Link>{" "}
          We’ll check the tides before you pay a deposit.
        </p>
      </Note>
      <section className="grid items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-12">
        <Photo
          src="/images/gbf/Crazy-Charlie.jpg"
          alt="A pink Crazy Charlie fly with a yellow bead eye"
          width={640}
          height={480}
          className="w-full rounded-xl"
        />
        <div className="max-w-prose space-y-4">
          <h2>What tackle and flies do I need?</h2>
          <p className="text-lg">
            All tackle and equipment included. Fly gear hire ${addOns.flyGearUsd} + tax.
          </p>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/learn/tackle-and-gear/">Rods, lines and leaders</Link>
            <Link href="/learn/bonefish-flies/">Bonefish fly patterns</Link>
          </div>
        </div>
      </section>
      <Note
        title="Should I fish with a guide or by kayak?"
        links={[
          ["Guided fishing", "/fishing/"],
          ["DIY by kayak", "/diy/"],
        ]}
      >
        <p>
          Start with a guide to learn the flats, tides and safe routes.
          Experienced anglers can then launch a kayak from the lodge when
          conditions suit.
        </p>
      </Note>
      <section className="mx-auto max-w-4xl space-y-4">
        <h2 className="text-center md:text-left">What does fly fishing cost on North Caicos?</h2>
        <dl className="divide-y border-y">
          {[trip, day].map((offer) => (
            <div key={offer.id} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 py-4">
              <dt className="text-lg font-semibold">
                {offer.name}
                {offer === trip && !trip.name.includes("4 nights") && ": 4 nights · 1 guided day"}
              </dt>
              <dd className="text-right">
                <strong className="block text-2xl tabular-nums">
                  ${offer.allInUsd.toLocaleString("en-US")}
                </strong>
                {offer === day ? "per boat" : "per angler"}
              </dd>
              <dd className="col-span-2">
                ${offer.priceUsd.toLocaleString("en-US")} + {addOns.taxPercent}% TCI tax
                {offer === day ? ` · ${day.perAnglerNote}` : ", 2 sharing"}.
                {" "}Not included: fishing licence ${addOns.licencePerDayUsd}/day;{" "}
                {offer === day ? `ferry $${ferry.roundTripUsd} round trip from Providenciales` : "extra guided days"};
                {" "}{payment.electronicFeePercent}% fee if you pay the balance by card, PayPal or Venmo.
              </dd>
            </div>
          ))}
        </dl>
        <Link href="/rates/">Trip rates and inclusions</Link>
      </section>
    </Guide>
  );
}
