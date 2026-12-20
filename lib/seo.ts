import type { Metadata } from "next";
import { site } from "./site";
export function pageMetadata({
  title,
  description,
  path,
  image = "/images/gbf/cropped-fishing-along-the-mangroves.jpg",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const canonical = site.baseUrl + path;
  const images = [new URL(image, site.baseUrl).href];
  const social = {
    title: absoluteTitle ? title : `${title} | ${site.name}`,
    description,
    images,
  };
  return {
    metadataBase: new URL(site.baseUrl),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      ...social,
      type: "website",
      siteName: site.name,
      url: canonical,
    },
    twitter: { ...social, card: "summary_large_image" },
  };
}
