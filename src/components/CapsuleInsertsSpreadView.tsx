import React from 'react';
import { CareInsertPiece } from './CareInsertPiece';
import { ThankYouNotePiece } from './ThankYouNotePiece';

interface CapsuleInsertsSpreadViewProps {
  gridGuidesVisible: boolean;
  onToggleGridGuides: () => void;
  onOpenFlatLay: () => void;
  onOpenBusinessCards: () => void;
  onOpenPostcards: () => void;
  onOpenBlueprint: () => void;
}

export const CapsuleInsertsSpreadView: React.FC<
  CapsuleInsertsSpreadViewProps
> = ({
  gridGuidesVisible,
  onToggleGridGuides,
  onOpenFlatLay,
  onOpenBusinessCards,
  onOpenPostcards,
  onOpenBlueprint,
}) => {
  return (
    <section
      aria-label="Studio Néo Capsule Pieces 5 and 6 — Thank-You Note and Care Insert"
      className="relative grid min-h-screen w-full grid-cols-1 lg:grid-cols-2"
    >
      <ThankYouNotePiece gridGuidesVisible={gridGuidesVisible} />
      <CareInsertPiece
        gridGuidesVisible={gridGuidesVisible}
        onToggleGridGuides={onToggleGridGuides}
        onOpenFlatLay={onOpenFlatLay}
        onOpenBusinessCards={onOpenBusinessCards}
        onOpenPostcards={onOpenPostcards}
        onOpenBlueprint={onOpenBlueprint}
      />
    </section>
  );
};
