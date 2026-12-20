import { Guide } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "Choose a pattern, colour and hook size for the flats around Bottle Creek.";
export const metadata = pageMetadata({
  title: "Best Bonefish Flies for Turks & Caicos",
  description:
    "Try a size 4 to 6 Crazy Charlie or a sparse pink and white Gotcha for bonefish on the clear, shallow flats around Bottle Creek.",
  path: "/learn/bonefish-flies/",
});
export default function Page() {
  return (
    <Guide
      title="Bonefish flies that work here"
      lead={description}
      answer="Start with a #4–#6 Crazy Charlie or a sparse pink and white Gotcha on the clear, shallow flats around Bottle Creek. Bonefish feed on small crustaceans, molluscs and fish. Present a light, subtle imitation confidently before trying a larger, flashier fly."
      image={["gbf/Crazy-Charlie.jpg", "Crazy Charlie bonefish fly"]}
      links={[["/learn/tackle-and-gear/", "Choose a rod and leader"]]}
      questions={[
        [
          "What should I try on a cloudy day?",
          "Try a Merkin. Bonefish rely more on vibration than sight in cloudy conditions.",
        ],
        ["How should I retrieve a shrimp fly?", "Use a jigging motion."],
        [
          "When should I change flies?",
          "Watch how fish respond as the tide and time of day change. Carry several patterns and try larger, brighter flies if subtle ones fail.",
        ],
      ]}
    >
      <section>
        <h2>Which patterns should I pack?</h2>
        <dl className="mt-6 divide-y">
          {[
            [
              "Crazy Charlie",
              "Pink/white, tan or beige · #4–#6",
              "This Bottle Creek classic imitates small, sand-coloured crustaceans.",
            ],
            [
              "Gotcha",
              "Pink/white, chartreuse/white or tan · #4–#6",
              "Small and sparse often works best. Almost any colour works, especially pink and white.",
            ],
            [
              "Crab flies",
              "Tan, brown or olive · #2–#6",
              "Fish these along the bottom to kick up sand and attract wary fish.",
            ],
            [
              "Shrimp flies",
              "Pink, tan or white · #4–#8",
              "Jig these rabbit fur or deer hair patterns to imitate shrimp.",
            ],
            [
              "Clouser Minnows",
              "Match colours to conditions",
              "These versatile streamers work for bonefish and other species. Vary wing size, colour and flash.",
            ],
            [
              "Merkin",
              "Tan, olive or cream · #4–#6",
              "This small tan crab imitation works well in cloudy weather.",
            ],
            [
              "Tingler",
              "White, pink or chartreuse · #4–#8",
              "Synthetic materials mimic small, transparent shrimp.",
            ],
            [
              "Permit flies",
              "Tan/white or yellow/white · #2–#4",
              "Try these larger, flashier flies for permit or bigger bonefish, especially in deeper water or when fish are selective.",
            ],
          ].map(([name, colour, text]) => (
            <div key={name} className="space-y-2 py-4">
              <dt className="text-lg font-semibold">{name}</dt>
              <dd className="text-muted-foreground">{colour}</dd>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Guide>
  );
}
