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

export async function prepare(images: typeof lodgeImages) {
  const pictures = [];
  for (const image of images) {
    const source = sharp(`public${image.src}`);
    const { width, height } = await source.metadata();
    pictures.push({ ...image, width, height });
  }
  return pictures;
}
