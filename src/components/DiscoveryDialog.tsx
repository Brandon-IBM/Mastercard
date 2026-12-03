import { DialogShell } from "./DialogShell";

export function DiscoveryDialog({ onClose }: { onClose: () => void }) {
  return <DialogShell id="discovery" title="Let’s discuss" onClose={onClose}>
    <ol className="discovery-questions">
      <li>Which workflow does your team own?</li>
      <li>What do existing tools already cover?</li>
      <li>Which review gap would be worth a small test?</li>
    </ol>
  </DialogShell>;
}
