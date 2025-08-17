# 004: 40感情プロンプトDBの定義

- ステータス: [ ] 未着手
- タスクID: T-004
- 優先度: 高

## 目的
READMEの全感情リストを `src/constants/emotions.ts` に型安全に格納し、UI/バッチ処理で参照可能にする。

## 受け入れ条件
- [ ] 型定義（`Emotion`, `EmotionPrompt`）と定数エクスポート
- [ ] 感情ID/表示名/デフォルトテキスト/プロンプト/優先度の項目を保持
- [ ] 単体テストで件数40とサンプル値を検証

## 成果物
- `src/constants/emotions.ts`, `tests/emotions.test.ts`
