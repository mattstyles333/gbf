import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "Compare weather, temperatures and bonefish activity across the four seasons on North Caicos.";
export const metadata = pageMetadata({
  title: "Best Time to Bonefish in Turks & Caicos",
  description:
    "Bonefish live in Turks & Caicos year-round. November through June brings the most consistent weather, and winter is best for tailing fish.",
  path: "/learn/seasons/",
});
export default function Page() {
  return (
    <Guide
      title="When to bonefish in Turks & Caicos"
      lead={description}
      answer="November through June brings the most consistent weather, water conditions and bonefish activity in Turks & Caicos. Winter is the best time for tailing fish. Bonefish live here year-round, so any season can produce excellent fishing if you adapt to the weather."
      image={[
        "gallery/endless-flats.jpg",
        "Open water on the North Caicos flats",
      ]}
      links={[
        ["/learn/bonefish-season/", "When larger bonefish spawn"],
        ["/fishing/tides/", "How to fish each tide"],
      ]}
      questions={[
        [
          "Do bonefish leave for the summer?",
          "No. Unlike some destinations, the Caicos Islands have resident bonefish in numbers throughout the year.",
        ],
        [
          "When do fish school together?",
          "Warm water and calm winds in spring encourage schooling.",
        ],
        [
          "When should I look for tails in summer?",
          "Try the cooler hours of early morning and late evening.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "What is autumn like?",
            "Autumn is excellent for large bonefish. Expect generally pleasant conditions, with a chance of cool weather or late hurricanes. Average high: 80°F. Low: 70°F.",
          ],
          [
            "How cool does winter get?",
            "Winter days reach the 70s and nights the 60s. Watch for cool, cloudy, windy or rainy spells. Average high: 77°F. Low: 66°F.",
          ],
          [
            "Why fish in spring?",
            "Calm winds and warmer water bring bonefish together in schools, giving you chances to cast at larger fish. Average high: 82°F. Low: 72°F.",
          ],
          [
            "When should I fish in summer?",
            "Look for tails early in the morning and late in the evening. The midday sun can be intense, but fishing can be outstanding. Average high: 88°F. Low: 78°F.",
          ],
        ]}
      />
    </Guide>
  );
}
