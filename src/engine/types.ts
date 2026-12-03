export type WorkflowId = "readiness" | "settlement" | "change";
export type EvidenceStatus = "available" | "missing";
export type CheckStatus = "pending" | "matched" | "flagged" | "missing";

export interface Evidence {
  id: string;
  title: string;
  synthetic: true;
  status: EvidenceStatus;
  source?: boolean;
  version?: string;
  fields?: Record<string, string | number | boolean>;
  body?: string;
  columns?: string[];
  rows?: string[][];
}

export interface Finding {
  id: string;
  label: string;
  detail: string;
  status: CheckStatus;
  evidenceIds: string[];
  missingEvidenceIds?: string[];
  reviewRequired: boolean;
  stage: number;
}

export interface StepSnapshot {
  index: number;
  label: string;
  visibleFindingIds: string[];
  highlightedEvidenceIds: string[];
  reviewState: "not-ready" | "required";
}

export interface Workflow {
  id: WorkflowId;
  title: string;
  caseId: string;
  caseLabel: string;
  scope: string;
  evidence: Evidence[];
  findings: Finding[];
  summary: string[];
  normalize: string;
  rules: string[];
  outcome: string;
  owner: string;
  boundary: string;
  initialEvidenceId: string;
}

export interface DemoState {
  workflowId: WorkflowId;
  stepIndex: number;
  playing: boolean;
  selectedEvidenceId: string | null;
  discussionOpen: boolean;
  sourcesOpen: boolean;
}

export interface TestRecord {
  id: string;
  requirementId: string;
  version: string;
  result: "pass" | "fail";
}

export interface Requirement {
  id: string;
  label: string;
}

export interface ReadinessInput {
  approvedVersion: string;
  requirements: Requirement[];
  tests: TestRecord[];
}

export interface SettlementItem {
  id: string;
  expectedCents: number;
  settledCents: number;
  adjustmentId?: string;
}

export interface Adjustment {
  id: string;
  amountCents: number;
  attached: boolean;
}

export interface SettlementInput {
  items: SettlementItem[];
  adjustments: Adjustment[];
}

export type SchemaValue = string | number | boolean;
export interface ChangeInput {
  targetVersion: string;
  before: Record<string, SchemaValue>;
  after: Record<string, SchemaValue>;
  mappings: Record<string, string | undefined>;
  tests: { id: string; version: string; result: "pass" | "fail" }[];
}
