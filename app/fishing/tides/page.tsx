import { Guide, Note } from "@/components/fishing/guide";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { site as siteConfig } from "@/lib/site";
const pageTitle = "Where to Fish by Tide: Bottle Creek, North Caicos";
const pageDescription =
  "Where to bonefish at each tide stage around Bottle Creek and North Caicos. Northern mouths lead; Bottle Creek Mouth lags by up to about 3.5 hours. Sports-fishing reference only.";

const tides4fishingUrl =
  "https://tides4fishing.com/tc/turks-and-caicos-islands/bottle-creek";

const stages = [
  {
    id: "early-flood",
    label: "Early flood",
    where:
      "North Mouth / Greenwich first, then East Bay and South Cays as ocean lifts the outer flats.",
    why: "Ocean leads. Large fish often push onto drying flats from deeper water.",
  },
  {
    id: "mid-flood",
    label: "Mid flood",
    prime: true,
    where:
      "Interior Bottle Creek flats, mangrove edges, and cay cuts — wherever water is still rising.",
    why: 'Best general window. Match mid-incoming on the flat you are on, not the phone\'s "high tide."',
  },
  {
    id: "high-slack",
    label: "High slack",
    where: "Edges of flooded flats and deeper cuts. Stay mobile.",
    why: "Ocean may be slack while the south Mouth still fills or starts dumping.",
  },
  {
    id: "ebb",
    label: "Ebb",
    where:
      "Ocean-side East Bay early in the drop; drains, cuts, and the south Mouth as the interior drains.",
    why: "Fish follow the drain. Interior can stay high while North Mouth falls hard.",
  },
  {
    id: "low-slack",
    label: "Low slack",
    where:
      "Channels beside flats and deeper troughs near mouths. Rest skinny water.",
    why: "Flats dry or skinny. The south end lags — one area dumping while another starts flooding.",
  },
] as const;

const openings = [
  {
    name: "Leeward Mouth",
    note: "Small northwest inlet near Horsestable / Greenwich. Close to the published clock.",
  },
  {
    name: "North Mouth (Greenwich Creek)",
    note: "Primary ocean inlet opposite Bay Cay. Least lag — treat the phone table as this clock.",
  },
  {
    name: "East Bay cay cuts",
    href: "/fishing/east-bay/",
    note: "Cuts among Bay, Major Hill, and East Bay Cays. Each keeps a short clock of its own.",
  },
  {
    name: "East Bay / South Cays",
    href: "/fishing/east-bay/",
    note: "Ocean-side channels and flats. Can rise while the lagoon is still falling, and the reverse.",
  },
  {
    name: "Bottle Creek Mouth",
    href: "/fishing/bottle-creek/",
    note: "About five miles south to the Caicos Banks — most lag. Causeway culverts at the southeast end choke exchange but do not stop it.",
  },
] as const;

const lagBands = [
  {
    zone: "North Mouth / Greenwich",
    vsPhone: "~0–1 h",
    behaviour: "Closest to published highs and lows.",
  },
  {
    zone: "Interior settlement flats",
    vsPhone: "Mid lag",
    behaviour:
      "Behind the inlet. Mangrove drains keep moving after the mouth turns.",
  },
  {
    zone: "East Bay cay & South Cays cuts",
    vsPhone: "Own clocks",
    behaviour: "May rise while the lagoon falls, and the reverse.",
  },
  {
    zone: "Toward Bottle Creek Mouth",
    vsPhone: "Up to ~2–3.5 h",
    behaviour: "Still dumping after the north is already flooding.",
  },
] as const;

const howToSteps = [
  {
    title: "Read the table as a north-mouth clock",
    body: "A published Bottle Creek tide table is a useful clock for the northern inlets. It is not a clock for every flat.",
  },
  {
    title: "Aim for mid-incoming on the flat you are on",
    body: "Prime water is rising water under your feet, not the phone’s high-tide time.",
  },
  {
    title: "Use East Bay when the lagoon stage is wrong",
    body: "Ocean-side flats and cay cuts can fish a different stage. A strong northeast wind may also push the estuary at the north end of East Bay back into Bottle Creek.",
  },
  {
    title: "Allow for springs, neaps, and wind",
    body: "Spring tides sharpen lag and current. Neaps soften them. Wind can delay or stack water on a flat.",
  },
] as const;

const relatedGuides = [
  {
    href: "/fishing/bottle-creek/",
    label: "Bottle Creek",
    desc: "The reserve, launch, and interior flats.",
  },
  {
    href: "/fishing/east-bay/",
    label: "East Bay & South Cays",
    desc: "Ocean-side channels, cay cuts, and falling-tide water.",
  },
  {
    href: "/where-to-bonefish-turks-caicos/",
    label: "Where to bonefish",
    desc: "Why the staggered tide makes this fishery consistent.",
  },
] as const;

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: pageTitle,
  description: pageDescription,
  image: `${siteConfig.baseUrl}/images/gallery/bottle-creek-aerial-map.png`,
  author: {
    "@type": "Organization",
    name: siteConfig.name,
  },
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
  },
  mainEntityOfPage: `${siteConfig.baseUrl}/fishing/tides/`,
};

export const metadata = pageMetadata({
  title: pageTitle,
  description:
    "A falling tide often makes bonefish easier to spot on the Bottle Creek flats. We help match your day trip from Providenciales to the tides.",
  path: "/fishing/tides/",
  image: "/images/gallery/bottle-creek-aerial-map.png",
});
export default function Tides() {
  return (
    <Guide
      title="Where to fish by tide"
      image="/images/gallery/north-caicos-flats-around.jpg"
      alt="North Caicos flats and channels"
      answer="Fish North Mouth and Greenwich first on a rising tide. Follow the flood across about five square miles of shallow flats toward Bottle Creek Mouth. The south can lag by about 3.5 hours. Look for mid-incoming water on your flat rather than high tide on your phone."
      faq={[
        {
          q: "Is the lag a gauge reading?",
          a: "No. There is no NOAA gauge inside the lagoon. These times are local guide estimates for sport fishing, not navigation.",
        },
        {
          q: "Which tide is most visual?",
          a: "The falling tide is often the most visual. Watch the drains as fish leave the flats.",
        },
        {
          q: "Can two flats fish opposite tides?",
          a: "Yes. East Bay can rise while the lagoon drains, or the other way round.",
        },
      ]}
    >
      <JsonLd data={articleSchema} />
      <section id="fish-here">
        <h2>Where should I stand at each stage?</h2>
        <p className="my-4">
          For sport fishing only. Do not use for navigation.
        </p>
        <nav aria-label="Tide stages" className="flex flex-wrap gap-x-6">
          {stages.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
        {stages.map((s) => (
          <div
            className="grid scroll-mt-24 gap-4 border-b py-6 md:grid-cols-[1fr_2fr_2fr]"
            id={s.id}
            key={s.id}
          >
            <h3>{s.label}</h3>
            <p>{s.where}</p>
            <p>{s.why}</p>
          </div>
        ))}
      </section>
      <Note title="Where does the water enter and leave?">
        {openings.map((o) => (
          <div key={o.name}>
            <h3>{o.name}</h3>
            <p>{o.note}</p>
          </div>
        ))}
      </Note>
      <Note title="How far behind the published tide is each flat?">
        <p>These are guide estimates, not gauge readings.</p>
        {lagBands.map((l) => (
          <p key={l.zone}>
            <strong>
              {l.zone}: {l.vsPhone}.
            </strong>{" "}
            {l.behaviour}
          </p>
        ))}
      </Note>
      <Note
        title="How do I read the tide table?"
        links={relatedGuides.map((g) => [g.label, g.href])}
      >
        <a href={tides4fishingUrl}>Daily Bottle Creek times at tides4fishing</a>
        {howToSteps.map((step) => (
          <div key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        ))}
      </Note>
    </Guide>
  );
}
