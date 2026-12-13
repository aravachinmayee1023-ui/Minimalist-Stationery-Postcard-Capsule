import React, { useState } from 'react';
import { EDITORIAL_POSTCARDS } from '../data/brandSystem';
import { PaperTextureLayer } from './PaperTextureLayer';

interface PostcardOneArtProps {
  gridGuidesVisible: boolean;
}

export const PostcardOneArt: React.FC<PostcardOneArtProps> = ({
  gridGuidesVisible,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const card = EDITORIAL_POSTCARDS.left;

  return (
    <article
      aria-label={`Postcard 1: ${card.title}`}
      data-testid="postcard-one"
      className="relative flex min-h-[680px] flex-col justify-between overflow-hidden border-b border-[#3D342E]/18 bg-[#F6F3EB] px-7 py-8 sm:px-12 sm:py-10 lg:min-h-screen lg:border-r lg:border-b-0 lg:px-14 lg:py-11"
    >
      <PaperTextureLayer intensity="subtle" idSuffix="postcard-1" />

      {/* Orthographic 4x6 grid guide ticks when enabled */}
      {gridGuidesVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 z-10 border border-[#3D342E]/[0.07]"
        >
          <div className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#8A8574]/45" />
          <div className="absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#8A8574]/45" />
          <div className="absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-[#8A8574]/45" />
          <div className="absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-[#8A8574]/45" />
        </div>
      )}

      {/* Top Typography: STUDIO NÉO & quiet postcard title */}
      <header className="relative z-20 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-1">
        <h2 className="font-editorial text-base font-normal tracking-[0.18em] text-[#3D342E] uppercase whitespace-nowrap sm:text-xl sm:tracking-[0.26em]">
          {card.brandHeader}
        </h2>
        <span className="font-geometric text-[9px] font-medium tracking-[0.14em] text-[#8A8574] uppercase whitespace-nowrap sm:text-[10px] sm:tracking-[0.22em]">
          {card.title}
        </span>
      </header>

      {/* Center Editorial Art Frame — high negative space, architectural poise */}
      <div className="relative z-20 my-8 flex flex-1 flex-col items-center justify-center sm:my-10">
        <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
          {/* Delicate architectural line-art abstraction extending around the print plate */}
          <svg
            viewBox="0 0 400 520"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
          >
            <line
              x1="16"
              y1="260"
              x2="384"
              y2="260"
              stroke="#8A8574"
              strokeWidth="0.6"
              strokeOpacity="0.4"
            />
            <line
              x1="200"
              y1="14"
              x2="200"
              y2="506"
              stroke="#8A8574"
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
            <path
              d="M 118 498 L 118 175 A 82 82 0 0 1 282 175 L 282 498"
              fill="none"
              stroke="#3D342E"
              strokeWidth="0.7"
              strokeOpacity="0.22"
            />
          </svg>

          {/* Flat 2D 3:4 Artwork Plate with hairline border and zero drop shadow */}
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#3D342E]/18 bg-[#E7E0D3]">
            {!imageFailed ? (
              <img
                src={card.artworkSrc}
                alt={card.artworkAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              /* Fallback architectural plaster arch & botanical line-art SVG */
              <svg
                viewBox="0 0 300 400"
                className="h-full w-full"
                role="img"
                aria-label={card.artworkAlt}
              >
                <rect width="300" height="400" fill="#EAE2D2" />
                <path
                  d="M150 390 L150 130 A55 55 0 0 1 260 130 L260 390 Z"
                  fill="#3D342E"
                />
                <path
                  d="M168 390 L168 145 A45 45 0 0 1 245 145 L245 390 Z"
                  fill="#5A4E45"
                />
                <path
                  d="M78 310 C105 250, 128 190, 152 105 M112 225 C95 198, 86 175, 76 150 M126 185 C140 165, 156 150, 168 135"
                  fill="none"
                  stroke="#3D342E"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                />
              </svg>
            )}

            {/* Subtle flat 2D cotton grain & line-art overlay tying print to paper */}
            <svg
              viewBox="0 0 300 400"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <path
                d="M 28 380 L 28 182 A 64 64 0 0 1 156 182 L 156 380"
                fill="none"
                stroke="#FAF9F6"
                strokeWidth="0.85"
                strokeOpacity="0.45"
              />
              <line
                x1="14"
                y1="380"
                x2="286"
                y2="380"
                stroke="#3D342E"
                strokeWidth="0.7"
                strokeOpacity="0.28"
              />
            </svg>
          </div>

          {/* Caption directly beneath plate in small italic serif */}
          <p className="font-editorial mt-5 text-center text-xs italic tracking-[0.14em] text-[#3D342E]/85 sm:text-[13px]">
            {card.captionItalic}
          </p>
        </div>
      </div>

      {/* Bottom Edge: Micro-spaced sans-serif */}
      <footer className="relative z-20 flex items-center justify-between gap-4 border-t border-[#3D342E]/12 pt-4">
        <p className="font-geometric text-[10px] font-medium tracking-[0.26em] text-[#3D342E]/80 uppercase">
          {card.footerSans}
        </p>
        <span className="font-geometric hidden text-[10px] tracking-[0.2em] text-[#8A8574] uppercase tabular-nums sm:inline">
          {card.dimensions}
        </span>
      </footer>
    </article>
  );
};
