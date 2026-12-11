import "server-only";

import { connection } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type Entry = Database["public"]["Tables"]["entries"]["Row"];

const LIST_LIMIT = 100;

/** 新しい順に記録を取得する（リクエストごとに最新を読む） */
export async function listEntries(): Promise<Entry[]> {
  await connection();
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("entries")
    .select("id, body, created_at")
    .order("created_at", { ascending: false })
    .limit(LIST_LIMIT);

  if (error) {
    throw new Error(`記録の取得に失敗しました: ${error.message}`);
  }
  return data;
}

/** 検証済みの本文を 1 件保存する */
export async function createEntry(body: string): Promise<void> {
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("entries").insert({ body });

  if (error) {
    throw new Error(`記録の保存に失敗しました: ${error.message}`);
  }
}
