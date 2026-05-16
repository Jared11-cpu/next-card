"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FilePlus2, ImagePlus, Wand2 } from "lucide-react";
import { revealItem } from "@/components/MotionShell";
import { useCodeXStore } from "@/store/useCodeXStore";

export function InputComposer() {
  const inputs = useCodeXStore((state) => state.inputs);
  const setInputText = useCodeXStore((state) => state.setInputText);
  const useDemoGoal = useCodeXStore((state) => state.useDemoGoal);
  const attachMockFile = useCodeXStore((state) => state.attachMockFile);
  const attachMockImage = useCodeXStore((state) => state.attachMockImage);
  const generatePlans = useCodeXStore((state) => state.generatePlans);

  return (
    <motion.section variants={revealItem} className="flex min-h-[640px] flex-col justify-between border border-ink/12 bg-paper">
      <div className="grid border-b border-ink/12 lg:grid-cols-[1fr_120px]">
        <div className="p-5 sm:p-8">
          <motion.p variants={revealItem} className="text-xs font-semibold uppercase tracking-[0.34em] text-ink/42">01 / input</motion.p>
          <motion.h1 variants={revealItem} className="mt-6 max-w-xl text-5xl font-semibold leading-[0.96] text-ink sm:text-6xl lg:text-7xl">
            Turn loose intent into timed action cards.
          </motion.h1>
        </div>
        <motion.div variants={revealItem} className="hidden border-l border-ink/12 p-5 lg:flex lg:flex-col lg:justify-between">
          <span className="text-xs uppercase tracking-[0.24em] text-ink/42">mode</span>
          <span className="text-xs leading-5 text-ink/52">Goal / notice / timetable / mock OCR</span>
        </motion.div>
      </div>

      <motion.div variants={revealItem} className="grid flex-1 lg:grid-cols-[0.72fr_1fr]">
        <div className="flex flex-col justify-between border-b border-ink/12 p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="max-w-sm text-sm leading-7 text-ink/62">
            Paste a sentence, assignment notice, or image timetable. The app will analyze time pressure first, then offer three execution plans.
          </p>
          <button
            type="button"
            onClick={useDemoGoal}
            className="group mt-8 grid grid-cols-[44px_1fr_24px] items-center border-y border-ink/12 py-4 text-left"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/42">ex</span>
            <span>
              <span className="block text-sm font-semibold text-ink">使用去高数课示例</span>
              <span className="mt-1 block text-xs text-ink/50">Course deck / burning time window</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-ink/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          <motion.div
            className="focus-rail group flex min-h-[330px] flex-col border border-ink/12 bg-white/55"
          >
            <textarea
              value={inputs.text}
              onChange={(event) => setInputText(event.target.value)}
              placeholder="例如：去高数课，快迟到了，帮我拆成现在能完成的卡片"
              className="min-h-60 flex-1 resize-none bg-transparent p-5 text-lg leading-8 text-ink outline-none placeholder:text-ink/30 sm:p-6"
            />
            <div className="command-rail flex flex-wrap items-center gap-0 border-t border-ink/12">
              <button type="button" onClick={attachMockFile} className="inline-flex min-h-14 items-center gap-2 border-r border-ink/12 px-4 text-sm font-semibold text-ink transition hover:bg-paper">
                <FilePlus2 className="h-4 w-4" /> mock 附件
              </button>
              <button type="button" onClick={attachMockImage} className="inline-flex min-h-14 items-center gap-2 border-r border-ink/12 px-4 text-sm font-semibold text-ink transition hover:bg-paper">
                <ImagePlus className="h-4 w-4" /> mock 课程表
              </button>
              <button
                type="button"
                onClick={generatePlans}
                className="ml-auto inline-flex min-h-14 items-center gap-2 bg-ink px-5 text-sm font-semibold text-white transition hover:bg-ink/88"
              >
                <Wand2 className="h-4 w-4" /> 生成执行方案
              </button>
            </div>
          </motion.div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/50">
            {inputs.attachments.map((file) => <span key={file.id} className="border border-ink/12 px-3 py-1">{file.name}</span>)}
            {inputs.imageSchedule ? <span className="border border-ink/12 px-3 py-1">{inputs.imageSchedule.name}</span> : null}
            {inputs.parsedText ? <span className="border border-ink/12 px-3 py-1">{inputs.parsedText}</span> : null}
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
