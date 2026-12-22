"use client";

import { useState } from "react";
import { siteConfig } from "../content";

declare global {
  interface Window {
    chatwootSettings?: {
      hideMessageBubble: boolean;
      position: "right";
      type: "standard";
    };
    chatwootSDK?: {
      run(options: { websiteToken: string; baseUrl: string }): void;
    };
    $chatwoot?: { toggle(action?: "open"): void };
  }
}

/** Nothing is loaded from Chatwoot until the button is pressed. */
export default function ChatLauncher() {
  const baseUrl = process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL;
  const websiteToken = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN;
  if (!baseUrl || !websiteToken) return null;
  return <Launcher baseUrl={baseUrl.replace(/\/+$/, "")} websiteToken={websiteToken} />;
}

function Launcher({ baseUrl, websiteToken }: { baseUrl: string; websiteToken: string }) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const [showFallback, setShowFallback] = useState(false);

  function openChat() {
    if (state === "ready") return window.$chatwoot?.toggle();
    if (state === "failed") return setShowFallback((shown) => !shown);
    if (state === "loading") return;
    setState("loading");

    const script = document.createElement("script");
    const timeout = window.setTimeout(fail, 15000);
    function cleanup() {
      window.clearTimeout(timeout);
      window.removeEventListener("chatwoot:ready", ready);
      script.onload = script.onerror = null;
    }
    function fail() {
      cleanup();
      setState("failed");
      setShowFallback(true);
    }
    function ready() {
      cleanup();
      try {
        window.$chatwoot!.toggle("open");
        setState("ready");
      } catch {
        fail();
      }
    }

    window.chatwootSettings = { hideMessageBubble: true, position: "right", type: "standard" };
    window.addEventListener("chatwoot:ready", ready);
    script.src = `${baseUrl}/packs/js/sdk.js`;
    script.onerror = fail;
    script.onload = () => {
      try {
        window.chatwootSDK!.run({ websiteToken, baseUrl });
      } catch {
        fail();
      }
    };
    document.head.append(script);
  }

  const link = "flex min-h-11 items-center font-semibold text-ocean-700 underline";

  return (
    <>
      <button
        type="button"
        data-chat-launcher
        className="quick-action md:fixed md:right-6 md:bottom-6 md:z-40 md:size-14 md:justify-center md:rounded-full md:border-0 md:bg-ocean-900 md:p-0 md:text-white md:shadow-lg"
        aria-label="Chat with us"
        aria-busy={state === "loading"}
        onClick={openChat}
      >
        <svg aria-hidden="true" className={`size-5 md:size-6 ${state === "loading" ? "animate-pulse" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 11.5a8.4 8.4 0 01-9 8.4 9 9 0 01-3.8-.9L3 21l1.9-4.7A8.4 8.4 0 0112 3a8.5 8.5 0 019 8.5z" />
        </svg>
        <span className="md:hidden">Chat</span>
      </button>
      <div role="status">
        {showFallback ? (
          <div className="card fixed right-4 bottom-20 z-50 max-w-[calc(100vw-2rem)] p-4 text-sm md:right-6 md:bottom-24">
            <p className="mb-1">Chat didn&apos;t load. Call or email us instead.</p>
            <a className={link} href={`tel:${siteConfig.phoneUSA.replace(/[^0-9+]/g, "")}`}>Call {siteConfig.phoneUSA}</a>
            <a className={`${link} break-all`} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <button type="button" className="min-h-11 text-slate-600 underline" onClick={() => setShowFallback(false)}>Close</button>
          </div>
        ) : null}
      </div>
    </>
  );
}
