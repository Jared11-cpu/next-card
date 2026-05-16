"use client";

import { motion } from "framer-motion";
import type { Mode } from "@/lib/types";
import { useCodeXStore } from "@/store/useCodeXStore";

const tabs: { id: Mode; index: string; label: string }[] = [
  { id: "input", index: "01", label: "input" },
  { id: "deck", index: "02", label: "deck" },
  { id: "proof", index: "03", label: "proof" }
];

export function TopModeTabs() {
  const mode = useCodeXStore((state) => state.mode);
  const setMode = useCodeXStore((state) => state.setMode);

  return (
    <nav className="sticky top-0 z-30 border-b border-ink/12 bg-paper/90 backdrop-blur">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-3">
      {tabs.map((tab) => {
        const active = mode === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className="group relative flex min-h-16 items-center justify-between border-r border-ink/12 px-4 text-left last:border-r-0 sm:px-6"
          >
            <span className={`text-xs uppercase tracking-[0.22em] transition ${active ? "text-ink" : "text-ink/42 group-hover:text-ink"}`}>
              {tab.index}
            </span>
            <span className={`text-sm font-semibold uppercase tracking-[0.18em] transition ${active ? "text-ink" : "text-ink/48 group-hover:text-ink"}`}>
              {tab.label}
            </span>
            {active ? (
              <motion.span
                layoutId="top-tab-underline"
                className="absolute bottom-0 left-4 right-4 h-px bg-ink sm:left-6 sm:right-6"
                transition={{ duration: 0.34, ease: "easeOut" }}
              />
            ) : null}
          </button>
        );
      })}
      </div>
    </nav>
  );
}
