"use client";

import { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { Flame, Snowflake } from "lucide-react";
import { CardTimeUI } from "@/components/deck/CardTimeUI";
import { DeckStatusBar } from "@/components/deck/DeckStatusBar";
import { FreezePrompt } from "@/components/deck/FreezePrompt";
import { useCodeXStore } from "@/store/useCodeXStore";

export function SwipeTaskCard() {
  const deckState = useCodeXStore((state) => state.deck);
  const statusBarVisible = useCodeXStore((state) => state.statusBarVisible);
  const freezePromptVisible = useCodeXStore((state) => state.freezePromptVisible);
  const sparksVisible = useCodeXStore((state) => state.sparksVisible);
  const completeCurrentCard = useCodeXStore((state) => state.completeCurrentCard);
  const revealStatusBar = useCodeXStore((state) => state.revealStatusBar);
  const triggerFreezePrompt = useCodeXStore((state) => state.triggerFreezePrompt);
  const continueCurrentCard = useCodeXStore((state) => state.continueCurrentCard);
  const freezeCurrentCard = useCodeXStore((state) => state.freezeCurrentCard);
  const startTiming = useCodeXStore((state) => state.startTiming);
  const enterBurning = useCodeXStore((state) => state.enterBurning);
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const deck = useMemo(() => deckState.decks.find((item) => item.id === deckState.activeDeckId), [deckState.activeDeckId, deckState.decks]);
  const card = useMemo(() => deck?.cards.find((item) => item.id === deckState.currentCardId), [deck, deckState.currentCardId]);

  if (!deck || !card) return null;

  const sequence = deck.cards.findIndex((item) => item.id === card.id) + 1;
  const cardTone = card.damageEffect === "freeze" ? "freeze-edge" : card.damageEffect === "burn" ? "burn-edge" : "shadow-card";

  const handleClick = () => {
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => {
      if (clickCount.current === 2) startTiming();
      if (clickCount.current >= 3) enterBurning();
      clickCount.current = 0;
    }, 260);
  };

  return (
    <div className="relative flex w-full max-w-xl flex-col items-center gap-4">
      <motion.article
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        whileDrag={{ scale: 0.98 }}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 110) completeCurrentCard();
          if (info.offset.y > 90 && !statusBarVisible) revealStatusBar();
          if (info.offset.y > 170) triggerFreezePrompt();
        }}
        onClick={handleClick}
        className={`relative min-h-[560px] w-full cursor-grab overflow-hidden rounded-[2rem] border border-white/80 bg-white/88 p-6 backdrop-blur ${cardTone}`}
      >
        <div className="pointer-events-none absolute inset-x-8 top-3 h-1.5 rounded-full bg-gradient-to-r from-sky via-moss to-ember opacity-70" />
        {sparksVisible ? (
          <div className="pointer-events-none absolute right-12 top-20">
            {Array.from({ length: 9 }).map((_, index) => (
              <span
                key={index}
                className="spark absolute h-1.5 w-1.5 rounded-full bg-ember"
                style={{ left: `${index * 8}px`, animationDelay: `${index * 35}ms` }}
              />
            ))}
          </div>
        ) : null}
        {card.urgencyStage === "burning" ? <Flame className="absolute right-7 top-7 h-7 w-7 text-ember" /> : null}
        {card.damageEffect === "freeze" ? <Snowflake className="absolute right-7 top-7 h-7 w-7 text-leaf" /> : null}

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink/45">{deck.coverTitle}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-ink">{card.title}</h1>
          </div>
          <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink/56">{sequence} / {deck.totalCards}</span>
        </div>

        <p className="mt-6 text-xl leading-8 text-ink/76">{card.action}</p>
        <div className="mt-7">
          <CardTimeUI card={card} />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[1.25rem] bg-paper p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-ink/40">advances</p>
            <p className="mt-2 font-semibold text-ink">{card.flowNodeId.replace("node-", "")}</p>
          </div>
          <div className="rounded-[1.25rem] bg-paper p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-ink/40">card back</p>
            <p className="mt-2 text-sm leading-5 text-ink/66">{card.cardBackNote}</p>
          </div>
        </div>

        <p className="mt-7 rounded-[1.25rem] bg-moss/60 p-4 text-sm leading-6 text-ink/70">{card.encouragement}</p>
        <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-ink/38">
          <span>← complete</span>
          <span>↓ status / freeze</span>
          <span>complete →</span>
        </div>
        {freezePromptVisible ? <FreezePrompt onContinue={continueCurrentCard} onFreeze={freezeCurrentCard} /> : null}
      </motion.article>

      {statusBarVisible ? <DeckStatusBar deck={deck} card={card} /> : null}
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={startTiming} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm">双击火星</button>
        <button type="button" onClick={enterBurning} className="rounded-full bg-ember px-4 py-2 text-sm font-semibold text-white shadow-sm">三击燃烧</button>
        <button type="button" onClick={triggerFreezePrompt} className="rounded-full bg-ice px-4 py-2 text-sm font-semibold text-ink shadow-sm">下滑冻结</button>
      </div>
    </div>
  );
}
