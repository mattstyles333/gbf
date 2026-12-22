"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useRef, useState } from "react";
import PageHero from "../components/PageHero";
import { siteConfig } from "../content";
import { cancellationPolicy } from "../trip";
import { DayDates, DayEstimate, estimateText } from "./DayFields";
import { fieldClass, labelClass, Optional } from "./fields";
import { type EnquiryFields, enquiryMailtoHref, HONEYPOT_FIELD_NAME, submitEnquiry } from "./submitEnquiry";

const TRIP_TYPES = {
  "guided-day-trip": "Guided Day Trip",
  "lodge-package": "Lodge Package",
  "diy-kayak-fishing": "Kayak Access After Guided Day",
} as const;

type TripType = keyof typeof TRIP_TYPES;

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

function BookPageContent({ sent, initialTrip }: { sent: boolean; initialTrip: TripType }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const submittingRef = useRef(false);
  const errorRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    tripType: initialTrip,
    dates: "",
    guests: "",
    message: "",
    arrive: "",
    leave: "",
    bestTide: true,
    day: "",
  });

  const isDay = form.tripType === "guided-day-trip";
  // A day trip needs a party size for the estimate; other trips may leave it blank.
  const guests = isDay ? form.guests || "2" : form.guests;

  function enquiry(): EnquiryFields {
    const { name, email, phone, message } = form;
    const base = { name, email, phone, message, guests, tripType: TRIP_TYPES[form.tripType] };
    if (!isDay) return { ...base, dates: form.dates };
    return {
      ...base,
      dates: `On Providenciales ${form.arrive} to ${form.leave}`,
      arrive: form.arrive,
      leave: form.leave,
      dayPreference: form.bestTide ? "Pick my best tide day" : `I'd like ${form.day}`,
      estimate: estimateText(Number(guests)),
    };
  }

  useEffect(() => {
    if (status === "error") {
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status, error]);

  const phoneHref = `tel:${siteConfig.phoneUSA.replace(/[^0-9+]/g, "")}`;
  const mailtoHref = enquiryMailtoHref(enquiry(), siteConfig.email);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    submittingRef.current = true;
    setStatus("sending");
    setError(null);

    const honeypot = String(new FormData(event.currentTarget).get(HONEYPOT_FIELD_NAME) ?? "");
    const result = await submitEnquiry(enquiry(), { honeypot });

    if (result.ok) {
      window.location.assign("/book/?sent=1");
      return;
    }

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
                <form onSubmit={handleSubmit} className="card p-5 sm:p-8">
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
                        value={form.tripType}
                        onChange={(e) => setForm({ ...form, tripType: e.target.value as TripType })}
                        className={fieldClass}
                      >
                        {Object.entries(TRIP_TYPES).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="guests" className={labelClass}>
                        {isDay ? "Anglers" : <>Number of guests <Optional /></>}
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className={fieldClass}
                      >
                        {isDay ? null : <option value="">Select...</option>}
                        {[1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n} {isDay ? "angler" : "guest"}{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    {isDay ? (
                      <>
                        <DayDates values={form} onChange={(change) => setForm({ ...form, ...change })} />
                        <DayEstimate anglers={Number(guests)} />
                      </>
                    ) : (
                      <div className="sm:col-span-2">
                        <label htmlFor="dates" className={labelClass}>
                          Preferred dates / trip length <Optional />
                        </label>
                        <input
                          id="dates"
                          name="dates"
                          type="text"
                          value={form.dates}
                          onChange={(e) => setForm({ ...form, dates: e.target.value })}
                          className={fieldClass}
                          placeholder="e.g. 15–20 March 2027, 4 nights"
                        />
                      </div>
                    )}
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name" required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                        type="email"
                        autoComplete="email" required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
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
                      disabled={status === "sending"}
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
                  <p className="mb-2">Fly gear hire is available for $60 + tax.</p>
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

function BookPageSearchParams() {
  const searchParams = useSearchParams();
  const initialTrip = searchParams.get("trip") === "lodge" ? "lodge-package" : "guided-day-trip";
  return <BookPageContent key={initialTrip} sent={searchParams.get("sent") === "1"} initialTrip={initialTrip} />;
}

export default function BookPageClient() {
  return (
    <Suspense fallback={<BookPageContent sent={false} initialTrip="guided-day-trip" />}>
      <BookPageSearchParams />
    </Suspense>
  );
}
