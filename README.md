# LP Template System

Next.js 16 + TinaCMS + Tailwind CSS による LP 量産テンプレート。ページ上でクリック編集できる視覚エディタ（TinaCMS）付き。コンテンツは JSON ファイルで git 管理され、10 本以上の LP をスケール運用できる構成。

---

## クイックスタート

```bash
# 依存インストール
npm install

# 開発サーバー起動（Next.js + TinaCMS 同時起動）
npm run dev
```

- LP プレビュー: http://localhost:3000
- TinaCMS 管理画面: http://localhost:4001/admin

---

## LP コンテンツの編集方法

### 方法 A — TinaCMS ビジュアルエディタ（推奨）

1. `npm run dev` を起動
2. http://localhost:4001/admin を開く
3. 「LP Pages」→「home」を選択
4. 各セクションをクリックして編集 → 保存すると `content/pages/home.json` が更新される

### 方法 B — JSON 直接編集

`content/pages/home.json` を直接編集する。

---

## TinaCMS 管理画面のビルド

`npm run dev` は TinaCMS Dev Server を内包するため管理画面は自動起動します。  
本番用に静的ビルドする場合:

```bash
npm run tina:build
# → public/admin/ に管理画面が出力される
```

---

## スキーマ（7 ブロック）

| ブロック | 説明 | 主な編集項目 |
|----------|------|-------------|
| `hero` | ファーストビュー | キャッチコピー・サブコピー・CTA ボタン |
| `pain` | お悩みカード（3 枚） | アイコン・タイトル・説明文 |
| `features` | ステップ説明（3 つ） | 番号・タイトル・説明 |
| `proof` | 実績・KPI・お客様の声 | 数値・ラベル・証言テキスト |
| `offer` | 料金プラン（2〜3 つ） | プラン名・価格・含まれる内容 |
| `faq` | よくある質問 | 質問・回答（複数追加可） |
| `ctaForm` | 最終 CTA フォーム | 見出し・ボタン文言・送信先 URL |

---

## 新規 LP の追加方法（P2 以降）

1. `content/pages/home.json` をコピーして `content/pages/<client-slug>.json` として保存
2. TinaCMS admin から「LP Pages」→「New Document」でも作成可能
3. URL は自動的に `/<client-slug>` になる（`tina/config.ts` の `router` 設定）

---

## P2 引き継ぎメモ

### Tina Cloud 認証セットアップ
本番環境では TinaCMS のコンテンツを GitHub に保存するために Tina Cloud 認証が必要。

1. https://app.tina.io でプロジェクト作成
2. `clientId` と `token` を取得
3. `.env.local` に設定:
   ```
   NEXT_PUBLIC_TINA_CLIENT_ID=your-client-id
   TINA_TOKEN=your-token
   ```
4. `tina/config.ts` の `client: { skip: true }` を削除

### Cloudflare Pages デプロイ
```bash
# ビルドコマンド
npm run tina:build && npm run build

# 出力ディレクトリ
.next

# 環境変数（Cloudflare Pages ダッシュボードで設定）
NEXT_PUBLIC_TINA_CLIENT_ID=...
TINA_TOKEN=...
GITHUB_BRANCH=main
```

### monorepo 化（P3 以降）
複数クライアント LP を管理する場合:
```
packages/lp-template/   ← このリポジトリが基盤
apps/client-a/          ← クライアント A LP
apps/client-b/          ← クライアント B LP
```

---

## 技術スタック

- **Next.js** 16.2.6 (App Router)
- **TinaCMS** 3.8.1
- **Tailwind CSS** v4
- **TypeScript** 5
- **Node.js** 22+
