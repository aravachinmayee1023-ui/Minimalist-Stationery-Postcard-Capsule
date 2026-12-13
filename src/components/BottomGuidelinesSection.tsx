import React, { useState } from 'react';
import {
  MATERIAL_CALLOUTS,
  TYPE_PAIRING_GUIDELINES,
} from '../data/brandSystem';
import { MaterialDiagram } from './MaterialDiagrams';

export const BottomGuidelinesSection: React.FC = () => {
  const [isEditingSpecimen, setIsEditingSpecimen] = useState(false);
  const [headlineSample, setHeadlineSample] = useState(
    TYPE_PAIRING_GUIDELINES[0].sampleText
  );
  const [italicSample, setItalicSample] = useState(
    TYPE_PAIRING_GUIDELINES[1].sampleText
  );

  const handleResetSpecimen = () => {
    setHeadlineSample(TYPE_PAIRING_GUIDELINES[0].sampleText);
    setItalicSample(TYPE_PAIRING_GUIDELINES[1].sampleText);
    setIsEditingSpecimen(false);
  };

  return (
    <section
      aria-label="Typography Pairing Guidelines, Tactile Material Callouts, and Grid Line Guides"
      className="relative z-20 grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Left 7 columns: Typography Pairing Guidelines */}
      <div className="flex flex-col justify-between border-b border-[#3D342E]/15 px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:border-r lg:border-b-0 lg:px-14">
        <div>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#8A8574] uppercase">
                03. Typography Pairing Guidelines
              </p>
              <h2 className="font-editorial mt-1.5 text-2xl font-normal tracking-[0.04em] text-[#3D342E] sm:text-[28px]">
                Editorial Hierarchy &amp; Type Specimen
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsEditingSpecimen((v) => !v)}
                className="cursor-pointer border border-[#3D342E]/20 bg-[#FAF9F6]/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#3D342E] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7E0D3]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
              >
                {isEditingSpecimen ? 'Done Editing' : 'Edit Specimen'}
              </button>
              {(headlineSample !== TYPE_PAIRING_GUIDELINES[0].sampleText ||
                italicSample !== TYPE_PAIRING_GUIDELINES[1].sampleText) && (
                <button
                  type="button"
                  onClick={handleResetSpecimen}
                  className="cursor-pointer px-2 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#8A8574] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#3D342E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D342E]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="divide-y divide-[#3D342E]/12 border-t border-b border-[#3D342E]/12">
            {TYPE_PAIRING_GUIDELINES.map((item) => (
              <div key={item.id} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11px] text-[#8A8574]">
                  <span className="font-medium tracking-[0.2em] uppercase">
                    {item.tier}
                  </span>
                  <span className="tabular-nums">
                    {item.family} · {item.specs}
                  </span>
                </div>

                {item.variant === 'serif-headline' && (
                  <div className="mt-2.5">
                    {isEditingSpecimen ? (
                      <label className="block">
                        <span className="sr-only">Serif headline specimen text</span>
                        <input
                          type="text"
                          value={headlineSample}
                          onChange={(e) => setHeadlineSample(e.target.value)}
                          className="font-editorial w-full border border-[#3D342E]/25 bg-[#FAF9F6]/80 px-3 py-2 text-2xl tracking-[0.06em] text-[#3D342E] focus:border-[#3D342E] focus:outline-none sm:text-3xl"
                        />
                      </label>
                    ) : (
                      <p className="font-editorial text-3xl leading-[1.1] font-normal tracking-[0.06em] text-[#3D342E] sm:text-4xl">
                        {headlineSample || TYPE_PAIRING_GUIDELINES[0].sampleText}
                      </p>
                    )}
                  </div>
                )}

                {item.variant === 'serif-italic' && (
                  <div className="mt-2.5">
                    {isEditingSpecimen ? (
                      <label className="block">
                        <span className="sr-only">Editorial italic specimen text</span>
                        <input
                          type="text"
                          value={italicSample}
                          onChange={(e) => setItalicSample(e.target.value)}
                          className="font-editorial w-full border border-[#3D342E]/25 bg-[#FAF9F6]/80 px-3 py-2 text-xl italic tracking-[0.02em] text-[#3D342E] focus:border-[#3D342E] focus:outline-none sm:text-2xl"
                        />
                      </label>
                    ) : (
                      <p className="font-editorial text-xl leading-snug italic tracking-[0.02em] text-[#3D342E]/90 sm:text-2xl">
                        {italicSample || TYPE_PAIRING_GUIDELINES[1].sampleText}
                      </p>
                    )}
                  </div>
                )}

                {item.variant === 'micro-sans' && (
                  <p className="font-geometric mt-3 text-[11px] font-medium tracking-[0.28em] text-[#3D342E]/85 uppercase">
                    {item.sampleText}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Flat 2D Postcard Pairing Application Preview */}
        <div
          data-testid="pairing-lockup-preview"
          className="mt-8 border border-[#3D342E]/15 bg-[#FAF9F6]/70 p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3D342E]/10 pb-3 text-[10px] font-medium tracking-[0.22em] text-[#8A8574] uppercase">
            <span>Lockup Specimen · Postcard Recto (148 × 210 mm)</span>
            <span className="text-[#C48F75]">Scale 1:2 Orthographic</span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-8">
              <p className="font-editorial text-xl leading-tight tracking-[0.05em] text-[#3D342E]">
                {headlineSample || TYPE_PAIRING_GUIDELINES[0].sampleText}
              </p>
              <p className="font-editorial mt-1.5 text-sm italic text-[#8A8574]">
                {italicSample || TYPE_PAIRING_GUIDELINES[1].sampleText}
              </p>
            </div>
            <div className="border-t border-[#3D342E]/12 pt-3 sm:col-span-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
              <p className="font-geometric text-[9px] font-medium tracking-[0.24em] text-[#3D342E]/80 uppercase">
                STUDIO NÉO
              </p>
              <p className="font-geometric mt-1 text-[9px] tracking-[0.18em] text-[#8A8574] uppercase">
                ATELIER DE PAPIER · NO. 01
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right 5 columns: Tactile Material Callouts & Minimal Grid Line Guides */}
      <div className="flex flex-col justify-between px-6 py-10 sm:px-10 sm:py-12 lg:col-span-5 lg:px-14">
        <div>
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#8A8574] uppercase">
            04. Tactile Material Callouts
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-normal tracking-[0.04em] text-[#3D342E] sm:text-[28px]">
            Paper &amp; Press Specification
          </h2>

          <ul className="mt-7 divide-y divide-[#3D342E]/12 border-t border-b border-[#3D342E]/12">
            {MATERIAL_CALLOUTS.map((callout) => (
              <li
                key={callout.id}
                className="flex items-start justify-between gap-4 py-4"
              >
                <div className="flex items-start gap-4">
                  <div className="pt-0.5">
                    <MaterialDiagram type={callout.diagramType} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-[10px] font-medium tracking-[0.2em] text-[#8A8574] tabular-nums">
                        {callout.index}
                      </span>
                      <h3 className="text-sm font-medium text-[#3D342E]">
                        {callout.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#8A8574]">
                      {callout.detail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-medium tracking-[0.08em] text-[#3D342E]/80 tabular-nums">
                  {callout.metric}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Minimal Grid Line Guides schematic bar */}
        <div className="mt-8 border border-[#3D342E]/15 bg-[#FAF9F6]/45 p-4">
          <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.22em] text-[#8A8574] uppercase">
            <span>Minimal Grid Line Guides</span>
            <span className="tabular-nums">12 Columns · 8px Module</span>
          </div>

          <div
            aria-hidden="true"
            className="mt-3 grid h-8 grid-cols-12 border border-[#3D342E]/20"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="flex items-end justify-center border-r border-[#3D342E]/15 pb-1 text-[9px] text-[#8A8574] last:border-r-0 tabular-nums"
              >
                {i + 1}
              </div>
            ))}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.14em] text-[#8A8574] uppercase tabular-nums">
            <span>Outer Margin 56px</span>
            <span>Hairline Rule 1px</span>
            <span>A5 Postcard 148 × 210 mm</span>
          </div>
        </div>
      </div>
    </section>
  );
};
