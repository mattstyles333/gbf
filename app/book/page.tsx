import { Suspense } from "react";
import { Section } from "@/components/site/section";
import { pageMetadata } from "@/lib/seo";
import BookPageClient from "./BookPageClient";

export const metadata = pageMetadata({
  path: "/book/",
  title: "Enquire About Your Bonefishing Trip",
  description: "Send your dates and group size for a North Caicos bonefishing trip. We’ll check the tide windows and recommend when to fish.",
  image: "/images/gallery/darel-bonefishing-on-the-flats.jpg",
});

export default function BookPage() {
  return (
    <Section className="py-6 lg:py-12">
      <h1 className="mb-4 lg:mb-8">Check my dates</h1>
        <Suspense fallback={<p className="min-h-screen">Loading enquiry form…</p>}>
          <BookPageClient />
        </Suspense>
    </Section>
  );
}
