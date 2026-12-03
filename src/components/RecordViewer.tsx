import { FileText, Paperclip, ShieldAlert } from "lucide-react";
import type { Evidence, Workflow } from "../engine/types";

export function RecordViewer({ workflow, evidence }: { workflow: Workflow; evidence: Evidence | undefined }) {
  return <section className="panel viewer-panel" aria-labelledby="record-heading">
    <div className="panel-heading"><h2 id="record-heading">Selected record</h2><span className="record-id">{workflow.caseId}</span></div>
    <div className="case-strip">
      <span className="micro-label">Review case</span><strong>{workflow.caseLabel}</strong>
      <span>{workflow.scope}</span>
    </div>
    <div className="panel-scroll viewer-content" role="region" aria-label="Evidence document" tabIndex={0}>
      {evidence ? evidence.status === "missing" ? <div className="missing-document">
        <div className="empty-icon"><ShieldAlert size={28} aria-hidden="true" /></div>
        <span className="synthetic-badge">Synthetic reference</span>
        <h3>Evidence missing</h3><p className="record-id">{evidence.id}</p>
        <p>{evidence.title}</p><p>No document or test record was supplied. This placeholder is not evidence.</p>
        <div className="document-note">A reviewer must request or locate the record. Nothing has been inferred or generated in its place.</div>
      </div> : <article className="document">
        <div className="document-topline"><FileText size={19} aria-hidden="true" /><span className="record-id">{evidence.id}</span><span className="synthetic-badge">Synthetic</span></div>
        <h3>{evidence.title}</h3>
        {evidence.fields && <dl className="field-list">
          {Object.entries(evidence.fields).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{String(value)}</dd></div>)}
        </dl>}
        <div className="excerpt"><span className="micro-label">Evidence excerpt</span><p>{evidence.body}</p></div>
        {evidence.columns && evidence.rows && <div className="record-table-wrap"><table className="record-table">
          <caption className="sr-only">{evidence.title} structured records</caption>
          <thead><tr>{evidence.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{evidence.rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
        </table></div>}
        <div className="document-note"><Paperclip size={14} aria-hidden="true" /><span>Fictional document · For evidence-review demonstration only</span></div>
      </article> : <p role="alert">Selected evidence is unavailable. Choose a source document.</p>}
    </div>
    <div className="viewer-footer"><span className="small-square" /> Evidence inspection does not advance the workflow.</div>
  </section>;
}
