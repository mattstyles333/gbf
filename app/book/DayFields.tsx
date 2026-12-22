"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { costs, dayEstimate } from "../trip";
import { fieldClass, labelClass } from "./fields";

const LEAVE_ERROR = "Your leave date can't be before your arrival date.";
const EXCLUDES = `Not included: fly rod and reel hire ($${costs.flyGearUsd} + tax), taxis, and the ${costs.electronicFeePercent}% card, PayPal or Venmo fee.`;

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/** No estimate for one angler: the owner hasn't approved a solo price. */
export function estimateText(anglers: number): string | undefined {
  if (anglers < 2) return undefined;
  const e = dayEstimate(anglers);
  return `About ${usd(e.totalUsd)} for ${anglers} anglers (${e.boats} boat${e.boats > 1 ? "s" : ""} ${usd(e.guideUsd)} with ${costs.taxPercent}% tax, ferry ${usd(e.ferryUsd)}, licences ${usd(e.licencesUsd)}). ${EXCLUDES}`;
}

export function DayEstimate({ anglers }: { anglers: number }) {
  const e = dayEstimate(anglers);
  return (
    <div className="sm:col-span-2 rounded-xl bg-ocean-50 border border-ocean-100 p-4 text-sm text-slate-600" aria-live="polite" aria-atomic="true">
      {anglers < 2 ? (
        <p>
          The guided day is priced per boat for up to 2 anglers: {usd(e.guideUsd)} with tax. Fishing on your own? Send your dates and ask us.
        </p>
      ) : (
        <>
          <p className="text-base font-semibold text-slate-800">
            Estimate: about {usd(e.totalUsd)} for {anglers} anglers
          </p>
          <p>
            {e.boats} boat{e.boats > 1 ? "s" : ""} {usd(e.guideUsd)} with {costs.taxPercent}% tax, ferry there and back {usd(e.ferryUsd)}, one-day licences {usd(e.licencesUsd)}.
          </p>
          <p>{EXCLUDES}</p>
        </>
      )}
    </div>
  );
}

type DayValues = { arrive: string; leave: string; bestTide: boolean; day: string };

const noSubscribe = () => () => {};
/** Today in Turks and Caicos as YYYY-MM-DD; unknown while prerendering. */
const todayInTci = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Grand_Turk" }).format(new Date());

export function DayDates({ values, onChange }: { values: DayValues; onChange: (change: Partial<DayValues>) => void }) {
  const { arrive, leave, bestTide, day } = values;
  const today = useSyncExternalStore(noSubscribe, todayInTci, () => undefined);
  const leaveRef = useRef<HTMLInputElement>(null);
  const backwards = Boolean(arrive && leave && leave < arrive);
  // Arrival may be in the past (already on the island); fishing and leaving can't be.
  const earliest = today && arrive > today ? arrive : today;

  useEffect(() => {
    leaveRef.current?.setCustomValidity(backwards ? LEAVE_ERROR : "");
  }, [backwards]);

  return (
    <>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-semibold text-slate-700 mb-2">When are you on Providenciales?</legend>
        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
          <div>
            <label htmlFor="arrive" className={labelClass}>Arrive</label>
            <input id="arrive" name="arrive" type="date" required value={arrive}
              onChange={(e) => onChange({ arrive: e.target.value })} className={fieldClass} />
          </div>
          <div>
            <label htmlFor="leave" className={labelClass}>Leave</label>
            <input ref={leaveRef} id="leave" name="leave" type="date" required min={earliest} value={leave}
              aria-invalid={backwards} aria-describedby={backwards ? "leave-error" : undefined}
              onChange={(e) => onChange({ leave: e.target.value })} className={fieldClass} />
          </div>
        </div>
        {backwards ? <p id="leave-error" role="alert" className="mt-2 text-sm font-semibold text-red-800">{LEAVE_ERROR}</p> : null}
        <p className="mt-2 text-sm text-slate-500">Not booked yet? Give your best guess.</p>
      </fieldset>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-semibold text-slate-700 mb-1">Which day would you like to fish?</legend>
        {[
          [true, "Pick my best tide day"],
          [false, "I have a day in mind"],
        ].map(([value, label]) => (
          <label key={String(label)} className="flex min-h-11 items-center gap-3 text-sm text-slate-700">
            <input type="radio" name="bestTide" className="size-5 accent-ocean-600" checked={bestTide === value}
              onChange={() => onChange({ bestTide: value as boolean })} />
            {label}
          </label>
        ))}
        {bestTide ? null : (
          <div>
            <label htmlFor="day" className={labelClass}>Day you&apos;d like to fish</label>
            <input id="day" name="day" type="date" required min={earliest} max={backwards ? undefined : leave || undefined}
              value={day} onChange={(e) => onChange({ day: e.target.value })} className={fieldClass} />
          </div>
        )}
      </fieldset>
    </>
  );
}
