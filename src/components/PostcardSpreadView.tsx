import React from 'react';
import { PostcardOneArt } from './PostcardOneArt';
import { PostcardTwoLiterary } from './PostcardTwoLiterary';

interface PostcardSpreadViewProps {
  gridGuidesVisible: boolean;
  onToggleGridGuides: () => void;
  onOpenFlatLay: () => void;
  onOpenInserts: () => void;
  onOpenBusinessCards: () => void;
  onOpenBlueprint: () => void;
}

export const PostcardSpreadView: React.FC<PostcardSpreadViewProps> = ({
  gridGuidesVisible,
  onToggleGridGuides,
  onOpenFlatLay,
  onOpenInserts,
  onOpenBusinessCards,
  onOpenBlueprint,
}) => {
  return (
    <section
      aria-label="Studio Néo 4x6 Editorial Postcards Side-by-Side"
      className="relative grid min-h-screen w-full grid-cols-1 lg:grid-cols-2"
    >
      <PostcardOneArt gridGuidesVisible={gridGuidesVisible} />
      <PostcardTwoLiterary
        gridGuidesVisible={gridGuidesVisible}
        onToggleGridGuides={onToggleGridGuides}
        onOpenFlatLay={onOpenFlatLay}
        onOpenInserts={onOpenInserts}
        onOpenBusinessCards={onOpenBusinessCards}
        onOpenBlueprint={onOpenBlueprint}
      />
    </section>
  );
};
