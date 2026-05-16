"use client";

import { ArrowRight } from "lucide-react";
import { useCodeXStore } from "@/store/useCodeXStore";

export function TaskFlowOverview() {
  const taskFlow = useCodeXStore((state) => state.taskFlow);
  const setMode = useCodeXStore((state) => state.setMode);

  if (!taskFlow) return null;

  return (
    <section className="rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-leaf">task flow</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">{taskFlow.title}</h2>
        </div>
        <div className="text-right">
          <p className="text-3xl font-semibold text-ink">{taskFlow.overallProgress}%</p>
          <p className="text-xs uppercase tracking-[0.18em] text-ink/45">overall</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {taskFlow.nodes.map((node, index) => (
          <div key={node.id} className="relative rounded-[1.3rem] border border-ink/10 bg-paper p-4">
            <div className="flex items-start justify-between">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                node.status === "active" ? "bg-sky text-ink" : node.status === "completed" ? "bg-leaf text-white" : node.status === "attention" ? "bg-gold text-ink" : "bg-white text-ink/60"
              }`}>
                {node.status}
              </span>
              <span className="text-xs font-semibold text-ink/52">{node.timeLabel}</span>
            </div>
            <h3 className="mt-5 font-semibold text-ink">{node.title}</h3>
            <div className="mt-4 h-2 rounded-full bg-white">
              <div className="h-full rounded-full bg-leaf" style={{ width: `${node.progress}%` }} />
            </div>
            {index < taskFlow.nodes.length - 1 ? <ArrowRight className="absolute -right-5 top-1/2 hidden h-5 w-5 text-ink/35 md:block" /> : null}
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setMode("deck")} className="mt-5 w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white">
        进入 deck
      </button>
    </section>
  );
}
