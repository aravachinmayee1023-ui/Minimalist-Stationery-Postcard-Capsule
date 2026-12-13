import React from 'react';

interface PaperTextureLayerProps {
  intensity?: 'subtle' | 'swatch' | 'cotton-600';
  idSuffix?: string;
}

export const PaperTextureLayer: React.FC<PaperTextureLayerProps> = ({
  intensity = 'subtle',
  idSuffix = 'board',
}) => {
  const filterId = `cotton-fiber-noise-${idSuffix}`;
  const opacity =
    intensity === 'cotton-600' ? 0.16 : intensity === 'swatch' ? 0.14 : 0.1;
  const fiberOpacity =
    intensity === 'cotton-600' ? 0.55 : intensity === 'swatch' ? 0.32 : 0.25;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={intensity === 'cotton-600' ? '0.92' : '0.88'}
              numOctaves="4"
              seed="14"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="
                0 0 0 0 0.24
                0 0 0 0 0.20
                0 0 0 0 0.18
                0 0 0 0.24 0"
              in="noise"
              result="coloredNoise"
            />
          </filter>
          <pattern
            id={`felt-fibers-${idSuffix}`}
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M11 19 C16 17, 21 21, 25 20 M78 14 C82 17, 86 15, 91 18 M34 68 C39 65, 44 69, 49 67 M92 89 C96 91, 101 88, 106 91 M17 98 C22 96, 26 99, 31 97 M58 41 C63 39, 66 42, 71 41 M4 56 C8 54, 12 58, 15 56 M103 44 C107 42, 111 45, 116 43"
              fill="none"
              stroke="#3D342E"
              strokeWidth={intensity === 'cotton-600' ? '0.45' : '0.35'}
              strokeOpacity={intensity === 'cotton-600' ? '0.16' : '0.12'}
              strokeLinecap="round"
            />
            <path
              d="M47 28 C50 32, 48 36, 52 39 M19 52 C21 56, 18 59, 22 62 M88 47 C86 51, 90 54, 87 58 M64 94 C67 97, 65 101, 69 103 M29 12 C32 15, 30 19, 34 21 M98 71 C96 75, 100 78, 97 82"
              fill="none"
              stroke="#FAF9F6"
              strokeWidth={intensity === 'cotton-600' ? '0.45' : '0.35'}
              strokeOpacity={intensity === 'cotton-600' ? '0.22' : '0.11'}
              strokeLinecap="round"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          filter={`url(#${filterId})`}
          opacity={opacity}
        />
        <rect
          width="100%"
          height="100%"
          fill={`url(#felt-fibers-${idSuffix})`}
          opacity={fiberOpacity}
        />
      </svg>
    </div>
  );
};
