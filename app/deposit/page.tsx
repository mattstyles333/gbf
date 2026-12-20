import Link from "next/link";
import { Help } from "@/components/book/contact";
import { Section } from "@/components/site/section";
import { pageMetadata } from "@/lib/seo";
import { payment } from "@/lib/site";
import PayPalDepositButton from "./PayPalDepositButton";

export const metadata = {
  ...pageMetadata({
    path: payment.depositPath,
    title: "Pay Your Deposit",
    description: "Confirm your bonefishing dates with a $175 deposit by card or PayPal.",
  }),
  robots: { index: false, follow: false },
};

export default function DepositPage() {
  return (
    <Section>
      <h1>Pay your deposit</h1>
      <div className="mt-8 grid items-start gap-12 lg:grid-cols-[3fr_2fr] lg:gap-24">
        <div className="min-w-0">
          <p className="text-lg">Once we’ve agreed on dates, your ${payment.depositUsd} deposit holds them for you. We deduct it from your trip balance.</p>
          <Link href="/book/" className="my-4 inline-flex min-h-11 items-center underline">Check my dates</Link>
          <div className="rounded-xl bg-card p-4 md:p-8">
            <h2 className="mb-6">${payment.depositUsd} by card or PayPal</h2>
            <p className="mb-6">{payment.cancellation}</p>
            <PayPalDepositButton />
          </div>
        </div>
        <Help />
      </div>
    </Section>
  );
}
