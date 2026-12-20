import type { ReactNode } from "react";
export function AnswerBox({ children }: { children: ReactNode }) {
  return <div className="max-w-prose text-lg leading-relaxed">{children}</div>;
}
