# フォルダ構成（雛形）

```text
├── content/
│   ├── site/              # about・privacy（MDX）
│   ├── drafts/guides/     # 下書き（任意）
│   └── games/{slug}/
│       ├── _meta.yaml     # 説明・hubLead
│       ├── latest-news.yaml
│       ├── guides/        # 攻略記事 MDX
│       └── data/
│           ├── characters.yaml
│           ├── character-wiki.json
│           └── recruit-templates.yaml
├── public/games/{slug}/   # logo.svg など
├── src/                   # レイアウト・ページ・コンポーネント
├── functions/api/         # コメント API（任意・本番は Wrangler）
└── docs/
```

ゲーム slug の初期値は `blaze-crown`（`src/lib/constants.ts` の `DEFAULT_GAME`）。別名にする場合は `content/games/` と `public/games/` をリネームし定数を合わせる。