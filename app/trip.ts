/**
 * Prices, ferry times and terms for the guided day, as confirmed by the owner.
 * Pages read them from here so the same fact can't say two things.
 */
const TAX_PERCENT = 12;
const DEPOSIT_USD = 175;
const FLY_GEAR_USD = 60;

const withTax = (usd: number) => Math.round(usd * (100 + TAX_PERCENT)) / 100;

export const guidedDay = {
  priceUsd: 700,
  allInUsd: withTax(700),
  eachForTwoUsd: withTax(700) / 2,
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
  guidedAllInUsd: withTax(700),
  guidedWithLodgeNightUsd: 1050,
  guidedWithLodgeNightAllInUsd: withTax(1050),
};

export const costs = {
  taxPercent: TAX_PERCENT,
  depositUsd: DEPOSIT_USD,
  flyGearUsd: FLY_GEAR_USD,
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

export const gearPolicy = `Tackle is included. Fly rod and reel: bring your own or hire ours for $${FLY_GEAR_USD} + tax.`;

export const cancellationPolicy = `If we call off your trip for weather, we refund your deposit. Otherwise the $${DEPOSIT_USD} deposit is non-refundable; any refund or change of dates is at our discretion.`;

/** Guided day for a group: boats with tax, plus ferry and one day's licence each. Before fly gear hire, taxis and card fees. */
export function dayEstimate(anglers: number) {
  const boats = Math.ceil(anglers / guidedDay.anglersPerBoat);
  const guideUsd = boats * guidedDay.allInUsd;
  const ferryUsd = anglers * costs.ferryRoundTripUsd;
  const licencesUsd = anglers * costs.licencePerDayUsd;
  return { boats, guideUsd, ferryUsd, licencesUsd, totalUsd: guideUsd + ferryUsd + licencesUsd };
}
