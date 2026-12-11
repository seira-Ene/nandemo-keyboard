# TypeSort

打つだけで自動仕分けされるクイックキャプチャ Web アプリ（ソフトウェア開発演習）。

## ローカルで動かす

```bash
npm install
cp .env.example .env.local   # 値を記入する
npm run dev                  # http://localhost:3000
```

## 初回セットアップ

### 1. Supabase

1. https://supabase.com でプロジェクトを作成（Free プラン、リージョンは Tokyo 推奨）。
2. ダッシュボードの **SQL Editor** で `supabase/migrations/20261211000000_create_entries.sql` の中身を実行する。
3. **Project Settings > API Keys** から次の値を `.env.local` に記入する。
   - `SUPABASE_URL`：Project URL
   - `SUPABASE_SECRET_KEY`：Secret key（`sb_secret_...`）。旧形式の `service_role` キーでも可。

### 2. GitHub と Vercel

1. GitHub にリポジトリを作成して push する。
2. https://vercel.com で GitHub リポジトリをインポートする（Hobby プラン）。
3. Vercel の **Settings > Environment Variables** に `SUPABASE_URL` と `SUPABASE_SECRET_KEY` を登録して再デプロイする。

以降は `main` ブランチへの push で自動的に本番へ配備される。

## 開発コマンド

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー |
| `npm run check` | 型チェック + lint + テスト |
| `npm test` | Vitest |
| `npm run build` | 本番ビルド |
| `npm run db:types` | DB 型定義の再生成 |
