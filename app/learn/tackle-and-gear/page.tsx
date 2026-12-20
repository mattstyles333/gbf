import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
import { gearPolicy } from "@/lib/site";
const description =
  "Rods, reels, leaders and wading gear for Bottle Creek and the nearby North Caicos flats.";
export const metadata = pageMetadata({
  title: "Bonefish Tackle & Gear for Turks & Caicos",
  description:
    "Tackle is included on a guided day at Bottle Creek. Bring your own fly rod and reel or hire ours for $60 plus tax. See which leaders and flies to pack.",
  path: "/learn/tackle-and-gear/",
});
export default function Page() {
  return (
    <Guide
      title="Bonefish tackle and gear"
      lead={description}
      answer={`Bring a 9-foot 7- or 8-weight rod for bonefish on North Caicos. Pair it with a smooth drag reel, at least 150 yards of backing and a weight-forward floating line. ${gearPolicy}`}
      image={[
        "gallery/ideal-gear-for-bonefishing.jpg",
        "Bonefishing gear for North Caicos",
      ]}
      links={[
        ["/learn/bonefish-flies/", "Compare eight fly patterns"],
        ["/what-to-wear-bonefishing/", "Pack for the flats"],
      ]}
      questions={[
        [
          "What about permit or barracuda?",
          "Bring a heavier 9-foot 9- or 10-weight rod.",
        ],
        [
          "Can I hire fly gear?",
          gearPolicy,
        ],
        [
          "What should I pack for kayak fishing?",
          "Plan for spare leaders, flies, footwear and sun protection before you travel.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "Which leaders and flies suit shallow water?",
            "Match a 9–12 foot abrasion-resistant saltwater leader to conditions. Most anglers use 8–12 lb tippet. Pack Crazy Charlies, Gotchas, shrimp and crab patterns in subtle natural colours with a few brighter options.",
          ],
          [
            "What do I need for wading?",
            "Pack polarised sunglasses, a long-sleeve sun shirt, hat, neck cover and sunscreen. Light flats shoes or sandals protect your soles. Neoprene socks reduce sand rub on longer wades.",
          ],
        ]}
      />
    </Guide>
  );
}
