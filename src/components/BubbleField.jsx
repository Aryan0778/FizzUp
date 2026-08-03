import React from "react";

// FizzUp's signature visual motif: rising carbonation bubbles.
// Purely decorative and reused across sections to tie the brand together.
// `count` controls how many bubbles render, `className` positions the container.
const BubbleField = ({ count = 10, className = "" }) => {
  const bubbles = Array.from({ length: count }, (_, i) => i);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {bubbles.map((i) => {
        const size = 6 + ((i * 7) % 22); // vary bubble size deterministically
        const left = (i * 97) % 100; // spread bubbles across width
        const delay = (i % 6) * 1.2;
        const duration = 5 + (i % 5);
        return (
          <span
            key={i}
            className="absolute rounded-full bg-white/50 animate-bubble-rise"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              bottom: "-40px",
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}
    </div>
  );
};

export default BubbleField;
