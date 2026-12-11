"use server";

import { refresh } from "next/cache";
import { createEntry } from "@/lib/entries/repository";
import { validateEntryBody } from "@/lib/entries/validate";

export type CreateEntryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

// 注意：Server Action は URL を知っていれば誰でも POST で呼べる。
// 第5週で認証チェックをここに追加する。
export async function createEntryAction(
  _prev: CreateEntryState,
  formData: FormData,
): Promise<CreateEntryState> {
  const result = validateEntryBody(formData.get("body"));
  if (!result.ok) {
    return { status: "error", message: result.error };
  }

  try {
    await createEntry(result.body);
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "保存に失敗しました。時間をおいてもう一度試してください。",
    };
  }

  refresh();
  return { status: "success" };
}
