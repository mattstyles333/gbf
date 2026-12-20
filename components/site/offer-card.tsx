import Link from "next/link";
import { dayAllInForTwo, type Offer } from "@/lib/site";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

export function DayEstimate() {
  return (
    <div className="text-base">
      <p>{`About $${dayAllInForTwo} for two including the ferry and fishing licences.`}</p>
      <p className="mt-1 text-sm text-muted-foreground">Fly gear hire, taxis and card fees extra.</p>
    </div>
  );
}

export function OfferCard({ offer, bonus }: { offer: Offer; bonus?: React.ReactNode }) {
  return (
    <Card
      data-offer={offer.id}
      className={`grid row-span-7 grid-rows-subgrid gap-4 p-6 shadow-none ${
        offer.featured ? "border-foreground" : ""
      }`}
    >
      <h3>{offer.name}</h3>
      <p>{offer.for}</p>
      <p className="self-baseline">
        <strong className={offer.featured ? "text-4xl" : "text-2xl"}>
          ${offer.allInUsd.toLocaleString("en-US")}
        </strong>{" "}
        {offer.priceUnit.split(" (")[0]}
        {offer.id === "day" && ` · ${offer.perAnglerNote}, tax included`}
      </p>
      <div className="space-y-2">
        {offer.id === "day" && <DayEstimate />}
        <p>
          ${offer.priceUsd.toLocaleString("en-US")} + 12% TCI tax
          {offer.id === "flats-trip" && ", 2 sharing"}
          {offer.id !== "day" && offer.perAnglerNote && ` · ${offer.perAnglerNote}`}
        </p>
      </div>
      <div className="grid content-start gap-4">
        <p className="max-w-[49ch]">{offer.summary}</p>
        {bonus}
      </div>
      <p className="max-w-[49ch] text-sm text-muted-foreground">
        {offer.exclusions}
      </p>
      <Button asChild variant={offer.featured ? "default" : "outline"}>
        <Link href={offer.cta.href}>{offer.cta.label}</Link>
      </Button>
    </Card>
  );
}
