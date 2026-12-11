import { unstable_rethrow } from "next/navigation";
import { formatCreatedAt } from "@/lib/entries/format";
import { listEntries, type Entry } from "@/lib/entries/repository";

export async function EntryList() {
  let entries: Entry[];
  try {
    entries = await listEntries();
  } catch (error) {
    // プリレンダー中断などの Next.js 内部エラーは握りつぶさずに投げ直す
    unstable_rethrow(error);
    console.error(error);
    return (
      <p role="alert" className="px-4 py-8 text-center text-sm text-red-600 dark:text-red-400">
        記録を読み込めませんでした。
      </p>
    );
  }

  if (entries.length === 0) {
    return (
      <p className="px-4 py-8 text-center text-sm text-zinc-500">
        まだ記録はありません。下の入力欄から書いてみましょう。
      </p>
    );
  }

  return (
    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {entries.map((entry) => (
        <li key={entry.id} className="px-4 py-3">
          <p className="whitespace-pre-wrap break-words">{entry.body}</p>
          <time
            dateTime={entry.created_at}
            className="mt-1 block text-xs text-zinc-500"
          >
            {formatCreatedAt(entry.created_at)}
          </time>
        </li>
      ))}
    </ul>
  );
}

export function EntryListSkeleton() {
  return (
    <p className="px-4 py-8 text-center text-sm text-zinc-500">読み込み中…</p>
  );
}
