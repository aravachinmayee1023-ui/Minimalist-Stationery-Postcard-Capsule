import React from 'react';
import { BUSINESS_CARDS } from '../data/brandSystem';
import { BlindDebossSealCompact } from './BlindDebossSealCompact';
import { PaperTextureLayer } from './PaperTextureLayer';

interface BusinessCardFrontProps {
  gridGuidesVisible: boolean;
}

export const BusinessCardFront: React.FC<BusinessCardFrontProps> = ({
  gridGuidesVisible,
}) => {
  const card = BUSINESS_CARDS.front;

  return (
    <article
      aria-label="Business Card 1 — Front"
      data-testid="business-card-front"
      className="relative flex min-h-[540px] flex-col justify-between overflow-hidden border-b border-[#3D342E]/18 bg-[#F6F3EB] px-8 py-8 sm:px-12 sm:py-10 lg:min-h-screen lg:border-r lg:border-b-0 lg:px-14 lg:py-12"
    >
      <PaperTextureLayer intensity="cotton-600" idSuffix="biz-front" />

      {/* Subtle 3.5 x 2 inch horizontal orthographic crop/bleed guide frame */}
      {gridGuidesVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 z-10 border border-[#3D342E]/[0.07]"
        >
          <div className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#8A8574]/45" />
          <div className="absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#8A8574]/45" />
          <div className="absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-[#8A8574]/45" />
          <div className="absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-[#8A8574]/45" />
          {/* Inner 3.5 x 2 ratio alignment brackets */}
          <div className="absolute inset-x-10 top-1/2 h-[340px] -translate-y-1/2 border border-dashed border-[#3D342E]/[0.055]" />
        </div>
      )}

      {/* Upper-left subtly offset blind-debossed monogram 'N' */}
      <header className="relative z-20 flex items-start justify-between pt-2 pl-1 sm:pt-3 sm:pl-2">
        <div className="relative">
          <BlindDebossSealCompact size="sm" />
        </div>
        <span className="font-geometric text-[9px] font-medium tracking-[0.22em] text-[#6B6458] uppercase tabular-nums">
          {card.sideLabel}
        </span>
      </header>

      {/* Centered Identity with generous negative space & flat 2D deboss highlight */}
      <div className="relative z-20 my-12 flex flex-1 flex-col items-center justify-center text-center">
        <div className="relative inline-block">
          {/* Flat 2D crisp paper rim highlight offset (+1px, +1px, zero blur) */}
          <span
            aria-hidden="true"
            className="font-editorial pointer-events-none absolute inset-0 translate-x-[1px] translate-y-[1px] text-[clamp(2rem,3.6vw,3.1rem)] font-normal tracking-[0.26em] text-[#FAF9F6] uppercase select-none"
          >
            {card.brandName}
          </span>
          <h1 className="font-editorial relative text-[clamp(2rem,3.6vw,3.1rem)] font-normal tracking-[0.26em] text-[#3D342E] uppercase">
            {card.brandName}
          </h1>
        </div>

        {/* Blind-debossed hairline separator rule */}
        <div aria-hidden="true" className="my-5 w-14">
          <div className="h-px w-full bg-[#D7CEBC]" />
          <div className="h-px w-full bg-[#FAF9F6]" />
        </div>

        <p className="font-geometric text-[11px] font-medium tracking-[0.34em] text-[#3D342E]/85 uppercase">
          {card.subtitle}
        </p>
      </div>

      {/* Tiny 6pt-feel bottom corner caption */}
      <footer className="relative z-20 flex items-end justify-between gap-4">
        <p className="font-geometric text-[9px] font-medium tracking-[0.24em] text-[#5E564C] uppercase">
          {card.cornerCaption}
        </p>
        <span className="font-geometric hidden text-[9px] tracking-[0.2em] text-[#6B6458] uppercase sm:inline">
          {card.stockSpec}
        </span>
      </footer>
    </article>
  );
};
