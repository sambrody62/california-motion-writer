import React from 'react';

interface PreviewWatermarkProps {
  children: React.ReactNode;
}

const ROWS = [0, 1, 2, 3, 4, 5];

/**
 * Wraps the draft preview in a repeated diagonal "PREVIEW — not for filing"
 * overlay (C-7 ruling: never "UNPAID" or locked framing). Purely visual:
 * aria-hidden so screen readers read the motion text cleanly, and
 * pointer-events-none so the draft stays readable and selectable underneath.
 */
export const PreviewWatermark: React.FC<PreviewWatermarkProps> = ({ children }) => (
  <div className="relative">
    {children}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {ROWS.map((row) => (
        <span
          key={row}
          className="absolute left-1/2 -translate-x-1/2 -rotate-12 whitespace-nowrap text-4xl font-bold tracking-widest text-gray-400 opacity-20"
          style={{ top: `${4 + row * 17}%` }}
        >
          PREVIEW — not for filing
        </span>
      ))}
    </div>
  </div>
);
