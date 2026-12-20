import Link from "next/link";
import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { launchOffer } from "@/lib/site";
import { useLaunchBonus } from "./launch-bonus";
import { HONEYPOT_FIELD_NAME, submitPlanner } from "./submit-planner";

const months = "January February March April May June July August September October November December".split(" ");

export default function PlannerDialog({ close, complete }: { close: () => void; complete: () => void }) {
  const live = useLaunchBonus();
  const previous = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"ready" | "sending" | "sent" | "offline">("ready");
  const done = state === "sent" || state === "offline";
  return (
    <Dialog open onOpenChange={value => { if (!value) close(); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto"
        onOpenAutoFocus={() => {
          if (document.activeElement instanceof HTMLElement) previous.current = document.activeElement;
        }}
        onCloseAutoFocus={event => {
          event.preventDefault();
          previous.current?.focus({ preventScroll: true });
        }}>
        <DialogTitle className="pr-8 font-heading text-balance text-2xl leading-tight">
          {done ? "Here’s your planner" : "Visiting Providenciales?"}
        </DialogTitle>
        <DialogDescription className="text-base" aria-live="polite">
          {!done ? "Get the free North Caicos trip planner (ferry times, tides, flies and what a day costs) and tell us your dates. We'll pick your best tide day."
            : state === "offline" ? "We couldn’t send your request. You can still open and print the planner."
            : live ? "We’ll be in touch about the 2027 bonus if you’d like it." : "Open and print your free North Caicos trip planner."}
        </DialogDescription>
        {!done && live && launchOffer.appliesTo.includes("day") && (
          <p>{launchOffer.dayLead} for photos of your fish and one of Darrel’s Bottle Creek flies to keep.</p>
        )}
        {done ? (
          <Button asChild><Link href="/trip-planner/" autoFocus>Open the trip planner</Link></Button>
        ) : (
          <form className="grid gap-4" onSubmit={async event => {
            event.preventDefault();
            setState("sending");
            const sent = await submitPlanner(new FormData(event.currentTarget));
            complete();
            setState(sent ? "sent" : "offline");
          }}>
            <input hidden tabIndex={-1} name={HONEYPOT_FIELD_NAME} autoComplete="off" />
            <label className="grid gap-1">First name
              <Input className="min-h-11" name="name" autoComplete="given-name" required pattern=".*\S.*" />
            </label>
            <label className="grid gap-1">Email
              <Input className="min-h-11" type="email" name="email" autoComplete="email" required />
            </label>
            <label className="grid gap-1">When are you thinking? (optional)
              <select className="h-11 rounded-md border border-input bg-background px-3" name="month">
                <option value="">Not sure yet</option>
                {months.map(month => <option key={month}>{month}</option>)}
              </select>
            </label>
            <Button disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send me the planner"}</Button>
          </form>
        )}
        <Link className="flex min-h-11 items-center underline" href="/book/?trip=day" onClick={complete}>
          Ready now? Check my dates
        </Link>
      </DialogContent>
    </Dialog>
  );
}
