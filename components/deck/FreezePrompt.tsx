"use client";

import { Snowflake } from "lucide-react";

export function FreezePrompt({ onContinue, onFreeze }: { onContinue: () => void; onFreeze: () => void }) {
  return (
    <div className="absolute inset-0 z-20 grid place-items-center rounded-[2rem] bg-ice/75 p-6 backdrop-blur-md">
      <div className="max-w-sm rounded-[1.6rem] border border-white/80 bg-white/85 p-5 text-center shadow-card">
        <Snowflake className="mx-auto h-8 w-8 text-leaf" />
        <h3 className="mt-3 text-xl font-semibold text-ink">你还想继续完成这个任务吗？</h3>
        <p className="mt-2 text-sm leading-6 text-ink/62">冻结会保存上下文，并把这张卡放入重新安排队列。</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={onContinue} className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-ink">继续完成</button>
          <button type="button" onClick={onFreeze} className="rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white">先冻结</button>
        </div>
      </div>
    </div>
  );
}
