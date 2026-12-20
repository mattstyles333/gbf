import Link from "next/link";
import { Guide, Note, Timeline } from "@/components/fishing/guide";
import { Photo } from "@/components/site/photo";
import { OfferCard } from "@/components/site/offer-card";
import { addOns, offers, water } from "@/lib/site";
const day = offers.find((offer) => offer.id === "day")!;
import { pageMetadata } from "@/lib/seo";
const image = "/images/gallery/sightfishing-for-bonefish.jpg";
export const metadata = pageMetadata({
  title: "Guided Bonefishing in Turks & Caicos with a Local Guide",
  description:
    "Wade or cast from a flats skiff near Bottle Creek with a local guide. See the fishing areas, ferry schedule and price for two anglers.",
  path: "/fishing/",
  image,
});
const gear = [
  {
    title: "Fly Tackle",
    items: [
      "9' rod, 7 or 8 weight for bonefish",
      "9' rod, 9 or 10 weight for permit/barracuda",
      "Reel with minimum 150 yards backing",
      "Smooth, functional drag system",
      "Weight-forward floating line",
    ],
    image: "/images/gbf/IMG_0247p.jpg",
  },
  {
    title: "Leaders & Tippet",
    items: [
      "Abrasion-resistant saltwater leader material",
      "9'–12' leaders, 8lb–12lb tippet",
      "#2 wire or shock tippet for barracuda",
      "Fly patterns: #4, #6, #8",
      "Colors: off-white, brown, beige, yellow, green, pink",
    ],
    image: "/images/gbf/IMG_0251.jpg",
  },
  {
    title: "Spin Tackle",
    items: [
      "7-foot stiff rod balanced for 8–12lb test",
      "Smooth drag reel with 150+ yard capacity",
      "Light artificial jigs — varied colors",
      "Grub tails with weighted head",
      "White, pink, or chartreuse colors",
    ],
    image: "/images/gbf/IMG_0250.jpg",
  },
];
export default function Fishing() {
  return (
    <Guide
      title="Guided bonefishing on North Caicos"
      image={image}
      alt="Sight-fishing on the North Caicos flats"
      answer={`Fly into Providenciales, take the ferry to North Caicos, and we meet you at Sandy Point. Darrel has guided the Bottle Creek flats for decades. We fish from 8am to about 2pm. A guided day costs $${day.allInUsd} per boat including tax, or ${day.perAnglerNote}.`}
      faq={[
        {
          q: "Can I fish from the bow?",
          a: "Yes. Tell your guide whether you prefer to wade or fish from the boat.",
        },
        {
          q: "Who guides when Darrel is busy?",
          a: "We may use other local guides on busy dates. Our guides are trained and certified.",
        },
        {
          q: "Can we target other fish?",
          a: "Yes. We carry spinning rods for barracuda, jacks and snapper.",
        },
      ]}
    >
      <section>
        <h2>Where will we fish?</h2>
        <p className="my-6 max-w-prose text-lg">
          Our guides grew up fishing these quiet waters away from
          Providenciales. The northern mouths turn first. Bottle Creek Mouth can
          lag by about 3.5 hours, so one flat can flood while another drains.
        </p>
        {water.map((area) => (
          <div
            key={area.slug}
            className="grid items-center gap-6 py-6 md:grid-cols-2 md:gap-12"
          >
            <Photo
              src={area.imageUrl}
              alt={`${area.name} flats`}
              width={600}
              height={400}
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <div>
              <h3>
                <Link href={`/fishing/${area.slug}/`}>{area.name}</Link>
              </h3>
              <p className="mt-4 text-lg">{area.description}</p>
              <ul className="mt-4 list-inside list-disc">
                {area.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
      <Timeline />
      <Note
        title="What will I see on moving water?"
        links={[
          ["Fishing seasons", "/learn/seasons/"],
          ["Catch and release", "/learn/catch-and-release/"],
        ]}
      >
        <p>
          Look for schools of hungry 2–4 lb bonefish crossing the flats. They’re
          plentiful and good for building confidence with a fly. Tides, season,
          moon and weather all affect feeding.
        </p>
        <p>
          Watch for larger singles and pairs, too. A double-figure fish can take
          you into your backing before you adjust the drag. Check your knots and
          line connections.
        </p>
      </Note>
      <Note
        title="What tackle should I bring?"
        links={[
          ["Tackle, gear and footwear", "/learn/tackle-and-gear/"],
          ["Bonefish flies", "/learn/bonefish-flies/"],
        ]}
      >
        {gear.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul className="list-inside list-disc">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </Note>
      <Note
        title="How much is a guided day?"
        links={[["What to expect on a guided day", "/fishing/guided-day/"]]}
      >
        <div>
            <OfferCard offer={day} />
        </div>
        <p>
          All tackle and equipment included. Fly gear hire ${addOns.flyGearUsd} + tax.
          A fishing licence costs ${addOns.licencePerDayUsd} per day.
        </p>
      </Note>
    </Guide>
  );
}
