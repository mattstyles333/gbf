import { siteConfig } from "./content";
import { costs, ferry, guidedDay, lodgeTrip } from "./trip";

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.baseUrl}${item.path}`,
    })),
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function perUnitOffer(name: string, price: number, path: string, unitText: string, description: string) {
  return {
    "@type": "Offer",
    name,
    price,
    priceCurrency: "USD",
    url: `${siteConfig.baseUrl}${path}`,
    description,
    priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "USD", unitText },
  };
}

/** The guided day from Providenciales, with the lodge trip as the second offer. */
export const dayTripSchema = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: "Guided bonefishing day trip from Providenciales",
  description: `Ferry from ${ferry.from} to ${ferry.to}, a guided day on the North Caicos flats from ${guidedDay.hours}, and the ${ferry.return} ferry back.`,
  provider: {
    "@type": "Organization",
    "@id": `${siteConfig.baseUrl}/#organization`,
    name: siteConfig.name,
    url: siteConfig.baseUrl,
  },
  offers: [
    perUnitOffer(
      "Guided day",
      guidedDay.priceUsd,
      "/providenciales-bonefishing/",
      `per boat, up to ${guidedDay.anglersPerBoat} anglers, plus ${costs.taxPercent}% tax`,
      `$${guidedDay.allInUsd} per boat including ${costs.taxPercent}% TCI tax`,
    ),
    perUnitOffer(
      "Lodge trip: 4 nights, 1 guided day",
      lodgeTrip.priceUsd,
      "/lodge/",
      `per angler, 2 sharing, plus ${costs.taxPercent}% tax`,
      `$${lodgeTrip.allInUsd.toLocaleString("en-US")} per angler including ${costs.taxPercent}% TCI tax`,
    ),
  ],
};
