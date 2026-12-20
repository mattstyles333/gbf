import { addOns, ferry, gearPolicy, offers, payment, site } from "@/lib/site";

export const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;
export const day = offers.find((offer) => offer.id === "day")!;
export const trip = offers.find((offer) => offer.id === "flats-trip")!;

const rows: { name: string; unit?: string; price: number; id?: string; total?: string }[] = [
  ...addOns.guidedDays.map((row) => ({
    ...row,
    total: usd((row.price * (100 + addOns.taxPercent)) / 100),
  })),
  {
    name: "Kayak day",
    unit: "per angler",
    price: addOns.kayakPerAnglerPerDayUsd,
    id: "diy-options",
  },
  { name: "Fly rod and reel hire", price: addOns.flyGearUsd },
  {
    name: "Fishing licence",
    unit: "per day · government fee, no tax added",
    price: addOns.licencePerDayUsd,
    total: "—",
  },
];
export const extras = rows.map((row) => ({
  ...row,
  total: row.total ?? `+${addOns.taxPercent}% tax`,
}));

export const questions = [
  {
    q: "How much does bonefishing in Turks & Caicos cost?",
    a: `A guided day on North Caicos costs ${usd(day.priceUsd)} per boat, or ${usd(day.allInUsd)} with tax (${day.perAnglerNote}). The Bottle Creek Flats Trip includes four nights and one guided day. It costs ${usd(trip.priceUsd)} per angler sharing, or ${usd(trip.allInUsd)} with tax.`,
  },
  {
    q: "Is the guided day per person or per boat?",
    a: `The rate is ${day.priceUnit}. We meet you at the ${ferry.to} ferry terminal and take you to the boat.`,
  },
  {
    q: "Do I need a licence?",
    a: `Yes. The government fishing licence costs ${usd(addOns.licencePerDayUsd)} per day, with no tax added.`,
  },
  {
    q: "What's not included?",
    a: `Budget for the ferry (${usd(ferry.roundTripUsd)} round trip) and your fishing licence. ${gearPolicy} The lodge package includes transfers to and from the ${ferry.to} ferry terminal, but not the ferry fare. Additional guided days cost extra.`,
  },
  { q: "How do I pay, and what if I cancel?", a: `Pay the $175 deposit by card or PayPal. ${payment.cancellation} Balance: ${payment.balance} Card, PayPal and Venmo add 3.5%.` },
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
