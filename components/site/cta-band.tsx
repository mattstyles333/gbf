import Link from "next/link";
import { site } from "@/lib/site";
import { Button } from "../ui/button";
import { Section } from "./section";
export function CtaBand({ heading, lead, secondary }: {
  heading: string;
  lead: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <Section ground="ocean">
      <h2>{heading}</h2>
      <p className="mt-4 max-w-[49ch] text-lg">{lead}</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Button asChild className="border border-ocean-200">
          <Link href="/book/">Check my dates</Link>
        </Button>
        {secondary && (
          <Link href={secondary.href} className="inline-flex min-h-11 items-center underline">
            {secondary.label}
          </Link>
        )}
        <a
          href="tel:+13366550541"
          className="inline-flex min-h-11 items-center underline"
        >
          {site.phoneUSA}
        </a>
      </div>
    </Section>
  );
}
