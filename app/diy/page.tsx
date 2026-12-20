import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "How to reach the wading flats across from the lodge on Bottle Creek.";
export const metadata = pageMetadata({
  title: "DIY Bonefishing in Turks & Caicos by Kayak",
  description:
    "Experienced anglers can fish Bottle Creek by kayak after a guided day. Learn the tides and safe routes before launching from the lodge.",
  path: "/diy/",
});
export default function Page() {
  return (
    <Guide
      title="Kayak bonefishing, after a guided day"
      lead={description}
      answer="Fish Bottle Creek with a guide first to learn the tides, channels and safe routes. Experienced anglers can then launch a kayak from the lodge when conditions suit. Choose an 11 ft or 14 ft kayak for $110 per day plus tax."
      image={[
        "gallery/solo-on-the-flats-of.jpg",
        "An angler on the North Caicos flats",
      ]}
      links={[
        ["/diy/fishing-kayaks/", "Kayak sizes and rental"],
        ["/diy/guided-vs-diy/", "Compare guided and independent fishing"],
        ["/lodge/", "Stay on Bottle Creek"],
      ]}
      questions={[
        [
          "What should I bring?",
          "Bring reef-friendly sunscreen, a hat and polarised sunglasses. A cool breeze can disguise the strength of the sun.",
        ],
        [
          "Do I need polarised sunglasses?",
          "Yes. Broad sides limit glare and wind. Check polarisation by looking through two pairs and rotating one 90 degrees.",
        ],
        [
          "Can I get lost?",
          "The mainland is usually visible. The flats span 1–2 miles between East Bay Cay and the mainland. Follow landmarks within the area covered in your briefing.",
        ],
        [
          "How deep is the water?",
          "Fish in ankle- to calf-deep water. Travel channels reach 8 feet. Keep clear of them when wading.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "How far is the nearest flat?",
            "From the lodge launch, the mangroves on the nearest productive flat lie about three-quarters of a mile away. Wind, tide and light change quickly. Ask your guide about the crossing before heading out.",
          ],
          [
            "Who should paddle out?",
            "Kayaks give experienced anglers extra fishing time after a guided skiff day. You should already read flats, manage wind and tides, and wade quietly. Ask about separate rental or lodge access for your dates.",
          ],
          [
            "When is wading useful?",
            "Try stalking wary fish at midday when the high sun improves visibility. Most flats are firm and sandy. Teva-style sandals protect against broken shells and coral. Neoprene socks reduce sand rub.",
          ],
        ]}
      />
    </Guide>
  );
}
