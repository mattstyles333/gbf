import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { addOns, ferry, gearPolicy, offers } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "The North Caicos bonefish trip planner",
    description: "Plan a Bottle Creek trip with ferry times, tides, flies, prices and a printable packing checklist.",
    path: "/trip-planner/",
  }),
  robots: { index: false },
};

export default function TripPlanner() {
  return (
    <article className="mx-auto grid max-w-xl gap-8 px-5 py-12 md:px-8 print:block print:max-w-none print:p-0 [&_section]:grid [&_section]:gap-2">
      <style>{`@media print {
        @page { size: auto; margin: 15mm }
        body > :not(main), .woot-widget-holder, [role=dialog] { display:none!important }
        body, main { display:block!important; min-height:0!important; padding:0!important }
        article, article * { font-size:11pt!important; line-height:1.3!important }
        article h1 { font-size:20pt!important }
        article h2 { font-size:14pt!important }
        article section { margin:10pt 0; break-inside:avoid }
        article a::after { content:" · greatbonefishing.com/book/" }
      }`}</style>
      <h1>The North Caicos bonefish trip planner</h1>
      <section>
        <h2>When to come</h2>
        <p>November through June brings the most consistent weather, water conditions and bonefish activity in Turks &amp; Caicos. Winter is the best time for tailing fish.</p>
      </section>
      <section>
        <h2>Read the tide</h2>
        <p>The falling tide is often the most visual. Watch the drains as fish leave the flats. Ocean-side channels can rise while the lagoon is still falling.</p>
      </section>
      <section>
        <h2>Flies and tackle for Bottle Creek</h2>
        <p>Start with a #4–#6 Crazy Charlie or a sparse pink and white Gotcha. Pair a 9-foot 7- or 8-weight rod with a weight-forward floating line. {gearPolicy}</p>
      </section>
      <section>
        <h2>From the airport to the flats</h2>
        <ol className="grid list-decimal gap-1 pl-5">
          <li>Fly into Providenciales (PLS). Head to the ferry at Leeward.</li>
          <li>Take the ferry to {ferry.to}, North Caicos (${ferry.roundTripUsd} round trip, no reservation). First departure: {ferry.first}, {ferry.sunday} Sunday.</li>
          <li>We meet you at the {ferry.to} ferry terminal and take you to the boats. Return ferry: {ferry.return}. {ferry.note}</li>
        </ol>
      </section>
      <section>
        <h2>Trip prices with 12% TCI tax</h2>
        {offers.map(offer => <p key={offer.id}>{offer.name} — <strong>${offer.allInUsd.toLocaleString("en-US")}</strong> {offer.priceUnit}.</p>)}
        <p>Fishing licence: ${addOns.licencePerDayUsd} per day.</p>
      </section>
      <section>
        <h2>Packing checklist</h2>
        <ul className="grid gap-2 sm:grid-cols-2 print:grid-cols-2">
          {["Polarised sunglasses", "Long-sleeve sun shirt", "Hat and neck cover", "Sunscreen", "Light flats shoes or sandals", "Neoprene socks"].map(item =>
            <li key={item}>□ {item}</li>)}
        </ul>
      </section>
      <Button className="justify-self-start print:bg-transparent print:text-foreground" asChild>
        <Link href="/book/">Check my dates</Link>
      </Button>
    </article>
  );
}
