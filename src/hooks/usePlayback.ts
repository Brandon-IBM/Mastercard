import { useEffect, type Dispatch } from "react";
import type { DemoAction } from "../engine/reducer";
import type { DemoState } from "../engine/types";

export function usePlayback(state: DemoState, dispatch: Dispatch<DemoAction>) {
  useEffect(() => {
    if (!state.playing) return;
    const timer = window.setTimeout(() => dispatch({ type: "tick" }), 1800);
    return () => window.clearTimeout(timer);
  }, [state.playing, state.stepIndex, state.workflowId, dispatch]);
}
