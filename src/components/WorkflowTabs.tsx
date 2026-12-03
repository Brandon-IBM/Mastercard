import type { Dispatch, KeyboardEvent } from "react";
import { GitCompareArrows, Layers3, ListChecks } from "lucide-react";
import { workflowOrder, workflows } from "../data/workflows";
import type { DemoAction } from "../engine/reducer";
import type { WorkflowId } from "../engine/types";

const icons = { readiness: ListChecks, settlement: Layers3, change: GitCompareArrows };

export function WorkflowTabs({ active, dispatch }: { active: WorkflowId; dispatch: Dispatch<DemoAction> }) {
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % workflowOrder.length;
    else if (event.key === "ArrowLeft") next = (index + workflowOrder.length - 1) % workflowOrder.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = workflowOrder.length - 1;
    else return;
    event.preventDefault();
    dispatch({ type: "switch", workflowId: workflowOrder[next] });
    document.getElementById(`tab-${workflowOrder[next]}`)?.focus();
  }
  return <div className="workflow-tabs" role="tablist" aria-label="Evidence-review workflows">
    {workflowOrder.map((id, index) => {
      const Icon = icons[id];
      return <button key={id} id={`tab-${id}`} role="tab" aria-selected={active === id}
        aria-controls="workflow-panel" tabIndex={active === id ? 0 : -1}
        onClick={() => dispatch({ type: "switch", workflowId: id })}
        onKeyDown={(event) => navigate(event, index)}>
        <Icon size={17} aria-hidden="true" /><span>{workflows[id].title}</span>
        {id === "change" && <span className="proposed-badge">Proposed</span>}
      </button>;
    })}
  </div>;
}
