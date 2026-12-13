import React from 'react';
import { EDITORIAL_POSTCARDS } from '../data/brandSystem';
import { BlindDebossSealCompact } from './BlindDebossSealCompact';
import { PaperTextureLayer } from './PaperTextureLayer';

interface PostcardTwoLiteraryProps {
  gridGuidesVisible: boolean;
  onToggleGridGuides?: () => void;
  onOpenFlatLay?: () => void;
  onOpenInserts?: () => void;
  onOpenBusinessCards?: () => void;
  onOpenBlueprint?: () => void;
}

export const PostcardTwoLiterary: React.FC<PostcardTwoLiteraryProps> = ({
  gridGuidesVisible,
  onToggleGridGuides,
  onOpenFlatLay,
  onOpenInserts,
  onOpenBusinessCards,
  onOpenBlueprint,
}) => {
  const card = EDITORIAL_POSTCARDS.right;

  return (
    <article
      aria-label={`Postcard 2: ${card.title}`}
      data-testid="postcard-two"
      className="relative flex min-h-[680px] flex-col justify-between overflow-hidden bg-[#F1ECE1] px-7 py-8 sm:px-12 sm:py-10 lg:min-h-screen lg:px-14 lg:py-11"
    >
      <PaperTextureLayer intensity="subtle" idSuffix="postcard-2" />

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

      {/* Top quiet header */}
      <header className="relative z-20 flex flex-wrap items-baseline justify-between gap-4 pt-1">
        <span className="font-geometric text-[10px] font-medium tracking-[0.26em] text-[#8A8574] uppercase">
          {card.title}
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[10px] tracking-[0.2em] text-[#8A8574]/85 uppercase tabular-nums">
          {onOpenFlatLay && (
            <>
              <button
                type="button"
                onClick={onOpenFlatLay}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Flat Lay
              </button>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>N° {card.number}</span>
          {onToggleGridGuides && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onToggleGridGuides}
                aria-pressed={gridGuidesVisible}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Guides: {gridGuidesVisible ? 'On' : 'Off'}
              </button>
            </>
          )}
          {onOpenInserts && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenInserts}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Care &amp; Note
              </button>
            </>
          )}
          {onOpenBusinessCards && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenBusinessCards}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Business Cards
              </button>
            </>
          )}
          {onOpenBlueprint && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenBlueprint}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Brand Blueprint
              </button>
            </>
          )}
        </div>
      </header>

      {/* Centered Literary Serif Composition + Blind-Deboss Monogram */}
      <div className="relative z-20 mx-auto my-10 flex max-w-xl flex-1 flex-col items-center justify-center text-center">
        <div className="mb-10">
          <BlindDebossSealCompact size="md" />
        </div>

        <h2 className="font-editorial text-lg leading-[1.35] font-normal tracking-[0.2em] text-[#3D342E] uppercase text-balance sm:text-[22px] sm:tracking-[0.22em]">
          {card.headlineUpper}
        </h2>

        <div
          aria-hidden="true"
          className="my-7 h-px w-12 bg-[#3D342E]/25"
        />

        <blockquote className="font-editorial text-lg leading-[1.7] italic tracking-[0.02em] text-[#3D342E]/88 sm:text-[21px]">
          <p>{card.stanzaLines[0]}</p>
          <p>{card.stanzaLines[1]}</p>
        </blockquote>
      </div>

      {/* Bottom Edge: STUDIO NÉO • ATELIER DE PAPIER • EDITORIAL POSTCARD 02 */}
      <footer className="relative z-20 flex items-center justify-center border-t border-[#3D342E]/12 pt-4 text-center">
        <p className="font-geometric text-[10px] font-medium tracking-[0.22em] text-[#3D342E]/80 uppercase sm:tracking-[0.25em]">
          {card.footerSans}
        </p>
      </footer>
    </article>
  );
};
