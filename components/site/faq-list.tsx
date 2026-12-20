import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { JsonLd } from "./json-ld";
export function FaqList({
  items,
  withSchema = true,
}: {
  items: { q: string; a: string }[];
  withSchema?: boolean;
}) {
  return (
    <>
      <Accordion type="multiple">
        {items.map(({ q, a }) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-lg">{q}</AccordionTrigger>
            <AccordionContent className="text-base">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }}
        />
      )}
    </>
  );
}
