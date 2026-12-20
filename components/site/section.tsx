import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
type Props = { children: ReactNode; className?: string };
export function Container({ children, className }: Props) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-8", className)}
    >
      {children}
    </div>
  );
}
const fields = {
  sand: "bg-background",
  paper: "bg-card",
  ocean: "bg-ocean-900 text-sand-50",
};
export function Section({
  ground = "sand",
  id,
  children,
  className,
}: Props & { ground?: keyof typeof fields; id?: string }) {
  return (
    <section
      id={id}
      className={cn("py-16 lg:py-24", fields[ground], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
