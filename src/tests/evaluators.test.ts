import { describe, expect, it } from "vitest";
import { readinessInput } from "../data/readiness";
import { settlementInput } from "../data/settlement";
import { changeInput } from "../data/change";
import { workflows } from "../data/workflows";
import { evaluateReadiness } from "../engine/evaluateReadiness";
import { evaluateSettlement } from "../engine/evaluateSettlement";
import { evaluateChange } from "../engine/evaluateChange";
import { createSnapshots } from "../engine/snapshots";

describe("integration readiness", () => {
  it("matches by requirement ID and individual test version, not document version", () => {
    const result = evaluateReadiness(readinessInput);
    expect(result).toMatchObject({ matched: 2, missing: 1, versionMismatch: 1 });
    expect(result.records.map((record) => [record.id, record.outcome])).toEqual([
      ["REQ-01", "matched"], ["REQ-02", "matched"], ["REQ-03", "missing"], ["REQ-04", "version-mismatch"],
    ]);
  });
  it("does not count a current-version failure as matched", () => {
    expect(evaluateReadiness({
      ...readinessInput, tests: readinessInput.tests.map((test) => ({ ...test, result: "fail" })),
    }).matched).toBe(0);
  });
  it("requires matching requirement IDs, even when an unrelated test passes", () => {
    expect(evaluateReadiness({ ...readinessInput, tests: [{ id: "UNRELATED", requirementId: "REQ-X", version: "2.1", result: "pass" }] }).missing).toBe(4);
  });
  it("accepts a matching current test even when an older record appears first", () => {
    const result = evaluateReadiness({
      ...readinessInput,
      tests: [{ id: "OLD", requirementId: "REQ-01", version: "2.0", result: "pass" }, ...readinessInput.tests],
    });
    expect(result.records[0].test?.id).toBe("TEST-101");
    expect(result.matched).toBe(2);
  });
});

describe("settlement exceptions", () => {
  it("uses exact integer-cent totals and distinguishes supported and unexplained variances", () => {
    const result = evaluateSettlement(settlementInput);
    expect(result).toMatchObject({ expectedCents: 400000, settledCents: 398000, rawVarianceCents: -2000, unexplainedCents: -1500 });
    expect(result.records.map((record) => record.outcome)).toEqual(["matched", "unexplained", "adjustment-supported"]);
    expect(result.records[1].adjustment).toBeUndefined();
  });
  it("requires an attached adjustment, not just a reference", () => {
    const result = evaluateSettlement({
      ...settlementInput, adjustments: [{ id: "ADJ-202", amountCents: -1500, attached: false }],
    });
    expect(result.records[1].outcome).toBe("unexplained");
  });
  it("requires adjustment amount to equal the variance", () => {
    const result = evaluateSettlement({
      ...settlementInput, adjustments: [{ id: "ADJ-203", amountCents: 500, attached: true }],
    });
    expect(result.records[2].outcome).toBe("unexplained");
  });
});

describe("change impact", () => {
  it("compares structured fields including booleans and the unchanged control", () => {
    expect(evaluateChange(changeInput)).toMatchObject({ changed: 3, unchanged: 1, current: 1, stale: 1, missing: 1 });
  });
  it("derives changes from inputs rather than prewritten summaries", () => {
    const result = evaluateChange({ ...changeInput, after: { ...changeInput.before } });
    expect(result).toMatchObject({ changed: 0, unchanged: 4, current: 0, stale: 0, missing: 0 });
  });
  it("treats an absent mapped test record as missing evidence", () => {
    expect(evaluateChange({ ...changeInput, tests: [] })).toMatchObject({ current: 0, stale: 0, missing: 3 });
  });
  it("does not count a failed current-version test as current coverage", () => {
    const tests = changeInput.tests.map((test) => ({ ...test, result: "fail" as const }));
    expect(evaluateChange({ ...changeInput, tests }).current).toBe(0);
  });
  it("detects added and removed structured fields", () => {
    const result = evaluateChange({ ...changeInput, before: { removed: 1 }, after: { added: true }, mappings: {}, tests: [] });
    expect(result).toMatchObject({ changed: 2, unchanged: 0, missing: 2 });
  });
});

describe("staged evidence packets", () => {
  for (const workflow of Object.values(workflows)) {
    it(`${workflow.title}: gates findings and resolves every evidence reference`, () => {
      const snapshots = createSnapshots(workflow);
      expect(snapshots[0].visibleFindingIds).toEqual([]);
      expect(snapshots[1].visibleFindingIds).toEqual([]);
      for (const snapshot of snapshots) {
        expect(snapshot.visibleFindingIds).toEqual(workflow.findings.filter((finding) => finding.stage <= snapshot.index).map((finding) => finding.id));
      }
      expect(snapshots[4].reviewState).toBe("not-ready");
      expect(snapshots[5].reviewState).toBe("required");
      for (const finding of workflow.findings) {
        expect(finding.evidenceIds.length + (finding.missingEvidenceIds?.length ?? 0)).toBeGreaterThan(0);
        for (const id of finding.evidenceIds) expect(workflow.evidence.find((record) => record.id === id)?.status).toBe("available");
        for (const id of finding.missingEvidenceIds ?? []) expect(workflow.evidence.find((record) => record.id === id)?.status).toBe("missing");
      }
    });
  }
});
