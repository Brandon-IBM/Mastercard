import { useLayoutEffect, useReducer, useRef } from "react";
import { CommandBar } from "./components/CommandBar";
import { DemoFrame } from "./components/DemoFrame";
import { DiscoveryDialog } from "./components/DiscoveryDialog";
import { SourcesDialog } from "./components/SourcesDialog";
import { workflows } from "./data/workflows";
import { demoReducer, initialState } from "./engine/reducer";
import { createSnapshots } from "./engine/snapshots";
import { usePlayback } from "./hooks/usePlayback";

export default function App() {
  const [state, dispatch] = useReducer(demoReducer, undefined, () => initialState());
  const headerRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  usePlayback(state, dispatch);
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    function measure() {
      shellRef.current?.style.setProperty("--command-area-height", `${header?.getBoundingClientRect().height ?? 0}px`);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  const workflow = workflows[state.workflowId];
  const snapshot = createSnapshots(workflow)[state.stepIndex];
  return <div className="app-shell" ref={shellRef}>
    <CommandBar state={state} dispatch={dispatch} headerRef={headerRef} />
    <DemoFrame workflow={workflow} snapshot={snapshot} selectedEvidenceId={state.selectedEvidenceId}
      onSelect={(evidenceId) => dispatch({ type: "select", evidenceId })} />
    <footer className="app-footer"><span>Evidence coordination, not operational execution.</span><span>Static demonstration <span aria-hidden="true">/</span> All records synthetic</span></footer>
    {state.discussionOpen && <DiscoveryDialog onClose={() => dispatch({ type: "dialog", dialog: "discussion", open: false })} />}
    {state.sourcesOpen && <SourcesDialog onClose={() => dispatch({ type: "dialog", dialog: "sources", open: false })} />}
  </div>;
}
