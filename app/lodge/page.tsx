import { Grid } from "@/components/gallery/grid";
import { lodgeImages, prepare } from "@/components/gallery/photos";
import { JsonLd } from "@/components/site/json-ld";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { OfferCard } from "@/components/site/offer-card";
import { LaunchBonus } from "@/components/offer/launch-bonus";
import { ValueStack } from "@/components/site/value-stack";
import { FaqList } from "@/components/site/faq-list";
import { CtaBand } from "@/components/site/cta-band";
import { pageMetadata } from "@/lib/seo";
import { ferry, lodge, offers, payment, site, stays } from "@/lib/site";

const balcony = lodgeImages.find((image) =>
  image.src.endsWith("/Balcony.jpg"),
)!;
const trip = offers.find((offer) => offer.id === "flats-trip")!;
export const metadata = pageMetadata({
  title: "Bonefishing Lodge in Turks & Caicos on Bottle Creek",
  description:
    "Stay across from the flats on Bottle Creek, North Caicos. Each one- or two-bedroom unit has air conditioning, a full kitchen and a deck over the water.",
  path: "/lodge/",
  image: balcony.src,
});

const lodgingBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Bonefish Lodge",
  description: lodge.description,
  url: `${site.baseUrl}/lodge/`,
  image: lodgeImages.map((image) => site.baseUrl + image.src),
  telephone: [site.phoneUSA, site.phoneTCI],
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bottle Creek",
    addressLocality: "North Caicos",
    addressCountry: "TC",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "21.9162",
    longitude: "-71.9200",
  },
  amenityFeature: [
    "Waterfront Bottle Creek location",
    "Full kitchen",
    "Air conditioning",
    "Fishing kayak access after a guided day",
  ].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  makesOffer: {
    "@type": "Offer",
    name: trip.name,
    price: trip.priceUsd,
    priceCurrency: "USD",
    url: `${site.baseUrl}/lodge/#package`,
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: trip.priceUsd,
      priceCurrency: "USD",
      unitText: "per person plus 12% TCI tax",
    },
    itemOffered: {
      "@type": "LodgingReservation",
      name: "4-night Bonefish Lodge package with guided fishing and kayak access",
    },
  },
};

const questions = [
  {
    q: "How long can I stay?",
    a: `The minimum stay is ${lodge.minimumNights} nights. The Bottle Creek Flats Trip includes 4 nights and 1 guided day.`,
  },
  {
    q: "Can I launch a kayak from the lodge?",
    a: "Yes. Experienced anglers can launch from the property after a guided day, when the tide is right.",
  },
  {
    q: "How do I get to the lodge from Providenciales?",
    a: `Take the ferry from Leeward to North Caicos. The Bottle Creek Flats Trip includes transfers to and from the ${ferry.to} ferry terminal.`,
  },
];

export default async function LodgePage() {
  return (
    <>
      <JsonLd data={lodgingBusinessSchema} />
      <PageHeader
        title="A bonefishing lodge on Bottle Creek"
        lead={`4 nights · 1 guided day from $${trip.allInUsd.toLocaleString("en-US")} per angler with tax, based on two sharing. Look across the creek from your deck to our most productive flat.`}
        image={balcony}
      />
      <Section ground="paper" id="lodge-gallery">
        <div className="mb-8 grid gap-6 md:grid-cols-2">
          <h2>What’s in a unit</h2>
          <ul className="grid gap-3 text-lg">
            <li>One or two bedrooms, with air conditioning</li>
            <li>A full kitchen and bathroom</li>
            <li>A deck over the water</li>
            <li>Laundry and a kayak launch on the property</li>
          </ul>
        </div>
        <Grid images={await prepare(lodgeImages.filter((image) => image !== balcony))} />
      </Section>
      <Section id="package">
        <h2>4 nights · 1 guided day on Bottle Creek</h2>
        <p className="mt-4 mb-8 max-w-[48ch]">The other days are yours: fish from the lodge by kayak if you’re an experienced flats angler (kayak rental included for the stay), or add guided days.</p>
        <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <OfferCard offer={trip} bonus={<LaunchBonus />} />
          </div>
          <ValueStack items={trip.includes} />
        </div>
      </Section>
      <Section ground="paper" id="other-accommodation">
        <div className="grid gap-6 md:grid-cols-2">
          <h2>Other places to stay</h2>
          <dl className="grid gap-6">
            {stays.map((stay) => (
              <div key={stay.name}>
                <dt className="font-semibold">{stay.name}</dt>
                <dd>{stay.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section>
        <div className="max-w-[48ch]">
          <h2 className="mb-6">Planning your stay</h2>
          <FaqList items={questions} />
        </div>
      </Section>
      <CtaBand
        heading="When are the tides right?"
        lead={`If your dates have poor tides, we’ll tell you before you pay a deposit. ${payment.cancellation}`}
      />
    </>
  );
}
