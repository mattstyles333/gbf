import { ferry } from "@/lib/site";
import { Guide } from "@/components/guides/guide";
import { pageMetadata } from "@/lib/seo";
const description =
  "We couldn’t find that page. Try one of these routes back to Bottle Creek.";
export const metadata = pageMetadata({
  title: "Page Not Found",
  description,
  path: "/404/",
});
export default function NotFound() {
  return (
    <Guide
      title="Page not found"
      lead={description}
      answer="Looking for a day on the flats? Start with guided fishing or compare trips and rates. If you’re staying on Providenciales, check the ferry timetable. For a longer stay on North Caicos, explore the lodge on Bottle Creek and read our fishing guides."
      links={[
        ["/", "Home"],
        ["/fishing/", "Guided fishing"],
        ["/rates/", "Trips and rates"],
        ["/travel/", "Ferry timetable"],
        ["/lodge/", "Bottle Creek lodge"],
        ["/learn/", "Fishing guides"],
        ["/faq/", "Frequently asked questions"],
      ]}
      questions={[
        [
          "Where do you fish?",
          "Bottle Creek and the nearby flats on North Caicos.",
        ],
        [
          "Can I visit for a day?",
          `Yes. Take the ferry from ${ferry.from} to ${ferry.to}, North Caicos.`,
        ],
        [
          "How do I check availability?",
          "Select Check my dates and tell us when you want to fish.",
        ],
      ]}
    />
  );
}
