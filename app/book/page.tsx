import { Suspense } from "react";
import { Help } from "@/components/book/contact";
import { Section } from "@/components/site/section";
import { pageMetadata } from "@/lib/seo";
import { payment } from "@/lib/site";
import BookPageClient from "./BookPageClient";

export const metadata = pageMetadata({
  path: "/book/",
  title: "Enquire About Your Bonefishing Trip",
  description: "Send your dates and group size for a North Caicos bonefishing trip. We’ll check the tide windows and recommend when to fish.",
  image: "/images/gallery/darel-bonefishing-on-the-flats.jpg",
});

export default function BookPage() {
  return (
    <Section>
      <h1>Check my dates</h1>
      <div className="mt-6 grid items-start gap-12 lg:grid-cols-[3fr_2fr] lg:gap-24">
        <Suspense fallback={<p className="min-h-screen">Loading enquiry form…</p>}>
          <BookPageClient />
        </Suspense>
        <div className="space-y-8">
          <Help />
          <details>
            <summary className="cursor-pointer py-3 font-medium">Deposit and cancellation terms</summary>
            <p>{payment.cancellation}</p>
          </details>
        </div>
      </div>
    </Section>
  );
}
