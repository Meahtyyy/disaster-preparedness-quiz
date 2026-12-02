# 防災学習クイズ

子どもから大人まで、クイズ形式で防災知識を学べる日本語・英語対応のWebアプリです。

このアプリは防災学習用です。実際の災害時には、自治体、気象庁、消防庁などが発表する最新情報と指示を必ず確認してください。

## 主な機能

- 地震・火災カテゴリの学習
- 四択クイズ
- 状況判断型クイズ
- 回答後の正誤・解説・出典表示
- 学習結果の表示
- 日本語・英語の切り替えと言語設定の保存
- スマートフォン・タブレット・PC向けレスポンシブUI

## 技術構成

- Vite
- React
- TypeScript
- React Router
- Tailwind CSS
- i18next / react-i18next
- Zod
- Vitest / React Testing Library
- Playwright / axe-core

バックエンドやデータベースは使用しません。問題データはリポジトリ内の静的JSONとして管理します。

## 必要環境

- Node.js 22 LTS
- npm

開発時のNode.jsは `v22.23.5` で確認しました。

## セットアップ

```bash
npm install
```

## 開発サーバー

```bash
npm run dev
```

Viteのbase設定により、開発時も `/disaster-preparedness-quiz/` 配下で動作します。

## ビルド

```bash
npm run build
```

本番用ファイルは `dist/` に出力されます。

## テスト

### lint / 型チェック / 単体テスト

```bash
npm run lint
npm test
npm run build
```

### E2Eテスト

初回のみブラウザをインストールします。

```bash
npx playwright install chromium
```

その後、本番ビルドを作成して実行します。

```bash
npm run build
npm run test:e2e
```

WSL環境で `libnspr4` などの共有ライブラリ不足が出る場合は、OS側の依存ライブラリを用意してください。

## コンテンツ管理

問題データは以下にあります。

```text
src/content/questions/earthquake.json
src/content/questions/fire.json
```

各問題には以下を持たせています。

- 問題ID
- カテゴリ
- 問題形式
- 日本語・英語の問題文
- 日本語・英語の選択肢
- 正解
- 日本語・英語の解説
- 出典名・URL・確認日

問題データはZodスキーマと単体テストで検証します。日英どちらかの文章が欠けているデータは使用できません。

## GitHub Pages

このアプリは静的SPAです。GitHub Pagesでは `dist/` の内容を公開します。ルーティングにはHashRouterを使っているため、GitHub Pages上でも追加のリライト設定なしで画面遷移できます。

公開URLのbaseパスは `/disaster-preparedness-quiz/` を想定しています。

## GitHub運用

- 作業は機能単位のブランチで行う
- Pull Requestで変更内容とテスト結果を確認する
- APIキー、パスワード、秘密鍵などをリポジトリに登録しない
