import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "How spawning affects the behaviour of larger bonefish in Turks & Caicos.";
export const metadata = pageMetadata({
  title: "Bonefish Season & Spawning in Turks & Caicos",
  description:
    "Bonefish in Turks & Caicos typically spawn in late spring through the end of May. Most spawning takes place in deeper channels, often offshore.",
  path: "/learn/bonefish-season/",
});
export default function Page() {
  return (
    <Guide
      title="When do bonefish spawn?"
      lead={description}
      answer="In Turks & Caicos, bonefish typically spawn in late spring through the end of May. Most spawning takes place in deeper channels, often offshore in deep ravines and cuts. Larger bonefish become more active and aggressive, making this an excellent time to target double-figure fish."
      image={[
        "gallery/double-figure-bonefish-alt.jpg",
        "A large bonefish supported above the water",
      ]}
      links={[["/learn/seasons/", "Compare all four seasons"]]}
      questions={[
        [
          "Does spawning always happen in spring?",
          "No. In some regions bonefish spawn year-round. Elsewhere spawning is seasonal.",
        ],
        [
          "What affects the timing?",
          "Water temperature, salinity and food availability all play a part.",
        ],
        [
          "Do bonefish travel to spawn?",
          "Yes. They can travel long distances to find feeding and spawning grounds.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "Where do bonefish live?",
            "Bonefish (Albula vulpes) inhabit shallow tropical and subtropical Atlantic waters, including the Caribbean Sea. They adapt to estuaries, lagoons and flats, even in strong currents and murky water. Inshore spawning habitats include coral reefs and mangroves.",
          ],
          [
            "How do bonefish spawn?",
            "Usually at night, fish release eggs and sperm into the water. Fertilisation happens outside the body. The current carries the eggs until they hatch into larvae.",
          ],
        ]}
      />
    </Guide>
  );
}
