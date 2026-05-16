"use client";

import type { TaskCard, TaskDeck } from "@/lib/types";

export function DeckStatusBar({ deck, card }: { deck: TaskDeck; card: TaskCard }) {
  const progress = Math.round((deck.completedCards / Math.max(deck.totalCards, 1)) * 100);
  return (
    <aside className="w-full rounded-[1.25rem] border border-white/70 bg-white/82 p-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">{deck.coverTitle}</p>
          <p className="mt-1 font-semibold text-ink">{deck.completedCards} done / {deck.totalCards - deck.completedCards} left</p>
        </div>
        <div className="grid h-16 w-16 place-items-center rounded-full border-[6px] border-moss bg-white text-sm font-semibold text-ink">
          {progress}%
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-paper p-3">
          <p className="text-ink/45">time state</p>
          <p className="font-semibold text-ink">{card.urgencyStage}</p>
        </div>
        <div className="rounded-2xl bg-paper p-3">
          <p className="text-ink/45">elapsed</p>
          <p className="font-semibold text-ink">{Math.floor(card.elapsedSeconds / 60)}m {card.elapsedSeconds % 60}s</p>
        </div>
      </div>
    </aside>
  );
}
