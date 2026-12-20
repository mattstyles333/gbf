import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { addOns, ferry, offers, type Offer } from "@/lib/site";

export const photos: Record<string, string> = {
  day: "/images/gallery/darel-bonefishing-on-the-flats.jpg",
  "flats-trip": "/images/gbf/Balcony.jpg",
  "flats-week": "/images/gallery/endless-flats.jpg",
};
export const experience = [
  ["First bonefish", "New to the flats"],
  ["Some flats fishing", "A few trips"],
  ["Experienced flats angler", "Fish the flats often"],
];
export const blank = {
  step: 1, trip: "day", start: "", end: "", flexible: false, anglers: 2,
  dayPreference: "best-tide" as "best-tide" | "specific", fishingDate: "",
  experience: "", name: "", email: "", phone: "", notes: "",
};
export type Draft = typeof blank;
export const storageKey = "gbf:planner:1";
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function restore(source: string): Draft {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
    if (saved) {
      const draft = { ...blank, ...saved.draft };
      if (!draft.trip) draft.trip = blank.trip;
      if (draft.trip === "unsure") draft.trip = "not-sure";
      if (!source || (saved.source === source && draft.trip === source)) return draft;
      return { ...draft, trip: source, step: 2 };
    }
  } catch { /* Storage may be unavailable. */ }
  return source ? { ...blank, trip: source, step: 2 } : blank;
}

function quote(offer: Offer | undefined, anglers: number, nights: number) {
  const custom = "We'll quote by email";
  if (!offer || anglers >= 5) return custom;
  if (offer.id === "day") {
    const boats = Math.ceil(anglers / 2);
    const guided = offer.allInUsd * boats;
    const crossing = ferry.roundTripUsd * anglers;
    const licences = addOns.licencePerDayUsd * anglers;
    const total = usd(guided + crossing + licences);
    const group = anglers === 1 ? "1 angler" : `${anglers} anglers`;
    return {
      total,
      detail: `${usd(guided)} guided day (${group}${boats > 1 ? `, ${boats} boats` : ""}, tax included) + ferry ${usd(crossing)} + ${anglers === 1 ? "licence" : "licences"} ${usd(licences)} = about ${total}`,
    };
  }
  if (anglers === 1) return "Solo price on request";
  if (offer.id !== "flats-trip" || nights !== 4) return custom;
  return usd(offer.allInUsd * anglers);
}

export function itinerary(d: Draft) {
  const offer = offers.find(o => o.id === d.trip);
  const day = offer?.id === "day";
  const lodge = !!offer && !day;
  const nights = lodge && d.start && d.end ? differenceInCalendarDays(parseISO(d.end), parseISO(d.start)) : 0;
  const display = (s: string) => s ? format(parseISO(s), "d MMM yyyy") : "";
  const range = [d.start, d.end].filter(Boolean).map(display).join(" – ");
  const specific = day && d.dayPreference === "specific";
  const dates = specific ? display(d.fishingDate) : range;
  const price = quote(offer, d.anglers, nights);
  const estimate = typeof price === "string" ? price : price.detail;
  const dayTotal = typeof price === "string" ? undefined : price.total;
  const trip = offer?.name ?? (d.trip ? "Not sure yet" : "");
  const rows = [
    ["Trip", trip.split(":")[0], 1],
    ...(!specific ? [[day ? "Provo dates" : "Dates", [range, d.flexible && "Flexible"].filter(Boolean).join(" · "), 2] as const] : []),
    ...(day ? [["Fishing day", specific ? dates : "Best tide day", 2] as const] : []),
    ...(lodge ? [["Nights", nights || "—", 2] as const] : []),
    ["Anglers", d.anglers, 3],
    ["Experience", d.experience, 3],
  ] as const;
  const errors = {
    trip: !trip && "Choose a trip or select Not sure yet.",
    dates: specific ? (!dates || d.fishingDate < format(new Date(), "yyyy-MM-dd")) && "Choose a fishing day today or later."
      : d.start && d.start < format(new Date(), "yyyy-MM-dd") ? "Choose today or a later date."
      : !range && !d.flexible ? "Choose your dates or leave them flexible for a recommendation."
      : day && d.start && !d.end ? "Choose your departure date or clear your dates."
      : lodge && d.start && !d.end && "Choose a departure date or clear your dates.",
    name: !d.name.trim() && "Enter your name.",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()) && "Enter an email like name@example.com.",
    phone: !!d.phone.trim() && !/\d/.test(d.phone) && "Include a phone number or leave this blank.",
  };
  const fields = {
    name: d.name.trim(), email: d.email.trim(), phone: d.phone, notes: d.notes,
    trip, dates, flexible: !specific && d.flexible, experience: d.experience, anglers: String(d.anglers), nights, estimate,
    ...(day ? { provoDates: specific ? "" : dates || "flexible", dayPreference: d.dayPreference } : {}),
  };
  return { rows, errors, fields, day, lodge, specific, dayTotal };
}
