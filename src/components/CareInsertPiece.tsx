import React from 'react';
import { CAPSULE_INSERTS } from '../data/brandSystem';
import { CircularMonogramN } from './CircularMonogramN';
import { PaperTextureLayer } from './PaperTextureLayer';

interface CareInsertPieceProps {
  gridGuidesVisible: boolean;
  onToggleGridGuides?: () => void;
  onOpenFlatLay?: () => void;
  onOpenBusinessCards?: () => void;
  onOpenPostcards?: () => void;
  onOpenBlueprint?: () => void;
}

export const CareInsertPiece: React.FC<CareInsertPieceProps> = ({
  gridGuidesVisible,
  onToggleGridGuides,
  onOpenFlatLay,
  onOpenBusinessCards,
  onOpenPostcards,
  onOpenBlueprint,
}) => {
  const piece = CAPSULE_INSERTS.careInsert;

  return (
    <article
      aria-label="Piece 6 — Mini Curation and Care Insert (3 × 4 inch)"
      data-testid="piece-care-insert"
      className="relative flex min-h-[620px] flex-col justify-between overflow-hidden bg-[#C48F75] px-8 py-9 text-[#3D342E] sm:px-12 sm:py-11 lg:min-h-screen lg:px-14 lg:py-12"
    >
      <PaperTextureLayer intensity="cotton-600" idSuffix="piece-06" />

      {/* Uncreased orthographic 3 x 4 guide perimeter when enabled */}
      {gridGuidesVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 z-10 border border-[#3D342E]/15"
        >
          <div className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#3D342E]/45" />
          <div className="absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#3D342E]/45" />
          <div className="absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-[#3D342E]/45" />
          <div className="absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-[#3D342E]/45" />
          {/* Proportional 3x4 inner frame outline */}
          <div className="pointer-events-none absolute inset-x-12 inset-y-14 border border-dashed border-[#3D342E]/12" />
        </div>
      )}

      {/* Top Header: ATELIER DE PAPIER / CARE & PROVENANCE + Quiet Capsule Switcher */}
      <header className="relative z-20 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2 pt-2">
        <h2 className="font-geometric text-[10px] font-semibold tracking-[0.18em] text-[#3D342E] uppercase whitespace-nowrap">
          {piece.header}
        </h2>

        <nav
          aria-label="Capsule Plates"
          className="flex flex-wrap items-center gap-2 text-[9.5px] font-medium tracking-[0.13em] text-[#3D342E]/85 uppercase tabular-nums sm:text-[10px]"
        >
          {onOpenFlatLay && (
            <>
              <button
                type="button"
                onClick={onOpenFlatLay}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Flat Lay
              </button>
              <span aria-hidden="true">·</span>
            </>
          )}
          {onToggleGridGuides && (
            <button
              type="button"
              onClick={onToggleGridGuides}
              aria-pressed={gridGuidesVisible}
              className="cursor-pointer whitespace-nowrap underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
            >
              Guides: {gridGuidesVisible ? 'On' : 'Off'}
            </button>
          )}
          {onOpenBusinessCards && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenBusinessCards}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Cards
              </button>
            </>
          )}
          {onOpenPostcards && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenPostcards}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Postcards
              </button>
            </>
          )}
          {onOpenBlueprint && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenBlueprint}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Blueprint
              </button>
            </>
          )}
        </nav>
      </header>

      {/* Structured Numbered Editorial Points */}
      <div className="relative z-20 mx-auto my-12 flex w-full max-w-md flex-1 flex-col justify-center">
        <div className="mb-5 flex items-center justify-between text-[9px] font-semibold tracking-[0.22em] text-[#3D342E]/80 uppercase tabular-nums">
          <span>PIECE N° {piece.number}</span>
          <span>{piece.dimensions}</span>
        </div>

        <ol className="divide-y divide-[#3D342E]/25 border-t border-b border-[#3D342E]/25">
          {piece.points.map((point) => (
            <li key={point.index} className="py-5">
              <p className="font-geometric text-[11px] leading-relaxed font-medium tracking-[0.06em] text-[#3D342E] sm:text-xs">
                <span className="font-semibold tracking-[0.18em] uppercase tabular-nums">
                  {point.index} / {point.label}
                </span>{' '}
                <span aria-hidden="true">—</span>{' '}
                <span>{point.text}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Bottom Delicate Circular Hairline Monogram N */}
      <footer className="relative z-20 flex flex-col items-center justify-end gap-3 pt-2">
        <CircularMonogramN strokeColor="#3D342E" />
      </footer>
    </article>
  );
};
