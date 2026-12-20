import { Guide, Note } from "@/components/fishing/guide";
import { Photo } from "@/components/site/photo";
import { pageMetadata } from "@/lib/seo";
import { water } from "@/lib/site";

const notes: Record<
  string,
  {
    answer: string;
    question: string;
    body: string[];
    faq: { q: string; a: string }[];
  }
> = {
  "bottle-creek": {
    answer:
      "Bottle Creek Reserve lies on the north coast of North Caicos. Wade clear, hard-bottom flats in ankle- to calf-deep water just minutes from the lodge and boat launch. Look for bonefish along mangrove edges, in shallow cuts and around tidal drains as the water rises or falls.",
    question: "Why launch at Bottle Creek?",
    body: [
      "Some runs from Providenciales cover 10 to 20 miles before reaching fishable water. Here the short run means less exposed water, lower fuel use and straightforward pricing.",
      "That leaves more time to cast on the best tide. Each tide flushes the protected network of creeks, channels and small estuaries, keeping fish moving across a range of conditions.",
      "Much of this water sees little fishing. You can spot and stalk bonefish that may never have seen a Crazy Charlie or a bonefish jig. They often investigate both.",
    ],
    faq: [
      {
        q: "Can I fish from a boat?",
        a: "Yes. We pole a classic flats skiff or get out to wade the shallow sand.",
      },
      { q: "How large do bonefish get?", a: "Double figures are possible." },
      {
        q: "What else lives in the reserve?",
        a: "The protected water also holds tarpon, permit and barracuda.",
      },
    ],
  },
  "east-bay": {
    answer:
      "South of Bottle Creek, the flats beside the small cays dry at low tide. Wade them early on the rising tide as larger bonefish move up from deep channels. For a falling tide early in the day, try the wide, shallow ocean side of East Bay.",
    question: "Where should I wade or pole?",
    body: [
      "Channels alongside the cays empty into the ocean. These remote creeks and flats see little fishing, and the channels take local knowledge to read.",
      "Wade beside the cays because boats struggle to get high enough on the flats to reach the flow.",
      "Follow the channels out to East Bay. Pole or drift over the clear ocean-side flats to look for roaming schools and larger fish on the drop.",
    ],
    faq: [
      {
        q: "Where can we fish in a strong northeast wind?",
        a: "When the prevailing northeast wind makes East Bay difficult, try the flowing estuary at the northern end leading back into Bottle Creek.",
      },
      { q: "Can I snorkel nearby?", a: "Small reefs lie just off the cays." },
      {
        q: "What do locals gather here?",
        a: "One spot near the cays is known locally for gathering live conch for dinner.",
      },
    ],
  },
  "north-caicos": {
    answer:
      "North Caicos lies east of Providenciales. Mangrove estuaries shelter young fish, while open flats, cuts and channels around Bottle Creek offer sight-fishing for beginners and experienced anglers. You can wade from some beaches, but most productive tidal flats need a boat or kayak.",
    question: "Why is fishing pressure light?",
    body: [
      "The lush island has places to stay and straightforward travel connections. Yet the flats and estuaries are far enough from the main tourist areas to see few casual anglers.",
      "Bonefish here tend to spook less easily and take a fly willingly. Larger fish are common among the variety of inshore habitats.",
    ],
    faq: [
      {
        q: "How big are the bonefish?",
        a: "The average is 4–5 lb. Double figures are possible on fly and spinning gear.",
      },
      {
        q: "Can I wade from shore?",
        a: "Yes, several areas are accessible directly from land or the beach.",
      },
      {
        q: "When can I use a kayak?",
        a: "Experienced anglers can use a kayak after a guided day.",
      },
    ],
  },
};
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return water.map(({ slug }) => ({ slug }));
}
async function getArea({ params }: Props) {
  const { slug } = await params;
  const area = water.find((item) => item.slug === slug);
  if (!area || !notes[slug]) throw new Error(`Missing fishing area: ${slug}`);
  return area;
}
const areaDescriptions: Partial<Record<string, string>> = {
  "bottle-creek":
    "Wade the hard-bottom flats of Bottle Creek on North Caicos. The clear water is ankle to calf deep just minutes from the lodge and boat launch.",
  "east-bay":
    "Fish the ocean side of East Bay on a falling tide or wade the South Cays as the tide rises and larger bonefish move up from deeper channels.",
};

export async function generateMetadata(props: Props) {
  const area = await getArea(props);
  return pageMetadata({
    title:
      area.slug === "bottle-creek"
        ? "Bottle Creek, North Caicos: Bonefishing Guide"
        : `${area.name} — Bonefishing in Turks & Caicos`,
    description: areaDescriptions[area.slug] ?? area.description,
    path: `/fishing/${area.slug}/`,
    image: area.imageUrl,
  });
}
export default async function AreaPage(props: Props) {
  const area = await getArea(props);
  const note = notes[area.slug];
  return (
    <Guide
      title={area.name}
      answer={note.answer}
      image={area.imageUrl}
      alt={`${area.name} flats`}
      faq={note.faq}
    >
      <Note
        title={note.question}
        links={[
          ["Tide stages", "/fishing/tides/"],
          ["Getting here", "/travel/"],
          ["Guided day rates", "/rates/"],
          ["All fishing areas", "/fishing/"],
        ]}
      >
        {note.body.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Note>
      {area.slug === "bottle-creek" && (
        <Photo
          src="/images/gallery/bottle-creek-aerial-map.png"
          width={1200}
          height={630}
          className="h-auto w-full rounded-xl"
          alt="Aerial map of Bottle Creek flats and channels"
        />
      )}
    </Guide>
  );
}
