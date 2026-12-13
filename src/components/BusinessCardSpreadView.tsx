import React from 'react';
import { BusinessCardBack } from './BusinessCardBack';
import { BusinessCardFront } from './BusinessCardFront';

interface BusinessCardSpreadViewProps {
  gridGuidesVisible: boolean;
  onToggleGridGuides: () => void;
  onOpenFlatLay: () => void;
  onOpenInserts: () => void;
  onOpenPostcards: () => void;
  onOpenBlueprint: () => void;
}

export const BusinessCardSpreadView: React.FC<BusinessCardSpreadViewProps> = ({
  gridGuidesVisible,
  onToggleGridGuides,
  onOpenFlatLay,
  onOpenInserts,
  onOpenPostcards,
  onOpenBlueprint,
}) => {
  return (
    <section
      aria-label="Studio Néo 3.5x2 Business Cards Front and Back"
      className="relative grid min-h-screen w-full grid-cols-1 lg:grid-cols-2"
    >
      <BusinessCardFront gridGuidesVisible={gridGuidesVisible} />
      <BusinessCardBack
        gridGuidesVisible={gridGuidesVisible}
        onToggleGridGuides={onToggleGridGuides}
        onOpenFlatLay={onOpenFlatLay}
        onOpenInserts={onOpenInserts}
        onOpenPostcards={onOpenPostcards}
        onOpenBlueprint={onOpenBlueprint}
      />
    </section>
  );
};
