"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const PlannerDialog = dynamic(() => import("./planner-dialog"), { ssr: false });
const excluded = /^\/(book|deposit|payment-successful|trip-planner)(\/|$)/;
const shown = "gbf:planner:shown";
const until = "gbf:planner:until";

function snooze() {
  try {
    localStorage.setItem(until, String(Date.now() + 14 * 86400000));
  } catch { /* Session cap still applies. */ }
}

export function OfferModal() {
  const path = usePathname();
  return excluded.test(path) ? null : <Trigger key={path} />;
}

function Trigger() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const mobile = matchMedia("(pointer: coarse), (max-width: 767px)");
    function eligible(seconds: number) {
      return performance.now() >= seconds * 1000 &&
        !excluded.test(location.pathname) && !document.hidden &&
        !document.querySelector('[role="dialog"], dialog[open], .woot-widget-holder:not(.woot--hide)');
    }
    function show() {
      try {
        if (sessionStorage.getItem(shown) || Number(localStorage.getItem(until)) > Date.now()) return;
        sessionStorage.setItem(shown, "1");
      } catch { return; }
      setOpen(true);
    }
    function exit(event: MouseEvent) {
      if (!mobile.matches && event.clientY <= 0 && eligible(15)) show();
    }
    function scroll() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      if (mobile.matches && distance > 0 && scrollY >= distance / 2 && eligible(40)) show();
    }
    const timer = window.setTimeout(scroll, Math.max(0, 40000 - performance.now()));
    document.addEventListener("mouseleave", exit);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", exit);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return open ? <PlannerDialog complete={snooze} close={() => {
    snooze();
    setOpen(false);
  }} /> : null;
}
