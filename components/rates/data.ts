import { addOns, ferry, offers, site } from "@/lib/site";

export const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;
export const day = offers.find((offer) => offer.id === "day")!;
export const trip = offers.find((offer) => offer.featured)!;
export const rainCheck = trip.includes.find(
  (item) => item.removes === "Weather rain-check",
)!;

export const extras = [
  {
    name: "Extra guided day",
    unit: "per boat",
    price: addOns.extraGuidedDayPerBoatUsd,
  },
  {
    name: "Kayak day",
    unit: "per angler",
    price: addOns.kayakPerAnglerPerDayUsd,
    id: "diy-options",
  },
  { name: "Fly gear hire", price: addOns.flyGearUsd },
  {
    name: "Fishing licence",
    unit: "per day · government fee, no tax added",
    price: addOns.licencePerDayUsd,
    taxExempt: true,
  },
].map((row) => ({
  ...row,
  total: row.taxExempt
    ? null
    : Math.round((row.price * (100 + addOns.taxPercent)) / 100),
}));

export const questions = [
  {
    q: "How much does bonefishing in Turks & Caicos cost?",
    a: `A guided day on North Caicos costs ${usd(day.priceUsd)} per boat, or ${usd(day.allInUsd)} with tax (${day.perAnglerNote}). The Bottle Creek Flats Trip includes four nights at the lodge and one guided day for ${usd(trip.priceUsd)} per angler sharing, or ${usd(trip.allInUsd)} with tax.`,
  },
  {
    q: "Is the guided day per person or per boat?",
    a: `The rate is ${day.priceUnit}. ${day.includes[0].line}`,
  },
  {
    q: "Do I need a licence?",
    a: `Yes. The government fishing licence costs ${usd(addOns.licencePerDayUsd)} per day, with no tax added.`,
  },
  {
    q: "What's not included?",
    a: `Budget for the ferry (${usd(ferry.roundTripUsd)} round trip) and your fishing licence. Fly gear hire is extra. The lodge package includes transfers from Sandy Point and back, but not the ferry fare.`,
  },
  { q: "Can one angler book?", a: "Yes. Ask us for solo prices." },
];

export const catalog = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: `${site.name} Rates and Packages`,
  url: `${site.baseUrl}/rates/`,
  itemListElement: offers
    .filter((offer) => !offer.proposed)
    .map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      description: offer.includes
        .filter((item) => !item.proposed)
        .map((item) => item.line)
        .join(" "),
      price: String(offer.priceUsd),
      priceCurrency: "USD",
      url: `${site.baseUrl}/rates/#${offer.id}`,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(offer.priceUsd),
        priceCurrency: "USD",
        unitText: `${offer.priceUnit} plus ${addOns.taxPercent}% TCI tax`,
      },
      itemOffered: {
        "@type": "Service",
        name: offer.name,
        serviceType:
          offer.id === "day"
            ? "Guided flats fishing"
            : "Lodging and fishing package",
        areaServed: "North Caicos, Turks and Caicos Islands",
        provider: {
          "@type": "LocalBusiness",
          name: site.name,
          url: site.baseUrl,
        },
      },
    })),
};
