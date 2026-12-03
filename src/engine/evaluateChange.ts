import type { ChangeInput } from "./types";

export function evaluateChange(input: ChangeInput) {
  const fields = [...new Set([...Object.keys(input.before), ...Object.keys(input.after)])];
  const records = fields.map((field) => {
    const changed = input.before[field] !== input.after[field];
    const testId = input.mappings[field];
    const test = input.tests.find((record) => record.id === testId);
    const coverage = !changed ? "unchanged" : !test ? "missing"
      : test.version !== input.targetVersion ? "stale" : test.result === "pass" ? "current" : "failed";
    return { field, before: input.before[field], after: input.after[field], changed, test, coverage };
  });
  return {
    records,
    changed: records.filter((record) => record.changed).length,
    unchanged: records.filter((record) => !record.changed).length,
    current: records.filter((record) => record.coverage === "current").length,
    stale: records.filter((record) => record.coverage === "stale").length,
    missing: records.filter((record) => record.coverage === "missing").length,
  };
}
