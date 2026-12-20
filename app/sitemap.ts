import { readdirSync } from "node:fs";
import { join, sep } from "node:path";
import type { MetadataRoute } from "next";
import { site, water } from "@/lib/site";

export const dynamic = "force-static";

// These utility pages declare robots.index: false.
const noIndex = new Set(["contact", "deposit", "payment-successful", "trip-planner"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = new Set<string>();
  const files = readdirSync(join(process.cwd(), "app"), {
    recursive: true,
    encoding: "utf8",
  });
  for (const file of files) {
    const parts = file.split(sep);
    if (parts.pop() !== "page.tsx") continue;
    const route = parts.filter((part) => !part.startsWith("(")).join("/");
    if (route === "fishing/[slug]") {
      for (const { slug } of water) routes.add(`fishing/${slug}`);
    } else if (!route.includes("[") && !noIndex.has(route)) {
      routes.add(route);
    }
  }

  const lastModified = new Date().toISOString().slice(0, 10);
  return [...routes].sort().map((route) => ({
    url: `${site.baseUrl}/${route ? `${route}/` : ""}`,
    lastModified,
  }));
}
