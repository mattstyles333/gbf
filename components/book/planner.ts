import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { offers, type Offer } from "@/lib/site";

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
  step: 1, trip: "", start: "", end: "", flexible: false, anglers: 2,
  experience: "", name: "", email: "", phone: "", notes: "",
};
export type Draft = typeof blank;
export const storageKey = "gbf:planner:1";
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function restore(source: string): Draft {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
    if (saved && (!source || (saved.source === source && saved.draft.trip === source))) return saved.draft;
    if (saved) return { ...saved.draft, trip: source, step: 2, end: source === "day" ? "" : saved.draft.end };
  } catch { /* Storage may be unavailable. */ }
  return { ...blank, trip: source, step: source ? 2 : 1 };
}

function quote(offer: Offer | undefined, anglers: number, nights: number) {
  const custom = "We'll quote by email";
  if (!offer || anglers >= 5) return custom;
  if (offer.id === "day") return usd(offer.allInUsd * Math.ceil(anglers / 2));
  if (anglers === 1) return "Solo price on request";
  if (offer.id !== "flats-trip" || nights !== 4) return custom;
  return usd(offer.allInUsd * anglers);
}

export function itinerary(d: Draft) {
  const offer = offers.find(o => o.id === d.trip);
  const day = offer?.id === "day";
  const lodge = !!offer && !day;
  const nights = lodge && d.start && d.end ? differenceInCalendarDays(parseISO(d.end), parseISO(d.start)) : 0;
  const dates = [d.start, d.end].filter(Boolean).map(s => format(parseISO(s), "d MMM yyyy")).join(" – ");
  const estimate = quote(offer, d.anglers, nights);
  const trip = offer?.name ?? (d.trip ? "Not sure yet" : "");
  const rows = [
    ["Trip", trip.split(":")[0], 1],
    ["Dates", [dates, d.flexible && "Flexible"].filter(Boolean).join(" · "), 2],
    ...(lodge ? [["Nights", nights || "—", 2] as const] : []),
    ["Anglers", d.anglers, 3],
    ["Experience", d.experience, 3],
  ] as const;
  const errors = {
    trip: !trip && "Choose a trip or select Not sure yet.",
    dates: d.start && d.start < format(new Date(), "yyyy-MM-dd") ? "Choose today or a later date."
      : !dates && !d.flexible ? "Choose a date or tell us your dates are flexible."
      : lodge && d.start && !d.end && "Choose a departure date or clear your dates.",
    experience: !d.experience && "Choose your fishing experience.",
    name: !d.name.trim() && "Enter your name.",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()) && "Enter an email like name@example.com.",
    phone: !!d.phone.trim() && !/\d/.test(d.phone) && "Include a phone number or leave this blank.",
  };
  const fields = {
    name: d.name.trim(), email: d.email.trim(), phone: d.phone, notes: d.notes,
    trip, dates, flexible: d.flexible, experience: d.experience, anglers: String(d.anglers), nights, estimate,
  };
  return { rows, errors, fields, day, lodge };
}
