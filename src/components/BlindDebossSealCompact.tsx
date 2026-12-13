import React from 'react';

interface BlindDebossSealCompactProps {
  size?: 'sm' | 'md';
}

export const BlindDebossSealCompact: React.FC<BlindDebossSealCompactProps> = ({
  size = 'md',
}) => {
  const dimensions = size === 'sm' ? 'h-14 w-14' : 'h-20 w-20';

  return (
    <div
      className={`relative flex items-center justify-center ${dimensions}`}
      aria-label="Blind-debossed Studio Néo N monogram"
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full"
        role="img"
        aria-label="Subtle blind-debossed monogram N"
      >
        {/* Recessed blind-deboss square impression */}
        <rect x="12" y="12" width="96" height="96" fill="#E8E1D3" />
        {/* Top-left subtle pressed crease */}
        <polyline
          points="12,108 12,12 108,12"
          fill="none"
          stroke="#D2C8B6"
          strokeWidth="1.1"
        />
        {/* Bottom-right warm paper highlight */}
        <polyline
          points="108,12 108,108 12,108"
          fill="none"
          stroke="#FAF9F6"
          strokeWidth="1.1"
        />

        {/* Blind-debossed N highlight edge */}
        <g transform="translate(0.9, 0.9)" stroke="#FAF9F6" fill="none">
          <line x1="38" y1="84" x2="38" y2="36" strokeWidth="4" />
          <line x1="82" y1="84" x2="82" y2="36" strokeWidth="1.4" />
          <line x1="38" y1="36" x2="82" y2="84" strokeWidth="4" />
          <line x1="32" y1="36" x2="44" y2="36" strokeWidth="1.2" />
          <line x1="76" y1="84" x2="88" y2="84" strokeWidth="1.2" />
        </g>

        {/* Blind-debossed N recessed crease */}
        <g transform="translate(-0.7, -0.7)" stroke="#C8BDAA" fill="none">
          <line x1="38" y1="84" x2="38" y2="36" strokeWidth="4" />
          <line x1="82" y1="84" x2="82" y2="36" strokeWidth="1.4" />
          <line x1="38" y1="36" x2="82" y2="84" strokeWidth="4" />
        </g>

        {/* Primary recessed paper surface stroke */}
        <g stroke="#DFD6C5" fill="none">
          <line x1="38" y1="84" x2="38" y2="36" strokeWidth="3.8" />
          <line x1="82" y1="84" x2="82" y2="36" strokeWidth="1.3" />
          <line x1="38" y1="36" x2="82" y2="84" strokeWidth="3.8" />
          <line x1="32" y1="36" x2="44" y2="36" strokeWidth="1" />
          <line x1="76" y1="84" x2="88" y2="84" strokeWidth="1" />
          <line x1="32" y1="84" x2="44" y2="84" strokeWidth="1" />
          <line x1="76" y1="36" x2="88" y2="36" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};
