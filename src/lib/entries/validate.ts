/** 1 件あたりの最大文字数（絵文字などはコードポイント単位で 1 文字と数える） */
export const MAX_ENTRY_LENGTH = 1000;

export type EntryBodyValidation =
  | { ok: true; body: string }
  | { ok: false; error: string };

/**
 * フォームから受け取った値を、保存可能な本文に変換する。
 * 前後の空白（全角スペース・改行を含む）を取り除き、空や長すぎる入力を弾く。
 */
export function validateEntryBody(raw: unknown): EntryBodyValidation {
  if (typeof raw !== "string") {
    return { ok: false, error: "入力が不正です" };
  }

  const body = raw.trim();

  if (body.length === 0) {
    return { ok: false, error: "テキストを入力してください" };
  }

  if ([...body].length > MAX_ENTRY_LENGTH) {
    return {
      ok: false,
      error: `${MAX_ENTRY_LENGTH}文字以内で入力してください`,
    };
  }

  return { ok: true, body };
}
