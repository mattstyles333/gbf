"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { Dates } from "@/components/book/dates";
import { Contact } from "@/components/book/contact";
import { experience, itinerary, photos, restore, storageKey, usd, type Draft } from "@/components/book/planner";
import { Photo } from "@/components/site/photo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BookingBonus, useLaunchBonus } from "@/components/offer/launch-bonus";
import { addOns, ferry, launchOffer, offers, payment, site } from "@/lib/site";
import { enquiryMailtoHref, getWeb3FormsAccessKey, HONEYPOT_FIELD_NAME, submitEnquiry } from "./submitEnquiry";

const steps = ["Trip", "Dates", "Group", "You"];
const cards = ["day", "flats-trip", "flats-week"].map(id => offers.find(o => o.id === id)!);
const dayBonuses = (launchOffer as typeof launchOffer & { dayBonuses?: readonly string[] }).dayBonuses;
const validationStep = { trip: 1, dates: 2, name: 4, email: 4, phone: 4 };
type Field = keyof typeof validationStep;
const choice = "flex cursor-pointer items-center gap-3 rounded-xl border border-input bg-card p-3 hover:border-foreground has-checked:border-foreground has-checked:ring-1 has-checked:ring-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2";

function Planner({ source, confirmed }: { source: string; confirmed: string | null }) {
  const [d, setDraft] = useState(() => restore(source));
  const [touched, setTouched] = useState<Field[]>([]);
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<"restored" | "just-sent" | null>(confirmed ? "restored" : null);
  const locked = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const { step } = d;
  const { rows, errors, fields, lodge, day, dayTotal, specific } = itinerary(d);
  const showBonus = useLaunchBonus() && launchOffer.appliesTo.some(id => id === d.trip) && (!day || !!dayBonuses?.length);
  const { dates, nights, estimate } = fields;
  const configured = !!getWeb3FormsAccessKey();

  useEffect(() => {
    if (sent) return;
    try { sessionStorage.setItem(storageKey, JSON.stringify({ source, draft: d })); }
    catch { /* Keep the in-memory draft if storage is blocked. */ }
  }, [d, sent, source]);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step, sent]);

  function update(change: Partial<Draft>) {
    if (change.trip && source && source !== change.trip) {
      window.history.replaceState(null, "", "/book/");
    }
    setDraft(previous => ({ ...previous, ...change }));
  }
  function go(step: number) {
    setFailure("");
    setTouched([]);
    update({ step });
  }
  function touch(key: Field) {
    setTouched(old => old.includes(key) ? old : [...old, key]);
  }
  function feedback(key: Field) {
    return <p id={`${key}-error`} role="alert" className="mt-2 font-medium empty:hidden">{touched.includes(key) && errors[key]}</p>;
  }
  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const invalid = (Object.keys(errors) as Field[]).filter(k => validationStep[k] <= step && errors[k]);
    if (invalid.length) {
      const key = invalid[0];
      if (validationStep[key] !== step) go(validationStep[key]);
      setTouched(invalid);
      requestAnimationFrame(() => {
        const input = document.getElementById(key);
        const disclosure = input?.closest("details");
        if (disclosure) disclosure.open = true;
        input?.focus();
      });
      return;
    }
    if (step < 4) return go(step + 1);
    if (!configured) return;
    locked.current = true;
    setSending(true);
    setFailure("");
    const honeypot = String(new FormData(event.currentTarget).get(HONEYPOT_FIELD_NAME) ?? "");
    const result = await submitEnquiry({ ...fields, launchBonus: showBonus ? "yes" : undefined }, { honeypot });
    if (result.ok) {
      try { sessionStorage.removeItem(storageKey); } catch { /* Storage blocked. */ }
      setSent("just-sent");
      window.history.replaceState(null, "", day ? "/book/?sent=day" : "/book/?sent=1");
      return;
    }
    setFailure(result.error);
    locked.current = false;
    setSending(false);
    requestAnimationFrame(() => document.getElementById("fallback")?.focus());
  }

  if (sent) return (
    <div className="max-w-2xl space-y-6 break-words">
      <h2 ref={heading} tabIndex={-1} className="outline-none">{(sent === "just-sent" ? day : confirmed === "day")
        ? `${sent === "just-sent" ? `Thanks, ${fields.name.split(/\s/)[0]}.` : "Thanks."} We'll reply with your best tide day and the ferry plan.`
        : sent === "just-sent"
        ? `Thanks, ${fields.name.split(/\s/)[0]}. We'll reply to ${fields.email} with tide windows for your dates.`
        : "Thanks. We’ll reply by email with tide windows for your dates."}</h2>
      <ol className="list-decimal space-y-4 pl-6">
        <li>We’ll email our recommendation and availability.</li>
        <li>Once we agree on dates, <a className="inline-block min-h-6 underline" href={payment.depositPath}>pay the ${payment.depositUsd} deposit</a>. {payment.cancellation}</li>
        <li>Book flights and plan your <a className="inline-block min-h-6 underline" href="/travel/">ferry crossing</a>. No ferry reservation is needed.</li>
      </ol>
      <Button asChild><a href="/book/">Send another</a></Button>
    </div>
  );

  function answers(edit = false) {
    return <dl className="divide-y divide-border">
      {rows.map(([label, value, target]) => (
        <div key={label} className="flex items-center gap-3 py-2">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="ml-auto text-right font-medium">{value || "—"}</dd>
          {edit && <dd><button type="button" className="min-h-10 min-w-11 underline" aria-label={`Edit ${label}`} onClick={() => go(target)}>Edit</button></dd>}
        </div>
      ))}
    </dl>;
  }
  const summary = (
    <div aria-live="polite" className="space-y-5">
      {answers()}
      <div className="border-t border-border pt-5">
        <p className="text-sm">Estimate — we confirm by email</p>
        <p className={dayTotal ? "mt-2 font-medium tabular-nums" : "mt-1 text-2xl font-semibold tabular-nums"}>{estimate}</p>
        {!day && estimate.startsWith("$") && <p className="text-sm text-muted-foreground">Includes tax · {d.anglers} anglers sharing</p>}
        {day && !dayTotal && <p className="mt-2 text-sm">Plus ferry {usd(ferry.roundTripUsd)} and licence {usd(addOns.licencePerDayUsd)} per angler</p>}
      </div>
      {showBonus && (day ? <div className="grid gap-2 text-sm">
        <p className="font-semibold">Includes the {launchOffer.headline} if booked by 31 January</p>
        <ul className="list-disc pl-5">{dayBonuses?.map(line => <li key={line}>{line}</li>)}</ul>
      </div> : <BookingBonus />)}
      <div className="border-t border-border pt-5">
        <p className="font-medium">${payment.depositUsd} deposit holds your dates</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{payment.cancellation}</p>
      </div>
    </div>
  );
  const titles = ["Choose your trip", day && !specific ? "When are you on Providenciales?" : lodge ? "Choose your stay" : "When would you like to fish?", "Who’s fishing?", "Where should we reply?"];
  function contactField(key: "name" | "email" | "phone") {
    return <div>
      <label htmlFor={key}>{key === "phone" ? "Phone (optional)" : key === "email" ? "Email" : "Name"}</label>
      <Input id={key} name={key} className="mt-1 h-12 bg-card" type={key === "phone" ? "tel" : key === "name" ? "text" : key}
        autoComplete={key === "phone" ? "tel" : key} required={key !== "phone"} value={d[key]}
        aria-invalid={touched.includes(key) && !!errors[key]} aria-describedby={`${key}-error`}
        onBlur={() => touch(key)} onChange={e => update({ [key]: e.target.value })} />
      {feedback(key)}
    </div>;
  }
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-14">
      <details className="group rounded-xl border border-border bg-card px-4 open:pb-4 lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-medium">
          Your trip <span className="ml-auto text-sm">{dayTotal ? `About ${dayTotal} incl. ferry` : estimate.startsWith("$") ? `Estimate ${estimate} incl. tax` : "View summary"}</span>
          <ChevronDown className="size-4 group-open:rotate-180" />
        </summary>
        {summary}
      </details>
      <form noValidate onSubmit={advance} className="min-w-0 max-lg:[&_:focus]:scroll-mb-24">
        <input type="text" name={HONEYPOT_FIELD_NAME} tabIndex={-1} autoComplete="off" hidden />
        <div className="mb-5">
          <p className="text-sm lg:hidden">Step {step} of 4 · {steps[step - 1]}</p>
          <ol className="hidden grid-cols-4 lg:grid">
            {steps.map((s, i) => <li key={s} aria-current={step === i + 1 ? "step" : undefined}
              className="text-muted-foreground aria-[current=step]:font-bold aria-[current=step]:text-foreground">{i + 1}. {s}</li>)}
          </ol>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-foreground/15"><div className="h-full bg-foreground" style={{ width: `${step * 25}%` }} /></div>
        </div>
        <h2 ref={heading} tabIndex={-1} className="mb-4 outline-none">{titles[step - 1]}</h2>
        <fieldset disabled={sending} className="min-w-0">
          {step === 1 && <div role="radiogroup" aria-label="Trip" aria-describedby="trip-error" className="grid gap-3"
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) touch("trip"); }}>
            {[...cards, null].map((offer, i) => {
              const id = offer?.id ?? "not-sure";
              const [name, detail] = offer?.name.split(": ") ?? ["Not sure yet"];
              return <label key={id} className={choice}>
                {offer && <Photo src={photos[id]} alt="" priority width={160} height={120} sizes="(min-width: 768px) 144px, 76px"
                  className="h-24 w-[22%] shrink-0 rounded-lg object-cover md:h-28" />}
                <span className="grow">
                  <span className="block font-heading text-lg font-bold leading-tight md:text-2xl">{name}</span>
                  {offer?.proposed && <span className="text-sm text-muted-foreground">Proposed</span>}
                  {offer && <>
                    <span className="my-1 block text-sm text-muted-foreground">{detail ?? "Wade and pole from a skiff"}</span>
                    <span className="text-sm"><strong className="text-base">{usd(offer.allInUsd)}</strong> {offer.priceUnit} incl. tax</span>
                  </>}
                </span>
                <input type="radio" name="trip" id={i === 0 ? "trip" : undefined} className="size-6 shrink-0 accent-foreground"
                  checked={d.trip === id} value={id} onChange={() => update({ trip: id, end: offer ? d.end : "", fishingDate: "" })} />
              </label>;
            })}
            {feedback("trip")}
          </div>}
          {step === 2 && <div id="dates" tabIndex={-1} aria-describedby="dates-error">
            {!day && <p aria-live="polite" className="mb-5 text-muted-foreground">{dates || (lodge ? "Select arrival, then departure." : "Choose a fishing date.")}{nights > 0 && ` · ${nights} ${nights === 1 ? "night" : "nights"}`}</p>}
            <Dates stay={d} day={day} lodge={lodge} update={update} blur={() => touch("dates")} />
            {feedback("dates")}
          </div>}
          {step === 3 && <>
            <div className="mb-8 flex items-center justify-between border-b border-border pb-6">
              <span className="font-medium">Anglers</span>
              <div className="flex items-center gap-5">
                <Button type="button" variant="outline" className="size-12" aria-label="Remove angler" disabled={d.anglers <= 1} onClick={() => update({ anglers: d.anglers - 1 })}><Minus /></Button>
                <output className="text-2xl font-bold tabular-nums">{d.anglers}</output>
                <Button type="button" variant="outline" className="size-12" aria-label="Add angler" disabled={d.anglers >= 6} onClick={() => update({ anglers: d.anglers + 1 })}><Plus /></Button>
              </div>
            </div>
            <p id="experience-label" className="mb-3 font-medium">Fishing experience (optional)</p>
            <div role="radiogroup" aria-labelledby="experience-label" className="grid grid-cols-3 gap-1 md:gap-2">
              {experience.map(([value, detail], i) => (
                <label key={value} className={`${choice} flex-col px-1 text-center text-sm md:text-base`}>
                  <input type="radio" name="experience" id={i === 0 ? "experience" : undefined} className="size-6 accent-foreground" value={value} checked={value === d.experience} onChange={() => update({ experience: value })} />
                  <strong>{["First time", "Some", "Experienced"][i]}</strong>
                  <span className="text-sm text-muted-foreground">{detail}</span>
                </label>
              ))}
            </div>
          </>}
          {step === 4 && <div className="grid gap-4">
            {contactField("name")}
            {contactField("email")}
            <details open={!!(d.phone || d.notes)} className="space-y-4">
              <summary className="min-h-11 cursor-pointer py-3 text-sm text-muted-foreground">Add a phone number or note</summary>
              {contactField("phone")}
              <label className="block">Notes (optional)<Textarea name="notes" autoComplete="off" className="mt-1 bg-card" value={d.notes} onChange={e => update({ notes: e.target.value })} /></label>
            </details>
            <h3 className="mt-3 text-xl">Review your trip</h3>
            {answers(true)}
            {(failure || !configured) && <div role="alert" id="fallback" tabIndex={-1}>
              <p>{failure || "The enquiry form is not configured yet. Please email or call us using the links below."}</p>
              <Contact mailto={enquiryMailtoHref(fields, site.email)} />
            </div>}
          </div>}
        </fieldset>
        <div className="sticky bottom-[var(--mobile-actions-height,0px)] z-10 mt-4 flex gap-4 border-t border-border bg-background pt-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] md:max-lg:[body:has([data-mobile-actions])_&]:pr-20 lg:static lg:mt-7 lg:pt-5">
          {step > 1 && <Button type="button" variant="ghost" className="h-12 px-6" disabled={sending} onClick={() => go(step - 1)}>Back</Button>}
          <Button key={step} type="submit" className="h-12 grow text-base lg:ml-auto lg:min-w-56 lg:grow-0" disabled={sending || (step === 4 && !configured)}>
            {step < 4 ? "Continue" : sending ? "Sending…" : "Send my dates"}
          </Button>
        </div>
      </form>
      <aside className="sticky top-6 hidden rounded-2xl border border-border bg-card p-6 lg:block">
        <h2 className="mb-4 text-2xl">Your trip</h2>
        {summary}
      </aside>
    </div>
  );
}

export default function BookPageClient() {
  const params = useSearchParams();
  const source = offers.find(o => o.id === params.get("trip"))?.id ?? "";
  const sent = params.get("sent");
  return <Planner source={source} confirmed={sent === "1" || sent === "day" ? sent : null} />;
}
