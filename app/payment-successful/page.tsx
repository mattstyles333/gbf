import Link from "next/link";
import { Contact } from "@/components/book/contact";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { payment } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    path: "/payment-successful/",
    title: "Deposit Received",
    description: "Your deposit was received. We’ll match it to your trip and send meeting and transfer details.",
  }),
  robots: { index: false, follow: false },
};

export default function PaymentSuccessfulPage() {
  return (
    <Section>
      <h1>Deposit received</h1>
      <div className="mt-8 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-24">
        <div className="space-y-6">
          <p className="text-lg">Thank you. We’ll match your ${payment.depositUsd} deposit to your dates and send details of where to meet us.</p>
          <p>{payment.cancellation}</p>
          <h2>Your remaining balance</h2>
          <p>{payment.balance} Venmo, card and PayPal add {payment.electronicFeePercent}%.</p>
          <Button asChild><Link href="/travel/">Plan your ferry trip</Link></Button>
        </div>
        <aside className="border-t pt-6">
          <p className="mb-4">Paid under a different name or email? Let us know so we can match your payment.</p>
          <Contact />
        </aside>
      </div>
    </Section>
  );
}
