import React from 'react';

export const BrassPaperClipSvg: React.FC = () => {
  return (
    <svg
      viewBox="0 0 36 86"
      aria-hidden="true"
      className="pointer-events-none h-16 w-7 drop-shadow-[2px_3px_3px_rgba(61,52,46,0.28)]"
    >
      <defs>
        <linearGradient id="vintage-brass-wire" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFC487" />
          <stop offset="45%" stopColor="#B89352" />
          <stop offset="80%" stopColor="#8F6E36" />
          <stop offset="100%" stopColor="#CDB072" />
        </linearGradient>
      </defs>
      {/* Slender vintage brass paper clip loop */}
      <path
        d="M 10 10 L 10 66 A 8 8 0 0 0 26 66 L 26 16 A 5.5 5.5 0 0 0 15 16 L 15 58 A 3 3 0 0 0 21 58 L 21 24"
        fill="none"
        stroke="url(#vintage-brass-wire)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
