-- 第1週：入力テキストを保存する最小テーブル
create table public.entries (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index entries_created_at_idx on public.entries (created_at desc);

-- RLS は作成時点で有効化する。ポリシーは付けないため、
-- 公開キー（anon / publishable）からは一切読み書きできない。
-- アプリはサーバー側（Server Action / Server Component）から
-- シークレットキーでのみアクセスする。第5週で認証と本人用ポリシーを追加する。
alter table public.entries enable row level security;
