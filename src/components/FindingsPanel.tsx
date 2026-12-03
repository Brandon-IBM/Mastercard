import { ArrowUpRight, Check, CircleDashed, GitMerge, LockKeyhole, Minus, ShieldAlert } from "lucide-react";
import type { StepSnapshot, Workflow } from "../engine/types";
import { HumanReviewState } from "./HumanReviewState";

const stageDescriptions = [
  "Inspect the source documents before running the review.",
  "Put the supplied records into a comparable structure.",
  "Run explicit rules against the structured records.",
  "Compare versions, mappings, and supporting evidence.",
  "Review the assembled evidence and unresolved items.",
  "The evidence packet stops here. A person decides what follows.",
];

export function FindingsPanel({ workflow, snapshot, onSelect }: {
  workflow: Workflow; snapshot: StepSnapshot; onSelect: (id: string) => void;
}) {
  const visible = workflow.findings.filter((finding) => snapshot.visibleFindingIds.includes(finding.id));
  return <aside className="panel findings-panel" aria-labelledby="checks-heading">
    <div className="panel-heading"><h2 id="checks-heading">Checks & review</h2><span className="local-label">Rule-based</span></div>
    <div className="current-stage"><span className="stage-number">0{snapshot.index + 1}</span><div><strong>{snapshot.label}</strong><p>{stageDescriptions[snapshot.index]}</p></div></div>
    <div className="panel-scroll findings-content" role="region" aria-label="Review findings" tabIndex={0}>
      {snapshot.index < 2 ? <div className="precheck-state">
        <div className="empty-icon">{snapshot.index === 0 ? <CircleDashed size={26} aria-hidden="true" /> : <GitMerge size={26} aria-hidden="true" />}</div>
        <h3>{snapshot.index === 0 ? "Evidence before conclusions" : "Records normalized"}</h3>
        <p>{snapshot.index === 0 ? `${workflow.evidence.filter((item) => item.source).length} source documents are ready to inspect. Checks have not run.` : workflow.normalize}</p>
        <div className="pending-line"><Minus size={14} aria-hidden="true" /> Findings pending</div>
      </div> : <>
        {snapshot.index >= 4 && <div className="result-summary" aria-label="Review summary">
          {workflow.summary.map((summary) => <span key={summary}>{summary}</span>)}
        </div>}
        <div className="finding-list">
          {visible.map((finding) => <article key={finding.id} className={`finding ${finding.status}`}>
            <div className="finding-title"><span className="status-icon">
              {finding.status === "matched" ? <Check size={13} aria-hidden="true" /> : <span>!</span>}
            </span><h3>{finding.label}</h3></div>
            <p>{finding.detail}</p>
            <div className="evidence-links">
              {finding.evidenceIds.map((id) => <button key={id} onClick={() => onSelect(id)} aria-label={`Inspect ${id} for ${finding.label}`}>{id}<ArrowUpRight size={11} aria-hidden="true" /></button>)}
              {finding.missingEvidenceIds?.map((id) => <button key={id} className="missing-evidence-link" onClick={() => onSelect(id)} aria-label={`Inspect missing ${id} for ${finding.label}`}><ShieldAlert size={11} aria-hidden="true" /> Missing: {id}</button>)}
            </div>
          </article>)}
        </div>
        <details className="rule-details"><summary>Inspect deterministic rules</summary>
          <ol>{workflow.rules.map((rule) => <li key={rule}>{rule}</li>)}</ol>
        </details>
      </>}
    </div>
    {snapshot.reviewState === "required" && <HumanReviewState workflow={workflow} />}
    <div className="boundary-note"><LockKeyhole size={15} aria-hidden="true" /><p>{workflow.boundary}</p></div>
  </aside>;
}
