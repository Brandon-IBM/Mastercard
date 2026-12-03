import type { ReadinessInput } from "./types";

export function evaluateReadiness(input: ReadinessInput) {
  const records = input.requirements.map((requirement) => {
    const tests = input.tests.filter((test) => test.requirementId === requirement.id);
    const matched = tests.find((test) => test.result === "pass" && test.version === input.approvedVersion);
    const test = matched ?? tests[0];
    const outcome = !test ? "missing" : matched ? "matched"
      : tests.every((record) => record.version !== input.approvedVersion) ? "version-mismatch" : "failed";
    return { ...requirement, test, outcome };
  });
  return {
    records,
    matched: records.filter((record) => record.outcome === "matched").length,
    missing: records.filter((record) => record.outcome === "missing").length,
    versionMismatch: records.filter((record) => record.outcome === "version-mismatch").length,
  };
}
