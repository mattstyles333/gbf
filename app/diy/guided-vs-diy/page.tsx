import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "Compare the reach of a guided skiff with short kayak sessions on familiar water.";
export const metadata = pageMetadata({
  title: "Guided Fishing or Kayak Access: Which Is Right for You?",
  description:
    "Visiting from Providenciales? A guided day costs $784 for two with tax. Experienced anglers staying longer can fish by kayak after that first day.",
  path: "/diy/guided-vs-diy/",
});
export default function Page() {
  return (
    <Guide
      title="Should I fish with a guide or by kayak?"
      lead={description}
      answer="Start with a guided skiff day on Bottle Creek. Your guide can show you how to spot fish through glare and read the changing tide. If you already wade quietly and handle wind confidently, use a kayak later for short trips back to familiar flats."
      image={[
        "gallery/solo-on-the-flats-of.jpg",
        "Fishing independently on the flats",
      ]}
      links={[
        ["/fishing/", "Guided days"],
        ["/diy/fishing-kayaks/", "Kayak access"],
      ]}
      questions={[
        [
          "What if I’m an intermediate angler?",
          "Unfamiliar flats can frustrate even intermediate anglers. Start with local guidance.",
        ],
        [
          "Can I reach every flat by kayak?",
          "No. Some productive flats lie beyond practical kayak range.",
        ],
        [
          "Can I add kayaking to a lodge trip?",
          "Yes, after a guided day when conditions and experience suit.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "What difference does a guide make?",
            "A guide reads depth and fish movement, helps you catch the right tide and reaches productive water by boat. Ask about changing weather, channels, sharp coral and stingrays before wading.",
          ],
          [
            "When does a kayak help?",
            "A kayak gives you quiet access to nearby water once you know the safe approach. Use it for extra fishing time after a guided trip.",
          ],
        ]}
      />
    </Guide>
  );
}
