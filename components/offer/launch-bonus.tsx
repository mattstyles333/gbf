"use client";

import { useEffect, useState } from "react";
import { launchOffer, payment } from "@/lib/site";

export function useLaunchBonus() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const end = new Date(`${launchOffer.deadline}T23:59:59.999`).getTime();
    let timer: number;
    function refresh() {
      clearTimeout(timer);
      const remaining = end - Date.now();
      setLive(remaining >= 0);
      if (remaining >= 0) timer = window.setTimeout(refresh, Math.min(remaining + 1, 86400000));
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return live;
}

export function BookingBonus() {
  return (
    <div className="grid gap-2 text-sm">
      <p className="font-semibold">Includes the {launchOffer.headline} if booked by 31 January</p>
      <ul className="grid list-disc gap-1 pl-5">
        {launchOffer.bonuses.map(line => <li key={line}>{line}</li>)}
      </ul>
    </div>
  );
}

export function LaunchBonus() {
  if (!useLaunchBonus()) return null;
  return (
    <div className="grid gap-2 border-t pt-4">
      <h4 className="text-xl font-semibold">{launchOffer.headline}</h4>
      <p>{launchOffer.lead} and we’ll add:</p>
      <ul className="grid list-disc gap-2 pl-5">
        {launchOffer.bonuses.map(line => <li key={line}>{line}</li>)}
      </ul>
      <p className="text-sm">{payment.cancellation}</p>
    </div>
  );
}
