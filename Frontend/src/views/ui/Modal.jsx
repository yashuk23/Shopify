import { useEffect } from "react";

const Modal = ({ show, onClose, title, children, footer }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (show) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg rounded-premium-lg border border-surface-border bg-surface-card shadow-soft-lg animate-slide-up">
        <div className="flex items-center justify-between border-b border-surface-border px-6 py-5">
          <h2
            id="modal-title"
            className="text-lg font-semibold tracking-tight text-content"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-premium text-content-muted transition-all duration-300 hover:bg-surface-secondary hover:text-content"
            aria-label="Close modal"
          >
            <i className="bi bi-x-lg" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-3 border-t border-surface-border px-6 py-5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
