# 技術スタック

| 層 | 採用 |
|----|------|
| フロント | Astro 7（SSG）+ MDX + Tailwind 4 |
| 検索 | Pagefind（ビルド後インデックス） |
| コメント（任意） | Supabase + Cloudflare Pages Functions（`functions/api/guide-notes.ts`） |
| ホスティング想定 | Cloudflare Pages（静的 `dist`） |

ローカル開発: `npm run dev` → http://localhost:4321