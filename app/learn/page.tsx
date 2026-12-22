import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/PageHero";
import BookingCTA from "../components/BookingCTA";
import JsonLd from "../components/JsonLd";
import { breadcrumbList } from "../schema";

export const metadata: Metadata = {
  title: { absolute: "Learn to Bonefish in Turks & Caicos" },
  description:
    "Learn about bonefishing in the Turks & Caicos: seasons, bonefish behavior, flies, tackle, wading, and catch & release best practices.",
  alternates: {
    canonical: "/learn/",
  },
  openGraph: {
    title: "Learn to Bonefish in Turks & Caicos",
    description: "Learn about bonefishing: seasons, bonefish behavior, flies, tackle, wading, and catch & release best practices.",
    images: [
      {
        url: "/images/gallery/endless-flats.jpg",
        width: 1200,
        height: 630,
        alt: "Learn about bonefishing in Turks & Caicos",
      },
    ],
  },
};

export default function LearnPage() {
  const topics = [
    {
      href: "/learn/seasons",
      title: "Fishing Seasons",
      desc: "Weather, tides, and fish activity across autumn, winter, spring, and summer around Bottle Creek and the nearby North Caicos flats.",
      icon: "📅",
    },
    {
      href: "/learn/bonefish-season",
      title: "Bonefish Season & Spawning",
      desc: "When bonefish spawn in the Turks & Caicos, how it affects fishing, and why this is the peak period for large fish.",
      icon: "🌊",
    },
    {
      href: "/where-to-bonefish-turks-caicos",
      title: "Where to Bonefish",
      desc: "Why Bottle Creek in North Caicos is one of the most consistent bonefishing locations in the Turks & Caicos.",
      icon: "📍",
    },
    {
      href: "/fishing/tides",
      title: "Where to Fish by Tide",
      desc: "Which openings and flats to fish on early flood, mid flood, high slack, ebb, and low slack around Bottle Creek.",
      icon: "🕒",
    },
    {
      href: "/learn/tackle-and-gear",
      title: "Tackle & Gear",
      desc: "What rods, reels, leaders, flies, footwear, and sun gear make sense for Bottle Creek and the nearby North Caicos flats.",
      icon: "🎣",
    },
    {
      href: "/what-to-wear-bonefishing",
      title: "What to Wear Bonefishing",
      desc: "Clothing, polarised sunglasses, footwear, sun protection, and a quick packing checklist for Turks & Caicos flats fishing.",
      icon: "🧢",
    },
    {
      href: "/learn/bonefish-flies",
      title: "Bonefish Flies",
      desc: "The best flies for the Turks & Caicos: Crazy Charlie, Gotcha, Merkin, Clouser Minnows, and when to use each.",
      icon: "🪰",
    },
    {
      href: "/learn/catch-and-release",
      title: "Catch & Release Handling",
      desc: "How to handle bonefish with care: wet hands, horizontal hold, proper release technique, and predator awareness.",
      icon: "🐟",
    },
    {
      href: "/faq",
      title: "FAQ",
      desc: "Answers to common trip-planning questions about rates, ferry timing, tackle, lodge packages, and kayak access.",
      icon: "❓",
    },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Learn", path: "/learn/" },
        ])}
      />
      <PageHero
        title="Learn"
        subtitle="Everything you need to know to plan and make the most of your bonefishing trip to the Turks & Caicos."
      />
      <section className="py-16 sm:py-20" style={{ background: "var(--background)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topics.map((topic) => (
              <Link key={topic.href} href={topic.href} className="card p-8 group">
                <div className="text-4xl mb-4">{topic.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-ocean-600 transition-colors">
                  {topic.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">{topic.desc}</p>
                <span className="text-ocean-600 font-semibold text-sm group-hover:underline">
                  Read more &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
