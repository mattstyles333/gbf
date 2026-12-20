export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  group?: string;
}

export interface Area {
  name: string;
  slug: string;
  description: string;
  excerpt: string;
  highlights: string[];
  imageUrl: string;
}

export const launchOffer = {
  id: "launch-2027",
  proposed: true,
  deadline: "2027-01-31",
  appliesTo: ["day", "flats-trip", "flats-week"],
  dayLead: "Book a 2027 guided day by 31 January 2027",
  dayBonuses: ["Photos of your fish.", "One of Darrel’s Bottle Creek flies to keep."],
  headline: "2027 launch bonus",
  lead: "Book a Bottle Creek Flats Trip or Flats Week for 2027 by 31 January 2027",
  bonuses: [
    "Darrel’s Bottle Creek fly box, with local patterns to keep.",
    "A stocked fridge for your first night, with breakfast basics and cold drinks.",
    "Your tide plan before you fly, with each day’s best windows.",
    "Photos of your fish from your guided day.",
  ],
} as const;

export const tripAdvisorUrl =
  "https://www.tripadvisor.com/Attraction_Review-g656907-d12094913-Reviews-The_Great_Bonefishing_Company-North_Caicos_Turks_and_Caicos.html";

export const site = {
  name: "Great Bone Fishing",
  altName: "The Great Bonefishing Company",
  tripAdvisorUrl,
  rating: { value: 4.7, count: 62 },
  phoneUSA: "(336) 655-0541",
  phoneTCI: "(649) 241-6263",
  email: "GreatBonefishing@gmail.com",
  address: "Bottle Creek, North Caicos, Turks & Caicos Islands",
  baseUrl: "https://greatbonefishing.com",
};
export interface Review {
  reviewer: string;
  highlight: string;
  location?: string;
  date: string;
  quote: string;
  source: "Tripadvisor" | "Google";
}

export const reviews: Review[] = [
  {
    reviewer: "WanderlustRG",
    highlight: "This fishery is pretty darn special",
    location: "Ketchum, Idaho",
    date: "January 2025",
    quote:
      "This fishery is pretty darn special. Lots of places to look for fish and incredible scenery. We went out with Darrel and he moved us all around Bottle Creek. We saw ample amounts of fish early in the day.",
    source: "Tripadvisor",
  },
  {
    reviewer: "tbarkerboston",
    highlight: "my first bonefishing on the fly",
    location: "Richmond, Virginia",
    date: "December 2024",
    quote:
      "I had a great experience doing my first bonefishing on the fly. Darrel is an expert guide knowledgeable about the fish, the area, and a great instructor. An incredible setting.",
    source: "Tripadvisor",
  },
  {
    reviewer: "Cullen H",
    highlight: "Hooked 6 and caught five",
    date: "June 2024",
    quote:
      "Had a great time fishing with Darrel. Even though I wasn’t casting well Darrel put me all over fish. Hooked 6 and caught five. Unique opportunity to fish in an unbelievable setting.",
    source: "Google",
  },
  {
    reviewer: "Mitch F",
    highlight: "Incredible fishery, incredible guiding. 10/10",
    date: "November 2024",
    quote:
      "Incredible fishery, incredible guiding. 10/10. If you don’t bonefish often and want to catch fish — get a guide. Spotting these fish and fooling them is very difficult if you’re not accustomed to it.",
    source: "Tripadvisor",
  },
  {
    reviewer: "Kim G",
    highlight: "Smiles from ear to ear",
    date: "January 2025",
    quote:
      "Husband and friend went with Rudy. They had the best time ever. Smiles from ear to ear — caught 4 apiece.",
    source: "Google",
  },
  {
    reviewer: "wheresmatt",
    highlight: "a ‘bonefish whisperer’",
    location: "Denver, Colorado",
    date: "June 2022",
    quote:
      "My 15-year-old son and I went out on a guided fly fishing trip. Our guide Derral was definitely a ‘bonefish whisperer’ — spotting bonefish 100' away and instructing us exactly when and where to cast.",
    source: "Tripadvisor",
  },
  {
    reviewer: "rtailshie",
    highlight: "He took his time to work with us on our casting",
    date: "April 2022",
    quote:
      "Great trip and absolutely beautiful scenery. Had a very nice day with Darrel. He took his time to work with us on our casting and helping with the small details involved with hooking up on fish.",
    source: "Tripadvisor",
  },
  {
    reviewer: "rickt505",
    highlight: "the size is way above average",
    location: "Kaslo, Canada",
    date: "January 2022",
    quote:
      "My wife and I just spent 4 days at the lodge and we’re very pleased with everything. The fishing here is exceptional under the skillful guiding of Derral. Bonefish are abundant and the size is way above average.",
    source: "Tripadvisor",
  },
];

export const water: Area[] = [
  {
    name: "Bottle Creek",
    slug: "bottle-creek",
    description:
      "Clear, hard-bottom flats with ankle- to calf-deep wading minutes from the lodge.",
    excerpt:
      "Hard-bottom flats, clear water, and productive tidal drains only minutes from the lodge and launch.",
    highlights: [
      "Ankle-deep wading flats",
      "Classic flats skiffs",
      "Double-digit bonefish possible",
      "Only minutes from launch",
    ],
    imageUrl: "/images/gallery/typical-flat-in-better.jpg",
  },
  {
    name: "East Bay & South Cays",
    slug: "east-bay",
    description:
      "Remote creeks, channels, and ocean-side flats that fish best on moving tides and regularly hold larger bonefish.",
    excerpt:
      "Remote creeks, channels, cays, and ocean-side flats that reward good timing on moving water.",
    highlights: [
      "Remote creeks",
      "Large bonefish on tides",
      "Channels and estuaries",
    ],
    imageUrl: "/images/gallery/east-bay-cay-flat.jpg",
  },
  {
    name: "North Caicos",
    slug: "north-caicos",
    description:
      "North Caicos has mangrove nurseries, open flats, and very light fishing pressure around Bottle Creek and nearby North Caicos water.",
    excerpt:
      "Lightly pressured North Caicos water with mangrove nurseries, open flats, cuts, and channels.",
    highlights: [
      "Average bonefish 4–5 lbs",
      "Wading directly from land possible",
      "Little fishing pressure",
    ],
    imageUrl: "/images/gallery/north-caicos-flats-around.jpg",
  },
];

export type Offer = {
  id: "day" | "flats-trip" | "flats-week";
  name: string;
  for: string;
  priceUsd: number;
  priceUnit: "per boat (up to 2 anglers)" | "per angler (2 sharing)";
  allInUsd: number;
  perAnglerNote?: string;
  summary?: string;
  exclusions?: string;
  includes: {
    line: string;
    removes?: string;
    proposed?: boolean;
  }[];
  featured?: boolean;
  proposed?: boolean;
  cta: { label: "Check my dates"; href: string };
};
const promises = [
  {
    removes: "Tide plan for your dates",
    line: "Before you arrive, we send a short written list of the best tide windows for each day of your stay.",
    proposed: true,
  },
  {
    removes: "Licence sorted",
    line: "We arrange your fishing licence before you arrive. The $15/day still applies.",
    proposed: true,
  },
];
const flyGearUsd = 60;
export const gearPolicy = `Tackle is included. Fly rod and reel: bring your own or hire ours for $${flyGearUsd} + tax.`;
const guided = [
  {
    removes: "Packing rods",
    line: gearPolicy,
  },
  {
    removes: "Choosing dates",
    line: "We match your dates to the tides before you book.",
  },
];
const lodgeBenefits = [
  {
    removes: "Getting here",
    line: "We meet you at the Sandy Point ferry. Transfers both ways are included.",
  },
  {
    removes: "Reading new water",
    line: "Your first day is guided with Darrel on the flats skiff, so you learn the flats, tides and safe routes.",
  },
  {
    removes: "Fishing the right tide",
    line: "Kayak straight from the property when conditions are right. Rental and cleaning included.",
  },
  ...guided,
  { line: "Breakfast and lunch on the guided day." },
  ...promises,
];
const lodgeExclusions =
  "Not included: fishing licence $15/day; extra guided days; 3.5% card/PayPal/Venmo fee.";
function priced(offer: Omit<Offer, "allInUsd" | "cta">): Offer {
  return {
    ...offer,
    allInUsd: Math.round(offer.priceUsd * 1.12),
    cta: { label: "Check my dates", href: `/book/?trip=${offer.id}` },
  };
}
const week = priced({
  id: "flats-week",
  name: "Bottle Creek Flats Week: 6 nights · 3 guided days",
  for: "Anglers who want more time with a guide",
  priceUsd: 2300,
  priceUnit: "per angler (2 sharing)",
  summary: "6 nights at the lodge and 3 guided days in total, based on 2 sharing.",
  exclusions: lodgeExclusions,
  includes: [{ line: "6 nights at the Bottle Creek lodge and 3 guided days in total.", proposed: true }, ...lodgeBenefits],
  proposed: true,
});
export const ferry = {
  from: "Leeward, Providenciales",
  to: "Sandy Point, North Caicos",
  driveMinutes: 10,
  crossingMinutes: 30,
  roundTripUsd: 70,
  reservationRequired: false,
  first: "7:30am Monday to Saturday",
  sunday: "8:00am",
  return: "4:30pm",
  note: "Sunday and holiday times differ. Check before booking flights.",
};
export const fishingHours = "8am to about 2pm";
const cancellation = "If we call off your trip for weather, we refund your deposit. Otherwise the $175 deposit is non-refundable; any refund or change of dates is at our discretion.";
export const offers: Offer[] = [
  priced({
    id: "day",
    featured: true,
    name: "Ferry-to-Flats Guided Day",
    for: "Guests staying on Providenciales",
    priceUsd: 700,
    priceUnit: "per boat (up to 2 anglers)",
    perAnglerNote: "$392 each for two",
    summary: `Wade and pole from a classic flats skiff with up to 2 anglers. ${gearPolicy}`,
    exclusions: "Not included: fishing licence $15/day; ferry $70 round trip from Providenciales; 3.5% fee if you pay the balance by card, PayPal or Venmo.",
    includes: [
      { removes: `About ${ferry.driveMinutes + ferry.crossingMinutes} minutes from Grace Bay`, line: `Allow ${ferry.driveMinutes} minutes for the drive to Leeward and ${ferry.crossingMinutes} minutes for the crossing, plus time to board.` },
      { removes: "No North Caicos transfer to arrange", line: "We meet you at Sandy Point and take you to the boat." },
      { removes: "Back for dinner", line: `Fish from ${fishingHours}, in time for the ${ferry.return} ferry.` },
      { removes: "Your best tide day", line: "Tell us your Provo dates and we’ll suggest a day based on tides and conditions." },
      { removes: "Gear on the boat", line: gearPolicy },
      { removes: "Weather refund", line: cancellation },
    ],
  }),
  priced({
    id: "flats-trip",
    name: "Bottle Creek Flats Trip: 4 nights · 1 guided day",
    summary: "The other days are yours: fish from the lodge by kayak if you're an experienced flats angler (kayak rental included for the stay), or add guided days.",
    exclusions: lodgeExclusions,
    for: "Anglers planning a fishing trip",
    priceUsd: 1250,
    priceUnit: "per angler (2 sharing)",
    includes: [{ line: "4 nights at the Bottle Creek lodge." }, ...lodgeBenefits],
  }),
  week,
];
export const PROPOSED_FOR_OWNER: string[] = [
  ...promises.map((p) => `${p.removes}: ${p.line}`),
  `${week.name}: $2,300 per angler sharing ($2,576 with tax).`,
  `P5 ${launchOffer.headline}: ${launchOffer.lead}. ${launchOffer.bonuses.join(" ")}`,
  `P5 ${launchOffer.dayLead}: ${launchOffer.dayBonuses.join(" ")}`,
];
export const addOns = {
  flyGearUsd,
  licencePerDayUsd: 15,
  guidedDays: [
    { name: "Add a guided day during your stay", unit: "per boat", price: 700 },
    { name: "Add a day with a lodge night and a guided day", unit: "per boat, 2 anglers sharing", price: 1050 },
  ],
  kayakPerAnglerPerDayUsd: 110,
  kayakLengthsFt: [11, 14],
  kayakAccess: "For experienced anglers after a guided day.",
  taxPercent: 12,
};
export const dayAllInForTwo = offers.find(({ id }) => id === "day")!.allInUsd
  + 2 * (ferry.roundTripUsd + addOns.licencePerDayUsd);
export const payment = {
  cancellation,
  depositUsd: 175,
  depositMethods: ["card", "PayPal"],
  depositPath: "/deposit/",
  balance: "Cash on the day or Venmo, card or PayPal the day before.",
  electronicFeePercent: 3.5,
  venmo: "@Kevin-Styles-1",
};
export const lodge = {
  season: "Lodge 2026/27",
  minimumNights: 3,
  description:
    "Newly built on Bottle Creek across from our most productive flat. One- and two-bedroom units with air conditioning, full kitchen, bathroom and a deck over the water.",
  highlights: [
    "Laundry",
    "Kayak launch from the property",
    "Early-morning tailing bonefish",
  ],
};
export const stays = [
  { name: "Villa Dolce Vita", description: "Luxury beachfront villa." },
  {
    name: "Pelican Beach Hotel",
    description: "In Whitby, run by Clifford and Susie Gardiner.",
  },
];
export const nav: NavItem[] = [
  { label: "Day trips", href: "/providenciales-bonefishing/" },
  {
    label: "Fishing",
    href: "/fishing/",
    children: [
      { label: "Guided bonefishing", href: "/fishing/" },
      { label: "Bottle Creek", href: "/fishing/bottle-creek/" },
      { label: "East Bay & South Cays", href: "/fishing/east-bay/" },
      { label: "North Caicos", href: "/fishing/north-caicos/" },
      { label: "Kayak fishing", href: "/diy/" },
    ],
  },
  { label: "Lodge", href: "/lodge/" },
  { label: "Trips & rates", href: "/rates/" },
  {
    label: "Plan your trip",
    href: "/travel/",
    children: [
      { label: "Getting Here", href: "/travel/" },
      { label: "Tackle & Gear", href: "/learn/tackle-and-gear/" },
      { label: "Bonefish Flies", href: "/learn/bonefish-flies/" },
      { label: "What to Wear", href: "/what-to-wear-bonefishing/" },
      { label: "Seasons", href: "/learn/seasons/" },
      { label: "FAQ", href: "/faq/" },
    ],
  },
  { label: "Reviews", href: "/reviews/" },
];
