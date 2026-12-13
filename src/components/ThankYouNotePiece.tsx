import React from 'react';
import { CAPSULE_INSERTS } from '../data/brandSystem';
import { PaperTextureLayer } from './PaperTextureLayer';

interface ThankYouNotePieceProps {
  gridGuidesVisible: boolean;
}

export const ThankYouNotePiece: React.FC<ThankYouNotePieceProps> = ({
  gridGuidesVisible,
}) => {
  const piece = CAPSULE_INSERTS.thankYou;

  return (
    <article
      aria-label="Piece 5 — Thank-You Note (4 × 5.5 inch)"
      data-testid="piece-thank-you"
      className="relative flex min-h-[620px] flex-col justify-between overflow-hidden border-b border-[#3D342E]/18 bg-[#F6F3EB] px-8 py-9 sm:px-12 sm:py-11 lg:min-h-screen lg:border-r lg:border-b-0 lg:px-14 lg:py-12"
    >
      <PaperTextureLayer intensity="cotton-600" idSuffix="piece-05" />

      {/* Uncreased orthographic 4 x 5.5 guide perimeter when enabled */}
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

      {/* Top Header: STUDIO NÉO + Sub-line */}
      <header className="relative z-20 flex flex-col items-center pt-2 text-center">
        <div className="mb-3 flex w-full items-center justify-between text-[9px] font-medium tracking-[0.22em] text-[#8A8574] uppercase tabular-nums">
          <span>PIECE N° {piece.number}</span>
          <span>{piece.dimensions}</span>
        </div>

        <h1 className="font-editorial mt-3 text-2xl font-normal tracking-[0.28em] text-[#3D342E] uppercase sm:text-[28px]">
          {piece.brandHeader}
        </h1>

        <p className="font-geometric mt-3 text-[10px] font-medium tracking-[0.26em] text-[#8A8574] uppercase sm:text-[11px]">
          {piece.subLine}
        </p>

        <div
          aria-hidden="true"
          className="mt-6 h-px w-12 bg-[#3D342E]/20"
        />
      </header>

      {/* Centered Script/Serif Gratitude Note with Generous Negative Space */}
      <div className="relative z-20 mx-auto my-12 flex max-w-md flex-1 items-center justify-center text-center">
        <p className="font-editorial text-xl leading-[1.85] italic tracking-[0.015em] text-[#3D342E]/90 text-balance sm:text-[22px]">
          {piece.message}
        </p>
      </div>

      {/* Bottom Limited Edition Colophon Line */}
      <footer className="relative z-20 border-t border-[#3D342E]/12 pt-4 text-center">
        <p className="font-geometric text-[10px] font-medium tracking-[0.2em] text-[#5E564C] uppercase tabular-nums sm:tracking-[0.23em]">
          {piece.footerLine}
        </p>
      </footer>
    </article>
  );
};
