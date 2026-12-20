import { Grid } from "@/components/gallery/grid";
import { lodgeImages, prepare } from "@/components/gallery/photos";
import { Section } from "@/components/site/section";
import { CtaBand } from "@/components/site/cta-band";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Photo Gallery — Bonefishing in Turks & Caicos",
  path: "/gallery/",
  description:
    "See photos of anglers wading the shallow flats of North Caicos, the view from a flats skiff and the inside of our lodge on Bottle Creek.",
  image: "/images/gallery/fishing-along-the-mangroves.jpg",
});

const captions = {
  "derral-bonefish": "Darrel with a bonefish in shallow water.",
  "fishing-along-the-mangroves": "The skiff follows the mangroves.",
  "double-figure-bonefish": "An angler holds a bonefish just above the water.",
  "calf-deep-wading-for": "Wading calf-deep across a pale flat.",
  "beautiful-water": "Clear water off the bow.",
  "another-school-size-bonefish": "A bonefish held above the shallows.",
  "big-north-caicos-bonefish": "Two anglers lean over a North Caicos bonefish.",
  "darel-bonefishing-on-the-flats": "Darrel holds a bonefish on the flats.",
  "double-figure-bonefish-alt":
    "An angler lifts a bonefish beside his fly rod.",
  "east-bay-cay-flat": "A bonefish on the East Bay flat.",
  "endless-flats": "Clouds stretch across the flats.",
  "first-bone-of-the-day": "An angler on the flats with a bonefish.",
  "gallery-capture-00": "An angler in blue holds a bonefish.",
  "gallery-capture-01": "Anglers aboard the skiff.",
  "gallery-capture-02": "Standing on the bow over turquoise water.",
  "gallery-capture-05": "A bonefish in hand under a blue sky.",
  "gallery-capture-06": "An angler with a bonefish at the bow.",
  "gallery-capture-07": "The skiff in the distance across the flat.",
  "gallery-capture-08": "A bonefish held out over the skiff.",
  "gallery-capture-09": "A skiff tied alongside the dock.",
  "gallery-capture-10": "An angler in blue on the North Caicos flats.",
  "gentle-release": "A bonefish slips back into the water.",
  "ideal-gear-for-bonefishing": "Rods and reels laid out on deck.",
  "just-beautiful-bonefish": "An angler stands at the water’s edge.",
  "last-release-of-the-day": "A bonefish blends into the bottom.",
  "mangrove-roots": "An angler holds a fish near the mangroves.",
  "my-first-bonefish": "An angler kneels with a bonefish.",
  "north-caicos-flats-around": "A lone angler crosses the North Caicos flats.",
  "not-the-biggest-but-beautiful": "An angler seated at the helm.",
  "on-the-flats-of-the-turks": "A bonefish on the Turks & Caicos flats.",
  "saw-this-guy-coming-from": "A bonefish held across the water.",
  "sightfishing-for-bonefish": "Sight fishing from the skiff.",
  "solo-on-the-flats-of": "Wading alone on the flats.",
  "tailing-bonefish": "A bonefish tail breaks the surface.",
  "the-great-bonefishing": "An angler holds a bonefish beside a rod.",
  "the-release": "Hands guide a bonefish back into the water.",
  "too-skinny-for-the-flats": "An angler with a fish in the shallows.",
  "typical-flat-in-better": "Clouds over a shallow flat.",
  "gallery-capture-03": "An angler in red on the flats.",
  "gallery-capture-04": "An angler holds a fish beside the water.",
};

export default async function GalleryPage() {
  const images = await prepare([
    ...Object.entries(captions).map(([name, alt]) => ({
      src: `/images/gallery/${name}.jpg`,
      alt,
    })),
    {
      src: "/images/gallery/bottle-creek-aerial-map.png",
      alt: "Bottle Creek seen from above.",
    },
    ...lodgeImages,
  ]);
  return (
    <>
      <Section>
        <h1 className="mb-8">North Caicos photo gallery</h1>
        <Grid images={images} masonry />
      </Section>
      <CtaBand
        heading="When can you fish Bottle Creek?"
        lead="We’ll match your dates to the tides before you book."
      />
    </>
  );
}
