import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import type { Dispatch } from "react";
import type { DemoAction } from "../engine/reducer";
import type { DemoState } from "../engine/types";
import { stages } from "../engine/snapshots";

export function PlaybackControls({ state, dispatch }: { state: DemoState; dispatch: Dispatch<DemoAction> }) {
  const first = state.stepIndex === 0;
  const last = state.stepIndex === stages.length - 1;
  return <div className="playback" role="group" aria-label="Playback controls">
    <span id="previous-help" className="sr-only">Previous is unavailable at the first step.</span>
    <span id="next-help" className="sr-only">Next is unavailable at the final step. Use Replay to restart.</span>
    <button className="icon-button" aria-label="Previous" title="Previous step" disabled={first}
      aria-describedby={first ? "previous-help" : undefined} onClick={() => dispatch({ type: "previous" })}>
      <ChevronLeft size={18} aria-hidden="true" />
    </button>
    <button className="play-button" onClick={() => dispatch({ type: "toggle" })}>
      {state.playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      {state.playing ? "Pause" : last ? "Replay" : "Play"}
    </button>
    <button className="icon-button" aria-label="Next" title="Next step" disabled={last}
      aria-describedby={last ? "next-help" : undefined} onClick={() => dispatch({ type: "next" })}>
      <ChevronRight size={18} aria-hidden="true" />
    </button>
    <span className="control-divider" />
    <button className="reset-button" aria-label="Reset" onClick={() => dispatch({ type: "reset" })}>
      <RotateCcw size={15} aria-hidden="true" /><span>Reset</span>
    </button>
  </div>;
}
