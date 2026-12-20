import { existsSync } from "node:fs";
import sharp from "sharp";

export const lodgeImages = [
  {
    src: "/images/gbf/Bonefish-Fishing-Lodge.jpg",
    alt: "The lodge on Bottle Creek.",
  },
  {
    src: "/images/gallery/lodge-bedroom-1.jpg",
    alt: "A bedroom at the lodge.",
  },
  { src: "/images/gbf/Double-Room.jpg", alt: "The double room." },
  { src: "/images/gbf/Lodge-Bath.jpg", alt: "The bathroom inside a unit." },
  { src: "/images/gbf/Balcony.jpg", alt: "The deck overlooking Bottle Creek." },
];

// Until the responsive Photo manifest is available, keep originals out of the grid.
export async function prepare(images: typeof lodgeImages) {
  const responsive = existsSync("lib/images.generated.json");
  const pictures = [];
  for (const image of images) {
    const source = sharp(`public${image.src}`);
    const { width, height } = await source.metadata();
    const preview = responsive
      ? undefined
      : "data:image/webp;base64," +
        (
          await source
            .resize({ width: 360, withoutEnlargement: true })
            .webp({ quality: 65 })
            .toBuffer()
        ).toString("base64");
    pictures.push({ ...image, width, height, preview });
  }
  return pictures;
}
