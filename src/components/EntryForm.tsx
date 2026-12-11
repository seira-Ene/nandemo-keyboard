"use client";

import { useActionState, useRef, useState } from "react";
import { createEntryAction, type CreateEntryState } from "@/app/actions";
import { MAX_ENTRY_LENGTH } from "@/lib/entries/validate";

const initialState: CreateEntryState = { status: "idle" };

export function EntryForm() {
  // 入力値は state で持つ（失敗時に入力が消えないように。第3週の専用キーボードもこの state を操作する）
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const [state, formAction, pending] = useActionState(
    async (prev: CreateEntryState, formData: FormData) => {
      const next = await createEntryAction(prev, formData);
      if (next.status === "success") {
        setText("");
        inputRef.current?.focus();
      }
      return next;
    },
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-1">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          name="body"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={MAX_ENTRY_LENGTH}
          placeholder="思いついたことを入力"
          aria-label="記録するテキスト"
          autoComplete="off"
          enterKeyHint="send"
          className="min-w-0 flex-1 rounded-full border border-zinc-300 bg-white px-4 py-3 text-base outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-zinc-100"
        />
        <button
          type="submit"
          disabled={pending || text.trim().length === 0}
          className="shrink-0 rounded-full bg-zinc-900 px-5 py-3 text-base font-medium text-white disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {pending ? "保存中…" : "送信"}
        </button>
      </div>
      {state.status === "error" && (
        <p role="alert" className="px-4 text-sm text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}
    </form>
  );
}
