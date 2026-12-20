import { Guide, Note } from "@/components/fishing/guide";
import { offers, addOns } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const image = "/images/gallery/tailing-bonefish.jpg";
const [day, trip] = offers;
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
      answer={`Sight-fish for bonefish on the clear, hard-bottom flats of Bottle Creek, North Caicos. Stay on the creek or take the ferry from Providenciales. Winter is the best time for tailing fish. A guided day costs $${day.priceUsd} per boat for two, or $${day.allInUsd} with 12% TCI tax.`}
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
          a: `Fly gear hire costs $${addOns.flyGearUsd} plus tax.`,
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
          trip costs $70.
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
      </Note>
      <Note
        title="What tackle and flies do I need?"
        links={[
          ["Rods, lines and leaders", "/learn/tackle-and-gear/"],
          ["Bonefish fly patterns", "/learn/bonefish-flies/"],
        ]}
      >
        <p>
          All tackle and equipment are included on the guided day. Fly gear hire
          is separate. If you bring your own setup, check the rod and fly guides
          before packing.
        </p>
      </Note>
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
      <Note
        title="What does fly fishing cost on North Caicos?"
        links={[["Trip rates and inclusions", "/rates/"]]}
      >
        <p>
          {day.name}: ${day.priceUsd} {day.priceUnit}. That’s ${day.allInUsd}{" "}
          with 12% TCI tax, or {day.perAnglerNote}.
        </p>
        <p>
          {trip.name}: ${trip.priceUsd.toLocaleString("en-US")} {trip.priceUnit}
          , or ${trip.allInUsd.toLocaleString("en-US")} with tax. That covers
          four nights and three days, including one guided day.
        </p>
      </Note>
    </Guide>
  );
}
