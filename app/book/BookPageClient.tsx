"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Dates } from "@/components/book/dates";
import { Contact } from "@/components/book/contact";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { offers, payment, site } from "@/lib/site";
import {
  type EnquiryFields, enquiryMailtoHref, getWeb3FormsAccessKey,
  HONEYPOT_FIELD_NAME, submitEnquiry,
} from "./submitEnquiry";

const trips = [...offers.map(o => o.name), "Not sure yet"];
const experience = ["First bonefish", "Some flats fishing", "Experienced flats angler"];
const contacts = [
  ["name", "Name", "text", "name"],
  ["email", "Email", "email", "email"],
  ["phone", "Phone (optional)", "tel", "tel"],
] as const;

function validate(fields: EnquiryFields) {
  return {
    trip: !fields.trip && "Choose a trip or select Not sure yet.",
    dates: !fields.dates && !fields.flexible && "Choose dates or tell us they’re flexible.",
    anglers: !fields.anglers && "Select the number of anglers.",
    experience: !fields.experience && "Choose your level of flats fishing experience.",
    name: !fields.name.trim() && "Enter your name.",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) && "Enter an email address like name@example.com.",
    phone: !!fields.phone.trim() && !/\d/.test(fields.phone) && "Include your phone number or leave this blank.",
  };
}
type Field = keyof ReturnType<typeof validate>;

function Enquiry({ initialTrip }: { initialTrip: string }) {
  const [fields, setFields] = useState<EnquiryFields>({
    trip: initialTrip, dates: "", flexible: false, anglers: "", experience: "",
    name: "", email: "", phone: "", notes: "",
  });
  const tripId = offers.find(o => o.name === fields.trip)?.id;
  const dateLabel = tripId === "day" ? "Fishing date" : tripId ? "Arrival and departure dates" : "Dates";
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const locked = useRef(false);
  const errors = validate(fields);
  const configured = !!getWeb3FormsAccessKey();

  function touch(key: Field) {
    setTouched(previous => ({ ...previous, [key]: true }));
  }
  function error(key: Field) {
    return (attempted || touched[key]) && errors[key] || undefined;
  }
  function feedback(key: Field) {
    return <p role="alert" id={`${key}-error`} className="text-destructive empty:hidden">{error(key)}</p>;
  }
  function radios(key: "trip" | "experience", title: string, choices: string[]) {
    return (
      <div className="grid gap-2">
        <span className="font-medium" id={`${key}-label`}>{title}</span>
        <RadioGroup aria-labelledby={`${key}-label`} aria-describedby={`${key}-error`}
          aria-invalid={!!error(key)} required value={fields[key]}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) touch(key); }}
          onValueChange={value => setFields({ ...fields, [key]: value })}
          className="gap-2">
          {choices.map((choice, index) => (
            <Label key={choice} htmlFor={`${key}-${index}`}
              className="min-h-12 cursor-pointer gap-3 rounded-lg border bg-card p-3 text-base leading-6 hover:border-primary has-[[aria-checked=true]]:border-primary has-[[aria-checked=true]]:bg-ocean-50">
              <RadioGroupItem className="border-muted-foreground" id={`${key}-${index}`} value={choice} />
              {choice}
            </Label>
          ))}
        </RadioGroup>
        {feedback(key)}
      </div>
    );
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    setAttempted(true);
    const form = event.currentTarget;
    const invalid = (Object.keys(errors) as Field[]).find(key => errors[key]);
    if (invalid) {
      form.querySelector<HTMLElement>(`#${invalid}, #${invalid}-0`)?.focus();
      return;
    }
    locked.current = true;
    setSending(true);
    setFailure("");
    const honeypot = String(new FormData(form).get(HONEYPOT_FIELD_NAME) ?? "");
    const result = await submitEnquiry({ ...fields, name: fields.name.trim(), email: fields.email.trim() }, { honeypot });
    if (result.ok) {
      window.history.replaceState(null, "", "/book/?sent=1");
      window.scrollTo(0, 0);
      return;
    }
    setFailure(result.error);
    locked.current = false;
    setSending(false);
  }

  return (
    <form noValidate onSubmit={send} className="min-w-0 space-y-8">
      <p className="max-w-[56ch] text-lg">Tell us when you’d like to come. We’ll reply by email with the tide windows for those dates and what we recommend.</p>
      {!configured && <div role="status">
        <p className="max-w-[56ch]">The enquiry form is not configured yet. Please email or call us using the links below.</p>
        <Contact mailto={enquiryMailtoHref(fields, site.email)} />
      </div>}
      <input hidden type="text" name={HONEYPOT_FIELD_NAME} autoComplete="off" tabIndex={-1} aria-label="Website" />
      <fieldset disabled={sending} className="min-w-0 space-y-6">
        {radios("trip", "Which trip interests you?", trips)}
        <Dates label={dateLabel} error={error("dates")} onBlur={() => touch("dates")}
          onChange={(dates, flexible) => setFields({ ...fields, dates, flexible })} />
        <div className="grid gap-2">
          <Label className="text-base" htmlFor="anglers">Number of anglers</Label>
          <Select required value={fields.anglers} onValueChange={anglers => setFields({ ...fields, anglers })}>
            <SelectTrigger id="anglers" className="w-full text-base" aria-invalid={!!error("anglers")}
              aria-describedby="anglers-error" onBlur={() => touch("anglers")}>
              <SelectValue placeholder="Select group size" />
            </SelectTrigger>
            <SelectContent>
              {["1", "2", "3–4", "5+"].map(size => <SelectItem className="min-h-11 text-base" key={size} value={size}>{size}</SelectItem>)}
            </SelectContent>
          </Select>
          {feedback("anglers")}
        </div>
        {radios("experience", "Fishing experience", experience)}
        {contacts.map(([key, label, type, complete]) => (
          <div key={key} className="grid gap-2">
            <Label className="text-base" htmlFor={key}>{label}</Label>
            <Input id={key} name={key} type={type} required={key !== "phone"} autoComplete={complete}
              value={fields[key]} aria-invalid={!!error(key)} aria-describedby={`${key}-error`}
              onBlur={() => touch(key)} onChange={e => setFields({ ...fields, [key]: e.target.value })} />
            {feedback(key)}
          </div>
        ))}
        <div className="grid gap-2">
          <Label className="text-base" htmlFor="notes">Notes (optional)</Label>
          <Textarea id="notes" name="notes" autoComplete="off" value={fields.notes}
            onChange={e => setFields({ ...fields, notes: e.target.value })} />
        </div>
      </fieldset>
      <Button type="submit" disabled={sending} className="w-full text-base">{sending ? "Sending…" : "Send my dates"}</Button>
      {failure && <div role="alert"><p>{failure}</p><Contact mailto={enquiryMailtoHref(fields, site.email)} /></div>}
    </form>
  );
}

export default function BookPageClient() {
  const params = useSearchParams();
  const trip = offers.find(o => o.id === params.get("trip"))?.name ?? "";
  if (params.get("sent") !== "1") return <Enquiry key={trip} initialTrip={trip} />;
  return (
    <div className="space-y-6">
      <h2 role="status">Got it. We’ll reply with tide windows for your dates.</h2>
      <ol className="list-decimal space-y-3 pl-6">
        <li>We’ll email our recommendation and availability.</li>
        <li>Once we agree on dates, <Link className="inline-block min-h-6 underline" href={payment.depositPath}>pay the ${payment.depositUsd} deposit</Link> to hold them. {payment.cancellation}</li>
        <li>Book your flights and plan your <Link className="inline-block min-h-6 underline" href="/travel/">ferry crossing</Link>. No ferry reservation is needed.</li>
      </ol>
      <Button onClick={() => window.history.replaceState(null, "", "/book/")}>Send another</Button>
    </div>
  );
}
