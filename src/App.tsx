import { useState } from 'react';
import { BottomGuidelinesSection } from './components/BottomGuidelinesSection';
import { BusinessCardSpreadView } from './components/BusinessCardSpreadView';
import { CapsuleInsertsSpreadView } from './components/CapsuleInsertsSpreadView';
import {
  CapsulePlateTarget,
  FlatLayShowcaseView,
} from './components/FlatLayShowcaseView';
import { GridGuidesOverlay } from './components/GridGuidesOverlay';
import { PaletteSection } from './components/PaletteSection';
import { PaperTextureLayer } from './components/PaperTextureLayer';
import { PostcardSpreadView } from './components/PostcardSpreadView';
import { TopIdentitySection } from './components/TopIdentitySection';

export default function App() {
  const [activePlate, setActivePlate] = useState<CapsulePlateTarget>('flatlay');
  const [gridGuidesVisible, setGridGuidesVisible] = useState(true);

  if (activePlate === 'flatlay') {
    return (
      <main
        data-plate="flatlay"
        className="relative min-h-screen w-full overflow-x-hidden bg-[#E5DDD0] text-[#3D342E]"
      >
        <FlatLayShowcaseView onSelectPlate={setActivePlate} />
      </main>
    );
  }

  if (activePlate === 'inserts') {
    return (
      <main
        data-plate="inserts"
        data-grid-guides={gridGuidesVisible ? 'visible' : 'hidden'}
        className="relative min-h-screen w-full overflow-x-hidden bg-[#F6F3EB] text-[#3D342E]"
      >
        <CapsuleInsertsSpreadView
          gridGuidesVisible={gridGuidesVisible}
          onToggleGridGuides={() => setGridGuidesVisible((prev) => !prev)}
          onOpenFlatLay={() => setActivePlate('flatlay')}
          onOpenBusinessCards={() => setActivePlate('business-cards')}
          onOpenPostcards={() => setActivePlate('postcards')}
          onOpenBlueprint={() => setActivePlate('blueprint')}
        />
      </main>
    );
  }

  if (activePlate === 'business-cards') {
    return (
      <main
        data-plate="business-cards"
        data-grid-guides={gridGuidesVisible ? 'visible' : 'hidden'}
        className="relative min-h-screen w-full overflow-x-hidden bg-[#F6F3EB] text-[#3D342E]"
      >
        <BusinessCardSpreadView
          gridGuidesVisible={gridGuidesVisible}
          onToggleGridGuides={() => setGridGuidesVisible((prev) => !prev)}
          onOpenFlatLay={() => setActivePlate('flatlay')}
          onOpenInserts={() => setActivePlate('inserts')}
          onOpenPostcards={() => setActivePlate('postcards')}
          onOpenBlueprint={() => setActivePlate('blueprint')}
        />
      </main>
    );
  }

  if (activePlate === 'postcards') {
    return (
      <main
        data-plate="postcards"
        data-grid-guides={gridGuidesVisible ? 'visible' : 'hidden'}
        className="relative min-h-screen w-full overflow-x-hidden bg-[#F6F3EB] text-[#3D342E]"
      >
        <PostcardSpreadView
          gridGuidesVisible={gridGuidesVisible}
          onToggleGridGuides={() => setGridGuidesVisible((prev) => !prev)}
          onOpenFlatLay={() => setActivePlate('flatlay')}
          onOpenInserts={() => setActivePlate('inserts')}
          onOpenBusinessCards={() => setActivePlate('business-cards')}
          onOpenBlueprint={() => setActivePlate('blueprint')}
        />
      </main>
    );
  }

  return (
    <main
      data-plate="blueprint"
      data-grid-guides={gridGuidesVisible ? 'visible' : 'hidden'}
      className="cotton-fiber-surface relative min-h-screen w-full overflow-x-hidden bg-[#F6F3EB] text-[#3D342E]"
    >
      {/* Full-bleed flat 2D cotton paper grain & subtle fiber texture */}
      <PaperTextureLayer intensity="subtle" idSuffix="canvas" />

      {/* Full-bleed orthographic grid line guides */}
      <GridGuidesOverlay visible={gridGuidesVisible} />

      {/* Single orthographic front-facing blueprint layout filling 100% of canvas edge-to-edge */}
      <div className="relative z-20 flex min-h-screen w-full flex-col justify-between">
        <TopIdentitySection
          gridGuidesVisible={gridGuidesVisible}
          onToggleGridGuides={() => setGridGuidesVisible((prev) => !prev)}
          onOpenFlatLay={() => setActivePlate('flatlay')}
          onOpenInserts={() => setActivePlate('inserts')}
          onOpenBusinessCards={() => setActivePlate('business-cards')}
          onOpenPostcards={() => setActivePlate('postcards')}
        />

        <PaletteSection />

        <BottomGuidelinesSection />

        {/* Quiet archival colophon hairline footer */}
        <footer className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[#3D342E]/15 px-6 py-3.5 text-[10px] font-medium tracking-[0.22em] text-[#8A8574] uppercase sm:px-10 lg:px-14">
          <span>STUDIO NÉO · ATELIER DE PAPIER</span>
          <span>CAPSULE 01 · FLAT 2D ORTHOGRAPHIC BRAND BLUEPRINT</span>
        </footer>
      </div>
    </main>
  );
}
