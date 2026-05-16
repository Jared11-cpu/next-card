"use client";

import { Layers3 } from "lucide-react";
import { useCodeXStore } from "@/store/useCodeXStore";

export function DeckLibrary() {
  const decks = useCodeXStore((state) => state.deck.decks);
  const openDeck = useCodeXStore((state) => state.openDeck);
  const activeDeckId = useCodeXStore((state) => state.deck.activeDeckId);

  return (
    <aside className="rounded-[2rem] border border-white/70 bg-white/72 p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-leaf">deck</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">Card packs</h2>
        </div>
        <Layers3 className="h-6 w-6 text-ink/45" />
      </div>
      <div className="mt-5 space-y-3">
        {decks.length === 0 ? (
          <p className="rounded-[1.2rem] bg-paper p-4 text-sm leading-6 text-ink/60">Generate a plan in input to create your first card pack.</p>
        ) : null}
        {decks.map((deck) => (
          <button
            key={deck.id}
            type="button"
            onClick={() => openDeck(deck.id)}
            className={`relative w-full overflow-hidden rounded-[1.35rem] border p-4 text-left transition ${
              activeDeckId === deck.id ? "border-leaf bg-moss" : "border-ink/10 bg-paper hover:bg-white"
            }`}
          >
            <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-white text-xl font-semibold text-ink shadow-sm">{deck.coverIcon}</span>
            <span className="absolute -right-1 bottom-4 h-20 w-14 rotate-6 rounded-xl border border-ink/10 bg-white/70" />
            <span className="absolute right-4 bottom-4 h-20 w-14 rotate-[-4deg] rounded-xl border border-ink/10 bg-white" />
            <h3 className="max-w-44 font-semibold text-ink">{deck.coverTitle}</h3>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink/45">{deck.deckStatus}</p>
            <div className="mt-5 h-2 w-32 rounded-full bg-white">
              <div className="h-full rounded-full bg-leaf" style={{ width: `${(deck.completedCards / Math.max(deck.totalCards, 1)) * 100}%` }} />
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
