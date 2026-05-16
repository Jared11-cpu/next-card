"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { MotionShell } from "@/components/MotionShell";
import { TopModeTabs } from "@/components/TopModeTabs";
import { InputComposer } from "@/components/input/InputComposer";
import { PlanModePanel } from "@/components/input/PlanModePanel";
import { TaskFlowOverview } from "@/components/flow/TaskFlowOverview";
import { DeckLibrary } from "@/components/deck/DeckLibrary";
import { SwipeTaskCard } from "@/components/deck/SwipeTaskCard";
import { RewardCardView } from "@/components/deck/RewardCard";
import { ProofDashboard } from "@/components/proof/ProofDashboard";
import { useCodeXStore } from "@/store/useCodeXStore";

export default function Home() {
  const mode = useCodeXStore((state) => state.mode);
  const activeDeckId = useCodeXStore((state) => state.deck.activeDeckId);
  const currentCardId = useCodeXStore((state) => state.deck.currentCardId);
  const rewardCards = useCodeXStore((state) => state.deck.rewardCards);
  const tickActiveCard = useCodeXStore((state) => state.tickActiveCard);

  useEffect(() => {
    const interval = window.setInterval(() => tickActiveCard(), 1000);
    return () => window.clearInterval(interval);
  }, [tickActiveCard]);

  const latestReward = rewardCards.at(-1);

  return (
    <main className="flex min-h-screen w-full flex-col">
      <TopModeTabs />
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
        {mode === "input" ? (
          <MotionShell key="input" className="grid gap-6 lg:grid-cols-[minmax(0,0.94fr)_minmax(360px,1.06fr)]">
            <InputComposer />
            <div className="space-y-5">
              <PlanModePanel />
              <TaskFlowOverview />
            </div>
          </MotionShell>
        ) : null}

        {mode === "deck" ? (
          <MotionShell key="deck" className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
            <DeckLibrary />
            <div className="flex min-h-[620px] items-center justify-center">
              {latestReward && !currentCardId ? (
                <RewardCardView reward={latestReward} />
              ) : activeDeckId && currentCardId ? (
                <SwipeTaskCard />
              ) : (
                <div className="max-w-md rounded-[2rem] border border-white/70 bg-white/70 p-8 text-center shadow-card">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-leaf">Deck</p>
                  <h1 className="mt-3 text-3xl font-semibold text-ink">Choose a card pack</h1>
                  <p className="mt-3 text-sm leading-6 text-ink/62">
                    Generated decks appear on the left. Open one to see a single decomposed action card with time UI.
                  </p>
                </div>
              )}
            </div>
          </MotionShell>
        ) : null}

        {mode === "proof" ? (
          <MotionShell key="proof">
            <ProofDashboard />
          </MotionShell>
        ) : null}
        </AnimatePresence>
      </section>
    </main>
  );
}
