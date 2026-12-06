import React, { useEffect } from "react";

export default function Modal({ title, subtitle, onClose, children, wide }) {
    useEffect(() => {
        function onKey(e) {
            if (e.key === "Escape") onClose();
        }
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [onClose]);

    return (
        <div
            className="modal-overlay"
            role="button"
            tabIndex={0}
            aria-label="Close modal"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            onKeyDown={(e) => {
                if (
                    e.target === e.currentTarget &&
                    (e.key === "Enter" || e.key === " ")
                ) {
                    onClose();
                }
            }}
        >
            <div
                className={`modal-panel ${wide ? "modal-panel-wide" : ""}`}
                role="dialog"
                aria-modal="true"
            >
                <div className="modal-header">
                    <div>
                        <h3 className="modal-title">{title}</h3>
                        {subtitle && <div className="modal-subtitle">{subtitle}</div>}
                    </div>
                    <button className="modal-close" onClick={onClose} type="button">
                        ✕
                    </button>
                </div>
                <div className="modal-body">{children}</div>
            </div>
        </div>
    );
}