import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/header";
import { OfferModal } from "@/components/offer/offer-modal";
import { Footer } from "@/components/site/footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { ChatLauncher } from "@/components/chat/chat-launcher";
import { pageMetadata } from "@/lib/seo";
import { site as siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";

const newsreader = Newsreader({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const publicSans = Public_Sans({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-public-sans",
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
      className={`${newsreader.variable} ${publicSans.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <JsonLd data={organizationSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar
          chat={process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL?.trim() &&
            process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN?.trim() ? <ChatLauncher /> : null}
        />
        <OfferModal />
      </body>
    </html>
  );
}
