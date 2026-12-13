import React, { useState } from 'react';
import {
  BUSINESS_CARDS,
  CAPSULE_INSERTS,
  EDITORIAL_POSTCARDS,
} from '../data/brandSystem';
import { BlindDebossSealCompact } from './BlindDebossSealCompact';
import { BrassPaperClipSvg } from './BrassPaperClipSvg';
import { CircularMonogramN } from './CircularMonogramN';
import { PaperTextureLayer } from './PaperTextureLayer';

export type CapsulePlateTarget =
  | 'flatlay'
  | 'blueprint'
  | 'postcards'
  | 'business-cards'
  | 'inserts';

interface FlatLayShowcaseViewProps {
  onSelectPlate: (plate: CapsulePlateTarget) => void;
}

const LIMESTONE_BACKDROP_SRC =
  '/src/assets/images/limestone_flatlay_surface_1797169151468.jpg';

export const FlatLayShowcaseView: React.FC<FlatLayShowcaseViewProps> = ({
  onSelectPlate,
}) => {
  const [backdropError, setBackdropError] = useState(false);
  const [archPhotoError, setArchPhotoError] = useState(false);

  const p1 = EDITORIAL_POSTCARDS.left;
  const p2 = EDITORIAL_POSTCARDS.right;
  const p3 = BUSINESS_CARDS.front;
  const p4 = BUSINESS_CARDS.back;
  const p5 = CAPSULE_INSERTS.thankYou;
  const p6 = CAPSULE_INSERTS.careInsert;

  return (
    <div
      data-testid="flatlay-showcase"
      className="relative min-h-screen w-full overflow-hidden bg-[#E5DDD0]"
    >
      {/* Overhead top-down natural textured limestone photograph */}
      {!backdropError ? (
        <img
          src={LIMESTONE_BACKDROP_SRC}
          alt="Sunlit textured limestone surface with morning leaf shadows, unglazed ceramic dish, dried botanical stem, and walnut wood fountain pen"
          referrerPolicy="no-referrer"
          onError={() => setBackdropError(true)}
          className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center select-none lg:absolute"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#EFEAE0] via-[#E5DDD0] to-[#D8CEBE]"
        />
      )}

      {/* Quiet centered top navigation bar sitting cleanly between corner props */}
      <header className="relative z-30 flex justify-center px-4 pt-4">
        <nav
          aria-label="Studio Néo Capsule Plates"
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border border-[#3D342E]/15 bg-[#F6F3EB]/88 px-4 py-2 text-[10px] font-medium tracking-[0.18em] text-[#5E564C] uppercase backdrop-blur-xs sm:gap-x-4 sm:px-5 sm:tracking-[0.2em]"
        >
          <span className="font-editorial text-xs font-normal tracking-[0.22em] text-[#3D342E] whitespace-nowrap">
            STUDIO NÉO
          </span>
          <span aria-hidden="true" className="hidden text-[#8A8574] sm:inline">
            ·
          </span>
          <button
            type="button"
            onClick={() => onSelectPlate('blueprint')}
            className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
          >
            Brand Blueprint
          </button>
          <span aria-hidden="true" className="hidden text-[#8A8574] sm:inline">
            ·
          </span>
          <button
            type="button"
            onClick={() => onSelectPlate('postcards')}
            className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
          >
            Postcards 01–02
          </button>
          <span aria-hidden="true" className="hidden text-[#8A8574] sm:inline">
            ·
          </span>
          <button
            type="button"
            onClick={() => onSelectPlate('business-cards')}
            className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
          >
            Cards 03–04
          </button>
          <span aria-hidden="true" className="hidden text-[#8A8574] sm:inline">
            ·
          </span>
          <button
            type="button"
            onClick={() => onSelectPlate('inserts')}
            className="cursor-pointer whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#3D342E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
          >
            Notes 05–06
          </button>
        </nav>
      </header>

      {/* Balanced geometric flat-lay grid of all 6 tangible paper pieces inside open limestone center */}
      <div className="relative z-20 mx-auto flex min-h-[calc(100vh-56px)] max-w-[1040px] items-center justify-center px-6 py-8 sm:px-10 lg:px-14 lg:py-6">
        <div className="grid w-full grid-cols-1 items-center gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {/* Column 1: Piece 1 — Editorial Art Postcard (4x6) */}
          <div className="flex justify-center lg:col-span-4">
            <button
              type="button"
              onClick={() => onSelectPlate('postcards')}
              aria-label="Inspect Piece 1: The Art of Slow Living Editorial Art Postcard"
              className="group relative flex aspect-[2/3] w-full max-w-[290px] cursor-pointer flex-col justify-between overflow-hidden border border-[#E8E0D1] bg-[#F6F3EB] p-5 text-left shadow-[8px_14px_26px_rgba(61,52,46,0.18),1px_2px_4px_rgba(61,52,46,0.12)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D342E]"
            >
              <PaperTextureLayer intensity="cotton-600" idSuffix="fl-p1" />

              <div className="relative z-10 flex items-baseline justify-between gap-2">
                <span className="font-editorial text-xs tracking-[0.22em] text-[#3D342E] uppercase">
                  {p1.brandHeader}
                </span>
                <span className="font-geometric text-[7.5px] font-medium tracking-[0.16em] text-[#8A8574] uppercase">
                  {p1.title}
                </span>
              </div>

              <div className="relative z-10 my-3 flex flex-1 flex-col items-center justify-center">
                <div className="relative aspect-[3/4] w-[82%] overflow-hidden border border-[#3D342E]/15 bg-[#E7E0D3]">
                  {!archPhotoError ? (
                    <img
                      src={p1.artworkSrc}
                      alt={p1.artworkAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setArchPhotoError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="h-full w-full bg-[#E7E0D3]" />
                  )}
                </div>
                <p className="font-editorial mt-2.5 text-center text-[9px] italic tracking-[0.1em] text-[#3D342E]/85">
                  {p1.captionItalic}
                </p>
              </div>

              <div className="relative z-10 border-t border-[#3D342E]/12 pt-2">
                <p className="font-geometric text-[7.5px] font-medium tracking-[0.2em] text-[#5E564C] uppercase">
                  {p1.footerSans}
                </p>
              </div>
            </button>
          </div>

          {/* Column 2: Piece 2 (Literary Postcard) + Piece 6 (Terracotta Care Insert) */}
          <div className="flex flex-col items-center gap-6 lg:col-span-4">
            {/* Piece 2: Typographic Literary Postcard */}
            <button
              type="button"
              onClick={() => onSelectPlate('postcards')}
              aria-label="Inspect Piece 2: To Notice The Quiet Hours Literary Postcard"
              className="group relative flex aspect-[4/4.7] w-full max-w-[295px] cursor-pointer flex-col justify-between overflow-hidden border border-[#E4DCD0] bg-[#F5F1E7] p-6 text-center shadow-[7px_12px_24px_rgba(61,52,46,0.17),1px_2px_4px_rgba(61,52,46,0.1)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D342E]"
            >
              <PaperTextureLayer intensity="cotton-600" idSuffix="fl-p2" />

              <div className="relative z-10 flex items-center justify-between text-[7.5px] font-medium tracking-[0.2em] text-[#8A8574] uppercase">
                <span>{p2.title}</span>
                <span>N° 02</span>
              </div>

              <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-center">
                <div className="mb-3 scale-75">
                  <BlindDebossSealCompact size="sm" />
                </div>
                <h2 className="font-editorial text-[12px] leading-snug font-normal tracking-[0.18em] text-[#3D342E] uppercase">
                  {p2.headlineUpper}
                </h2>
                <div aria-hidden="true" className="my-2.5 h-px w-8 bg-[#3D342E]/25" />
                <p className="font-editorial text-[11px] leading-relaxed italic text-[#3D342E]/88">
                  {p2.stanzaLines[0]}
                  <br />
                  {p2.stanzaLines[1]}
                </p>
              </div>

              <div className="relative z-10 border-t border-[#3D342E]/12 pt-2">
                <p className="font-geometric text-[7px] font-medium tracking-[0.18em] text-[#5E564C] uppercase">
                  {p2.footerSans}
                </p>
              </div>
            </button>

            {/* Piece 6: Mini Terracotta Care & Provenance Insert (3x4) */}
            <button
              type="button"
              onClick={() => onSelectPlate('inserts')}
              aria-label="Inspect Piece 6: Care and Provenance Terracotta Insert"
              className="group relative flex w-full max-w-[250px] cursor-pointer flex-col justify-between overflow-hidden border border-[#B57F66] bg-[#C48F75] px-5 py-4 text-left text-[#3D342E] shadow-[6px_11px_20px_rgba(61,52,46,0.19),1px_2px_4px_rgba(61,52,46,0.12)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D342E]"
            >
              <PaperTextureLayer intensity="cotton-600" idSuffix="fl-p6" />

              <p className="relative z-10 font-geometric text-[7.5px] font-semibold tracking-[0.18em] text-[#3D342E] uppercase">
                CARE &amp; PROVENANCE / STUDIO NÉO
              </p>

              <ol className="relative z-10 my-3 divide-y divide-[#3D342E]/22 border-t border-b border-[#3D342E]/22">
                {p6.points.map((pt) => (
                  <li key={pt.index} className="py-1.5 text-[8.5px] leading-snug font-medium">
                    <span className="font-semibold tracking-[0.12em] uppercase">
                      {pt.index} / {pt.label}
                    </span>{' '}
                    — {pt.text}
                  </li>
                ))}
              </ol>

              <div className="relative z-10 flex justify-center pt-0.5">
                <div className="scale-75">
                  <CircularMonogramN strokeColor="#3D342E" />
                </div>
              </div>
            </button>
          </div>

          {/* Column 3: Pieces 3 & 4 (Business Cards + Brass Clip) + Piece 5 (Thank-You Insert) */}
          <div className="flex flex-col items-center gap-6 md:col-span-2 lg:col-span-4">
            {/* Stacked / Offset Business Cards 3 & 4 held by Slender Vintage Brass Paper Clip */}
            <div className="relative w-full max-w-[295px] pt-2">
              {/* Slender vintage brass paper clip at upper-left edge holding the cards */}
              <div className="pointer-events-none absolute -top-3 left-5 z-30">
                <BrassPaperClipSvg />
              </div>

              {/* Piece 3: Business Card Front (Ecru 600gsm) */}
              <button
                type="button"
                onClick={() => onSelectPlate('business-cards')}
                aria-label="Inspect Piece 3: Business Card Front"
                className="group relative z-20 flex aspect-[7/4] w-[88%] cursor-pointer flex-col justify-between overflow-hidden border border-[#E8E0D1] bg-[#F6F3EB] p-4 text-left shadow-[6px_10px_18px_rgba(61,52,46,0.17),1px_2px_3px_rgba(61,52,46,0.11)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D342E]"
              >
                <PaperTextureLayer intensity="cotton-600" idSuffix="fl-p3" />

                <div className="relative z-10 pl-7">
                  <div className="h-7 w-7">
                    <BlindDebossSealCompact size="sm" />
                  </div>
                </div>

                <div className="relative z-10 text-center">
                  <p className="font-editorial text-sm tracking-[0.24em] text-[#3D342E] uppercase">
                    {p3.brandName}
                  </p>
                  <p className="font-geometric mt-1 text-[7px] font-medium tracking-[0.28em] text-[#5E564C] uppercase">
                    {p3.subtitle}
                  </p>
                </div>

                <p className="relative z-10 font-geometric text-[6.5px] font-medium tracking-[0.2em] text-[#6B6458] uppercase">
                  {p3.cornerCaption}
                </p>
              </button>

              {/* Piece 4: Business Card Reverse (Sandstone #E7E0D3) offset cleanly below-right */}
              <button
                type="button"
                onClick={() => onSelectPlate('business-cards')}
                aria-label="Inspect Piece 4: Business Card Reverse for Clara Vance"
                className="group relative z-10 -mt-5 ml-auto flex aspect-[7/4] w-[88%] cursor-pointer flex-col justify-between overflow-hidden border border-[#D8CEBC] bg-[#E7E0D3] p-4 text-left shadow-[7px_11px_20px_rgba(61,52,46,0.18),1px_2px_4px_rgba(61,52,46,0.11)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D342E]"
              >
                <PaperTextureLayer intensity="cotton-600" idSuffix="fl-p4" />

                <div className="relative z-10 pt-2">
                  <p className="font-editorial text-[10px] tracking-[0.22em] text-[#3D342E] uppercase">
                    {p4.brandName}
                  </p>
                  <p className="font-geometric text-[6.5px] font-medium tracking-[0.22em] text-[#5E564C] uppercase">
                    {p4.subheader}
                  </p>
                </div>

                <div className="relative z-10 ml-auto w-[74%] text-left">
                  <p className="font-geometric text-[6.5px] font-semibold tracking-[0.12em] text-[#3D342E] uppercase whitespace-nowrap">
                    {p4.personLine}
                  </p>
                  <div aria-hidden="true" className="my-1.5">
                    <div className="h-px w-full bg-[#C6BCA8]" />
                    <div className="h-px w-full bg-[#F6F3EB]/80" />
                  </div>
                  <p className="font-geometric text-[6.8px] leading-[1.45] font-medium tracking-[0.14em] text-[#3D342E]/90 uppercase">
                    {p4.contactLines[0]}
                    <br />
                    {p4.contactLines[1]}
                    <br />
                    {p4.contactLines[2]}
                    <br />
                    {p4.contactLines[3]}
                  </p>
                </div>

                <p className="relative z-10 font-geometric text-[6.5px] font-medium tracking-[0.2em] text-[#5E564C] uppercase">
                  {p4.gridCoordinate}
                </p>
              </button>
            </div>

            {/* Piece 5: Client Thank-You Note Insert */}
            <button
              type="button"
              onClick={() => onSelectPlate('inserts')}
              aria-label="Inspect Piece 5: Client Thank-You Note Insert"
              className="group relative flex w-full max-w-[295px] cursor-pointer flex-col justify-between overflow-hidden border border-[#E8E0D1] bg-[#F6F3EB] px-5 py-5 text-center shadow-[7px_12px_22px_rgba(61,52,46,0.17),1px_2px_4px_rgba(61,52,46,0.1)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D342E]"
            >
              <PaperTextureLayer intensity="cotton-600" idSuffix="fl-p5" />

              <div className="relative z-10">
                <p className="font-editorial text-xs tracking-[0.24em] text-[#3D342E] uppercase">
                  {p5.brandHeader}
                </p>
                <p className="font-geometric mt-1 text-[7.5px] font-medium tracking-[0.2em] text-[#8A8574] uppercase">
                  {p5.subLine}
                </p>
              </div>

              <p className="relative z-10 my-4 font-editorial text-[11px] leading-[1.7] italic text-[#3D342E]/90">
                {p5.message}
              </p>

              <div className="relative z-10 border-t border-[#3D342E]/12 pt-2">
                <p className="font-geometric text-[6.8px] font-medium tracking-[0.16em] text-[#5E564C] uppercase">
                  {p5.footerLine}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
