import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/PageHero";
import BookingCTA from "../components/BookingCTA";
import { siteConfig, tripFacts } from "../content";
import { cancellationPolicy, costs, extraDays, gearPolicy } from "../trip";

export const metadata: Metadata = {
  title: "Bonefishing Rates — Turks & Caicos",
  description:
    "Transparent bonefishing rates for the Turks & Caicos. Full-day guided trips from $700, lodge packages from $1,250 per person. No hidden fees.",
  alternates: {
    canonical: "/rates/",
  },
  openGraph: {
    title: "Bonefishing Rates — Turks & Caicos",
    description: "Transparent bonefishing rates for the Turks & Caicos. Guided trips from $700, lodge packages from $1,250 per person.",
    images: [
      {
        url: "/images/gallery/fishing-along-the-mangroves.jpg",
        width: 1200,
        height: 630,
        alt: "Bonefishing rates and packages in Turks & Caicos",
      },
    ],
  },
};

const offerCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Great Bone Fishing Rates and Packages",
  url: `${siteConfig.baseUrl}/rates/`,
  itemListElement: [
    {
      "@type": "Offer",
      name: "Full-Day Guided Bonefishing Trip",
      description:
        "Full-day guided bonefishing trip on classic flats skiff for up to two guests on North Caicos and Bottle Creek flats.",
      price: "700",
      priceCurrency: "USD",
      url: `${siteConfig.baseUrl}/rates/#guided`,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "700",
        priceCurrency: "USD",
        unitText: "per boat plus 12% TCI tax",
      },
      itemOffered: {
        "@type": "Service",
        name: "Guided bonefishing trip",
        serviceType: "Guided flats fishing",
        areaServed: "North Caicos, Turks and Caicos Islands",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
          url: siteConfig.baseUrl,
        },
      },
    },
    {
      "@type": "Offer",
      name: "4 Nights / 3 Days Lodge Package",
      description:
        "Bonefish Lodge package with four nights lodging, guided fishing, kayak access when appropriate, transfers, breakfast and lunch on guided day.",
      price: "1250",
      priceCurrency: "USD",
      url: `${siteConfig.baseUrl}/rates/#lodge-packages`,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "1250",
        priceCurrency: "USD",
        unitText: "per person plus 12% TCI tax",
      },
      itemOffered: {
        "@type": "Service",
        name: "Bonefishing lodge package",
        serviceType: "Lodging and fishing package",
        areaServed: "Bottle Creek, North Caicos",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
          url: siteConfig.baseUrl,
        },
      },
    },
    {
      "@type": "Offer",
      name: "Fishing Kayak Access",
      description:
        "Daily fishing kayak access for experienced anglers, recommended after a guided day on Bottle Creek and North Caicos flats.",
      price: "110",
      priceCurrency: "USD",
      url: `${siteConfig.baseUrl}/rates/#diy-options`,
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "110",
        priceCurrency: "USD",
        unitText: "per day plus 12% TCI tax",
      },
      itemOffered: {
        "@type": "Service",
        name: "Fishing kayak access",
        serviceType: "Guided-first bonefishing kayak access",
        areaServed: "Bottle Creek, North Caicos",
        provider: {
          "@type": "LocalBusiness",
          name: siteConfig.name,
          url: siteConfig.baseUrl,
        },
      },
    },
  ],
};

export default function RatesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogSchema) }}
      />
      <PageHero
        title="Bonefishing Rates"
        subtitle="Transparent pricing for guided fishing and lodge packages in the Turks & Caicos. No hidden fees."
      />
      <section className="py-16 sm:py-20" style={{ background: "var(--background)" }}>
        <div className="section-container">
          <div className="max-w-5xl mx-auto mb-12 grid gap-4 lg:grid-cols-3">
            <div className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-600 mb-2">From Providenciales</p>
              <h2 className="text-xl font-bold mb-2">Guided Day Trips</h2>
              <p className="text-sm text-slate-600 mb-4">For anglers who want a single polished skiff day with local guidance.</p>
              <div className="flex gap-3 flex-wrap">
                <Link href="#guided" className="text-ocean-700 font-semibold hover:underline">See guided rate</Link>
                <Link href="/book/?trip=day" className="text-ocean-700 font-semibold hover:underline">Check my dates</Link>
              </div>
            </div>
            <div className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-600 mb-2">Staying Over</p>
              <h2 className="text-xl font-bold mb-2">Lodge Packages</h2>
              <p className="text-sm text-slate-600 mb-4">Stay on Bottle Creek with guided fishing first and kayak access when appropriate.</p>
              <div className="flex gap-3 flex-wrap">
                <Link href="#lodge-packages" className="text-ocean-700 font-semibold hover:underline">See package</Link>
                <Link href="/lodge" className="text-ocean-700 font-semibold hover:underline">View lodge</Link>
              </div>
            </div>
            <div className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-600 mb-2">After a Guided Day</p>
              <h2 className="text-xl font-bold mb-2">Kayak Access</h2>
              <p className="text-sm text-slate-600 mb-4">Kayak access is best for experienced anglers after they understand the local water.</p>
              <div className="flex gap-3 flex-wrap">
                <Link href="#diy-options" className="text-ocean-700 font-semibold hover:underline">See kayak rate</Link>
                <Link href="/diy" className="text-ocean-700 font-semibold hover:underline">Guided-first advice</Link>
              </div>
            </div>
          </div>

          {/* Guided */}
          <div id="guided" className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-2">Guided Fishing</h2>
            <p className="text-slate-600 mb-8">
              Straightforward guided, lodge, and kayak-access pricing for anglers who want great
              water without resort-style markup. We&apos;ll help you choose the option that
              best fits your budget, experience, and trip goals.
            </p>
            <div className="card p-8 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold">Full-Day Guided Trip</h3>
                  <p className="text-slate-600 text-sm mt-1">8am start · Back by 2pm · 4:30pm ferry-friendly return</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-ocean-700">$700</div>
                  <div className="text-slate-600 text-sm">+ 12% TCI tax</div>
                </div>
              </div>
              <p className="text-slate-600 mb-6">
                Our guided fishing is conducted on classic flats skiffs — enough power
                to get up and run but with a shallow draft that polishes and glides
                across the flats. Whether you prefer to wade or pole, we take you to
                flats that offer fantastic stalking — and there will not be another
                angler in sight.
              </p>
              <p className="text-slate-600 mb-6">
                Most of our fishing takes place on the hard-bottom flats around North Caicos
                and Bottle Creek. Bonefish can be found on all tides, but the falling tide is
                often the most visual, with fish dropping from the mangroves and following cuts
                and channels toward deeper water.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Classic flats skiff with expert guide",
                  "Tackle included",
                  "8am start, back by 2pm, and back on the 4:30pm ferry",
                  "Up to 2 guests per boat",
                  "Fly rod and reel: bring your own or hire ours for $60 + tax",
                  "Fishing license available ($15/day)",
                  "$175 deposit to confirm booking",
                  "Balance in cash on the day",
                  "We help match dates to tides and conditions",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <svg className="w-4 h-4 text-ocean-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-600 mt-6">
                Day-trip guests take the ferry from Providenciales — see{" "}
                <Link href="/travel" className="text-ocean-700 font-semibold hover:underline">Getting Here</Link>{" "}
                for times and the {tripFacts.ferryFareRoundTrip} round trip fare. We meet you at the Bellefield Landing ferry terminal and take you to the boats.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/book/?trip=day" className="btn-primary">Check my dates</Link>
                <Link href="/fishing" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">See Fishing Areas</Link>
                <Link href="/travel" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">Getting Here</Link>
              </div>
            </div>

            <p className="text-slate-600 text-sm">
              <strong className="text-foreground">Note:</strong> We&apos;d rather be honest about tides,
              wind, and angler fit than push you into the wrong dates. Reach out first and
              we&apos;ll recommend the best plan for your group.
            </p>
          </div>

          {/* Lodge Packages */}
          <div id="lodge-packages" className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-2">Lodge Packages</h2>
            <p className="text-slate-600 mb-8">
              Combine comfortable lodge accommodation with guided fishing and kayak access
              when it fits your experience. Minimum stay is three nights.
            </p>
            <div className="card overflow-hidden mb-8">
              <div className="p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold">4 Nights / 3 Days Package</h3>
                    <p className="text-slate-600 text-sm mt-1">Double occupancy · Based on 2 anglers</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-ocean-700">$1,250</div>
                    <div className="text-slate-600 text-sm">per person + 12% TCI tax</div>
                  </div>
                </div>
                <p className="text-slate-600 mb-6">
                  Stay at the Bonefish Lodge on Bottle Creek and fish the pristine flats of
                  North Caicos with a guided day first. If your experience and conditions fit,
                  kayak access can add extra time on known water after your guide has oriented
                  you to the flats.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {[
                    "4 nights lodge accommodation",
                    "1 guided day on flats skiff",
                    "Kayak-access days when appropriate",
                    "Guided day comes first for local water and safety",
                    "Transfers to and from the Bellefield Landing ferry terminal",
                    "Breakfast and lunch on guided day",
                    "Kayak rental and cleaning fee",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-ocean-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="bg-slate-50 rounded-lg p-4 text-sm">
                  <strong className="text-foreground">Additional Days:</strong>
                  <ul className="mt-2 space-y-1 text-slate-600">
                    <li>Guided day during your stay: <strong>${extraDays.guidedUsd} per boat</strong> + {costs.taxPercent}% tax (${extraDays.guidedAllInUsd})</li>
                    <li>Lodge night and guided day: <strong>${extraDays.guidedWithLodgeNightUsd.toLocaleString("en-US")} per boat</strong>, 2 anglers sharing, + {costs.taxPercent}% tax (${extraDays.guidedWithLodgeNightAllInUsd.toLocaleString("en-US")})</li>
                    <li>Extra kayak-access day: <strong>{tripFacts.extraSelfGuidedDayPrice}/person/day</strong></li>
                  </ul>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/book/?trip=lodge" className="btn-primary">Check my dates</Link>
                  <Link href="/lodge" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">View Lodge</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Kayak Access */}
          <div id="diy-options" className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-2">Kayak Access</h2>
            <div className="card p-8">
              <h3 className="text-lg font-bold mb-4">Kayak Rental (Experienced Anglers)</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                We recommend booking a guided day first. Kayak access is only a good fit when
                you can read flats, manage tides, and understand the safe routes from the lodge.
              </p>
              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <span className="text-slate-600">Kayak rental per day</span>
                <strong className="text-ocean-700">$110 + tax</strong>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-slate-600">Available sizes</span>
                <span>11ft and 14ft</span>
              </div>
              <Link href="/diy/fishing-kayaks" className="text-ocean-600 font-semibold text-sm mt-4 inline-block hover:underline">
                Learn more about kayaks &rarr;
              </Link>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/book/?trip=day" className="btn-primary">Check my dates</Link>
                <Link href="/diy" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">Guided-First Advice</Link>
              </div>
            </div>
          </div>

          {/* Important Info */}
          <div className="max-w-3xl mx-auto">
            <div className="card p-6 mb-8 bg-white">
              <h3 className="text-xl font-bold mb-3">Ready to Turn a Rate Into a Plan?</h3>
              <p className="text-slate-600 mb-4">
                Start with your dates and trip goals. We&apos;ll tell you which rate, package, and tide window make the most sense for your group.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book/" className="btn-primary">Check my dates</Link>
                <Link href="/travel" className="btn-outline !text-ocean-700 !border-ocean-400 hover:!bg-ocean-50">Travel Info</Link>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-6">
              <h3 className="font-bold text-amber-800 mb-3">Important Information</h3>
              <ul className="space-y-2 text-sm text-amber-700">
                <li>• A $175 deposit is required to confirm any booking, once your dates are agreed</li>
                <li>• {cancellationPolicy}</li>
                <li>• Deposits can be made by credit card or PayPal</li>
                <li>• The balance can be paid in cash on the day, or the day before by Venmo, card, or PayPal</li>
                <li>• Card, PayPal, and Venmo payments add a 3.5% processing charge</li>
                <li>• Venmo: @Kevin-Styles-1</li>
                <li>• {gearPolicy}</li>
                <li>• All rates are in US Dollars</li>
                <li>• 12% TCI Government tax applies to all rates</li>
                <li>• Fishing licenses are required and available at $15/day</li>
                <li>• We limit guests to two per boat for safety and experience quality</li>
              </ul>
              <Link href="/deposit/" className="mt-4 inline-flex min-h-6 items-center text-sm font-semibold text-amber-800 underline underline-offset-4">
                Dates agreed? Pay your ${costs.depositUsd} deposit
              </Link>
            </div>
          </div>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
