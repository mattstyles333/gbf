import type { NextConfig } from "next";
import { existsSync, readFileSync } from "node:fs";

const manifest = "lib/images.generated.json";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // A fresh dev checkout serves originals until the first prebuild.
  env: {
    PHOTO_MANIFEST: existsSync(manifest) ? readFileSync(manifest, "utf8") : "{}",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
