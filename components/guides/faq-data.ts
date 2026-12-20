import { ferry, gearPolicy, payment } from "@/lib/site";

export const groups = [
  {
    name: "Booking & cost",
    items: [
      {
        q: "What kind of trip should I book first?",
        a: "Start with a guided day or a lodge package with guided fishing. Kayaks suit experienced anglers who can read tides and flats after local orientation.",
      },
      {
        q: "How do deposits and final payment work?",
        a: `Confirm with a $175 deposit by credit card or PayPal. ${payment.cancellation} Pay the balance in cash on the day or by Venmo, card or PayPal the day before. Card, PayPal and Venmo payments add 3.5%.`,
      },
      { q: "What happens if my trip is cancelled?", a: payment.cancellation },
    ],
  },
  {
    name: "Getting here",
    items: [
      {
        q: "How much is the ferry from Providenciales to North Caicos?",
        a: `The ferry from ${ferry.from} to ${ferry.to} costs $${ferry.roundTripUsd} round trip. No reservation is needed.`,
      },
      {
        q: "What time is the first ferry?",
        a: `Leave Leeward at ${ferry.first}, arriving around 8:00am.`,
      },
      {
        q: "What time is the return ferry?",
        a: `Leave Sandy Point at ${ferry.return}. Guided fishing ends around 2pm.`,
      },
      {
        q: "Where do you meet guests coming by ferry?",
        a: "We meet you at Sandy Point and take you to the boats.",
      },
      {
        q: "Where do guests meet after the ferry?",
        a: "Meet us at the Sandy Point ferry on North Caicos.",
      },
      {
        q: "Does the ferry run on Sundays and holidays?",
        a: `The first Sunday ferry leaves at ${ferry.sunday} and returns at ${ferry.return}. ${ferry.note}`,
      },
      {
        q: "How do I get from the airport to the ferry?",
        a: "Allow about 15–20 minutes from Providenciales airport (PLS) to Grace Bay. Leeward is another 10 minutes from central Grace Bay.",
      },
    ],
  },
  {
    name: "Fishing",
    items: [
      {
        q: "What time does a guided trip run?",
        a: `Usually 8am to about 2pm, timed for the ${ferry.return} ferry back to Providenciales.`,
      },
      {
        q: "When is the best time of year to fish?",
        a: "Bonefish live here year-round. Spring and fall are classic peak periods. Good fishing in any season depends on conditions, wind and tides.",
      },
      {
        q: "Can beginners book a trip?",
        a: "Yes. A guide handles positioning, timing and coaching. Avoid self-guided kayak fishing on unfamiliar flats.",
      },
      {
        q: "Where do you actually fish?",
        a: "We fish Bottle Creek and nearby North Caicos flats, channels, creeks and estuaries. Trips focus on this area rather than the wider Caicos Bank.",
      },
    ],
  },
  {
    name: "Gear",
    items: [
      {
        q: "Do I need my own tackle or flies?",
        a: `${gearPolicy} Bring your preferred setup for kayaking after a guided day.`,
      },
    ],
  },
];
