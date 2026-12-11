import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * サーバー専用の Supabase クライアントを作る。
 * シークレットキーは RLS をバイパスするため、絶対にクライアント側へ渡さないこと。
 */
export function createServerSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error(
      "SUPABASE_URL または SUPABASE_SECRET_KEY が未設定です（.env.local / Vercel の環境変数を確認）",
    );
  }

  return createClient<Database>(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
