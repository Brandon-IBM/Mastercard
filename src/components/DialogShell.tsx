import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export function DialogShell({ id, title, onClose, children, wide = false }: {
  id: string; title: string; onClose: () => void; children: ReactNode; wide?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = dialogRef.current;
    dialog?.showModal();
    dialog?.querySelector<HTMLButtonElement>("button")?.focus();
    return () => {
      dialog?.close();
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const items = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]',
    );
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  }

  return createPortal(<dialog ref={dialogRef} className={`dialog ${wide ? "dialog-wide" : ""}`}
    aria-labelledby={`${id}-title`} onKeyDown={trapFocus}
    onCancel={(event) => { event.preventDefault(); closeRef.current(); }}>
    <div className="dialog-heading"><h2 id={`${id}-title`}>{title}</h2>
      <button className="icon-button" aria-label={`Close ${title}`} onClick={onClose}><X size={19} aria-hidden="true" /></button>
    </div>
    <div className="dialog-content">{children}</div>
  </dialog>, document.body);
}
