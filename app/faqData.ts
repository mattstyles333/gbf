import { tripFacts } from "./content";
import { faqPageJsonLd } from "./schema";
import { cancellationPolicy, costs, extraDays, gearPolicy } from "./trip";

export const faqItems = [
  {
    question: "What kind of trip should I book first?",
    answer:
      "Start with a guided day trip, which you can do from Providenciales, or a lodge package that includes a guided day. Kayak access is only a good fit after local orientation and for anglers who already read tides and flats confidently.",
  },
  {
    question: "What time does a guided trip run?",
    answer: `Guided trips typically run from 8am to about 2pm and are timed so guests coming from Providenciales can make the ${tripFacts.returnFerry} ferry back.`,
  },
  {
    question: "How much is the ferry from Providenciales to North Caicos?",
    answer: `The ferry is ${tripFacts.ferryFareRoundTrip} round trip from Leeward, Providenciales to Bellefield Landing, North Caicos. The first ferry is ${tripFacts.firstFerry} Monday through Saturday; the return ferry is ${tripFacts.returnFerry}. It usually runs Monday through Saturday, while Sunday and holiday schedules differ, so always confirm the current schedule before booking flights.`,
  },
  {
    question: "Where do you meet guests coming by ferry?",
    answer: "We meet you at the Bellefield Landing ferry terminal and take you to the boats.",
  },
  {
    question: "Do I need my own tackle or flies?",
    answer: `${gearPolicy} Anglers adding kayak access after a guided day can bring their own preferred setup too.`,
  },
  {
    question: "How do deposits and final payment work?",
    answer: `Ask for your dates first. Once they're agreed, a $${costs.depositUsd} deposit confirms the booking, paid by credit card or PayPal. The balance can be paid in cash on the day, or the day before by Venmo, card, or PayPal. Card, PayPal, and Venmo payments add a ${costs.electronicFeePercent}% processing fee.`,
  },
  {
    question: "What if the weather is bad or I need to cancel?",
    answer: cancellationPolicy,
  },
  {
    question: "Can I add days to a lodge stay?",
    answer: `Yes. A guided day during your stay is $${extraDays.guidedUsd} per boat plus ${costs.taxPercent}% TCI tax ($${extraDays.guidedAllInUsd}). A day with a lodge night and a guided day is $${extraDays.guidedWithLodgeNightUsd.toLocaleString("en-US")} per boat, 2 anglers sharing, plus tax ($${extraDays.guidedWithLodgeNightAllInUsd.toLocaleString("en-US")}).`,
  },
  {
    question: "When is the best time of year to fish?",
    answer:
      "Bonefish are available year-round. Spring and fall are the classic peak periods, but good fishing is possible in every season depending on conditions, wind, and tides.",
  },
  {
    question: "Can beginners book a trip?",
    answer:
      "Yes. Guided days are the right fit for beginners because your guide handles positioning, timing, and coaching. We do not recommend self-guided kayak fishing as a first trip on unfamiliar flats.",
  },
  {
    question: "Where do you actually fish?",
    answer:
      "Our fishing is centered on Bottle Creek and the nearby North Caicos flats, channels, creeks, and estuaries. We do not market the trip as broad Caicos Bank fishing.",
  },
];

export const homepageFaqItems = faqItems.slice(0, 5);

export const travelFaqItems = [
  {
    question: "How much is the ferry from Providenciales to North Caicos?",
    answer: `The ferry from Leeward, Providenciales to Bellefield Landing, North Caicos is ${tripFacts.ferryFareRoundTrip} round trip. Reservations are not required.`,
  },
  {
    question: "What time is the first ferry?",
    answer: `The first ferry from Leeward is ${tripFacts.firstFerry} Monday through Saturday, arriving at North Caicos around 8:00am.`,
  },
  {
    question: "What time is the return ferry?",
    answer: `The return ferry from Bellefield Landing is ${tripFacts.returnFerry}. Guided trips typically run from 8am to about 2pm, which leaves time to make that ferry.`,
  },
  {
    question: "Where do guests meet after the ferry?",
    answer: "We meet you at the Bellefield Landing ferry terminal and take you to the boats.",
  },
  {
    question: "Does the ferry run on Sundays and holidays?",
    answer: `Sunday and holiday schedules differ — the first ferry is ${tripFacts.sundayFirstFerry} with a return at ${tripFacts.sundayReturnFerry}. Always check the current schedule before booking flights.`,
  },
  {
    question: "How do I get from the airport to the ferry?",
    answer:
      "Providenciales (PLS) is the main international gateway. Grace Bay is about 15–20 minutes from the airport, and the Leeward ferry terminal is a further 10 minutes from central Grace Bay.",
  },
];

export const faqSchema = faqPageJsonLd(faqItems);
export const travelFaqSchema = faqPageJsonLd(travelFaqItems);
