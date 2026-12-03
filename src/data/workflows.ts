import { readiness } from "./readiness";
import { settlement } from "./settlement";
import { change } from "./change";
import type { Workflow, WorkflowId } from "../engine/types";

export const workflowOrder: WorkflowId[] = ["readiness", "settlement", "change"];
export const workflows: Record<WorkflowId, Workflow> = { readiness, settlement, change };
