# 003: Docker/Docker Compose 構成（開発用）

- ステータス: [ ] 未着手
- タスクID: T-003
- 優先度: 高

## 目的
開発環境をDocker化し、環境差異を排除。READMEに記載の構成で起動可能にする。

## 受け入れ条件
- [ ] `Dockerfile` と `docker-compose.yml` により `docker compose up -d` で起動
- [ ] ホットリロード対応、ボリュームマウント設定
- [ ] 非rootユーザー実行、最小イメージ（alpine系）

## 成果物
- `Dockerfile`, `docker-compose.yml`
