import { FileCheck2, FileText, ChevronRight, Unplug } from "lucide-react";
import type { Evidence } from "../engine/types";

export function EvidenceList({ evidence, selectedId, highlightedIds, onSelect }: {
  evidence: Evidence[]; selectedId: string | null; highlightedIds: string[];
  onSelect: (id: string) => void;
}) {
  const sources = evidence.filter((item) => item.source);
  const missing = evidence.filter((item) => item.status === "missing");
  return <aside className="panel source-panel" aria-labelledby="sources-heading">
    <div className="panel-heading"><h2 id="sources-heading">Sources</h2><span className="count-label">{sources.length} documents</span></div>
    <div className="panel-scroll source-content" role="region" aria-label="Source documents" tabIndex={0}>
      <p className="section-note">Fictional inputs, inspectable records.</p>
      <ul className="evidence-list">
        {sources.map((item) => <li key={item.id}>
          <button className={`evidence-card ${selectedId === item.id ? "selected" : ""}`}
            aria-pressed={selectedId === item.id} onClick={() => onSelect(item.id)}>
            <span className={`file-icon ${highlightedIds.includes(item.id) ? "in-scope" : ""}`}>
              {item.id.includes("SPEC") ? <FileCheck2 size={20} aria-hidden="true" /> : <FileText size={20} aria-hidden="true" />}
            </span>
            <span className="evidence-card-copy"><span className="record-id">{item.id}</span><strong>{item.title}</strong>
              <span className="evidence-meta">Synthetic{item.version ? ` · v${item.version}` : ""}</span>
            </span>
            <ChevronRight size={14} className="source-chevron" aria-hidden="true" />
          </button>
        </li>)}
      </ul>
      {missing.length > 0 && <div className="missing-group">
        <h3>Absent evidence</h3>
        {missing.map((item) => <button key={item.id} className="missing-source" onClick={() => onSelect(item.id)}
          aria-pressed={selectedId === item.id}>
          <span className="missing-dot">!</span><span>{item.title}<small>Missing · No document supplied</small></span>
        </button>)}
      </div>}
      <div className="source-footnote"><Unplug size={16} aria-hidden="true" /><p>Local fixtures only.<br />No systems connected.</p></div>
    </div>
  </aside>;
}
