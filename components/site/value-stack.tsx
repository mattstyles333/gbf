import type { Offer } from "@/lib/site";
export function ValueStack({ items }: { items: Offer["includes"] }) {
  return (
    <ul className="divide-y divide-border">
      {items.map(({ line, removes }) => (
        <li key={line} className="grid gap-2 py-4 md:grid-cols-3">
          {removes && <span className="text-muted-foreground">{removes}</span>}
          <span className="md:col-span-2 md:col-start-2">{line}</span>
        </li>
      ))}
    </ul>
  );
}
