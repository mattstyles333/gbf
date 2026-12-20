import { Guide, Note, Timeline } from "@/components/fishing/guide";
import { pageMetadata } from "@/lib/seo";
const image = "/images/gallery/darel-bonefishing-on-the-flats.jpg";
const title = "What to Expect on a Guided Bonefishing Day";
export const metadata = pageMetadata({
  title,
  description:
    "Fish Bottle Creek by skiff and on foot from 8am to about 2pm, in time for the 4:30pm ferry to Providenciales. A guided day costs $784 for two with tax.",
  path: "/fishing/guided-day/",
  image,
});
export default function GuidedDay() {
  return (
    <Guide
      title={title}
      image={image}
      alt="Darrel fishing the flats"
      answer="We usually fish Bottle Creek from 8am to about 2pm, in time for the 4:30pm ferry back to Providenciales. Start by wading beside your guide when conditions suit, then cast from the skiff. Tell Darrel early if you prefer the bow, more wading or a particular kind of water."
      faq={[
        {
          q: "Can we focus only on bonefish?",
          a: "Yes. Tell your guide what you want to target and we’ll shape the day around it.",
        },
        {
          q: "What if the bonefish slow down?",
          a: "We keep moving to find fish. We also carry spinning rods for barracuda, jacks and snapper.",
        },
        {
          q: "How many anglers can share?",
          a: "Up to two anglers per boat. The day costs $700, or $784 with 12% TCI tax.",
        },
      ]}
    >
      <Note title="Who will guide me?">
        <p>
          Darrel is our primary guide and a Bottle Creek local. He’s spent
          decades fishing and guiding these creeks, channels, sandy shallows and
          feeding lanes. Other guides may take trips when we’re busy.
        </p>
      </Note>
      <Timeline />
      <Note
        title="What makes a bonefish take so exciting?"
        links={[
          ["Guided day rates", "/rates/"],
          ["Tackle and gear", "/learn/tackle-and-gear/"],
        ]}
      >
        <p>
          Watch a tail break the surface, cast in the shallows and see the fish
          tip down to eat your fly. The first run is explosive. Pound for pound,
          bonefish are among the strongest fish in salt water.
        </p>
        <p>
          Gently turning a bonefish upside down often relaxes it for quick,
          clean fly removal. Unlike barracuda, bonefish have no sharp teeth, so
          you usually get your fly back.
        </p>
      </Note>
    </Guide>
  );
}
