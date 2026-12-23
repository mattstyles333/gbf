"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import PageHero from "../components/PageHero";
import { siteConfig } from "../content";
import { cancellationPolicy, gearPolicy } from "../trip";
import { fieldClass, labelClass, Optional } from "./fields";
import { type EnquiryFields, enquiryMailtoHref, HONEYPOT_FIELD_NAME, submitEnquiry } from "./submitEnquiry";

const TRIP_TYPES = {
  "guided-day-trip": "Guided Day Trip",
  "lodge-package": "Lodge Package",
  "diy-kayak-fishing": "Kayak Access After Guided Day",
} as const;

type TripType = keyof typeof TRIP_TYPES;

/** `?trip=` values that preselect a trip type. */
const TRIP_PARAMS: Record<string, TripType> = { day: "guided-day-trip", lodge: "lodge-package" };

/** The select, remembering which `?trip=` it was last preset for, so a preset is applied only once. */
type TripSelect = HTMLSelectElement & { presetTrip?: string };

/** Runs as the HTML is parsed, so the preset is there before the visitor can choose anything. */
const PRESET_SCRIPT = `(function(){var s=document.getElementById("tripType"),v=${JSON.stringify(TRIP_PARAMS)}[new URLSearchParams(location.search).get("trip")];if(v){s.value=v;s.presetTrip=v}})()`;

const noSubscription = () => () => {};

/** Reads the entries from the form itself: the browser holds them, so early and restored values count. */
function readEnquiry(form: HTMLFormElement): EnquiryFields {
  const data = new FormData(form);
  const text = (key: string) => String(data.get(key) ?? "");
  return {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    tripType: TRIP_TYPES[text("tripType") as TripType],
    dates: text("dates"),
    guests: text("guests"),
    message: text("message"),
  };
}

/** Idle time on the inquiry-sent card before returning home. Easy to tweak. */
const SUCCESS_IDLE_HOME_REDIRECT_MS = 12_000;

function InquirySentCard() {
  const cancelledRef = useRef(false);
  const [secondsLeft, setSecondsLeft] = useState(() =>
    Math.ceil(SUCCESS_IDLE_HOME_REDIRECT_MS / 1000),
  );
  const [redirectArmed, setRedirectArmed] = useState(true);

  useEffect(() => {
    if (cancelledRef.current) return;

    const startedAt = Date.now();

    const tickId = window.setInterval(() => {
      if (cancelledRef.current) return;
      const remainingMs = SUCCESS_IDLE_HOME_REDIRECT_MS - (Date.now() - startedAt);
      setSecondsLeft(Math.max(0, Math.ceil(remainingMs / 1000)));
    }, 250);

    const timeoutId = window.setTimeout(() => {
      if (cancelledRef.current) return;
      window.location.assign("/");
    }, SUCCESS_IDLE_HOME_REDIRECT_MS);

    return () => {
      window.clearInterval(tickId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  function cancelIdleRedirect() {
    cancelledRef.current = true;
    setRedirectArmed(false);
  }

  const phoneHref = `tel:${siteConfig.phoneUSA.replace(/[^0-9+]/g, "")}`;

  return (
    <div className="card p-12 text-center">
      <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-3">Inquiry Sent</h2>
      <p className="text-slate-500 mb-6">
        Thanks for reaching out. Your inquiry was submitted to our team. We usually
        reply within 24 to 48 hours with availability and the best options for your trip.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        {/* Hard-navigate to /book/ so static-export client routing cannot keep ?sent=1. */}
        <a href="/book/" className="btn-primary" onClick={cancelIdleRedirect}>
          Send Another Inquiry
        </a>
        <a
          href={phoneHref}
          className="btn-outline !text-ocean-700 !border-ocean-400"
          onClick={cancelIdleRedirect}
        >
          Call {siteConfig.phoneUSA}
        </a>
      </div>
      <p className="text-sm text-slate-500 mt-6">
        Direct email:{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-ocean-700 font-semibold hover:underline"
          onClick={cancelIdleRedirect}
        >
          {siteConfig.email}
        </a>
      </p>
      {redirectArmed ? (
        <p className="text-sm text-slate-500 mt-6">
          Returning home in {secondsLeft === 1 ? "1 second" : `${secondsLeft} seconds`}…
        </p>
      ) : null}
    </div>
  );
}

function BookPageContent({ search }: { search: string | null }) {
  const params = new URLSearchParams(search ?? "");
  const sent = params.get("sent") === "1";
  const trip = TRIP_PARAMS[params.get("trip") ?? ""];
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState("");
  const submittingRef = useRef(false);
  const errorRef = useRef<HTMLDivElement>(null);
  const tripRef = useRef<TripSelect>(null);
  /** False in the static HTML, true once the scripts can handle a send. */
  const ready = useSyncExternalStore(noSubscription, () => true, () => false);

  // For links followed inside the site, where the parse-time script does not run.
  useEffect(() => {
    const select = tripRef.current;
    if (search === null || !select) return;
    // A later `/book/` without `?trip=` keeps it, so going Back doesn't override the visitor's choice.
    if (!trip || select.presetTrip === trip) return;
    select.value = trip;
    select.presetTrip = trip;
  }, [search, trip, sent]);

  useEffect(() => {
    if (status === "error") {
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status, error]);

  const phoneHref = `tel:${siteConfig.phoneUSA.replace(/[^0-9+]/g, "")}`;

  function updateMailto(form: HTMLFormElement) {
    setMailtoHref(enquiryMailtoHref(readEnquiry(form), siteConfig.email));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    submittingRef.current = true;
    setStatus("sending");
    setError(null);

    const form = event.currentTarget;
    const honeypot = String(new FormData(form).get(HONEYPOT_FIELD_NAME) ?? "");
    const result = await submitEnquiry(readEnquiry(form), { honeypot });

    if (result.ok) {
      window.location.assign("/book/?sent=1");
      return;
    }

    updateMailto(form);
    setError(result.error);
    setStatus("error");
    submittingRef.current = false;
  }

  return (
    <>
      <PageHero
        title="Enquire About Your Trip"
        subtitle="No online checkout, no pressure. Tell us your dates, group size, and trip goals, and we&apos;ll reply with availability and the best option for your group."
      />
      <section className="py-16 sm:py-20" style={{ background: "var(--background)" }}>
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {sent ? (
                <InquirySentCard />
              ) : (
                <form
                  onSubmit={handleSubmit}
                  onChange={(e) => {
                    if (status === "error") updateMailto(e.currentTarget);
                  }}
                  className="card p-5 sm:p-8"
                >
                  <input
                    type="text"
                    name={HONEYPOT_FIELD_NAME}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    style={{ display: "none" }}
                    aria-hidden="true"
                  />
                  <h2 className="text-2xl font-bold mb-2">Start Your Inquiry</h2>
                  <p className="text-sm text-slate-500 mb-6">
                    This form sends directly to {siteConfig.email}. No online payment is required.
                  </p>
                  <div className="mb-6 rounded-xl bg-ocean-50 border border-ocean-100 p-4 text-sm text-slate-600">
                    Most guests should start with a <Link href="/rates#guided" className="inline-block min-h-6 text-ocean-700 font-semibold hover:underline">guided day</Link> or <Link href="/rates#lodge-packages" className="inline-block min-h-6 text-ocean-700 font-semibold hover:underline">lodge package</Link>. If kayak access makes sense for your experience and dates, we&apos;ll recommend it after that.
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label htmlFor="tripType" className={labelClass}>
                        Trip type
                      </label>
                      <select
                        id="tripType"
                        name="tripType"
                        ref={tripRef}
                        className={fieldClass}
                      >
                        {Object.entries(TRIP_TYPES).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                      {/* Inert when React renders it in the browser: the effect above covers that. */}
                      <script
                        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
                        suppressHydrationWarning
                        dangerouslySetInnerHTML={{ __html: PRESET_SCRIPT }}
                      />
                    </div>
                    <div>
                      <label htmlFor="guests" className={labelClass}>
                        Number of guests <Optional />
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        className={fieldClass}
                      >
                        <option value="">Select...</option>
                        {[1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n} guest{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="dates" className={labelClass}>
                        Preferred dates / trip length <Optional />
                      </label>
                      <input
                        id="dates"
                        name="dates"
                        maxLength={200}
                        type="text"
                        className={fieldClass}
                        placeholder="e.g. 15–20 March 2027, 4 nights"
                      />
                    </div>
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        maxLength={120}
                        type="text"
                        autoComplete="name" required
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        maxLength={254}
                        type="email"
                        autoComplete="email" required
                        className={fieldClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="phone" className={labelClass}>
                        Phone number <Optional />
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        maxLength={40}
                        type="tel"
                        autoComplete="tel"
                        className={fieldClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className={labelClass}>
                        Message <Optional />
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        maxLength={5000}
                        className={`${fieldClass} resize-y`}
                        placeholder="Experience level, group, or anything else we should know."
                      />
                    </div>
                  </div>
                  {status === "error" && error ? (
                    <div
                      ref={errorRef}
                      className="mb-6 rounded-xl bg-red-50 border border-red-100 p-4 text-sm text-slate-700"
                      role="alert"
                    >
                      <p className="font-semibold text-red-800 mb-2">We couldn&apos;t send your inquiry.</p>
                      <p className="mb-3">{error}</p>
                      <p>
                        Email{" "}
                        <a href={mailtoHref} className="text-ocean-700 font-semibold hover:underline">
                          {siteConfig.email}
                        </a>{" "}
                        or call{" "}
                        <a href={phoneHref} className="text-ocean-700 font-semibold hover:underline">
                          {siteConfig.phoneUSA}
                        </a>
                        .
                      </p>
                    </div>
                  ) : null}
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="submit"
                      disabled={!ready || status === "sending"}
                      aria-busy={status === "sending"}
                      className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === "sending" ? "Sending..." : "Send Inquiry"}
                    </button>
                    <a
                      href={phoneHref}
                      className="btn-outline !text-ocean-700 !border-ocean-400"
                    >
                      Or call: {siteConfig.phoneUSA}
                    </a>
                  </div>
                </form>
              )}
            </div>

            <div>
              <div className="card p-6 mb-6">
                <h3 className="font-bold mb-3">Before You Submit</h3>
                <p className="text-sm text-slate-500 mb-4">
                  If you&apos;re still comparing options, the rates page breaks down guided days, lodge packages, and kayak access.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/rates#guided" className="text-ocean-700 font-semibold hover:underline text-sm">
                    Guided rates
                  </Link>
                  <Link href="/rates#lodge-packages" className="text-ocean-700 font-semibold hover:underline text-sm">
                    Lodge packages
                  </Link>
                  <Link href="/rates#diy-options" className="text-ocean-700 font-semibold hover:underline text-sm">
                    Kayak access
                  </Link>
                  <Link href="/travel" className="text-ocean-700 font-semibold hover:underline text-sm">
                    Getting Here
                  </Link>
                </div>
              </div>

              <div className="card p-6 mb-6">
                <h3 className="font-bold mb-4">Contact Info</h3>
                <ul className="space-y-4 text-sm">
                  <li>
                    <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">USA</span>
                    <a
                      href={`tel:${siteConfig.phoneUSA.replace(/[^0-9+]/g, "")}`}
                      className="text-slate-700 hover:text-ocean-600 font-semibold"
                    >
                      {siteConfig.phoneUSA}
                    </a>
                  </li>
                  <li>
                    <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">Turks &amp; Caicos</span>
                    <a
                      href={`tel:${siteConfig.phoneTCI.replace(/[^0-9+]/g, "")}`}
                      className="text-slate-700 hover:text-ocean-600 font-semibold"
                    >
                      {siteConfig.phoneTCI}
                    </a>
                  </li>
                  <li>
                    <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">Email</span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-slate-700 hover:text-ocean-600 break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li>
                    <span className="text-slate-500 block text-xs uppercase tracking-wider mb-1">Address</span>
                    <span className="text-slate-600">{siteConfig.address}</span>
                  </li>
                </ul>
              </div>

              <div className="card p-6 mb-6">
                <h3 className="font-bold mb-3">How Enquiries Work</h3>
                <ol className="space-y-3 text-sm text-slate-500">
                  {[
                    "Send your inquiry or call us directly",
                    "We reply with availability, recommendations, and rates",
                    "We send deposit details to lock in your dates",
                    "Balance can be paid in cash on the day, or the day before by Venmo, card, or PayPal",
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-ocean-100 text-ocean-700 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="card p-6">
                <h3 className="font-bold mb-3">Need Quick Info?</h3>
                <p className="text-slate-500 text-sm mb-4">
                  If you already know your dates, call or email us directly and we&apos;ll help
                  you choose the right guided day or lodge package. If kayak access is a fit,
                  we&apos;ll suggest it after a guided plan is in place.
                </p>
                <p className="text-slate-500 text-sm">
                  We&apos;re happy to talk through tides, travel logistics, and the right fit for
                  your group before you commit.
                </p>
                <div className="mt-5 rounded-xl bg-slate-50 border border-slate-100 p-4 text-sm text-slate-600">
                  <p className="font-semibold text-slate-800 mb-2">Payment notes</p>
                  <p className="mb-2">Deposits can be made by credit card or PayPal.</p>
                  <p className="mb-2">{cancellationPolicy}</p>
                  <p className="mb-2">
                    Balance can be paid in cash on the day, or the day before by Venmo, card,
                    or PayPal.
                  </p>
                  <p className="mb-2">Card, PayPal, and Venmo payments add a 3.5% processing charge.</p>
                  <p className="mb-2">{gearPolicy}</p>
                  <p>Venmo: <strong>@Kevin-Styles-1</strong></p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/lodge" className="text-ocean-700 font-semibold hover:underline text-sm">
                    View lodge
                  </Link>
                  <Link href="/learn/tackle-and-gear" className="text-ocean-700 font-semibold hover:underline text-sm">
                    Tackle &amp; gear
                  </Link>
                  <Link href="/fishing" className="text-ocean-700 font-semibold hover:underline text-sm">
                    Explore fishing
                  </Link>
                  <Link href="/gallery" className="text-ocean-700 font-semibold hover:underline text-sm">
                    Browse gallery
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Alone inside Suspense, so the form is hydrated in place and never swapped. */
function AddressQuery({ onRead }: { onRead: (search: string) => void }) {
  const search = useSearchParams().toString();
  useEffect(() => onRead(search), [search, onRead]);
  return null;
}

export default function BookPageClient() {
  const [search, setSearch] = useState<string | null>(null);
  return (
    <>
      <Suspense>
        <AddressQuery onRead={setSearch} />
      </Suspense>
      <BookPageContent search={search} />
    </>
  );
}
