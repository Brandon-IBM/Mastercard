import type { StepSnapshot, Workflow } from "../engine/types";
import { EvidenceList } from "./EvidenceList";
import { RecordViewer } from "./RecordViewer";
import { FindingsPanel } from "./FindingsPanel";

export function DemoFrame({ workflow, snapshot, selectedEvidenceId, onSelect }: {
  workflow: Workflow; snapshot: StepSnapshot; selectedEvidenceId: string | null;
  onSelect: (id: string) => void;
}) {
  return <main id="workflow-panel" role="tabpanel" aria-labelledby={`tab-${workflow.id}`} className="demo-frame">
    <EvidenceList evidence={workflow.evidence} selectedId={selectedEvidenceId} highlightedIds={snapshot.highlightedEvidenceIds} onSelect={onSelect} />
    <RecordViewer workflow={workflow} evidence={workflow.evidence.find((item) => item.id === selectedEvidenceId)} />
    <FindingsPanel workflow={workflow} snapshot={snapshot} onSelect={onSelect} />
  </main>;
}
