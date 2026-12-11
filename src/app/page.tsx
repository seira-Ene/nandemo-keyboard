import { Suspense } from "react";
import { EntryForm } from "@/components/EntryForm";
import { EntryList, EntryListSkeleton } from "@/components/EntryList";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-background/90 px-4 py-3 backdrop-blur dark:border-zinc-800">
        <h1 className="text-lg font-bold">TypeSort</h1>
      </header>

      <main className="flex-1 pb-28">
        <Suspense fallback={<EntryListSkeleton />}>
          <EntryList />
        </Suspense>
      </main>

      <footer className="fixed inset-x-0 bottom-0 border-t border-zinc-200 bg-background/95 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur dark:border-zinc-800">
        <div className="mx-auto w-full max-w-xl px-3">
          <EntryForm />
        </div>
      </footer>
    </div>
  );
}
