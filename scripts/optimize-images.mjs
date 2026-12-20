import { mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, extname, join, sep } from "node:path";
import sharp from "sharp";

console.time("Image prebuild");
const root = "public/images";
const files = (await readdir(root, { recursive: true }))
  .filter((file) => /\.(jpe?g|png)$/i.test(file))
  .sort();
const manifest = {};

for (const file of files) {
  const image = sharp(join(root, file));
  const { width: w, height: h } = (await image.metadata()).autoOrient;
  const widths = [480, 768, 1200, 1920].filter((width) => width <= w);
  if (!widths.length) widths.push(w);

  const stem = join("public/_img", file.slice(0, -extname(file).length));
  await mkdir(dirname(stem), { recursive: true });
  await Promise.all(widths.map(async (width) => {
    const resized = image.clone().autoOrient().resize(width);
    await resized.clone().avif({ quality: 49, effort: 2 }).toFile(`${stem}-${width}.avif`);
    await resized.webp({ quality: 80 }).toFile(`${stem}-${width}.webp`);
  }));
  manifest[`/images/${file.split(sep).join("/")}`] = { w, h, widths };
}

await writeFile("lib/images.generated.json", JSON.stringify(manifest));
console.timeEnd("Image prebuild");
