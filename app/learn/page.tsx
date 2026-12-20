import { Guide } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
import { gearPolicy } from "@/lib/site";
const description =
  "Plan your first day on the flats of Bottle Creek, from choosing a tide to releasing a bonefish.";
export const metadata = pageMetadata({
  title: "Learn About Bonefishing in Turks & Caicos",
  description:
    "Plan a day on the North Caicos flats, a ferry ride from Providenciales. Learn when to fish, which flies to pack and how to release a bonefish.",
  path: "/learn/",
});
export default function Page() {
  return (
    <Guide
      title="Learn about bonefishing"
      lead={description}
      answer="Start on the hard, sandy flats of Bottle Creek on North Caicos. Look for tailing fish in ankle- to calf-deep water. The falling tide often gives the clearest view. Take polarised glasses, light flats footwear and small flies that imitate shrimp or crabs."
      image={[
        "gallery/endless-flats.jpg",
        "Shallow flats stretching across North Caicos",
      ]}
      links={[
        ["/learn/seasons/", "Fishing seasons and weather"],
        ["/learn/bonefish-season/", "Bonefish spawning and larger fish"],
        ["/where-to-bonefish-turks-caicos/", "Where to bonefish"],
        ["/fishing/tides/", "Where to fish from flood to low slack"],
        ["/learn/tackle-and-gear/", "Rods, reels and leaders"],
        ["/what-to-wear-bonefishing/", "What to wear and pack"],
        ["/learn/bonefish-flies/", "Bonefish flies and sizes"],
        ["/learn/catch-and-release/", "Catch and release"],
        ["/faq/", "Trip planning questions"],
      ]}
      questions={[
        [
          "Can beginners fish here?",
          "Yes. A guide helps you spot fish, position yourself and time the cast.",
        ],
        [
          "When can I fish?",
          "Bonefish live here year-round. November through June brings the most consistent conditions.",
        ],
        [
          "Do I need tackle?",
          gearPolicy,
        ],
      ]}
    >
      <h2>Where should I start?</h2>
    </Guide>
  );
}
