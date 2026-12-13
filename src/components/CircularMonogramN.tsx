import React from 'react';

interface CircularMonogramNProps {
  strokeColor?: string;
}

export const CircularMonogramN: React.FC<CircularMonogramNProps> = ({
  strokeColor = '#3D342E',
}) => {
  return (
    <div
      className="flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14"
      aria-label="Circular monogram N"
    >
      <svg
        viewBox="0 0 64 64"
        className="h-full w-full"
        role="img"
        aria-label="Monogram N enclosed in a thin circular hairline frame"
      >
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.75"
          strokeOpacity="0.85"
        />
        <circle
          cx="32"
          cy="32"
          r="24.5"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.35"
          strokeOpacity="0.35"
        />
        <g stroke={strokeColor} fill="none" strokeLinecap="butt">
          <line x1="23" y1="42" x2="23" y2="22" strokeWidth="1.6" />
          <line x1="41" y1="42" x2="41" y2="22" strokeWidth="0.85" />
          <line x1="23" y1="22" x2="41" y2="42" strokeWidth="1.6" />
          <line x1="20" y1="22" x2="26" y2="22" strokeWidth="0.7" />
          <line x1="38" y1="42" x2="44" y2="42" strokeWidth="0.7" />
          <line x1="20" y1="42" x2="26" y2="42" strokeWidth="0.7" />
          <line x1="38" y1="22" x2="44" y2="22" strokeWidth="0.7" />
        </g>
      </svg>
    </div>
  );
};
