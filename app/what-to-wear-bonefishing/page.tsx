import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "A packing list for staying cool, spotting fish and protecting your feet on North Caicos.";
export const metadata = pageMetadata({
  title: "What to Wear Bonefishing in Turks & Caicos: Gear Guide",
  description:
    "Wear a light long-sleeved shirt and a hat on the Bottle Creek flats. Polarised sunglasses cut glare so you can track bonefish in shallow water.",
  path: "/what-to-wear-bonefishing/",
});
export default function Page() {
  return (
    <Guide
      title="What to wear bonefishing in Turks & Caicos"
      lead={description}
      answer="Wear a light, breathable long-sleeve UPF shirt, lightweight trousers or shorts, a hat and a neck gaiter. Polarised sunglasses cut glare so you can track bonefish on the flats. For occasional wading, pair light sandals with neoprene socks to protect your feet from shells and sand."
      image={[
        "gallery/ideal-gear-for-bonefishing.jpg",
        "Clothing and gear for the flats",
      ]}
      links={[
        ["/diy/", "Kayak fishing and wading"],
        ["/learn/tackle-and-gear/", "Tackle and gear"],
        ["/fishing/", "Guided fishing"],
      ]}
      questions={[
        [
          "Do I need specialist clothing?",
          "No. Light, breathable fabrics and good coverage matter more than specialist kit.",
        ],
        [
          "Do I need heavy boots?",
          "No. Light sandals and neoprene socks usually keep your feet cooler while protecting your soles.",
        ],
        [
          "Can I ask about my gear?",
          "Yes. Send your dates and tell us what you already own.",
        ],
      ]}
    >
      <Notes
        items={[
          [
            "How should I dress for the sun?",
            "Expect strong reflections during 6–8 hours on the water. Choose light colours and full coverage, including a hat or cap and a buff.",
            "clothing",
          ],
          [
            "Which lenses work best?",
            "Copper or amber polarised lenses suit most conditions. Choose grey in very bright light. Wraparound frames block side glare and wind.",
            "sunglasses",
          ],
          [
            "What shoes should I wear?",
            "Most fishing is from the boat. For light wading, Teva-style sandals protect against sharp shells, coral and rough patches. Neoprene socks reduce sand rub. Choose trainers if you prefer closed shoes.",
            "footwear",
          ],
          [
            "What extras help?",
            "Bring high SPF sunscreen, preferably reef-safe, SPF lip balm and a light rain jacket. Lightweight sun gloves are optional.",
            "gear",
          ],
          [
            "What should I avoid?",
            "Leave heavy cotton, heat-trapping dark colours and non-polarised sunglasses at home. Never wade barefoot.",
            "what-not-to-wear",
          ],
          [
            "What goes on my packing list?",
            "Pack 2–3 long-sleeve fishing shirts, 1–2 pairs of trousers or shorts, polarised glasses, a hat and buff. Add sandals, neoprene socks, sunscreen, lip balm and a light rain jacket.",
            "packing-list",
          ],
          [
            "Where can I get local advice?",
            "Ask us about your kit when you plan your guided day.",
            "planning",
          ],
        ]}
      />
    </Guide>
  );
}
