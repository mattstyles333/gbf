/**
 * Prices, ferry times and terms for the guided day, as confirmed by the owner.
 * Pages read them from here so the same fact can't say two things.
 */
const TAX_PERCENT = 12;
const DEPOSIT_USD = 175;

const withTax = (usd: number) => Math.round(usd * (100 + TAX_PERCENT)) / 100;

export const guidedDay = {
  priceUsd: 700,
  price: "$700 USD + tax per boat (up to two people per boat)",
  priceShort: "$700 + tax per boat, up to two people",
  anglersPerBoat: 2,
  hours: "8am to about 2pm",
};

export const lodgeTrip = {
  priceUsd: 1250,
  allInUsd: withTax(1250),
};

/** Extra days added to a lodge stay. */
export const extraDays = {
  guidedUsd: 700,
  guidedWithLodgeNightUsd: 1050,
  guidedWithLodgeNightAllInUsd: withTax(1050),
};

export const costs = {
  taxPercent: TAX_PERCENT,
  depositUsd: DEPOSIT_USD,
  licencePerDayUsd: 15,
  ferryRoundTripUsd: 70,
  electronicFeePercent: 3.5,
};

export const ferry = {
  from: "Leeward, Providenciales",
  to: "Bellefield Landing",
  first: "7:30am Monday to Saturday",
  sunday: "8:00am",
  return: "4:30pm",
  driveMinutes: 10,
  crossingMinutes: 30,
};

export const gearPolicy = "Tackle is included. Fly rod and reel: bring your own or hire ours.";

export const extrasNote = "Ferry and fishing licence are extra.";

export const cancellationPolicy = `If we call off your trip for weather, we refund your deposit. Otherwise the $${DEPOSIT_USD} deposit is non-refundable; any refund or change of dates is at our discretion.`;
