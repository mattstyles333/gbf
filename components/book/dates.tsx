import { useEffect, useState } from "react";
import { eachDayOfInterval, format, parseISO } from "date-fns";
import type { Draft } from "./planner";
import { Switch } from "radix-ui";
import type { Modifiers } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";

export type Stay = Pick<Draft, "start" | "end" | "flexible" | "dayPreference" | "fishingDate">;

export function Dates({ stay, lodge, day, update, blur }: {
  stay: Stay; lodge: boolean; day: boolean;
  update: (change: Partial<Stay>) => void; blur: () => void;
}) {
  const [months, setMonths] = useState(1);
  useEffect(() => {
    const wide = matchMedia("(min-width: 768px)");
    const resize = () => setMonths(wide.matches ? 2 : 1);
    resize();
    wide.addEventListener("change", resize);
    return () => wide.removeEventListener("change", resize);
  }, []);
  const from = stay.start ? parseISO(stay.start) : undefined;
  const to = stay.end ? parseISO(stay.end) : undefined;
  const iso = (date?: Date) => date ? format(date, "yyyy-MM-dd") : "";
  const today = new Date();
  const common = {
    labels: {
      labelDayButton: (date: Date, modifiers: Modifiers) =>
        [format(date, "d MMMM yyyy, EEEE"), modifiers.today && "today", modifiers.selected && "selected"].filter(Boolean).join(", "),
    },
    numberOfMonths: months, startMonth: today, defaultMonth: from,
    disabled: { before: today }, showOutsideDays: false,
    className: "mx-auto p-0 [--cell-size:min(11.3vw,44px)] md:[--cell-size:44px] lg:[--cell-size:min(3.8vw,44px)] [&_th]:text-sm",
  };
  return (
    <div onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) blur(); }}>
      {lodge || day ? (
        <Calendar {...common} mode="range" min={1} resetOnSelect
          selected={{ from, to }} onSelect={range => update({ start: iso(range?.from), end: iso(range?.to), fishingDate: "" })} />
      ) : (
        <Calendar {...common} mode="single" selected={from} onSelect={date => update({ start: iso(date) })} />
      )}
      {day && <fieldset className="mt-4">
        <legend className="font-semibold">Fishing day</legend>
        {(["best-tide", "specific"] as const).map(dayPreference => (
          <label key={dayPreference} className="flex min-h-11 cursor-pointer items-center gap-3">
            <input type="radio" name="dayPreference" value={dayPreference} className="size-6 accent-foreground"
              checked={stay.dayPreference === dayPreference} onChange={() => update({ dayPreference })} />
            {dayPreference === "best-tide" ? "Pick my best tide day" : "I want a specific day"}
          </label>
        ))}
        {stay.dayPreference === "specific" && (
          <select aria-label="Choose a fishing day" disabled={!from || !to} value={stay.fishingDate}
            className="min-h-12 w-full rounded-md border border-input bg-card px-3"
            onChange={e => update({ fishingDate: e.target.value })}>
            <option value="">{from && to ? "Choose a fishing day" : "Select your Provo dates first"}</option>
            {from && to && eachDayOfInterval({ start: from, end: to }).map(date =>
              <option key={iso(date)} value={iso(date)}>{format(date, "EEEE, d MMM yyyy")}</option>)}
          </select>
        )}
      </fieldset>}
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <label className="flex min-h-11 cursor-pointer items-center gap-3">
          <Switch.Root checked={stay.flexible} onCheckedChange={flexible => update({ flexible })}
            className="w-12 rounded-full border border-input bg-card p-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=checked]:bg-foreground">
            <Switch.Thumb className="block size-5 rounded-full bg-foreground transition-transform data-[state=checked]:translate-x-[18px] data-[state=checked]:bg-card" />
          </Switch.Root>
          My dates are flexible
        </label>
        {from && <button type="button" className="min-h-11 underline" onClick={() => update({ start: "", end: "", fishingDate: "" })}>Clear</button>}
      </div>
      {day && <p className="mt-2 text-sm text-muted-foreground">First ferry 7:30am Monday–Saturday (8:00am Sunday; holidays differ). The crossing takes about 30 minutes from Leeward, about 10 minutes from Grace Bay.</p>}
    </div>
  );
}
