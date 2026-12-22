import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import BookingCTA from "./components/BookingCTA";
import Hero from "./components/home/Hero";
import WhyCatch from "./components/home/WhyCatch";
import YourDay from "./components/home/YourDay";
import { siteConfig, fishingSpots } from "./content";
import { extraDays, guidedDay, lodgeTrip } from "./trip";
import { homepageFaqItems, faqSchema } from "./faqData";

const title = "Bonefishing Day Trip from Providenciales (Provo)";
const description = `Guided bonefishing day trip from Provo by ferry to North Caicos. $${guidedDay.allInUsd} a boat for two with tax. Lodge stays too.`;
const image = "/images/gallery/fishing-along-the-mangroves.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title,
    description,
    images: [{ url: image, alt: "Bonefishing along the mangroves of North Caicos" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...faqSchema, mainEntity: faqSchema.mainEntity.slice(0, homepageFaqItems.length) }) }}
      />
      <Hero />
      <WhyCatch />
      <YourDay />

      {/* Where We Fish */}
      <section className="py-16 sm:py-20" style={{ background: "var(--background)" }}>
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-ocean-600 font-semibold uppercase tracking-widest text-sm mb-3">
              Our Fishing Territory
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Where We Fly-Fish</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
              Based on Bottle Creek in North Caicos, we fish nearby flats,
              channels, and estuaries that stay lightly pressured and highly productive.
            </p>
            <Link href="/flyfishing-in-the-turks-and-caicos/" className="mt-2 inline-flex min-h-11 items-center font-semibold text-ocean-700 hover:underline">
              Fly fishing in Turks &amp; Caicos &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fishingSpots.map((spot) => (
              <Link key={spot.slug} href={`/fishing/${spot.slug}`} className="card group">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={spot.imageUrl}
                    alt={spot.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-ocean-600 transition-colors">
                    {spot.name}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {spot.excerpt}
                  </p>
                  <span className="text-ocean-600 font-semibold text-sm group-hover:underline">
                    Learn more &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/fishing" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">
              Full Fishing Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Lodge Preview */}
      <section className="py-16 sm:py-20" style={{ background: "var(--card-bg)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-ocean-600 font-semibold uppercase tracking-widest text-sm mb-3">
                On-Site Lodge
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-5">
                Stay Right on the Flats
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Our newly built lodge sits directly on Bottle Creek, across from one of
                the most productive bonefish flats in the islands. One and two bedroom
                units with full kitchens, air conditioning, and private decks overlooking
                the water.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  `4-night / 3-day package from $${lodgeTrip.priceUsd.toLocaleString("en-US")}pp + tax ($${lodgeTrip.allInUsd.toLocaleString("en-US")})`,
                  "1 guided day included, 2 anglers sharing",
                  `Extra guided day $${extraDays.guidedUsd} per boat + tax`,
                  "Kayak access for experienced anglers, after a guided day",
                  "Breakfast and lunch on guided days",
                  "Minutes from the best fishing",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <svg className="w-5 h-5 text-ocean-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <Link href="/book/?trip=lodge" className="btn-primary">
                  Check my dates
                </Link>
                <Link href="/lodge" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">
                  Lodge &amp; Packages
                </Link>
                <Link href="/rates" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">
                  View Rates
                </Link>
              </div>
            </div>
            <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/images/gbf/Bonefish-Fishing-Lodge.jpg"
                alt="Bonefish Lodge on Bottle Creek"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ background: "var(--background)" }}>
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-ocean-600 font-semibold uppercase tracking-widest text-sm mb-3">
              Quick Answers
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="mt-4 text-slate-600 text-lg">
              The key trip-planning questions guests usually ask before they book dates.
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-4">
            {homepageFaqItems.map((item) => (
              <div key={item.question} className="card p-6">
                <h3 className="text-lg font-bold mb-2">{item.question}</h3>
                <p className="text-slate-600 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/faq" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">
              Full FAQ
            </Link>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
