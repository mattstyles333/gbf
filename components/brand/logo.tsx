import { site } from "@/lib/site";
import { Badge } from "./badge";

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <span className={footer
      ? "flex flex-col items-start gap-6 font-heading text-2xl leading-tight"
      : "flex items-center gap-3 font-heading text-xl leading-tight"}>
      <Badge size={footer ? 160 : 40} />
      {site.name}
    </span>
  );
}
