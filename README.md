# 日本生殖免疫学会 公式ウェブサイト

Next.js (Page Router) で構築された日本生殖免疫学会の公式ウェブサイトです。

## 技術スタック

- **フレームワーク**: Next.js (Page Router)
- **言語**: JavaScript (.js)
- **スタイリング**: CSS Modules
- **バックエンド**: Firebase
- **デプロイ**: Vercel推奨

## 主な機能

- 🌐 日本語/英語の切り替え機能
- 📱 レスポンシブデザイン（SPではハンバーガーメニュー）
- 🎨 指定色使用（#7bd3f7, #ffffff, #0099FF）
- ⬜ 角張ったデザイン（丸角不使用、シャドウ不使用）
- 🎬 TopView用90vh領域確保（WebGL/Three.js用）

## プロジェクト構造

```
jsir_website/
├── pages/              # ページコンポーネント
│   ├── _app.js        # アプリケーションラッパー
│   ├── index.js       # ホームページ
│   ├── greeting.js    # 理事長からのご挨拶
│   ├── conference.js  # 学術集会
│   ├── awards.js      # 表彰実績
│   ├── facilities.js  # 不育症施設
│   ├── embryologist.js # 胚培養士の皆様へ
│   ├── related.js     # 関連学会
│   ├── officers.js    # 役員紹介
│   └── news.js        # お知らせ
├── components/        # 再利用可能なコンポーネント
│   ├── Layout.js      # レイアウトコンポーネント
│   ├── Header.js      # ヘッダー
│   ├── Footer.js      # フッター
│   └── TopView.js     # トップビュー（90vh）
├── styles/            # スタイルシート
│   ├── globals.css
│   ├── Header.module.css
│   ├── Footer.module.css
│   ├── TopView.module.css
│   ├── Home.module.css
│   └── Page.module.css
└── lib/               # ユーティリティ
    ├── firebase.js    # Firebase設定
    ├── LanguageContext.js # 言語コンテキスト
    └── translations.js    # 翻訳データ
```

## セットアップ

### 必要な環境

- Node.js 18.x 以上
- npm または yarn

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

開発サーバーが起動したら、ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 使用コマンド

```bash
# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# 本番サーバー起動
npm start
```

## デザイン仕様

### カラーパレット

- 水色: `#7bd3f7`
- 白色: `#ffffff`
- 青色: `#0099FF`

### デザイン原則

- シャドウを使用しない
- 丸角を使用せず、角を使用する
- レスポンシブデザイン
- モバイルではハンバーガーメニュー

## 今後の実装予定

### TopView (WebGL/Three.js)

現在、TopViewコンポーネントは90vhの領域を確保していますが、プレースホルダー表示のみです。
WebGL/Three.jsを使用した実装が必要です。

実装手順:
1. three.jsのインストール: `npm install three`
2. [components/TopView.js](components/TopView.js) を更新
3. 3Dグラフィックスの実装

### 多言語対応の拡張

現在は基本的なナビゲーションのみ対応しています。
各ページのコンテンツも英語対応する場合は、[lib/translations.js](lib/translations.js) に翻訳を追加してください。

## Firebase設定

Firebase設定は [lib/firebase.js](lib/firebase.js) に記載されています。
本番環境では環境変数の使用を推奨します。

## ライセンス

日本生殖免疫学会

## お問い合わせ

〒606-8305 京都市左京区吉田河原町14
TEL：075-771-1373
FAX：075-771-1510
