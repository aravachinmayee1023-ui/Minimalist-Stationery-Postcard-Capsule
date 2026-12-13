import React from 'react';
import { BUSINESS_CARDS } from '../data/brandSystem';
import { PaperTextureLayer } from './PaperTextureLayer';

interface BusinessCardBackProps {
  gridGuidesVisible: boolean;
  onToggleGridGuides?: () => void;
  onOpenFlatLay?: () => void;
  onOpenInserts?: () => void;
  onOpenPostcards?: () => void;
  onOpenBlueprint?: () => void;
}

export const BusinessCardBack: React.FC<BusinessCardBackProps> = ({
  gridGuidesVisible,
  onToggleGridGuides,
  onOpenFlatLay,
  onOpenInserts,
  onOpenPostcards,
  onOpenBlueprint,
}) => {
  const card = BUSINESS_CARDS.back;

  return (
    <article
      aria-label="Business Card 2 — Back"
      data-testid="business-card-back"
      className="relative flex min-h-[540px] flex-col justify-between overflow-hidden bg-[#E7E0D3] px-8 py-8 sm:px-12 sm:py-10 lg:min-h-screen lg:px-14 lg:py-12"
    >
      <PaperTextureLayer intensity="cotton-600" idSuffix="biz-back" />

      {/* Orthographic 3.5 x 2 inch alignment guides */}
      {gridGuidesVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 z-10 border border-[#3D342E]/[0.08]"
        >
          <div className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#5E564C]/45" />
          <div className="absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#5E564C]/45" />
          <div className="absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-[#5E564C]/45" />
          <div className="absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-[#5E564C]/45" />
          <div className="absolute inset-x-10 top-1/2 h-[340px] -translate-y-1/2 border border-dashed border-[#3D342E]/[0.06]" />
        </div>
      )}

      {/* Upper-left STUDIO NÉO + DESIGN & CURATION, Upper-right quiet plate controls */}
      <header className="relative z-20 flex flex-wrap items-start justify-between gap-4 pt-1">
        <div>
          <div className="relative inline-block">
            <span
              aria-hidden="true"
              className="font-editorial pointer-events-none absolute inset-0 translate-x-[0.75px] translate-y-[0.75px] text-base font-normal tracking-[0.24em] text-[#F6F3EB]/80 uppercase select-none sm:text-lg"
            >
              {card.brandName}
            </span>
            <h2 className="font-editorial relative text-base font-normal tracking-[0.24em] text-[#3D342E] uppercase sm:text-lg">
              {card.brandName}
            </h2>
          </div>
          <p className="font-geometric mt-1 text-[9px] font-medium tracking-[0.28em] text-[#5E564C] uppercase">
            {card.subheader}
          </p>
        </div>

        {/* Quiet archival navigation integrated cleanly into card margin */}
        <nav
          aria-label="Capsule Plates"
          className="flex flex-wrap items-center gap-2.5 text-[10px] tracking-[0.18em] text-[#5E564C] uppercase tabular-nums"
        >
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
          {onToggleGridGuides && (
            <button
              type="button"
              onClick={onToggleGridGuides}
              aria-pressed={gridGuidesVisible}
              className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
            >
              Guides: {gridGuidesVisible ? 'On' : 'Off'}
            </button>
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
          {onOpenPostcards && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenPostcards}
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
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
                className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                Blueprint
              </button>
            </>
          )}
        </nav>
      </header>

      {/* Centered-right structured micro-typography contact block */}
      <div className="relative z-20 my-12 flex flex-1 items-center justify-end sm:pr-4 lg:pr-8">
        <div className="w-full max-w-[290px] text-left">
          <p className="font-geometric text-[11px] font-semibold tracking-[0.2em] text-[#3D342E] uppercase">
            {card.personLine}
          </p>

          {/* Blind-debossed hairline separator rule */}
          <div aria-hidden="true" className="my-4 w-full">
            <div className="h-px w-full bg-[#C6BCA8]" />
            <div className="h-px w-full bg-[#F6F3EB]/85" />
          </div>

          <address className="not-italic">
            <ul className="space-y-1.5 font-geometric text-[10px] font-medium tracking-[0.22em] text-[#3D342E]/90 uppercase tabular-nums">
              {card.contactLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </address>

          {/* Secondary subtle blind-debossed rule */}
          <div aria-hidden="true" className="mt-4 w-10">
            <div className="h-px w-full bg-[#C6BCA8]" />
            <div className="h-px w-full bg-[#F6F3EB]/85" />
          </div>
        </div>
      </div>

      {/* Lower-left tiny grid coordinate */}
      <footer className="relative z-20 flex items-end justify-between gap-4">
        <p className="font-geometric text-[9px] font-medium tracking-[0.24em] text-[#5E564C] uppercase tabular-nums">
          {card.gridCoordinate}
        </p>
        <span className="font-geometric hidden text-[9px] tracking-[0.2em] text-[#5E564C] uppercase tabular-nums sm:inline">
          {card.sideLabel}
        </span>
      </footer>
    </article>
  );
};
