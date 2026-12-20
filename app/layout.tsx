import type { Metadata } from "next";
import { Lora, Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/header";
import { OfferModal } from "@/components/offer/offer-modal";
import { Footer } from "@/components/site/footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { pageMetadata } from "@/lib/seo";
import { site as siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";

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
