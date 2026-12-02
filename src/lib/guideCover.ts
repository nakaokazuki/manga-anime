import type { GuideListItem } from './guides';

export const GUIDE_COVER_DEFAULT = '/guides/article-cover-default.svg';

export function guideCoverSrc(item: Pick<GuideListItem, 'cover'>): string {
  return item.cover?.trim() || GUIDE_COVER_DEFAULT;
}