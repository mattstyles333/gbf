"use client";

import { LoaderCircle, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    chatwootSettings?: {
      hideMessageBubble: boolean;
      position: "right";
      type: "standard";
      launcherTitle: string;
    };
    chatwootSDK?: {
      run(options: { websiteToken: string; baseUrl: string }): void;
    };
    $chatwoot?: { toggle(action?: "open"): void };
  }
}

export function ChatLauncher() {
  const baseUrl = process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL?.trim().replace(
    /\/+$/,
    "",
  );
  const websiteToken = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN?.trim();
  if (!baseUrl || !websiteToken) return null;
  return <Launcher baseUrl={baseUrl} websiteToken={websiteToken} />;
}

function Launcher({
  baseUrl,
  websiteToken,
}: {
  baseUrl: string;
  websiteToken: string;
}) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">(
    "idle",
  );

  function openChat() {
    if (state === "ready") return window.$chatwoot?.toggle();
    if (state !== "idle") return;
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
    }
    function ready() {
      cleanup();
      try {
        window.$chatwoot!.toggle("open");
        setState("ready");
      } catch {
        setState("failed");
      }
    }

    window.chatwootSettings = {
      hideMessageBubble: true,
      position: "right",
      type: "standard",
      launcherTitle: "Chat",
    };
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

  // Booking bar: 44px controls + 24px padding + 1px border, then 12px clear.
  const style =
    "fixed right-4 bottom-[calc(5rem+1px+env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-ocean-900 text-sand-50 shadow-md hover:bg-ocean-950 md:right-6 md:bottom-6";
  if (state === "failed") {
    return (
      <a
        className={style}
        href={`mailto:${site.email}`}
        aria-label="Chat unavailable. Email us"
      >
        <Mail aria-hidden />
      </a>
    );
  }
  return (
    <button
      type="button"
      className={style}
      aria-label="Questions? Chat with us"
      disabled={state === "loading"}
      onClick={openChat}
    >
      {state === "loading" ? (
        <LoaderCircle aria-hidden className="animate-spin" />
      ) : (
        <MessageCircle aria-hidden />
      )}
    </button>
  );
}
