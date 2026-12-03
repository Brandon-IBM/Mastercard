import { workflows } from "../data/workflows";
import { stages } from "./snapshots";
import type { DemoState, WorkflowId } from "./types";

export type DemoAction =
  | { type: "switch"; workflowId: WorkflowId }
  | { type: "select"; evidenceId: string }
  | { type: "next" | "previous" | "reset" | "toggle" | "tick" }
  | { type: "dialog"; dialog: "discussion" | "sources"; open: boolean };

export function initialState(workflowId: WorkflowId = "readiness"): DemoState {
  return {
    workflowId, stepIndex: 0, playing: false,
    selectedEvidenceId: workflows[workflowId].initialEvidenceId,
    discussionOpen: false, sourcesOpen: false,
  };
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  const last = stages.length - 1;
  switch (action.type) {
    case "switch": return initialState(action.workflowId);
    case "select": return { ...state, selectedEvidenceId: action.evidenceId, playing: false };
    case "reset": return initialState(state.workflowId);
    case "previous": return { ...state, stepIndex: Math.max(0, state.stepIndex - 1), playing: false };
    case "next": return { ...state, stepIndex: Math.min(last, state.stepIndex + 1), playing: false };
    case "toggle": return state.discussionOpen || state.sourcesOpen ? state : {
      ...state, stepIndex: state.stepIndex === last ? 0 : state.stepIndex, playing: !state.playing,
    };
    case "tick": {
      if (!state.playing || state.discussionOpen || state.sourcesOpen) return state;
      const stepIndex = Math.min(last, state.stepIndex + 1);
      return { ...state, stepIndex, playing: stepIndex < last };
    }
    case "dialog": return {
      ...state, playing: false,
      discussionOpen: action.dialog === "discussion" && action.open,
      sourcesOpen: action.dialog === "sources" && action.open,
    };
  }
}
