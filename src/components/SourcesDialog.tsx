import { ExternalLink } from "lucide-react";
import { overlapConsiderations, researchReferences } from "../data/researchReferences";
import { DialogShell } from "./DialogShell";

export function SourcesDialog({ onClose }: { onClose: () => void }) {
  return <DialogShell id="sources" title="Sources & assumptions" onClose={onClose} wide>
    <section className="research-section">
      <h3>Public research</h3>
      <p>Supplied material concerns <strong>Mastercard Incorporated</strong>, not standalone Mastercard International financial results. Public references do not validate any synthetic case.</p>
      <p>Consumer payments, commercial payments / money movement, services, security, and tokenization are <strong>research leads</strong>, not verified operational problems.</p>
      <div className="research-callout">Most supplied claims: Not independently verified. One background PDF announcement was inspected; other sources were blocked or supplied limited content. No deployment, savings, delays, or operational gaps established.</div>
      <details><summary>Supplied references · 13 sources</summary>
        <ol className="reference-list">{researchReferences.map((reference) => <li key={reference.id}>
          <a href={reference.url} target="_blank" rel="noopener noreferrer">{reference.suppliedLabel}<ExternalLink size={12} aria-hidden="true" /></a>
          <span>{reference.background ? "Background · " : ""}{reference.availability} · {reference.claimStatus}</span>
          <p>Title: {reference.verifiedTitle ?? "not verified"} · Publication date: {reference.publicationDate ?? "not verified"}</p>
          <p>{reference.observation}</p>
        </li>)}</ol>
      </details>
      <details><summary>Existing AI overlap · Check before proposing work</summary>
        {overlapConsiderations.map((item) => <div className="overlap-item" key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>)}
      </details>
    </section>
    <section className="research-section"><h3>Assumptions</h3>
      <p>No partner feedback, confirmed ownership, validated pain points, integration permissions, or existing-system inventory was supplied.</p>
      <p>Integration readiness is a supplied hypothesis. Settlement exceptions draws on a partial outreach draft; all scenario details are proposed. Change impact is a provisional third concept, not a partner-selected or validated workflow.</p>
      <p>Colors use the brief’s fallback tokens, not verified brand specifications. No logo, endorsement, or real integration is implied.</p>
    </section>
    <section className="research-section"><h3>Synthetic demo evidence</h3>
      <p>Every case, document, policy, partner label, field, and operational number is fictional. Local TypeScript functions assemble evidence with deterministic rules. Missing records remain missing.</p>
      <p>Human review is required. No live payment initiation, settlement, fraud decisions, configuration changes, release approval, or production execution.</p>
    </section>
  </DialogShell>;
}
