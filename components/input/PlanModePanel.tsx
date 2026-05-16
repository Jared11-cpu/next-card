"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { revealItem } from "@/components/MotionShell";
import { PlanOptionCard } from "@/components/input/PlanOptionCard";
import { useCodeXStore } from "@/store/useCodeXStore";

export function PlanModePanel() {
  const plans = useCodeXStore((state) => state.plans);
  const analysisVisible = useCodeXStore((state) => state.analysisVisible);
  const regeneratePlans = useCodeXStore((state) => state.regeneratePlans);
  const executePlan = useCodeXStore((state) => state.executePlan);

  return (
    <AnimatePresence mode="wait">
      {!analysisVisible ? (
        <motion.section
          key="empty-plan"
          variants={revealItem}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
          className="border border-ink/12 bg-paper p-6"
        >
          <div className="grid grid-cols-[54px_1fr] gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/38">02</span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-ink">plan mode</p>
              <p className="mt-3 text-sm leading-6 text-ink/62">Submit input to reveal understanding, constraints, time strategy, and three execution plans.</p>
            </div>
          </div>
        </motion.section>
      ) : (
        <motion.section
          key="active-plan"
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.34, ease: "easeOut", staggerChildren: 0.07 }
            }
          }}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
          className="border border-ink/12 bg-paper p-5 sm:p-6"
        >
          <motion.div variants={revealItem} className="flex items-start justify-between gap-3 border-b border-ink/12 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ink/42">02 / understand</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink">{plans.goalUnderstanding}</h2>
            </div>
            <button type="button" onClick={regeneratePlans} className="inline-flex min-h-11 items-center gap-2 border border-ink/12 bg-white px-4 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white">
              <RefreshCw className="h-4 w-4" /> 否，重新生成
            </button>
          </motion.div>
          <motion.div variants={revealItem} className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="border border-ink/12 bg-white/45 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">03 / constraints</p>
              <ul className="mt-3 space-y-2 text-sm text-ink/66">
                {plans.constraints.map((item) => <li key={item}>— {item}</li>)}
              </ul>
            </div>
            <div className="border border-ink/12 bg-white/45 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">04 / time strategy</p>
              <ul className="mt-3 space-y-2 text-sm text-ink/66">
                {plans.timeStrategy.map((item) => <li key={item}>— {item}</li>)}
              </ul>
            </div>
          </motion.div>
          <motion.div variants={revealItem} className="mt-4 grid gap-3">
            {plans.options.map((option) => <PlanOptionCard key={option.id} option={option} onExecute={executePlan} />)}
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
