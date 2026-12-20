import { site, type Offer } from "@/lib/site";

const home = `${site.baseUrl}/`;
const organization = { "@id": `${home}#organization` };

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    ...organization,
    name: site.name,
    alternateName: site.altName,
    url: home,
    logo: `${home}brand-icon-512.png`,
    email: site.email,
    telephone: [site.phoneUSA, site.phoneTCI],
    sameAs: [site.tripAdvisorUrl, "https://www.greatsailfishing.com/"],
  };
}

export function localBusinessSchema() {
  return {
    ...organizationSchema(),
    "@type": "LocalBusiness",
    "@id": `${home}#business`,
    parentOrganization: organization,
    description: "Guided bonefishing, waterfront lodge stays and kayak access after a guided day on Bottle Creek, North Caicos.",
    image: `${home}images/gbf/cropped-fishing-along-the-mangroves.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bottle Creek",
      addressLocality: "North Caicos",
      addressCountry: "TC",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.9162,
      longitude: -71.92,
    },
    areaServed: ["North Caicos", "Turks and Caicos Islands"],
    priceRange: "$$",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${home}#website`,
    name: site.name,
    alternateName: site.altName,
    url: home,
    publisher: organization,
  };
}

export function touristTripSchema(offer: Offer) {
  if (offer.proposed) return null;
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: offer.name,
    provider: organization,
    description: offer.includes
      .filter(({ proposed }) => !proposed)
      .map(({ line }) => line)
      .join(" "),
    offers: {
      "@type": "Offer",
      url: `${home}rates/`,
      price: offer.allInUsd,
      priceCurrency: "USD",
      description: `${offer.priceUnit}, including 12% TCI tax`,
    },
  };
}

export function breadcrumbSchema(crumbs: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${home}${path.replace(/^\/+|\/+$/g, "")}${path === "/" ? "" : "/"}`,
    })),
  };
}
