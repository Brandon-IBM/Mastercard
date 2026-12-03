import { ArrowUpRight, BookOpen, Circle } from "lucide-react";
import type { Dispatch, Ref } from "react";
import type { DemoAction } from "../engine/reducer";
import type { DemoState } from "../engine/types";
import { WorkflowTabs } from "./WorkflowTabs";
import { PlaybackControls } from "./PlaybackControls";
import { StepProgress } from "./StepProgress";

export function CommandBar({ state, dispatch, headerRef }: {
  state: DemoState; dispatch: Dispatch<DemoAction>; headerRef: Ref<HTMLElement>;
}) {
  return <header className="command-bar" ref={headerRef}>
    <div className="identity-row">
      <div>
        <p className="eyebrow">Evidence review / interactive demonstration</p>
        <h1>Mastercard International</h1>
        <p className="disclosure">Simulated · Synthetic data · Human review required</p>
      </div>
      <span className="offline-note"><Circle size={8} aria-hidden="true" /> No live connections</span>
    </div>
    <WorkflowTabs active={state.workflowId} dispatch={dispatch} />
    <div className="toolbar">
      <PlaybackControls state={state} dispatch={dispatch} />
      <StepProgress stepIndex={state.stepIndex} />
      <div className="conversation-controls">
        <button className="discuss-button" onClick={() => dispatch({ type: "dialog", dialog: "discussion", open: true })}>
          Let’s discuss <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <button className="sources-link" onClick={() => dispatch({ type: "dialog", dialog: "sources", open: true })}>
          <BookOpen size={14} aria-hidden="true" /> Sources & assumptions
        </button>
      </div>
    </div>
  </header>;
}
