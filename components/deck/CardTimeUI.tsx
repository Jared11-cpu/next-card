"use client";

import { Flame, Snowflake, Timer } from "lucide-react";
import type { TaskCard } from "@/lib/types";

function formatSeconds(seconds: number | null) {
  if (seconds === null) return "open window";
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60).toString().padStart(2, "0");
  const rest = (safe % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

export function CardTimeUI({ card }: { card: TaskCard }) {
  const hot = card.urgencyStage === "burning" || card.urgencyStage === "hot";
  const frozen = card.damageEffect === "freeze";
  const Icon = frozen ? Snowflake : hot ? Flame : Timer;
  const progress = card.remainingSeconds === null ? card.damageProgress : Math.min(100, Math.max(8, 100 - (card.remainingSeconds / Math.max(card.estimatedMinutes * 60, 1)) * 100));

  return (
    <div className="rounded-[1.25rem] border border-white/70 bg-white/72 p-3">
      <div className="flex items-center justify-between gap-3">
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
          hot ? "bg-ember text-white" : frozen ? "bg-ice text-ink" : "bg-moss text-ink"
        }`}>
          <Icon className="h-3.5 w-3.5" /> {card.urgencyStage}
        </span>
        <span className="text-xs font-semibold text-ink/55">{card.estimatedMinutes} min</span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-ink/38">remaining</p>
          <p className="mt-1 text-2xl font-semibold text-ink">{formatSeconds(card.remainingSeconds)}</p>
        </div>
        <p className="max-w-32 text-right text-xs leading-5 text-ink/52">
          {card.deadlineAt ? "deadline window" : "suggested window"}
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10">
        <div className={`h-full rounded-full ${hot ? "bg-ember" : frozen ? "bg-sky" : "bg-leaf"}`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
