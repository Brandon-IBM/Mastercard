import type { StepSnapshot, Workflow } from "./types";

export const stages = ["Sources", "Normalize", "Check", "Compare", "Findings", "Human review"] as const;

export function createSnapshots(workflow: Workflow): StepSnapshot[] {
  return stages.map((label, index) => {
    const visible = workflow.findings.filter((finding) => finding.stage <= index);
    return {
      index, label,
      visibleFindingIds: visible.map((finding) => finding.id),
      highlightedEvidenceIds: index < 2
        ? workflow.evidence.filter((item) => item.source).map((item) => item.id)
        : [...new Set(visible.flatMap((finding) => finding.evidenceIds))],
      reviewState: index === stages.length - 1 ? "required" : "not-ready",
    };
  });
}
