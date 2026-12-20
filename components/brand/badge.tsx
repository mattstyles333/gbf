import { useId } from "react";
import { Mark } from "./mark";

export function Badge({ size }: { size: number }) {
  const id = useId();
  const full = size >= 64;
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" aria-hidden="true">
      <circle cx="80" cy="80" r="78" fill="none" stroke="currentColor" strokeWidth={full ? 2 : 4} />
      {full && (
        <>
          <circle cx="80" cy="80" r="56" fill="none" stroke="currentColor" />
          <path id={id} d="M 19 80 a 61 61 0 1 1 122 0 a 61 61 0 1 1 -122 0" fill="none" />
          <text className="font-heading" fontSize="12" letterSpacing="0.8" fill="currentColor">
            <textPath href={`#${id}`} startOffset="1%" textLength="376" lengthAdjust="spacing">
              BOTTLE CREEK · NORTH CAICOS · TURKS &amp; CAICOS ·
            </textPath>
          </text>
        </>
      )}
      <g transform={full ? "translate(36 46)" : "translate(18 31)"}>
        <Mark width={full ? 88 : 124} />
      </g>
    </svg>
  );
}
