import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "../components/PageHero";
import BookingCTA from "../components/BookingCTA";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should I bring?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Bring reef-friendly sunscreen, a hat, and polarized sunglasses. The breeze can feel cool, but sun protection still matters on the flats.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need polarized sunglasses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Polarized lenses help cut glare so you can spot fish more easily on the flats.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get lost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The mainland is usually visible and landmarks are easy to follow, but we still recommend fishing within the areas discussed during your briefing.",
      },
    },
    {
      "@type": "Question",
      name: "How deep is the water?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most fishing water is ankle to calf deep. Access channels can be much deeper and should be used only for travel between flats.",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: { absolute: "Kayak Bonefishing in Turks & Caicos, Guided First" },
  description:
    "Kayak access on North Caicos for experienced anglers, best used after a guided bonefishing day and local water briefing.",
  alternates: {
    canonical: "/diy/",
  },
  openGraph: {
    title: "Kayak Bonefishing in Turks & Caicos, Guided First",
    description: "Kayak access on North Caicos for experienced anglers, best used after a guided bonefishing day and local water briefing.",
    images: [
      {
        url: "/images/gallery/solo-on-the-flats-of.jpg",
        width: 1200,
        height: 630,
        alt: "Guided-first kayak access on the flats of North Caicos",
      },
    ],
  },
};

export default function DIYPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        title="Kayak Access After a Guided Day"
        subtitle="Self-guided fishing is best treated as an add-on for experienced anglers after you understand the local tides, channels, and safe access."
      />
      <section className="py-16 sm:py-20" style={{ background: "var(--background)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-5">
                Start With Local Guidance
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-5">
                We recommend booking a guided skiff day first. The local water changes
                quickly with tide, wind, and light, and a guide gives you the best chance
                to learn the safe routes and productive flats before fishing independently.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                The Bonefish Lodge is situated directly across from good wading flats
                and the kayak launch is directly from the lodge. That access can be useful
                once you know where to go, but it should not replace a first guided day if
                you are new to Bottle Creek. It is approximately three-quarters of a mile
                from the water&apos;s edge at the lodge across to the mangroves of the closest
                productive flat.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Kayak access works best as extra water time after a guided trip, especially
                for anglers who already read flats, manage wind and tides, and wade quietly.
                If you are unsure, send your dates and we&apos;ll steer you toward the right
                guided plan first.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/book/?trip=day" className="btn-primary">
                  Check my dates
                </Link>
                <Link href="/diy/fishing-kayaks" className="btn-outline !text-ocean-700 !border-ocean-400">
                  Kayak Access Details
                </Link>
              </div>
            </div>
            <div className="relative h-80 sm:h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/images/gallery/solo-on-the-flats-of.jpg"
                alt="Guided-first kayak access in North Caicos"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-8 max-w-2xl">
            <div className="card overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/images/gbf/Manta_Ray.png"
                  alt="Fishing Kayaks"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Fishing Kayaks</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Available in 11ft and 14ft sizes for flats fishing. Rent kayaks at the
                  lodge or separately after we confirm the fit for your experience, dates,
                  and conditions.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Kayaks are quiet and easy to launch, but they are best used by anglers
                  who have already had a guided orientation to the flats, channels, and safe access.
                </p>
                <Link href="/diy/fishing-kayaks" className="text-ocean-600 font-semibold text-sm hover:underline">
                  Learn more &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wading FAQ */}
      <section className="py-16 sm:py-20" style={{ background: "var(--card-bg)" }}>
        <div className="section-container">
          <h2 className="text-3xl font-bold mb-8">Wading for Bonefish</h2>
          <div className="max-w-3xl space-y-6 text-slate-600 leading-relaxed">
            <p>
              Wading for bonefish on the flats of North Caicos can be a productive way
              to stalk bonefish when they are a little wary and particularly during the
              middle of the day when the sun is high and visibility is good.
            </p>
            <p>
              The flats of North Caicos are ideal for wading — for the most part they are
              firm and sandy. We recommend comfortable footwear — just enough to protect
              the soles in case of a broken shell or piece of coral. Many anglers prefer
              Teva-type sandals with neoprene socks to limit sand rub.
            </p>
            <p>
              The water tends to be ankle deep to calf deep where we fish. There are
              channels that we use to navigate from one flat to another that can be up to
              8 feet deep, but you won&apos;t be anywhere close when wading. The mainland
              is almost always in sight, so landmarks are readily available.
            </p>
            <div className="mt-8">
              <h3 className="font-bold text-foreground mb-3">FAQ</h3>
              <div className="space-y-4">
                {[
                  { q: "What should I bring?", a: "Reef-friendly sunscreen, hat, and polarized sunglasses. The breeze can be deceptive — protect yourself even when it feels cool." },
                  { q: "Polarized sunglasses?", a: "Yes — check for polarization by looking through two pairs and rotating one 90 degrees. Broad sides are appreciated on the flats to limit glare and wind from the side." },
                  { q: "Can I get lost?", a: "No — the mainland is almost always visible and the flats lie between East Bay Cay and the mainland, 1–2 miles across. Landmarks are always available." },
                  { q: "How deep?", a: "Ankle to calf deep in the fishing areas. Channels up to 8ft must be navigated to reach the best wading water." },
                ].map((faq, i) => (
                  <div key={i} className="bg-slate-50 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-1">{faq.q}</h4>
                    <p className="text-sm text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
