import React from 'react';

interface GridGuidesOverlayProps {
  visible: boolean;
}

export const GridGuidesOverlay: React.FC<GridGuidesOverlayProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="grid-guides-overlay"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {/* Vertical 12-column architectural hairline guides */}
      <div className="mx-auto grid h-full w-full grid-cols-4 gap-0 px-6 sm:grid-cols-6 sm:px-10 lg:grid-cols-12 lg:px-14">
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className="h-full border-r border-[#3D342E]/[0.045] first:border-l"
          />
        ))}
      </div>

      {/* Outer edge registration crosshairs */}
      <div className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#8A8574]/55" />
      <div className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#8A8574]/55" />
      <div className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#8A8574]/55" />
      <div className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-[#8A8574]/55" />
    </div>
  );
};
