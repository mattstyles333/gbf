import { site } from "@/lib/site";
import { Mark } from "./mark";

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Mark className={footer ? "size-12" : "size-8"} />
      <span className="grid gap-1">
        <span className="font-heading text-xl leading-none font-semibold whitespace-nowrap">
          {site.name}
        </span>
        {footer && <span className="text-sm">Bottle Creek · North Caicos</span>}
      </span>
    </span>
  );
}
