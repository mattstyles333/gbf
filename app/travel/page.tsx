import { Guide, Notes } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
import { ferry, payment } from "@/lib/site";
const description =
  `Take the ferry from Leeward to ${ferry.to} in about 30 minutes. See North Caicos ferry times and pickup details. Guided fishing is $784 for two with tax.`;
export const metadata = pageMetadata({
  title: "Getting to North Caicos from Providenciales (Ferry & Transfers)",
  description,
  path: "/travel/",
});
export default function Page() {
  return (
    <Guide
      title="Getting here"
      lead="From Grace Bay to the North Caicos flats via Leeward."
      answer={`Fly into Providenciales (PLS) and take the ferry from ${ferry.from} to ${ferry.to}, North Caicos. The crossing takes about 30 minutes. The fare is $${ferry.roundTripUsd} round trip, with no reservation needed. We meet you at the ${ferry.to} ferry terminal and take you to the boats. Guided fishing ends around 2pm.`}
      image={["gbf/Ferry.jpg", "Ferry between Providenciales and North Caicos"]}
      links={[
        ["/providenciales-bonefishing/", "Plan a fishing day around the Provo ferry"],
        ["/lodge/#other-accommodation", "Accommodation options"],
        ["/faq/", "More trip questions"],
      ]}
      questions={[
        [
          "Do I need a reservation?",
          "No. The ferry runs on a strict schedule, with up to six arrivals and departures daily.",
        ],
        [
          "Where will you meet me?",
          `We meet you at the ${ferry.to} ferry terminal and take you to the boats.`,
        ],
        [
          "Can I fish and return the same day?",
          `Yes. The first Monday to Saturday ferry arrives around 8am. Head back to the dock around 2pm for the ${ferry.return} return.`,
        ],
        ["What about holidays?", ferry.note],
        ["What if you cancel my fishing trip for weather?", payment.cancellation],
      ]}
    >
      <section className="space-y-4">
        <h2>What time is the ferry to North Caicos?</h2>
        <table className="w-full text-left">
          <thead>
            <tr>
              <th scope="col">Route</th>
              <th scope="col">Departure</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["First from Leeward", ferry.first],
              ["First from Leeward on Sunday", ferry.sunday],
              [`Return from ${ferry.to}`, ferry.return],
            ].map(([route, time]) => (
              <tr key={route} className="border-y">
                <th scope="row" className="py-4 pr-4 font-normal">
                  {route}
                </th>
                <td className="font-medium">{time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{ferry.note}</p>
      </section>
      <Notes
        items={[
          [
            "How far is Leeward from the airport?",
            "Grace Bay is about 15–20 minutes from the airport. Allow another 10 minutes from central Grace Bay to Leeward. Direct flights to PLS include Miami, Fort Lauderdale, Charlotte and seasonal services from New York.",
          ],
          [
            "Where can I stay?",
            "Most Providenciales hotels are in Grace Bay. For a stay closer to the fishing, try the Pelican Beach Hotel on North Caicos or our Bottle Creek lodge.",
          ],
        ]}
      />
    </Guide>
  );
}
