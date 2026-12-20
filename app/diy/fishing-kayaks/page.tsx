import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "Kayak sizes, hire and launch access at the lodge on Bottle Creek.";
export const metadata = pageMetadata({
  title: "Fishing Kayaks: Access After a Guided Day",
  description:
    "After a guided day, experienced anglers can hire an 11 ft or 14 ft kayak for $110 a day plus tax and launch from the lodge on Bottle Creek.",
  path: "/diy/fishing-kayaks/",
});
export default function Page() {
  return (
    <Guide
      title="Fishing kayaks on Bottle Creek"
      lead={description}
      answer="We offer 11 ft and 14 ft fishing kayaks for $110 per day plus tax on North Caicos. Rental includes paddles and a life vest. Start with a guided day and local water briefing. Experienced anglers can then rent separately or launch from the lodge when the tide and conditions suit."
      image={["gbf/Manta_Ray.png", "Fishing kayak available at the lodge"]}
      links={[
        ["/diy/", "Wading the flats"],
        ["/rates/", "Trips and rates"],
      ]}
      questions={[
        [
          "Can I rent without staying at the lodge?",
          "Yes, after a guided day if conditions and experience suit.",
        ],
        [
          "Does the Bottle Creek Flats Trip include rental?",
          "Yes. Rental and cleaning are included, with kayak access when appropriate.",
        ],
        [
          "Where do I launch?",
          "Lodge guests can launch directly from the property on Bottle Creek.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "What will my guide show me?",
            "Learn the safe routes, productive flats and tide windows before going alone. You need to read flats, wade safely and handle changing conditions independently.",
          ],
          [
            "Why fish from a kayak?",
            "Once you understand wind, tide and fish movement, you can approach quietly without motor noise. Sitting close to the water also helps with careful handling and quick release.",
          ],
        ]}
      />
    </Guide>
  );
}
