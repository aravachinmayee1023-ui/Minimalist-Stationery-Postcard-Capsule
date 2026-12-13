import React from 'react';

interface BlindDebossMonogramProps {
  showConstructionGuides?: boolean;
}

export const BlindDebossMonogram: React.FC<BlindDebossMonogramProps> = ({
  showConstructionGuides = true,
}) => {
  return (
    <figure
      className="relative flex flex-col items-start lg:items-end"
      aria-label="Minimalist blind-debossed abstract monogram N"
    >
      <div className="relative flex h-36 w-36 items-center justify-center border border-[#3D342E]/15 bg-[#EFEAE0] sm:h-44 sm:w-44">
        {/* Flat 2D inner deboss channel using subtle tonal edge lines (no shadows, no 3D) */}
        <svg
          viewBox="0 0 180 180"
          className="h-full w-full"
          role="img"
          aria-label="Blind-debossed abstract geometric monogram N"
        >
          {/* Outer registration ticks */}
          {showConstructionGuides && (
            <g stroke="#8A8574" strokeWidth="0.75" opacity="0.65">
              <line x1="90" y1="6" x2="90" y2="18" />
              <line x1="90" y1="162" x2="90" y2="174" />
              <line x1="6" y1="90" x2="18" y2="90" />
              <line x1="162" y1="90" x2="174" y2="90" />
              <rect
                x="24"
                y="24"
                width="132"
                height="132"
                fill="none"
                strokeDasharray="2 3"
              />
              <circle cx="90" cy="90" r="54" fill="none" strokeDasharray="1.5 3.5" />
            </g>
          )}

          {/* Recessed blind-deboss square impression */}
          <rect x="28" y="28" width="124" height="124" fill="#EAE3D5" />
          {/* Top-left inner crease */}
          <polyline
            points="28,152 28,28 152,28"
            fill="none"
            stroke="#D6CCB9"
            strokeWidth="1.25"
          />
          {/* Bottom-right paper highlight edge */}
          <polyline
            points="152,28 152,152 28,152"
            fill="none"
            stroke="#FAF9F6"
            strokeWidth="1.25"
          />

          {/* Abstract Monogram 'N' — flat 2D blind-debossed impression */}
          {/* Warm highlight offset (+1px, +1px) simulating pressed paper rim */}
          <g transform="translate(1.2, 1.2)" stroke="#FAF9F6" fill="none">
            <line x1="56" y1="126" x2="56" y2="54" strokeWidth="5.5" strokeLinecap="butt" />
            <line x1="124" y1="126" x2="124" y2="54" strokeWidth="1.75" strokeLinecap="butt" />
            <line x1="56" y1="54" x2="124" y2="126" strokeWidth="5.5" strokeLinecap="butt" />
            <line x1="48" y1="54" x2="64" y2="54" strokeWidth="1.5" />
            <line x1="116" y1="126" x2="132" y2="126" strokeWidth="1.5" />
          </g>

          {/* Upper recessed crease (-0.8px, -0.8px) */}
          <g transform="translate(-0.8, -0.8)" stroke="#CFC4B0" fill="none">
            <line x1="56" y1="126" x2="56" y2="54" strokeWidth="5.5" strokeLinecap="butt" />
            <line x1="124" y1="126" x2="124" y2="54" strokeWidth="1.75" strokeLinecap="butt" />
            <line x1="56" y1="54" x2="124" y2="126" strokeWidth="5.5" strokeLinecap="butt" />
          </g>

          {/* Primary debossed N stroke in muted recessed ecru-sandstone */}
          <g stroke="#E3DAC8" fill="none">
            <line x1="56" y1="126" x2="56" y2="54" strokeWidth="5.2" strokeLinecap="butt" />
            <line x1="124" y1="126" x2="124" y2="54" strokeWidth="1.6" strokeLinecap="butt" />
            <line x1="56" y1="54" x2="124" y2="126" strokeWidth="5.2" strokeLinecap="butt" />
            <line x1="48" y1="54" x2="64" y2="54" strokeWidth="1.3" />
            <line x1="116" y1="126" x2="132" y2="126" strokeWidth="1.3" />
            <line x1="48" y1="126" x2="64" y2="126" strokeWidth="1.3" />
            <line x1="116" y1="54" x2="132" y2="54" strokeWidth="1.3" />
          </g>

          {/* Delicate center axis inflection dot */}
          <circle cx="90" cy="90" r="1.6" fill="#C48F75" opacity="0.7" />
        </svg>
      </div>
      <figcaption className="mt-2.5 text-left text-[10px] font-medium tracking-[0.24em] text-[#8A8574] uppercase tabular-nums lg:text-right">
        MARK 01 · BLIND DEBOSS SEAL &ldquo;N&rdquo;
      </figcaption>
    </figure>
  );
};
