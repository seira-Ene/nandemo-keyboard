import { describe, expect, it } from "vitest";
import { MAX_ENTRY_LENGTH, validateEntryBody } from "./validate";

describe("validateEntryBody", () => {
  it("通常のテキストはそのまま通る", () => {
    expect(validateEntryBody("あとで調べる：Supabase RLS")).toEqual({
      ok: true,
      body: "あとで調べる：Supabase RLS",
    });
  });

  it("前後の半角・全角スペースと改行を取り除く", () => {
    expect(validateEntryBody(" 　明日15時 歯医者\n　 ")).toEqual({
      ok: true,
      body: "明日15時 歯医者",
    });
  });

  it("文中の空白は保持する", () => {
    expect(validateEntryBody("今度ね  カラオケ")).toEqual({
      ok: true,
      body: "今度ね  カラオケ",
    });
  });

  it.each(["", "   ", "　　", "\n\t"])(
    "空・空白のみ（%j）はエラー",
    (input) => {
      expect(validateEntryBody(input)).toEqual({
        ok: false,
        error: "テキストを入力してください",
      });
    },
  );

  it.each([null, undefined, 123, {}])("文字列以外（%j）はエラー", (input) => {
    expect(validateEntryBody(input)).toEqual({
      ok: false,
      error: "入力が不正です",
    });
  });

  it("上限ちょうどの文字数は通る", () => {
    const input = "あ".repeat(MAX_ENTRY_LENGTH);
    expect(validateEntryBody(input)).toEqual({ ok: true, body: input });
  });

  it("上限を 1 文字でも超えるとエラー", () => {
    const result = validateEntryBody("あ".repeat(MAX_ENTRY_LENGTH + 1));
    expect(result.ok).toBe(false);
  });

  it("絵文字はコードポイント単位で数える（サロゲートペアで 2 文字扱いしない）", () => {
    const input = "😀".repeat(MAX_ENTRY_LENGTH);
    expect(validateEntryBody(input)).toEqual({ ok: true, body: input });
  });

  it("FormData に File が入ってきた場合もエラー", () => {
    const file = new File(["x"], "x.txt");
    expect(validateEntryBody(file).ok).toBe(false);
  });
});
