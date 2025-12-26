import React from "react";

export default function ParallaxBackground() {
  return (
    <div className="parallax">
      {[...Array(30)].map((_, i) => (
        <span key={i} style={{ "--i": i }}></span>
      ))}
    </div>
  );
}
