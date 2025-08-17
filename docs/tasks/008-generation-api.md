# 008: 画像生成API Route（リトライ/タイムアウト/レート制御）

- ステータス: [ ] 未着手
- タスクID: T-008
- 優先度: 高

## 目的
Next.js API Routesで生成エンドポイントを実装し、堅牢な失敗耐性を提供。

## 受け入れ条件
- [ ] `POST /api/generate`（プロンプト群・サイズ・枚数を受領）
- [ ] リトライ（最大3回）、指数バックオフ、タイムアウト
- [ ] レート制御（トークンバケット等の簡易実装）

## 成果物
- `src/app/api/generate/route.ts`, `src/lib/server/middleware/*`
