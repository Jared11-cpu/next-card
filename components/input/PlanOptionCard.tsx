"use client";

import { motion } from "framer-motion";
import { TimerReset } from "lucide-react";
import type { PlanOption } from "@/lib/types";

export function PlanOptionCard({ option, onExecute }: { option: PlanOption; onExecute: (id: PlanOption["id"]) => void }) {
  const tone = option.style === "urgent" ? "hover:border-ember" : option.style === "balanced" ? "hover:border-leaf" : "hover:border-ice";
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.34, ease: "easeOut" } }
      }}
      whileHover={{ y: -3 }}
      className={`group relative overflow-hidden border border-ink/12 bg-paper p-4 transition-colors ${tone}`}
    >
      <span className="absolute left-0 top-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/38">{option.id.replace("plan-", "0")}</p>
          <h3 className="mt-2 font-semibold text-ink">{option.name}</h3>
          <p className="mt-2 text-sm leading-6 text-ink/66">{option.summary}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 border border-ink/12 bg-white/70 px-3 py-1 text-xs font-semibold text-ink/70">
          <TimerReset className="h-3.5 w-3.5" /> {option.estimatedTime}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {option.steps.map((step, index) => (
          <span key={step} className="border border-ink/10 bg-white/60 px-3 py-1 text-xs text-ink/68">{String(index + 1).padStart(2, "0")} {step}</span>
        ))}
      </div>
      <button type="button" onClick={() => onExecute(option.id)} className="mt-4 w-full bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-ink/88">
        执行{option.id === "plan-1" ? "方案一" : option.id === "plan-2" ? "方案二" : "方案三"}
      </button>
    </motion.article>
  );
}
