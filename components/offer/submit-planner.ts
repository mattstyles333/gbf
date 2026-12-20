import {
  WEB3FORMS_ENDPOINT, SUBMIT_TIMEOUT_MS, HONEYPOT_FIELD_NAME, getWeb3FormsAccessKey,
} from "@/app/book/submitEnquiry";

export { HONEYPOT_FIELD_NAME };

export async function submitPlanner(data: FormData) {
  const field = (key: string) => String(data.get(key) ?? "").trim();
  const accessKey = getWeb3FormsAccessKey();
  if (!accessKey || field(HONEYPOT_FIELD_NAME)) return false;
  const name = field("name") || "Guest";
  const month = field("month") || "no month";
  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: AbortSignal.timeout(SUBMIT_TIMEOUT_MS),
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[new site] Trip planner request: ${name} · ${month}`,
        name, from_name: name, email: field("email"), month,
      }),
    });
    return response.ok && (await response.json()).success === true;
  } catch {
    return false;
  }
}
