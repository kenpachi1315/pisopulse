import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function ReservationModal({ owner, onClose }: { owner: string | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!owner) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [owner, onClose]);

  if (!owner) return null;
  return (
    <div className="modal-backdrop" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div aria-labelledby="reservation-title" aria-modal="true" className="reservation-modal" ref={dialogRef} role="dialog" tabIndex={-1}>
        <button aria-label="Close dialog" className="icon-button modal-close" onClick={onClose} type="button"><X size={18} /></button>
        <span className="modal-icon"><span className="coin-glyph">₱</span></span>
        <p className="eyebrow">SHARED COINSLOT</p>
        <h2 id="reservation-title">Coinslot is being used by {owner}.</h2>
        <p className="modal-copy">In this simulation, only one workstation can reserve the coin acceptor at a time.</p>
        <button className="button button-primary modal-ok" onClick={onClose} type="button">OK</button>
      </div>
    </div>
  );
}
