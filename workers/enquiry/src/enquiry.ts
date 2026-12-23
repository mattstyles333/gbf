/** Pure parsing and formatting for the enquiry email. No I/O here. */

/** Must match the labels in app/book/BookPageClient.tsx `TRIP_TYPES`. */
const TRIP_TYPES = ["Guided Day Trip", "Lodge Package", "Kayak Access After Guided Day"];
const GUESTS = ["", "1", "2", "3", "4"];
const FIELDS = ["name", "email", "phone", "tripType", "guests", "dates", "message", "website"] as const;

export type Enquiry = Record<(typeof FIELDS)[number], string>;

/** Reads the JSON body: an object holding every field as a string. Other keys are dropped. */
export function parseEnquiry(body: string): Enquiry | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  const enquiry = {} as Enquiry;
  for (const field of FIELDS) {
    const value = record[field];
    if (typeof value !== "string") return null;
    enquiry[field] = value;
  }
  return enquiry;
}

/** Line breaks and control characters become spaces, so a value cannot start a new line. */
function oneLine(value: string): string {
  return value.replace(/[\p{Cc}\u2028\u2029]/gu, " ").trim();
}

/** One plain address: no lists, display names or control characters. */
const EMAIL_PATTERN = /^[^\s\p{Cc}@,;:<>()[\]\\"]+@[^\s\p{Cc}@,;:<>()[\]\\".]+(\.[^\s\p{Cc}@,;:<>()[\]\\".]+)+$/u;

/** Returns the trimmed enquiry, or null if any field breaks a rule. Nothing is ever cut short. */
export function validateEnquiry(raw: Enquiry): Enquiry | null {
  const enquiry: Enquiry = {
    name: oneLine(raw.name),
    email: raw.email.trim(),
    phone: oneLine(raw.phone),
    tripType: oneLine(raw.tripType),
    guests: oneLine(raw.guests),
    dates: oneLine(raw.dates),
    message: raw.message.trim(),
    website: raw.website,
  };
  const valid =
    enquiry.name.length >= 1 &&
    enquiry.name.length <= 120 &&
    enquiry.email.length <= 254 &&
    EMAIL_PATTERN.test(enquiry.email) &&
    enquiry.phone.length <= 40 &&
    TRIP_TYPES.includes(enquiry.tripType) &&
    GUESTS.includes(enquiry.guests) &&
    enquiry.dates.length <= 200 &&
    enquiry.message.length <= 5000;
  return valid ? enquiry : null;
}

export function formatEnquiry(enquiry: Enquiry): { subject: string; text: string } {
  return {
    subject: `Great Bone Fishing inquiry: ${enquiry.name}`,
    text: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone || "—"}`,
      `Trip type: ${enquiry.tripType}`,
      `Guests: ${enquiry.guests || "—"}`,
      `Dates: ${enquiry.dates || "—"}`,
      "",
      enquiry.message || "No additional message.",
    ].join("\n"),
  };
}
