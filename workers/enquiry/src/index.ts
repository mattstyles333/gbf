/** POST /api/enquiry: emails one website enquiry to the business. */
import { formatEnquiry, parseEnquiry, validateEnquiry } from "./enquiry";

interface Env {
  EMAIL: SendEmail;
  PER_VISITOR: RateLimit;
  ALL: RateLimit;
}

const PATHS = ["/api/enquiry", "/api/enquiry/"];
const ORIGIN = "https://greatbonefishing.com";
/** The only recipient; the binding's `destination_address` in wrangler.jsonc must match. */
const RECIPIENT = "greatbonefishing@gmail.com";
const SENDER = { email: "enquiries@forms.greatbonefishing.com", name: "Great Bone Fishing website" };
const MAX_BODY_BYTES = 16 * 1024;

const ERRORS = {
  invalid: 400,
  origin: 403,
  not_found: 404,
  method: 405,
  too_large: 413,
  content_type: 415,
  rate_limited: 429,
  send_failed: 502,
} as const;

function answer(status: number, body: object, headers?: Record<string, string>): Response {
  return Response.json(body, { status, headers: { "cache-control": "no-store", ...headers } });
}

function fail(error: keyof typeof ERRORS, headers?: Record<string, string>): Response {
  return answer(ERRORS[error], { ok: false, error }, headers);
}

/** Reads at most MAX_BODY_BYTES, counting what arrives rather than trusting content-length. */
async function readBody(request: Request): Promise<string | "too_large"> {
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  const reader = request.body?.getReader();
  if (!reader) return text;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return "too_large";
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** An error's code or class name only: its message can hold an email address. */
function errorLabel(error: unknown): string {
  if (!(error instanceof Error)) return typeof error;
  const { code } = error as Error & { code?: unknown };
  return typeof code === "string" ? code : error.constructor.name;
}

async function handle(request: Request, env: Env): Promise<Response> {
  if (!PATHS.includes(new URL(request.url).pathname)) return fail("not_found");
  if (request.method !== "POST") return fail("method", { allow: "POST" });
  if (request.headers.get("origin") !== ORIGIN) return fail("origin");
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return fail("content_type");

  const body = await readBody(request);
  if (body === "too_large") return fail("too_large");
  const parsed = parseEnquiry(body);
  if (!parsed) return fail("invalid");
  // Honeypot: tell a bot it worked, send nothing.
  if (parsed.website.trim()) return answer(200, { ok: true });
  const enquiry = validateEnquiry(parsed);
  if (!enquiry) return fail("invalid");

  const visitor = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (!(await env.PER_VISITOR.limit({ key: visitor })).success) return fail("rate_limited");
  if (!(await env.ALL.limit({ key: "all" })).success) return fail("rate_limited");

  await env.EMAIL.send({ to: RECIPIENT, from: SENDER, replyTo: enquiry.email, ...formatEnquiry(enquiry) });
  return answer(200, { ok: true });
}

export default {
  async fetch(request, env): Promise<Response> {
    try {
      return await handle(request, env);
    } catch (error) {
      console.error(`enquiry send_failed: ${errorLabel(error)}`);
      return fail("send_failed");
    }
  },
} satisfies ExportedHandler<Env>;
