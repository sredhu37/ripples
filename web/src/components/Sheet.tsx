import { useEffect, useId, useRef, type ReactNode, type RefObject } from "react";

interface Props {
  title: string;
  closeLabel: string;
  onClose: () => void;
  /** The button that opened the sheet: focus goes back to it on close. */
  returnFocusTo?: RefObject<HTMLElement | null>;
  children: ReactNode;
  className?: string;
}

const FOCUSABLE = "button:not([disabled]), [href], input:not([disabled]), select, textarea";

/**
 * A panel over the screen: centred on tablet and desktop, a bottom sheet on phones (CSS).
 * Closes with its button, a tap outside or Escape. Focus starts inside, stays inside while it
 * is open and goes back to the opener. Same dialog pattern as `ConfirmDialog`.
 */
export function Sheet({
  title,
  closeLabel,
  onClose,
  returnFocusTo,
  children,
  className = "",
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();

  useEffect(() => {
    // Safari does not focus a button on tap, so the opener comes from the ref when there is one.
    const before = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(box.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = box.current?.contains(document.activeElement) ?? false;
      if (!inside) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      (returnFocusTo?.current ?? before)?.focus?.();
    };
  }, [returnFocusTo]);

  return (
    <div
      className="sheet-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={box}
        className={`sheet ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="sheet-head">
          <h2 id={titleId}>{title}</h2>
          <button
            ref={closeButton}
            className="btn btn-quiet sheet-close"
            type="button"
            onClick={onClose}
          >
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
