/** Same origin: the Worker in workers/enquiry. */
export const ENQUIRY_ENDPOINT = "/api/enquiry";
export const SUBMIT_TIMEOUT_MS = 20_000;
/** Hidden text honeypot. Real users leave this empty; its value goes to the Worker, which decides. */
export const HONEYPOT_FIELD_NAME = "website";

export type EnquiryFields = {
  name: string;
  email: string;
  phone: string;
  tripType: string;
  dates: string;
  guests: string;
  message: string;
};

export type SubmitEnquiryResult = { ok: true } | { ok: false; error: string };

const FALLBACK_ERROR =
  "We couldn't send your inquiry. Please try again, or email or call us using the links below.";

export function enquiryMailtoHref(fields: EnquiryFields, toEmail: string): string {
  const subject = encodeURIComponent("Great Bone Fishing inquiry");
  const body = encodeURIComponent(
    [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone || "—"}`,
      `Trip type: ${fields.tripType}`,
      `Guests: ${fields.guests || "—"}`,
      `Dates: ${fields.dates || "—"}`,
      "",
      fields.message || "No additional message.",
    ].join("\n"),
  );
  return `mailto:${toEmail}?subject=${subject}&body=${body}`;
}

/** Visitor wording for a Worker error code. The code itself is never shown. */
function errorMessage(code: unknown): string {
  if (code === "invalid") return "Please check your email address and details, then try again.";
  if (code === "rate_limited") return "Too many inquiries just now. Please wait a minute and try again.";
  return FALLBACK_ERROR;
}

export async function submitEnquiry(
  fields: EnquiryFields,
  options?: { honeypot?: string },
): Promise<SubmitEnquiryResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const response = await fetch(ENQUIRY_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        tripType: fields.tripType,
        guests: fields.guests,
        dates: fields.dates,
        message: fields.message,
        website: options?.honeypot ?? "",
      }),
      signal: controller.signal,
    });

    const result = (await response.json()) as { ok?: unknown; error?: unknown } | null;
    if (response.status === 200 && result?.ok === true) {
      return { ok: true };
    }

    return { ok: false, error: errorMessage(result?.error) };
  } catch (err) {
    const aborted = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      error: aborted
        ? "The enquiry service timed out. Please try again, or email or call us using the links below."
        : FALLBACK_ERROR,
    };
  } finally {
    clearTimeout(timeout);
  }
}
