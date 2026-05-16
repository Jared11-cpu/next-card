"use client";

import { Award } from "lucide-react";
import type { RewardCard } from "@/lib/types";
import { useCodeXStore } from "@/store/useCodeXStore";

export function RewardCardView({ reward }: { reward: RewardCard }) {
  const setMode = useCodeXStore((state) => state.setMode);
  return (
    <article className="w-full max-w-md rounded-[2rem] border border-gold/40 bg-white/82 p-8 text-center shadow-card">
      <Award className="mx-auto h-12 w-12 text-gold" />
      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.28em] text-gold">reward</p>
      <h2 className="mt-3 text-3xl font-semibold text-ink">{reward.title}</h2>
      <p className="mt-3 text-sm leading-6 text-ink/65">{reward.summary}</p>
      <div className="mt-6 rounded-[1.3rem] bg-paper p-4">
        <p className="text-2xl font-semibold text-ink">{reward.actualMinutes} min</p>
        <p className="mt-1 text-sm text-ink/58">{reward.timePerformance}</p>
      </div>
      <button type="button" onClick={() => setMode("proof")} className="mt-6 w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white">
        查看 proof
      </button>
    </article>
  );
}
