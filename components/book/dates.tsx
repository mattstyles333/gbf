import { useState } from "react";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";

export function Dates({ label, onChange, onBlur, error }: {
  label: string;
  onChange: (dates: string, flexible: boolean) => void;
  onBlur: () => void;
  error?: string;
}) {
  const [range, setRange] = useState<DateRange>();
  const [flexible, setFlexible] = useState(false);
  const [open, setOpen] = useState(false);
  const [today] = useState(() => new Date());

  function describe(value?: DateRange) {
    return [value?.from, value?.to].map(day => day && format(day, "d MMM yyyy")).filter(Boolean).join(" – ");
  }

  return (
    <div className="grid gap-2" onBlur={event => {
      if (!open && !event.currentTarget.contains(event.relatedTarget)) onBlur();
    }}>
      <Label htmlFor="dates" className="text-base">{label}</Label>
      <p id="hint" className="text-sm">Choose one day or select a start and end date.</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button id="dates" type="button" variant="outline" className="justify-start text-base"
            aria-invalid={!!error} aria-describedby="hint dates-error">
            {describe(range) || "Choose dates"}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" collisionPadding={8} className="w-auto p-0" aria-label={label}>
          <Calendar mode="range" min={1} autoFocus resetOnSelect
            className="[--cell-size:min(11vw,44px)]"
            defaultMonth={range?.from} startMonth={today} disabled={{ before: today }}
            selected={range} onSelect={value => {
              setRange(value);
              onChange(describe(value), flexible);
              if (value?.to) setOpen(false);
            }} />
          <div className="flex justify-between px-3 pb-3">
            <Button type="button" variant="ghost" onClick={() => {
              setRange(undefined);
              onChange("", flexible);
            }}>Clear</Button>
            <Button type="button" onClick={() => setOpen(false)}>Done</Button>
          </div>
        </PopoverContent>
      </Popover>
      <Label className="min-h-11 cursor-pointer text-base font-normal">
        <input type="checkbox" className="size-6 accent-primary" checked={flexible}
          onChange={event => {
            setFlexible(event.target.checked);
            onChange(describe(range), event.target.checked);
          }} />
        My dates are flexible
      </Label>
      <p role="alert" id="dates-error" className="text-destructive empty:hidden">{error}</p>
    </div>
  );
}
