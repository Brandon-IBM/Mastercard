import { UserRoundCheck } from "lucide-react";
import type { Workflow } from "../engine/types";

export function HumanReviewState({ workflow }: { workflow: Workflow }) {
  return <div className="human-review">
    <div className="review-heading"><UserRoundCheck size={19} aria-hidden="true" /><h3>Ready for human review</h3></div>
    <strong className="review-outcome">{workflow.outcome}</strong>
    <p>Proposed owner: <strong>{workflow.owner}</strong></p>
    <p>Discuss fit using ‘Let’s discuss’ above.</p>
  </div>;
}
