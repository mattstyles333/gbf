import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "How to hold, revive and release a bonefish on the North Caicos flats.";
export const metadata = pageMetadata({
  title: "Catch & Release Bonefish Handling in Turks & Caicos",
  description:
    "Releasing a bonefish on the North Caicos flats? Wet your hands, support its belly and tail, and check for sharks before letting it go.",
  path: "/learn/catch-and-release/",
});
export default function Page() {
  return (
    <Guide
      title="How to release a bonefish"
      lead={description}
      answer="Wet your hands before touching a bonefish. Keep the fish horizontal with one hand under its belly and the other near its tail. Hold it gently but firmly, without squeezing. Revive a tired fish in the water and check for sharks before letting it go."
      image={[
        "gallery/gentle-release.jpg",
        "Supporting a bonefish for release",
      ]}
      links={[["/learn/tackle-and-gear/", "Match your tackle to the fish"]]}
      questions={[
        [
          "Why wet my hands?",
          "Dry hands strip the protective mucus layer that helps the fish fight infection.",
        ],
        [
          "Can I hold a bonefish by the jaw?",
          "Never by the jaw alone. Hanging vertically puts pressure on internal organs.",
        ],
        [
          "What should I check before release?",
          "Look for sharks and other predators that could take the fish immediately.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "How do I reduce stress?",
            "Plan the release before you cast so you can work quickly. Match tackle to the fish to avoid exhausting it. A fast 8-weight suits the North Caicos flats.",
          ],
          [
            "How should I support the fish?",
            "Spread its weight between your hands. Squeezing the midsection or holding the fish upright out of water can damage internal organs.",
          ],
          [
            "How do I revive a tired fish?",
            "If the fish looks sluggish or stressed, hold it upright in the water. Move it gently back and forth so water passes through its gills. Careful handling helps bonefish survive release.",
          ],
        ]}
      />
    </Guide>
  );
}
