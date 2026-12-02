# 生成AI困りごと辞典（Astro）

Game8 風レイアウトの **生成AIトラブルシューティング** サンプルサイトです。困りごとガイド10本＋TOP を同梱しています。

## すぐ試す

```bash
npm install
npm run dev
```

http://localhost:4321

## 差し替え箇所

| 目的 | ファイル |
|------|-----------|
| サイト名・タイトル | `src/lib/constants.ts` |
| TOP 1行 | `content/games/blaze-crown/_meta.yaml` → `hubLead` |
| ロゴ | `public/games/blaze-crown/logo.svg` |
| 本番ドメイン | `astro.config.mjs` の `site` |
| robots サイトマップ | `public/robots.txt` |

## コンテンツを足す

- 攻略: `content/games/blaze-crown/guides/スラッグ.mdx`
- キャラ一覧: `content/games/blaze-crown/data/characters.yaml`
- キャラ詳細: `data/character-wiki.json`
- お知らせ: `latest-news.yaml`

詳細: [docs/FOLDER_STRUCTURE.md](./docs/FOLDER_STRUCTURE.md)

## 任意機能

- **コメント**: `.env.example` → Supabase + `functions/api/guide-notes.ts`
- **本番 API 確認**: `npm run build` のあと `npx wrangler pages dev dist`

## ビルド

```bash
npm run build
npm run preview
```
