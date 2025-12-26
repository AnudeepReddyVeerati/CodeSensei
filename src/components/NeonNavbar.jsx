import React from "react";

export default function NeonNavbar({ onPalette, theme, onToggle }) {
  return (
    <nav className="nav">
      <div className="logo">⚡ CodeSensei UI</div>

      <div>
        <button onClick={onPalette}>⌘K</button>
        <button onClick={onToggle}>
          {theme === "dark" ? "🌞" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
