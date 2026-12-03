import { evaluateSettlement, formatMoney } from "../engine/evaluateSettlement";
import type { Evidence, SettlementInput, Workflow } from "../engine/types";

export const settlementInput: SettlementInput = {
  items: [
    { id: "ITEM-201", expectedCents: 125000, settledCents: 125000 },
    { id: "ITEM-202", expectedCents: 200000, settledCents: 198500, adjustmentId: "ADJ-202" },
    { id: "ITEM-203", expectedCents: 75000, settledCents: 74500, adjustmentId: "ADJ-203" },
  ],
  adjustments: [{ id: "ADJ-203", amountCents: -500, attached: true }],
};
const result = evaluateSettlement(settlementInput);
const evidence: Evidence[] = [
  {
    id: "SE-LEDGER-01", title: "Expected entries", synthetic: true, status: "available", source: true,
    fields: { Currency: "USD", "Expected total": formatMoney(result.expectedCents) },
    body: "Fictional expected entries for the demo batch. Amounts are stored as integer cents.",
    columns: ["Item", "Expected"],
    rows: settlementInput.items.map((item) => [item.id, formatMoney(item.expectedCents)]),
  },
  {
    id: "SE-SETTLE-01", title: "Settlement report", synthetic: true, status: "available", source: true,
    fields: { Currency: "USD", "Settled total": formatMoney(result.settledCents) },
    body: "Fictional settlement entries. A reference to an adjustment is not proof that the adjustment record is attached.",
    columns: ["Item", "Settled", "Adjustment reference"],
    rows: settlementInput.items.map((item) => [item.id, formatMoney(item.settledCents), item.adjustmentId ?? "Not needed"]),
  },
  {
    id: "SE-ADJ-01", title: "Adjustment record", synthetic: true, status: "available", source: true,
    fields: { "Attached adjustment": "ADJ-203", Amount: formatMoney(-500), "Absent reference": "ADJ-202" },
    body: "Only ADJ-203 is attached. ADJ-202 is referenced by ITEM-202 but no adjustment record was supplied.",
  },
  {
    id: "SE-PROC-01", title: "Review procedure", synthetic: true, status: "available", source: true,
    body: "Fictional procedure: calculate settled minus expected. A nonzero variance is explained only by an attached adjustment of the same amount. Send matched records and unsupported variances to an Operations reviewer. Missing evidence does not establish fraud, loss, or accounting error.",
  },
  {
    id: "ADJ-203", title: "Attached adjustment", synthetic: true, status: "available",
    fields: { Item: "ITEM-203", Amount: formatMoney(-500), Attached: true, "Parent document": "SE-ADJ-01" },
    body: "Fictional adjustment of −$5.00 supports the variance on ITEM-203.",
  },
  { id: "ADJ-202", title: "Referenced adjustment", synthetic: true, status: "missing" },
];

export const settlement: Workflow = {
  id: "settlement", title: "Settlement exceptions", caseId: "SE-001",
  caseLabel: "Demo batch / USD", scope: "Expected-to-settled evidence review",
  evidence, initialEvidenceId: "SE-LEDGER-01",
  normalize: `${result.records.length} entries joined by item ID. All arithmetic uses integer cents; display currency is USD.`,
  summary: [`${formatMoney(result.expectedCents)} expected`, `${formatMoney(result.settledCents)} settled`, `${formatMoney(result.rawVarianceCents)} raw variance`],
  rules: ["rawVarianceCents = settledCents − expectedCents.", "Explained = adjustment attached AND adjustment.amountCents === rawVarianceCents.", "An adjustment reference alone is not attached evidence."],
  findings: result.records.map((record) => ({
    id: record.id, label: record.id,
    detail: record.outcome === "matched" ? "Matched · No variance"
      : record.outcome === "adjustment-supported" ? `${formatMoney(record.varianceCents)} · Adjustment supported`
        : `${formatMoney(record.varianceCents)} unexplained · Adjustment evidence missing`,
    status: record.outcome === "unexplained" ? "missing" : "matched",
    evidenceIds: ["SE-LEDGER-01", "SE-SETTLE-01", ...(record.adjustment?.attached ? [record.adjustment.id] : [])],
    missingEvidenceIds: record.outcome === "unexplained" && record.adjustmentId && !record.adjustment?.attached ? [record.adjustmentId] : undefined,
    reviewRequired: record.outcome === "unexplained", stage: record.outcome === "matched" ? 2 : 3,
  })),
  outcome: "Exception review required", owner: "Operations reviewer",
  boundary: "Missing evidence is not proof of fraud, loss, or accounting error. No funds move, ledger updates, or case resolution.",
};
