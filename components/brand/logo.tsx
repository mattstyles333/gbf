import { site } from "@/lib/site";
import { Mark } from "./mark";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-heading text-xl leading-none font-bold tracking-tight ${
        inverse ? "text-white md:text-2xl" : "text-primary"
      }`}
    >
      <span aria-hidden="true">
        <Mark className={inverse ? "w-12" : "w-8 xl:w-12"} />
      </span>
      {site.name}
    </span>
  );
}
