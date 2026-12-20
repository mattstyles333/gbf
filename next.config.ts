import type { NextConfig } from "next";
import { existsSync, readFileSync } from "node:fs";

const manifest = "lib/images.generated.json";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // A fresh dev checkout serves originals until the first prebuild.
  env: {
    // Inline missing values too, so disabled exports drop the SDK loader.
    NEXT_PUBLIC_CHATWOOT_BASE_URL: process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL?.trim() ?? "",
    NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN: process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN?.trim() ?? "",
    PHOTO_MANIFEST: existsSync(manifest) ? readFileSync(manifest, "utf8") : "{}",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
