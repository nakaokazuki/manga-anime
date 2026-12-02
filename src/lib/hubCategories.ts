import type { GuideListItem } from './guides';

export type HubCategoryCount = {
  tag: string;
  count: number;
};

/** ガイドの tags から分類一覧（件数付き・多い順） */
export function getHubCategories(items: GuideListItem[]): HubCategoryCount[] {
  const map = new Map<string, number>();
  for (const item of items) {
    for (const tag of item.tags) {
      const key = tag.trim();
      if (!key) continue;
      map.set(key, (map.get(key) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'ja'));
}

export function guideMatchesTag(item: GuideListItem, tag: string): boolean {
  return item.tags.includes(tag);
}