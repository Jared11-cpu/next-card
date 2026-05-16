"use client";

import { BarChart3, Clock4, Flame, Snowflake } from "lucide-react";
import { useCodeXStore } from "@/store/useCodeXStore";

const statusTone: Record<string, string> = {
  completed: "bg-leaf text-white",
  "in-progress": "bg-sky text-ink",
  frozen: "bg-ice text-ink",
  rewarded: "bg-gold text-ink",
  "needs-review": "bg-ember text-white"
};

export function ProofDashboard() {
  const proofs = useCodeXStore((state) => state.proofs);
  const completed = proofs.records.filter((record) => record.status === "completed" || record.status === "rewarded").length;
  const frozen = proofs.records.filter((record) => record.status === "frozen").length;
  const burning = proofs.records.filter((record) => record.timeStatus === "burning-completed").length;
  const actualMinutes = proofs.records.reduce((sum, record) => sum + record.actualMinutes, 0);

  return (
    <section className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={<BarChart3 className="h-5 w-5" />} label="completed" value={completed} />
        <StatCard icon={<Snowflake className="h-5 w-5" />} label="frozen" value={frozen} />
        <StatCard icon={<Flame className="h-5 w-5" />} label="burning" value={burning} />
        <StatCard icon={<Clock4 className="h-5 w-5" />} label="actual time" value={`${actualMinutes}m`} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="rounded-[2rem] border border-white/70 bg-white/78 p-5 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-leaf">proof table</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[820px] border-separate border-spacing-y-2 text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.16em] text-ink/40">
                <tr>
                  <th className="px-3 py-2">目标</th>
                  <th className="px-3 py-2">状态</th>
                  <th className="px-3 py-2">完成度</th>
                  <th className="px-3 py-2">卡片</th>
                  <th className="px-3 py-2">实际用时</th>
                  <th className="px-3 py-2">时间状态</th>
                  <th className="px-3 py-2">最近行动</th>
                </tr>
              </thead>
              <tbody>
                {proofs.records.length === 0 ? (
                  <tr>
                    <td className="rounded-[1rem] bg-paper px-3 py-5 text-ink/55" colSpan={7}>No proof yet. Complete or freeze a card to create visible evidence.</td>
                  </tr>
                ) : null}
                {proofs.records.map((record) => (
                  <tr key={record.id} className="bg-paper">
                    <td className="rounded-l-[1rem] px-3 py-3 font-semibold text-ink">{record.goalTitle}</td>
                    <td className="px-3 py-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone[record.status]}`}>{record.status}</span></td>
                    <td className="px-3 py-3">{record.progress}%</td>
                    <td className="px-3 py-3">{record.completedCards} done / {record.frozenCards} frozen</td>
                    <td className="px-3 py-3">{record.actualMinutes}m</td>
                    <td className="px-3 py-3">{record.timeStatus}</td>
                    <td className="rounded-r-[1rem] px-3 py-3 text-ink/65">{record.lastAction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-[2rem] border border-white/70 bg-white/78 p-5 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-leaf">summary</p>
            <p className="mt-4 text-sm leading-7 text-ink/68">{proofs.summaryDocument}</p>
          </div>
          <div className="rounded-[2rem] border border-white/70 bg-white/78 p-5 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-leaf">charts</p>
            <div className="mt-5 space-y-3">
              {proofs.records.slice(0, 4).map((record) => (
                <div key={record.id}>
                  <div className="flex justify-between text-xs text-ink/50"><span>{record.goalTitle}</span><span>{record.progress}%</span></div>
                  <div className="mt-1 h-2 rounded-full bg-paper"><div className="h-full rounded-full bg-leaf" style={{ width: `${record.progress}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/70 bg-white/78 p-5 shadow-card">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-leaf">flow journal</p>
        <div className="mt-5 space-y-4">
          {proofs.journal.length === 0 ? <p className="text-sm text-ink/55">Journal entries will appear chronologically after card actions.</p> : null}
          {proofs.journal.map((entry) => (
            <article key={entry.id} className="grid gap-3 border-l-2 border-moss pl-4 sm:grid-cols-[80px_minmax(0,1fr)]">
              <time className="text-sm font-semibold text-ink/50">{entry.time}</time>
              <div>
                <h3 className="font-semibold text-ink">{entry.goal}</h3>
                <p className="mt-1 text-sm leading-6 text-ink/65">{entry.action}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink/40">{entry.urgencyStage} · {entry.actualMinutes ?? 0}m · {entry.nextSuggestion}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="rounded-[1.6rem] border border-white/70 bg-white/78 p-5 shadow-card">
      <div className="flex items-center justify-between text-ink/50">{icon}<span className="text-xs uppercase tracking-[0.18em]">{label}</span></div>
      <p className="mt-5 text-3xl font-semibold text-ink">{value}</p>
    </div>
  );
}
