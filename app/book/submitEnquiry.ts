export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const SUBMIT_TIMEOUT_MS = 20_000;
/** Hidden text honeypot. Real users leave this empty; only a non-empty trimmed value is treated as a bot. */
export const HONEYPOT_FIELD_NAME = "website";

export type EnquiryFields = {
  name: string;
  email: string;
  phone: string;
  trip: string;
  dates: string;
  provoDates?: string;
  dayPreference?: "best-tide" | "specific";
  flexible: boolean;
  anglers: string;
  experience: string;
  notes: string;
  nights?: number;
  estimate?: string;
  launchBonus?: "yes";
};

function subjectFor(fields: EnquiryFields) {
  if (!fields.trip || !fields.anglers || (!fields.dates && !fields.flexible)) {
    return "[new site] Trip enquiry";
  }
  return `[new site] Trip enquiry: ${fields.trip} · ${fields.dates || "flexible"} · ${fields.anglers}`;
}

export type SubmitEnquiryResult = { ok: true } | { ok: false; error: string };

const FALLBACK_ERROR =
  "We couldn't send your inquiry. Please try again, or email or call us using the links below.";

export function getWeb3FormsAccessKey(): string {
  return process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
}

export function enquiryMailtoHref(fields: EnquiryFields, toEmail: string): string {
  const subject = encodeURIComponent(subjectFor(fields));
  const body = encodeURIComponent(
    [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone || "—"}`,
      `Trip: ${fields.trip || "Not specified"}`,
      `Anglers: ${fields.anglers || "Not specified"}`,
      `Experience: ${fields.experience || "Not specified"}`,
      `Dates: ${fields.dates || (fields.flexible ? "flexible" : "Not specified")}`,
      ...(fields.provoDates ? [`Provo dates: ${fields.provoDates}`] : []),
      ...(fields.dayPreference ? [`Day preference: ${fields.dayPreference}`] : []),
      ...(fields.nights ? [`Nights: ${fields.nights}`] : []),
      ...(fields.estimate ? [`Estimate with tax: ${fields.estimate}`] : []),
      ...(fields.flexible ? ["Flexible: Yes"] : []),
      "",
      fields.notes || "No additional message.",
    ].join("\n"),
  );
  return `mailto:${toEmail}?subject=${subject}&body=${body}`;
}

function messageFromResult(result: unknown): string | undefined {
  if (!result || typeof result !== "object") return undefined;
  const record = result as { message?: unknown; body?: { message?: unknown } };
  const raw =
    (typeof record.message === "string" && record.message.trim()) ||
    (typeof record.body?.message === "string" && record.body.message.trim()) ||
    "";
  if (!raw) return undefined;
  if (/access[_ ]?key|form_id|uuid|api key/i.test(raw)) {
    return FALLBACK_ERROR;
  }
  return raw;
}

export async function submitEnquiry(
  fields: EnquiryFields,
  options?: {
    accessKey?: string;
    honeypot?: string;
    fetchFn?: typeof fetch;
  },
): Promise<SubmitEnquiryResult> {
  if (options?.honeypot?.trim()) {
    return { ok: true };
  }

  const accessKey = options?.accessKey ?? getWeb3FormsAccessKey();
  if (!accessKey) {
    return {
      ok: false,
      error:
        "The enquiry form is not configured yet. Please email or call us using the links below.",
    };
  }

  const fetchFn = options?.fetchFn ?? fetch;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const response = await fetchFn(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: subjectFor(fields),
        from_name: fields.name,
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        trip: fields.trip,
        dates: fields.dates || "flexible",
        provoDates: fields.provoDates,
        dayPreference: fields.dayPreference,
        flexible: fields.flexible ? "Yes" : "No",
        anglers: fields.anglers,
        experience: fields.experience,
        notes: fields.notes,
        nights: fields.nights,
        estimate: fields.estimate,
        launchBonus: fields.launchBonus,
        botcheck: "",
      }),
      signal: controller.signal,
    });

    let result: unknown = null;
    try {
      result = await response.json();
    } catch {
      return {
        ok: false,
        error:
          "The enquiry service returned an unexpected response. Please try again, or email or call us using the links below.",
      };
    }

    const success =
      response.ok &&
      typeof result === "object" &&
      result !== null &&
      "success" in result &&
      (result as { success: unknown }).success === true;

    if (success) {
      return { ok: true };
    }

    return {
      ok: false,
      error: messageFromResult(result) || FALLBACK_ERROR,
    };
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
