import { evaluateReadiness } from "../engine/evaluateReadiness";
import type { Evidence, ReadinessInput, Workflow } from "../engine/types";

export const readinessInput: ReadinessInput = {
  approvedVersion: "2.1",
  requirements: [
    { id: "REQ-01", label: "Required fields accepted" },
    { id: "REQ-02", label: "Duplicate request handled" },
    { id: "REQ-03", label: "Timeout retry bounded" },
    { id: "REQ-04", label: "Error response mapped" },
  ],
  tests: [
    { id: "TEST-101", requirementId: "REQ-01", result: "pass", version: "2.1" },
    { id: "TEST-102", requirementId: "REQ-02", result: "pass", version: "2.1" },
    { id: "TEST-104", requirementId: "REQ-04", result: "pass", version: "2.0" },
  ],
};

const result = evaluateReadiness(readinessInput);
const evidence: Evidence[] = [
  {
    id: "IR-SPEC-01", title: "Approved specification", version: readinessInput.approvedVersion,
    synthetic: true, status: "available", source: true,
    fields: { "Document status": "Approved (fictional)", Version: readinessInput.approvedVersion, Scope: "Commercial-payment sandbox" },
    body: "The approved baseline for this fictional sandbox is v2.1. Evidence for each requirement must refer to the same version. This document is not a Mastercard specification.",
    columns: ["Requirement", "Expected behavior"],
    rows: readinessInput.requirements.map((record) => [record.id, record.label]),
  },
  {
    id: "IR-REQ-01", title: "Requirements matrix", synthetic: true, status: "available", source: true,
    body: "Four fictional requirements are joined to individual test records by requirement ID. An absent test is not inferred from another passing test.",
    columns: ["Requirement", "Expected behavior"],
    rows: readinessInput.requirements.map((record) => [record.id, record.label]),
  },
  {
    id: "IR-TEST-01", title: "Test results", version: "2.0 / 2.1",
    synthetic: true, status: "available", source: true,
    fields: { "Report reference": "v2.0", "Record versioning": "Each test carries its own version" },
    body: "This report references v2.0 and contains individually versioned results from v2.0 and v2.1. Evaluate each test's version, not a single document-level version.",
    columns: ["Test / requirement", "Result", "Version"],
    rows: readinessInput.tests.map((test) => [`${test.id} / ${test.requirementId}`, test.result, `v${test.version}`]),
  },
  {
    id: "IR-REVIEW-01", title: "Review checklist", synthetic: true, status: "available", source: true,
    body: "Assemble matched tests, absent evidence, and version differences for the Implementation reviewer. Evidence assembly cannot certify readiness, approve a partner, or alter an integration.",
    fields: { "Proposed owner": "Implementation reviewer", "Human decision": "Required" },
  },
  ...readinessInput.tests.map((test): Evidence => ({
    id: test.id, title: `${test.requirementId} test record`, synthetic: true, status: "available",
    version: test.version,
    fields: { Requirement: test.requirementId, Result: test.result, "Test version": test.version, "Parent document": "IR-TEST-01" },
    body: `Synthetic test ${test.id} records a ${test.result} against v${test.version}. A pass alone does not establish compatibility with the approved baseline.`,
  })),
  { id: "IR-MISSING-REQ-03", title: "REQ-03 test evidence", synthetic: true, status: "missing" },
];

export const readiness: Workflow = {
  id: "readiness", title: "Integration readiness", caseId: "IR-001",
  caseLabel: "Demo partner A / commercial-payment sandbox",
  scope: "Requirement-to-test evidence review", evidence,
  initialEvidenceId: "IR-SPEC-01",
  normalize: `Join ${readinessInput.requirements.length} requirements to ${readinessInput.tests.length} test records by requirement ID. Approved baseline: v${readinessInput.approvedVersion}.`,
  summary: [`${result.matched} matched`, `${result.missing} missing`, `${result.versionMismatch} version mismatch`],
  rules: ["Join requirements to tests by requirementId.", "Matched = pass AND test.version === approvedVersion.", "No test record = missing evidence; a stale pass is not a match."],
  findings: result.records.map((record) => ({
    id: record.id,
    label: record.label,
    status: record.outcome === "matched" ? "matched" : record.outcome === "missing" ? "missing" : "flagged",
    detail: record.outcome === "matched" ? `${record.id} · Matched against v${record.test?.version}`
      : record.outcome === "missing" ? `${record.id} · Missing evidence`
        : record.outcome === "version-mismatch" ? `${record.id} · Version mismatch: v${record.test?.version}, expected v${readinessInput.approvedVersion}`
          : `${record.id} · Test failed`,
    evidenceIds: ["IR-REQ-01", ...(record.test ? [record.test.id, "IR-SPEC-01"] : [])],
    missingEvidenceIds: record.test ? undefined : ["IR-MISSING-REQ-03"],
    reviewRequired: record.outcome !== "matched",
    stage: record.outcome === "matched" ? 2 : 3,
  })),
  outcome: "Readiness unresolved", owner: "Implementation reviewer",
  boundary: "Evidence assembled, not readiness certified. No partner approval or integration changes.",
};
