# 011: ダウンロード（個別/ZIP/自動DL、命名規則）

- ステータス: [ ] 未着手
- タスクID: T-011
- 優先度: 中

## 目的
生成完了時の自動一括ダウンロードと個別保存、ZIP化、命名規則を実装。

## 受け入れ条件
- [ ] ZIP一括（JSZip）、個別PNG保存、プレビュー
- [ ] 自動DLトリガー（40枚完了時）
- [ ] 命名: `LINE_Stamp_XX_感情名.png`

## 成果物
- `src/lib/download/*`, `src/components/features/download/*`
