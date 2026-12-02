export type BetaDeckFormationRows = (string | null)[][];

export type CharacterDeckRecommendation = {
  formation: BetaDeckFormationRows;
  guideSlug?: string;
  guideLead?: string;
  guideLinkLabel?: string;
};

export const CHARACTER_DECK_GUIDE_LEAD = '';

export function getCharacterDeckRecommendations(_slug: string): CharacterDeckRecommendation[] {
  return [];
}

export function getDeckGuideLinkLabel(deck: CharacterDeckRecommendation): string {
  return deck.guideLinkLabel ?? '関連攻略記事';
}