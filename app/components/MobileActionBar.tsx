"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "../content";

/**
 * Phone-width bar with Call, Chat and "Check my dates". With chat on, the same
 * chat button floats bottom right on wider screens.
 */
export default function MobileActionBar({ chat }: { chat: React.ReactNode }) {
  const path = usePathname().replace(/\/?$/, "/");
  // These pages have their own main button (send, PayPal).
  const ownAction = path === "/book/" || path === "/deposit/";
  if (ownAction && !chat) return null;

  return (
    <nav
      aria-label="Quick actions"
      data-mobile-actions
      className={`fixed inset-x-0 bottom-0 z-40 flex justify-center gap-2 border-t border-slate-200 bg-[var(--card-bg)] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] ${chat ? "md:contents" : "md:hidden"}`}
    >
      <a className="quick-action md:hidden" href={`tel:${siteConfig.phoneUSA.replace(/[^0-9+]/g, "")}`}>
        <svg aria-hidden="true" className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.3a1 1 0 01.9.7l1.5 4.5a1 1 0 01-.5 1.2L8 10.5a11 11 0 005.5 5.5l1.1-2.2a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.7.9V19a2 2 0 01-2 2h-1C9.7 21 3 14.3 3 6V5z" />
        </svg>
        Call
      </a>
      {chat}
      {ownAction ? null : (
        <Link href="/book/" className="btn-primary min-h-11 flex-1 justify-center !px-3 !py-2 leading-tight md:!hidden">
          Check my dates
        </Link>
      )}
    </nav>
  );
}
