"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const button = "grid size-11 place-items-center rounded-full border border-current hover:bg-muted active:bg-secondary disabled:opacity-30 disabled:hover:bg-transparent";

export function ReviewRail({ children, link }: { children: ReactNode; link: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);

  useEffect(() => {
    const rail = ref.current!;
    function update() {
      setStart(rail.scrollLeft < 1);
      setEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1);
    }
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const rail = ref.current!;
    const [first, second] = rail.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    rail.scrollBy({ left: direction * step });
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div
        ref={ref}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="More guest reviews"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        className="grid min-w-0 auto-cols-[90%] grid-flow-col grid-rows-[auto_1fr_auto] gap-x-6 overflow-x-auto snap-x snap-mandatory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:scroll-smooth md:auto-cols-[calc((100%-1.5rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)]"
      >
        {children}
      </div>
      <div className="flex items-center justify-between">
        {link}
        <div className="hidden gap-3 md:flex">
          <button type="button" className={button} disabled={start} aria-label="Previous review" onClick={() => move(-1)}><ArrowLeft /></button>
          <button type="button" className={button} disabled={end} aria-label="Next review" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
    </div>
  );
}
