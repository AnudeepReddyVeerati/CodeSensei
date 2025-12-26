import React, { useEffect } from "react";

export default function CommandPalette({ open, onClose }) {
  useEffect(() => {
    const listener = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose((prev) => !prev);
      }
      if (e.key === "Escape") onClose(false);
    };

    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  if (!open) return null;

  return (
    <div className="palette-backdrop" onClick={() => onClose(false)}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input autoFocus placeholder="Run a command..." />

        <ul>
          <li>⚙️ Open Settings</li>
          <li>🤖 Launch AI Assistant</li>
          <li>📊 Open Dashboard</li>
          <li>🚀 Deploy Project</li>
        </ul>
      </div>
    </div>
  );
}
