# 002: プロジェクト初期化（Next.js, TS, Tailwind, ESLint, Prettier, tsconfig）

- ステータス: [ ] 未着手
- タスクID: T-002
- 優先度: 最優先
- 期日目安: 着手当日完了

## 目的
Next.js 14+ (App Router) の雛形と型/Lint/フォーマットを整え、以降の実装基盤を統一する。

## 受け入れ条件
- [ ] `src/app/` 構成で起動し `npm run dev` が 3000 番で動作
- [ ] TypeScript 厳密モード、`@/*` パスエイリアス設定
- [ ] Tailwind 有効（基本コンポーネントで動作確認）
- [ ] ESLint + Prettier 実行可能、`npm run lint` が成功
- [ ] コミット時フォーマット（husky + lint-staged）

## 成果物
- `package.json`, `tsconfig.json`, `next.config.js`, `tailwind.config.js`, `.eslintrc.*`, `.prettierrc.*`
