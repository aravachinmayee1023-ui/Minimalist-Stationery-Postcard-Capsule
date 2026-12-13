import React, { useState } from 'react';
import { COLOR_PALETTE, ColorSwatchSpec } from '../data/brandSystem';
import { formatRgbTriplet, getInkRecommendation } from '../utils/colorContrast';
import { PaperTextureLayer } from './PaperTextureLayer';

export const PaletteSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(COLOR_PALETTE[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSwatch =
    COLOR_PALETTE.find((s) => s.id === selectedId) ?? COLOR_PALETTE[0];
  const inkRec = getInkRecommendation(activeSwatch.hex);

  const handleSelectSwatch = async (swatch: ColorSwatchSpec) => {
    setSelectedId(swatch.id);
    setCopiedId(swatch.id);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(swatch.hex);
      }
    } catch {
      // Clipboard may be restricted in non-HTTPS or sandboxed frames; inline selection still succeeds.
    }
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === swatch.id ? null : prev));
    }, 1800);
  };

  return (
    <section
      aria-labelledby="palette-heading"
      className="relative z-20 border-b border-[#3D342E]/15 px-6 py-10 sm:px-10 sm:py-12 lg:px-14"
    >
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#8A8574] uppercase">
            02. Color Palette Swatches
          </p>
          <h2
            id="palette-heading"
            className="font-editorial mt-1.5 text-2xl font-normal tracking-[0.04em] text-[#3D342E] sm:text-[28px]"
          >
            Uncoated Mineral &amp; Cotton Tones
          </h2>
        </div>

        {/* Active swatch technical readout */}
        <div
          data-testid="active-swatch-readout"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8A8574] tabular-nums"
        >
          <span className="font-medium text-[#3D342E]">
            {activeSwatch.name} ({activeSwatch.hex})
          </span>
          <span aria-hidden="true">·</span>
          <span>RGB {formatRgbTriplet(activeSwatch.hex)}</span>
          <span aria-hidden="true">·</span>
          <span>
            Ink {inkRec.inkName} ({inkRec.ratio}:1)
          </span>
        </div>
      </div>

      {/* 6 Flat 2D textured color swatches */}
      <div className="grid grid-cols-2 border-t border-l border-[#3D342E]/15 md:grid-cols-3 lg:grid-cols-6">
        {COLOR_PALETTE.map((swatch) => {
          const isSelected = swatch.id === selectedId;
          const isCopied = swatch.id === copiedId;
          const labelColor =
            swatch.textOnSwatch === 'offwhite' ? 'text-[#FAF9F6]' : 'text-[#3D342E]';
          const mutedOnSwatch =
            swatch.textOnSwatch === 'offwhite'
              ? 'text-[#FAF9F6]/75'
              : 'text-[#3D342E]/65';

          return (
            <button
              key={swatch.id}
              type="button"
              onClick={() => handleSelectSwatch(swatch)}
              aria-label={`Copy ${swatch.name} ${swatch.hex}`}
              aria-pressed={isSelected}
              className={`group relative flex cursor-pointer flex-col border-r border-b border-[#3D342E]/15 text-left transition-colors duration-150 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3D342E] ${
                isSelected ? 'bg-[#FAF9F6]/65' : 'bg-[#FAF9F6]/25 hover:bg-[#FAF9F6]/50'
              }`}
            >
              {/* Color field with subtle cotton fiber texture */}
              <div
                className="relative flex h-36 w-full flex-col justify-between p-4 sm:h-40"
                style={{ backgroundColor: swatch.hex }}
              >
                <PaperTextureLayer
                  intensity="swatch"
                  idSuffix={`swatch-${swatch.id}`}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`text-[10px] font-medium tracking-[0.22em] tabular-nums ${mutedOnSwatch}`}
                  >
                    {swatch.index}
                  </span>
                  <span
                    className={`text-[10px] font-medium tracking-[0.18em] uppercase transition-opacity duration-150 ${labelColor} ${
                      isCopied
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-80 group-focus-visible:opacity-80'
                    }`}
                  >
                    {isCopied ? 'Copied' : 'Copy'}
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between">
                  <span
                    className={`text-[10px] tracking-[0.18em] uppercase ${mutedOnSwatch}`}
                  >
                    {swatch.pantoneRef}
                  </span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 ${
                        swatch.textOnSwatch === 'offwhite'
                          ? 'bg-[#FAF9F6]'
                          : 'bg-[#3D342E]'
                      }`}
                    />
                  )}
                </div>
              </div>

              {/* Clean typographic swatch caption */}
              <div className="flex flex-1 flex-col justify-between border-t border-[#3D342E]/10 px-4 py-3.5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium tracking-[0.04em] text-[#3D342E]">
                      {swatch.name}
                    </span>
                    <span className="text-[11px] font-medium tracking-[0.06em] text-[#3D342E]/85 tabular-nums">
                      {swatch.hex}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#8A8574]">
                    {swatch.role}
                  </p>
                </div>
                <p className="mt-3 text-[10px] tracking-[0.14em] text-[#8A8574]/90 uppercase tabular-nums">
                  CMYK {swatch.cmyk}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
