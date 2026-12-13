import React from 'react';
import { BRAND_IDENTITY } from '../data/brandSystem';
import { BlindDebossMonogram } from './BlindDebossMonogram';

interface TopIdentitySectionProps {
  gridGuidesVisible: boolean;
  onToggleGridGuides: () => void;
  onOpenFlatLay?: () => void;
  onOpenInserts?: () => void;
  onOpenBusinessCards?: () => void;
  onOpenPostcards?: () => void;
}

export const TopIdentitySection: React.FC<TopIdentitySectionProps> = ({
  gridGuidesVisible,
  onToggleGridGuides,
  onOpenFlatLay,
  onOpenInserts,
  onOpenBusinessCards,
  onOpenPostcards,
}) => {
  return (
    <header className="relative z-20 border-b border-[#3D342E]/15">
      {/* Quiet registration hairline strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3D342E]/10 px-6 py-3.5 sm:px-10 lg:px-14">
        <p className="text-[11px] font-medium tracking-[0.24em] text-[#8A8574] uppercase tabular-nums">
          {BRAND_IDENTITY.plateCode}
        </p>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span className="hidden text-[11px] font-medium tracking-[0.24em] text-[#8A8574] uppercase sm:inline">
            {BRAND_IDENTITY.origin}
          </span>
          {onOpenFlatLay && (
            <button
              type="button"
              onClick={onOpenFlatLay}
              className="cursor-pointer border border-[#3D342E]/20 bg-[#FAF9F6]/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#3D342E] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7E0D3]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
            >
              Flat Lay
            </button>
          )}
          {onOpenInserts && (
            <button
              type="button"
              onClick={onOpenInserts}
              className="cursor-pointer border border-[#3D342E]/20 bg-[#FAF9F6]/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#3D342E] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7E0D3]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
            >
              Care &amp; Note
            </button>
          )}
          {onOpenBusinessCards && (
            <button
              type="button"
              onClick={onOpenBusinessCards}
              className="cursor-pointer border border-[#3D342E]/20 bg-[#FAF9F6]/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#3D342E] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7E0D3]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
            >
              Business Cards
            </button>
          )}
          {onOpenPostcards && (
            <button
              type="button"
              onClick={onOpenPostcards}
              className="cursor-pointer border border-[#3D342E]/20 bg-[#FAF9F6]/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#3D342E] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7E0D3]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
            >
              Editorial Postcards
            </button>
          )}
          <button
            type="button"
            onClick={onToggleGridGuides}
            aria-pressed={gridGuidesVisible}
            className="cursor-pointer border border-[#3D342E]/20 bg-[#FAF9F6]/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#3D342E] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7E0D3]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
          >
            Grid Guides: {gridGuidesVisible ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      {/* Main Typographic Identity & Blind-Debossed Monogram */}
      <div className="grid grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-14">
        <div className="lg:col-span-8">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#8A8574] uppercase">
            01. Typographic Identity
          </p>

          <h1 className="font-editorial mt-5 text-[clamp(2.5rem,5.4vw,4.85rem)] leading-[1.02] font-normal tracking-[0.2em] text-[#3D342E] text-balance">
            {BRAND_IDENTITY.brandName}
          </h1>

          <p className="font-geometric mt-4 text-[11px] font-medium tracking-[0.2em] text-[#3D342E]/85 uppercase sm:text-[13px] sm:tracking-[0.34em]">
            ATELIER DE PAPIER <span aria-hidden="true">•</span>{' '}
            <span className="whitespace-nowrap">COLLECTION 01</span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#3D342E]/10 pt-4 text-xs text-[#8A8574]">
            <span>{BRAND_IDENTITY.discipline}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{BRAND_IDENTITY.gridSpec}</span>
          </div>
        </div>

        <div className="flex justify-start lg:col-span-4 lg:justify-end">
          <BlindDebossMonogram showConstructionGuides={gridGuidesVisible} />
        </div>
      </div>
    </header>
  );
};
