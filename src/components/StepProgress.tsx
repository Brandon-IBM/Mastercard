import { stages } from "../engine/snapshots";

export function StepProgress({ stepIndex }: { stepIndex: number }) {
  return <div className="step-progress">
    <div className="step-caption" aria-live="polite" aria-atomic="true">
      <span>Step {stepIndex + 1} of {stages.length}</span>
      <strong>{stages[stepIndex]}</strong>
    </div>
    <div className="progress-segments" aria-hidden="true">
      {stages.map((stage, index) => <span key={stage} className={index <= stepIndex ? "complete" : ""} />)}
    </div>
  </div>;
}
