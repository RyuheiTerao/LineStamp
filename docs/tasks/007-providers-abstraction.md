# 007: 画像生成プロバイダ抽象化と環境変数

- ステータス: [ ] 未着手
- タスクID: T-007
- 優先度: 高

## 目的
OpenAI/Stability など複数プロバイダを切替可能にする抽象インターフェースと環境変数を整備。

## 受け入れ条件
- [ ] `IImageGenerator` インターフェースと `openai`, `stability` 実装の雛形
- [ ] タイムアウト/リトライ/レート制御の共通ユーティリティ
- [ ] `.env.local` と `NEXT_PUBLIC_*` の分離指針

## 成果物
- `src/lib/image-generation/*`, `src/types/image.ts`
