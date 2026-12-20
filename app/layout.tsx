import type { Metadata } from "next";
import { Lora, Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { pageMetadata } from "@/lib/seo";
import { site as siteConfig } from "@/lib/site";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  description:
    "Guided bonefishing trips, waterfront lodge stays, and kayak access after local orientation on Bottle Creek in North Caicos, Turks & Caicos.",
  url: siteConfig.baseUrl,
  image: `${siteConfig.baseUrl}/images/gbf/cropped-fishing-along-the-mangroves.jpg`,
  email: siteConfig.email,
  telephone: [siteConfig.phoneUSA, siteConfig.phoneTCI],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bottle Creek",
    addressLocality: "North Caicos",
    addressCountry: "TC",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "21.9162",
    longitude: "-71.9200",
  },
  areaServed: [
    {
      "@type": "Place",
      name: "North Caicos",
    },
    {
      "@type": "Place",
      name: "Turks and Caicos Islands",
    },
  ],
  priceRange: "$$",
  sameAs: [
    "https://www.tripadvisor.com/Attraction_Review-g656907-d12094913-Reviews-The_Great_Bonefishing_Company-North_Caicos_Turks_and_Caicos.html",
    "https://www.greatsailfishing.com/",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.baseUrl}/#website`,
  name: siteConfig.name,
  alternateName: "Great Bonefishing Company",
  url: siteConfig.baseUrl,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.baseUrl}/#organization`,
  name: siteConfig.name,
  url: siteConfig.baseUrl,
  logo: `${siteConfig.baseUrl}/brand-icon-512.png`,
  email: siteConfig.email,
  telephone: siteConfig.phoneUSA,
};

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const homeTitle =
  "Turks & Caicos Bonefishing on North Caicos — Great Bone Fishing";
export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description:
      "Guided bonefishing on the flats of Bottle Creek, North Caicos, Turks & Caicos. Plan a day from Providenciales or stay at our waterfront lodge.",
    path: "/",
    absoluteTitle: true,
  }),
  title: { default: homeTitle, template: `%s | ${siteConfig.name}` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${lora.variable} ${geist.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
