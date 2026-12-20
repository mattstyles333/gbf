import Link from "next/link";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { offers, site } from "@/lib/site";

const day = offers.find(({ id }) => id === "day")!;

export function DayCtaBand({ heading, lead }: { heading: string; lead: string }) {
  return (
    <Section ground="ocean">
      <h2>{heading}</h2>
      <p className="mt-4 max-w-[49ch] text-lg">{lead}</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Button asChild className="border border-ocean-200">
          <Link href={day.cta.href}>{day.cta.label}</Link>
        </Button>
        <a href="tel:+13366550541" className="inline-flex min-h-11 items-center underline">
          {site.phoneUSA}
        </a>
      </div>
    </Section>
  );
}
