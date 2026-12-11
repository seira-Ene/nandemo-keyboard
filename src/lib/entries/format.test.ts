import { describe, expect, it } from "vitest";
import { formatCreatedAt } from "./format";

describe("formatCreatedAt", () => {
  it("UTC の時刻を日本時間で表示する", () => {
    expect(formatCreatedAt("2026-12-11T06:30:00Z")).toBe("2026/12/11 15:30");
  });

  it("UTC 15:00 は日本時間の翌日 0:00 になる（日付またぎ）", () => {
    expect(formatCreatedAt("2026-12-11T15:00:00Z")).toBe("2026/12/12 00:00");
  });

  it("年末年始をまたぐ", () => {
    expect(formatCreatedAt("2026-12-31T15:00:00+00:00")).toBe(
      "2027/01/01 00:00",
    );
  });

  it("Supabase が返すマイクロ秒付きの形式も扱える", () => {
    expect(formatCreatedAt("2026-12-11T06:30:12.345678+00:00")).toBe(
      "2026/12/11 15:30",
    );
  });

  it("不正な文字列は空文字を返す", () => {
    expect(formatCreatedAt("not-a-date")).toBe("");
  });
});
