import type { SettlementInput } from "./types";

export function formatMoney(cents: number) {
  const amount = new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD",
  }).format(Math.abs(cents) / 100);
  return cents < 0 ? `−${amount}` : amount;
}

export function evaluateSettlement(input: SettlementInput) {
  const records = input.items.map((item) => {
    const varianceCents = item.settledCents - item.expectedCents;
    const adjustment = input.adjustments.find((record) => record.id === item.adjustmentId);
    const supported = adjustment?.attached === true && adjustment.amountCents === varianceCents;
    const outcome = varianceCents === 0 ? "matched" : supported ? "adjustment-supported" : "unexplained";
    return { ...item, varianceCents, adjustment, outcome };
  });
  return {
    records,
    expectedCents: records.reduce((sum, item) => sum + item.expectedCents, 0),
    settledCents: records.reduce((sum, item) => sum + item.settledCents, 0),
    rawVarianceCents: records.reduce((sum, item) => sum + item.varianceCents, 0),
    unexplainedCents: records.filter((item) => item.outcome === "unexplained")
      .reduce((sum, item) => sum + item.varianceCents, 0),
  };
}
