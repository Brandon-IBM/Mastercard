import { evaluateChange } from "../engine/evaluateChange";
import type { ChangeInput, Evidence, Workflow } from "../engine/types";

export const changeInput: ChangeInput = {
  targetVersion: "2.1",
  before: { "referenceCode.maxLength": 16, "retryWindowSeconds.maximum": 60, "beneficiaryCountry.required": false, "currency.required": true },
  after: { "referenceCode.maxLength": 24, "retryWindowSeconds.maximum": 30, "beneficiaryCountry.required": true, "currency.required": true },
  mappings: { "referenceCode.maxLength": "TEST-301", "retryWindowSeconds.maximum": "TEST-302" },
  tests: [{ id: "TEST-301", version: "2.1", result: "pass" }, { id: "TEST-302", version: "2.0", result: "pass" }],
};
const result = evaluateChange(changeInput);
const evidence: Evidence[] = [
  ...(["2.0", "2.1"] as const).map((version): Evidence => ({
    id: version === "2.0" ? "CI-SPEC-20" : "CI-SPEC-21",
    title: `Schema snapshot v${version}`, version, synthetic: true, status: "available", source: true,
    body: "Invented interface fields for this demonstration. These are not Mastercard API requirements.",
    columns: ["Field", "Value"],
    rows: Object.entries(version === "2.0" ? changeInput.before : changeInput.after).map(([field, value]) => [field, String(value)]),
  })),
  {
    id: "CI-MAP-01", title: "Requirement-to-test mapping", synthetic: true, status: "available", source: true,
    body: "Fictional mapping from changed fields to test IDs. No test is mapped to beneficiaryCountry.required.",
    columns: ["Field", "Mapped test"],
    rows: Object.keys(changeInput.after).map((field) => [field, changeInput.mappings[field] ?? "No mapped test"]),
  },
  {
    id: "CI-RESULT-01", title: "Test evidence", synthetic: true, status: "available", source: true,
    body: "Each fictional test result identifies its tested version. Passing against v2.0 does not establish v2.1 coverage.",
    columns: ["Test", "Result", "Version"],
    rows: changeInput.tests.map((test) => [test.id, test.result, test.version]),
  },
  ...changeInput.tests.map((test): Evidence => ({
    id: test.id, title: "Field test record", synthetic: true, status: "available", version: test.version,
    fields: { Result: test.result, "Test version": test.version, "Parent document": "CI-RESULT-01" },
    body: `Fictional test ${test.id} passed against v${test.version}. Compare with the target version before interpreting coverage.`,
  })),
  { id: "CI-MISSING-COUNTRY", title: "beneficiaryCountry test", synthetic: true, status: "missing" },
];

export const change: Workflow = {
  id: "change", title: "Change impact", caseId: "CI-001",
  caseLabel: "Demo interface / v2.0 → v2.1", scope: "Proposed concept · Structured change review",
  evidence, initialEvidenceId: "CI-SPEC-21",
  normalize: `Compare ${result.records.length} structured fields across v2.0 and v2.1, then join changed fields to mapped tests.`,
  summary: [`${result.changed} changed fields`, `${result.unchanged} unchanged control`, `${result.current} current · ${result.stale} stale · ${result.missing} missing`],
  rules: ["Changed = before[field] !== after[field].", "Current = mapped test passes against targetVersion.", "A stale or absent test does not establish current coverage."],
  findings: result.records.map((record) => ({
    id: record.field, label: record.field,
    detail: !record.changed ? `${String(record.before)} → ${String(record.after)} · Unchanged control`
      : `${String(record.before)} → ${String(record.after)} · ${record.coverage === "current" ? "Current test" : record.coverage === "stale" ? "Stale test" : "Missing test"}`,
    status: record.coverage === "current" || record.coverage === "unchanged" ? "matched" : record.coverage === "missing" ? "missing" : "flagged",
    evidenceIds: ["CI-SPEC-20", "CI-SPEC-21", ...(record.changed ? ["CI-MAP-01"] : []), ...(record.test ? [record.test.id] : [])],
    missingEvidenceIds: record.coverage === "missing" ? ["CI-MISSING-COUNTRY"] : undefined,
    reviewRequired: record.changed, stage: record.changed ? 3 : 2,
  })),
  outcome: "Impact review required", owner: "Change reviewer",
  boundary: "Invented fields, not Mastercard API requirements. No automatic release approval or production change execution.",
};
