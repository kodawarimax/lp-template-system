import { defineConfig } from "tinacms";

export default defineConfig({
  branch:
    process.env.GITHUB_BRANCH ||
    process.env.VERCEL_GIT_COMMIT_REF ||
    process.env.HEAD ||
    "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  client: { skip: true },
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "page",
        label: "LP Pages",
        path: "content/pages",
        format: "json",
        ui: {
          router: ({ document }) => {
            if (document._sys.filename === "home") {
              return "/";
            }
            return `/${document._sys.filename}`;
          },
        },
        fields: [
          // ===== メタ =====
          {
            type: "string",
            name: "title",
            label: "ページタイトル",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "メタディスクリプション",
            ui: { component: "textarea" },
          },
          // ===== Hero セクション =====
          {
            type: "object",
            name: "hero",
            label: "Hero セクション",
            fields: [
              { type: "string", name: "headline", label: "メインキャッチコピー", required: true },
              { type: "string", name: "subheadline", label: "サブキャッチコピー", ui: { component: "textarea" } },
              { type: "image", name: "image", label: "ヒーロー画像" },
              { type: "string", name: "ctaText", label: "CTAボタン文言" },
              { type: "string", name: "ctaUrl", label: "CTAボタンリンク先" },
            ],
          },
          // ===== Pain Cards セクション =====
          {
            type: "object",
            name: "pain",
            label: "Pain（お悩み）セクション",
            fields: [
              { type: "string", name: "heading", label: "セクション見出し" },
              {
                type: "object",
                name: "cards",
                label: "お悩みカード（3枚）",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title || "カード" }) },
                fields: [
                  { type: "string", name: "title", label: "お悩みタイトル", required: true },
                  { type: "string", name: "body", label: "説明文", ui: { component: "textarea" } },
                  { type: "string", name: "icon", label: "絵文字アイコン" },
                ],
              },
            ],
          },
          // ===== Feature Steps セクション =====
          {
            type: "object",
            name: "features",
            label: "特徴・ステップセクション",
            fields: [
              { type: "string", name: "heading", label: "セクション見出し" },
              {
                type: "object",
                name: "steps",
                label: "ステップ（3つ）",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title || "ステップ" }) },
                fields: [
                  { type: "string", name: "number", label: "番号（例: 01）" },
                  { type: "string", name: "title", label: "タイトル", required: true },
                  { type: "string", name: "description", label: "説明", ui: { component: "textarea" } },
                  { type: "image", name: "image", label: "画像（任意）" },
                ],
              },
            ],
          },
          // ===== Proof セクション =====
          {
            type: "object",
            name: "proof",
            label: "実績・KPI セクション",
            fields: [
              { type: "string", name: "heading", label: "セクション見出し" },
              {
                type: "object",
                name: "kpis",
                label: "KPI数値",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.label || "KPI" }) },
                fields: [
                  { type: "string", name: "value", label: "数値（例: 98%）", required: true },
                  { type: "string", name: "label", label: "ラベル（例: 顧客満足度）", required: true },
                ],
              },
              {
                type: "object",
                name: "testimonials",
                label: "お客様の声",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.name || "お客様の声" }) },
                fields: [
                  { type: "string", name: "name", label: "お名前", required: true },
                  { type: "string", name: "role", label: "肩書き" },
                  { type: "string", name: "body", label: "コメント", ui: { component: "textarea" } },
                  { type: "image", name: "avatar", label: "顔写真" },
                ],
              },
            ],
          },
          // ===== Offer Plans セクション =====
          {
            type: "object",
            name: "offer",
            label: "プラン・料金セクション",
            fields: [
              { type: "string", name: "heading", label: "セクション見出し" },
              {
                type: "object",
                name: "plans",
                label: "プラン（2-3つ）",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.name || "プラン" }) },
                fields: [
                  { type: "string", name: "name", label: "プラン名", required: true },
                  { type: "string", name: "price", label: "価格（例: ¥50,000/月）", required: true },
                  { type: "string", name: "description", label: "プラン説明", ui: { component: "textarea" } },
                  {
                    type: "string",
                    name: "features",
                    label: "含まれる内容",
                    list: true,
                  },
                  { type: "boolean", name: "recommended", label: "おすすめプラン" },
                  { type: "string", name: "ctaText", label: "CTAボタン文言" },
                  { type: "string", name: "ctaUrl", label: "CTAボタンリンク先" },
                ],
              },
            ],
          },
          // ===== FAQ セクション =====
          {
            type: "object",
            name: "faq",
            label: "FAQ セクション",
            fields: [
              { type: "string", name: "heading", label: "セクション見出し" },
              {
                type: "object",
                name: "items",
                label: "Q&A",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.question || "Q&A" }) },
                fields: [
                  { type: "string", name: "question", label: "質問", required: true },
                  { type: "string", name: "answer", label: "回答", ui: { component: "textarea" }, required: true },
                ],
              },
            ],
          },
          // ===== CTA Form セクション =====
          {
            type: "object",
            name: "ctaForm",
            label: "CTA フォームセクション",
            fields: [
              { type: "string", name: "heading", label: "セクション見出し" },
              { type: "string", name: "subheading", label: "サブ見出し", ui: { component: "textarea" } },
              { type: "string", name: "buttonText", label: "送信ボタン文言" },
              { type: "string", name: "formAction", label: "フォーム送信先URL（Google Forms等）" },
              { type: "string", name: "privacyText", label: "個人情報保護文言" },
            ],
          },
        ],
      },
    ],
  },
});
