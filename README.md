# ルーレットアプリ 🎰

URLのクエリパラメータで選択肢を設定できるシンプルなルーレットWebアプリです。

## 使い方

URLに `?options=選択肢1,選択肢2,選択肢3` のようにクエリパラメータを追加することで、ルーレットの選択肢を設定できます。

### 例

```
https://your-app.vercel.app/?options=ラーメン,カレー,寿司,うどん,ピザ
```

## 機能

- 🎨 美しいグラデーションとカラフルなルーレットホイール
- 🔄 滑らかなスピンアニメーション
- 📱 レスポンシブデザイン
- 🔗 URLで選択肢を共有可能

## 開発

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# ビルド
npm run build

# 本番サーバーの起動
npm start
```

## Vercelへのデプロイ

1. GitHubにリポジトリをプッシュ
2. [Vercel](https://vercel.com)にアクセスしてログイン
3. 「New Project」をクリック
4. GitHubリポジトリをインポート
5. デプロイ完了！

または、Vercel CLIを使用:

```bash
npm i -g vercel
vercel
```

## 技術スタック

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) 4
- [TypeScript](https://www.typescriptlang.org/)

## ライセンス

MIT
