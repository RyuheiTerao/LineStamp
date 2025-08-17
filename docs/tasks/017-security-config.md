# 017: セキュリティ/ヘッダー/CSP/CORS 設定

- ステータス: [ ] 未着手
- タスクID: T-017
- 優先度: 中

## 目的
Next.js のセキュリティヘッダーとCSP、CORSを適切に設定し、安全なデフォルトを提供。

## 受け入れ条件
- [ ] `next.config.js` で主要ヘッダー付与（HSTS, X-Frame-Options など）
- [ ] CSP の導入（必要最小限の許可）
- [ ] API CORS 設定の検証

## 成果物
- `next.config.js`, `src/middleware.ts`
