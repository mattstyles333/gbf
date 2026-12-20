import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/header";
import { OfferModal } from "@/components/offer/offer-modal";
import { Footer } from "@/components/site/footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { pageMetadata } from "@/lib/seo";
import { site as siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";

const fraunces = Fraunces({
  axes: ["SOFT", "WONK"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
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
      className={`${fraunces.variable} ${sourceSans.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <JsonLd data={organizationSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
        <OfferModal />
      </body>
    </html>
  );
}
