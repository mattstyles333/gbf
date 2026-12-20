import { ferry } from "@/lib/site";
import { Guide } from "@/components/guides/guide";
import { groups } from "@/components/guides/faq-data";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata } from "@/lib/seo";
const description =
  "Can you fish North Caicos in a day from Provo? A guided boat costs $784 for two with tax. Find ferry times, gear advice and our weather refund policy.";
export const metadata = pageMetadata({
  title: "Bonefishing FAQ for Turks & Caicos",
  description,
  path: "/faq/",
});
export default function Page() {
  return (
    <Guide
      title="Bonefishing questions and answers"
      lead="Ferry times, tackle and booking a day on the flats."
      answer={`A guided day on North Caicos costs $700 per boat for up to two anglers. That’s $784 with 12% TCI tax, or $392 each for two. We meet you at the ${ferry.to} ferry terminal and fish from 8am to about 2pm, in time for the 4:30pm ferry.`}
      links={[
        ["/providenciales-bonefishing/", "Day trip from Provo: itinerary and cost for two"],
        ["/rates/", "Trips and rates"],
        ["/travel/", "Ferry timetable"],
      ]}
    >
      {groups.map(({ name, items }) => (
        <section key={name} className="space-y-4">
          <h2>{name}</h2>
          <FaqList items={items} withSchema={false} />
        </section>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: groups
            .flatMap((group) => group.items)
            .map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
        }}
      />
    </Guide>
  );
}
