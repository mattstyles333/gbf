"use client";

import { useLaunchBonus } from "@/components/offer/launch-bonus";
import { launchOffer } from "@/lib/site";

export function DayBonus() {
  if (!useLaunchBonus()) return null;
  return (
    <div className="grid gap-2 border-t pt-4">
      <h4>Proposed {launchOffer.headline}</h4>
      <p>{launchOffer.dayLead}:</p>
      <ul className="list-disc pl-5">
        {launchOffer.dayBonuses.map(line => <li key={line}>{line}</li>)}
      </ul>
    </div>
  );
}
