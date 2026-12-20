import Link from "next/link";
import { Contact } from "@/components/book/contact";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { site, payment } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    path: "/contact/",
    title: "Contact Great Bone Fishing",
    description: "Call or email us about fishing on North Caicos, or send your dates to check the tides and availability.",
  }),
  robots: { index: false, follow: true },
};

export default function ContactPage() {
  return (
    <Section>
      <h1>Contact us</h1>
      <p className="mt-4 text-lg">{site.address}</p>
      <div className="mt-8 grid gap-12 md:grid-cols-2">
        <div>
          <Contact />
          <p className="mt-6">Venmo for your balance: {payment.venmo}</p>
          <p className="text-muted-foreground">Venmo, card and PayPal add {payment.electronicFeePercent}%.</p>
        </div>
        <div className="border-t pt-6">
          <h2>When can I fish?</h2>
          <p className="my-6">Send your dates and we’ll check availability and the tides on the flats.</p>
          <Button asChild><Link href="/book/">Check my dates</Link></Button>
        </div>
      </div>
    </Section>
  );
}
