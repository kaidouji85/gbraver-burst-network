# オフラインバックエンドサーバー

本リポジトリはオフライン用のバックエンドサーバーです。
モノリシックなサーバーで、ローカルネットワーク内で動作する前提です。

## 使い方

```bash
# .envに各種設定を記載
cp .env.template .env

npm ci

# デフォルトなら http://localhost:3000 で起動
npm start
```

`npm start` では型チェックを行いません。型チェックは `npm run type-check` で実行してください。
