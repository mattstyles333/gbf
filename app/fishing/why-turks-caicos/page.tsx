import { Guide, Note } from "@/components/fishing/guide";
import { pageMetadata } from "@/lib/seo";
const title = "Why Fish Turks & Caicos for Bonefish?";
const image = "/images/gallery/north-caicos-flats-around.jpg";
export const metadata = pageMetadata({
  title,
  image,
  path: "/fishing/why-turks-caicos/",
  description:
    "Clear flats, light fishing pressure and local guides make Bottle Creek a place to sight-fish for bonefish from the bow or on foot.",
});
export default function Why() {
  return (
    <Guide
      title={title}
      image={image}
      alt="Open flats around North Caicos"
      answer="Bottle Creek on North Caicos combines clear, shallow water with firm wading ground and very little fishing pressure. You can often see tails in six inches of water. Guides who grew up on these flats know where bonefish feed along channels and mangrove edges."
      faq={[
        {
          q: "How big are the fish?",
          a: "Schools of 2–4 lb fish are common on moving water. Bonefish average 4–5 lb. Larger singles and pairs can reach double figures.",
        },
        {
          q: "Can I fish year-round?",
          a: "Bonefish are resident year-round. Winter is the best time for tailing fish.",
        },
        {
          q: "Can I explore by kayak?",
          a: "Experienced anglers can kayak after a guided day learning the tides, flats and safe routes.",
        },
      ]}
    >
      <Note title="Why is it easier to see fish here?">
        <p>
          The clear water lets you spot a fish before it spots you. Wade
          ankle-deep or watch from the bow. The fish feed aggressively, but
          their speed makes each cast a challenge.
        </p>
        <p>
          Compared with busy flats in the Bahamas or Florida Keys, these waters
          are quiet. Fish see fewer anglers and are less accustomed to fishing
          pressure.
        </p>
      </Note>
      <Note
        title="How far are the flats?"
        links={[
          ["Guided fishing", "/fishing/"],
          ["Trip rates", "/rates/"],
          ["Fishing seasons", "/learn/seasons/"],
        ]}
      >
        <p>
          Open flats, grass beds, sand, creeks and channels are minutes from the
          lodge and dock. Bottle Creek remains lightly developed, with healthy
          mangrove edges and productive, protected water.
        </p>
        <p>
          Our local guiding tradition goes back decades. Darrel reads the tides
          and follows fish between these habitats.
        </p>
      </Note>
    </Guide>
  );
}
