import Link from "next/link";
import type { Offer } from "@/lib/site";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <Card className="flex h-full flex-col gap-4 p-6 shadow-none">
      <h3>{offer.name}</h3>
      <p>{offer.for}</p>
      <p>
        {offer.id === "flats-week" ? "From " : ""}
        <strong className="text-2xl">
          ${offer.priceUsd.toLocaleString("en-US")}
        </strong>{" "}
        {offer.priceUnit}
      </p>
      <p className="mb-auto">
        ${offer.allInUsd.toLocaleString("en-US")} with 12% TCI tax
        {offer.perAnglerNote && ` · ${offer.perAnglerNote}`}
      </p>
      <Button asChild variant={offer.featured ? "default" : "outline"}>
        <Link href={offer.cta.href}>{offer.cta.label}</Link>
      </Button>
    </Card>
  );
}
