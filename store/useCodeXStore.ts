"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  detectSourceType,
  mockAnalyzeInput,
  mockGenerateDeckFromPlan,
  mockGeneratePlanOptions,
  mockGenerateProofSummary,
  mockGenerateTaskFlow,
  mockRegeneratePlanOptions,
  mockRescheduleFrozenCard,
  mockUpdateCardUrgency
} from "@/lib/mock-ai";
import type {
  DeckState,
  FlowJournalEntry,
  InputsState,
  Mode,
  PlanOption,
  PlansState,
  ProofRecord,
  ProofsState,
  TaskCard,
  TaskDeck,
  TaskFlowState
} from "@/lib/types";

type AppState = {
  mode: Mode;
  inputs: InputsState;
  plans: PlansState;
  taskFlow: TaskFlowState | null;
  deck: DeckState;
  proofs: ProofsState;
  analysisVisible: boolean;
  statusBarVisible: boolean;
  freezePromptVisible: boolean;
  sparksVisible: boolean;
  setMode: (mode: Mode) => void;
  setInputText: (text: string) => void;
  useDemoGoal: () => void;
  attachMockFile: () => void;
  attachMockImage: () => void;
  generatePlans: () => void;
  regeneratePlans: () => void;
  executePlan: (planId: PlanOption["id"]) => void;
  openDeck: (deckId: string) => void;
  completeCurrentCard: () => void;
  revealStatusBar: () => void;
  hideStatusBar: () => void;
  triggerFreezePrompt: () => void;
  continueCurrentCard: () => void;
  freezeCurrentCard: () => void;
  startTiming: () => void;
  enterBurning: () => void;
  tickActiveCard: () => void;
  closeReward: () => void;
};

const emptyInputs: InputsState = {
  text: "",
  attachments: [],
  imageSchedule: null,
  parsedText: "",
  sourceType: "text"
};

const emptyPlans: PlansState = {
  goalUnderstanding: "",
  constraints: [],
  timeStrategy: [],
  options: [],
  selectedPlanId: null,
  regenerateCount: 0
};

const emptyDeck: DeckState = {
  decks: [],
  activeDeckId: null,
  currentCardId: null,
  completedCardIds: [],
  frozenCardIds: [],
  rewardCards: [],
  rescheduleQueue: [],
  activeTimeMode: "idle"
};

const emptyProofs: ProofsState = {
  records: [],
  journal: [],
  summaryDocument: "还没有 proof。完成或冻结第一张卡后，这里会生成行动总结。"
};

const nowIso = () => new Date().toISOString();
const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;

function findActiveDeck(deck: DeckState): TaskDeck | undefined {
  return deck.decks.find((item) => item.id === deck.activeDeckId);
}

function findCurrentCard(deck: DeckState): TaskCard | undefined {
  const activeDeck = findActiveDeck(deck);
  return activeDeck?.cards.find((card) => card.id === deck.currentCardId);
}

function updateCardInDeck(deck: DeckState, cardId: string, updater: (card: TaskCard) => TaskCard): DeckState {
  return {
    ...deck,
    decks: deck.decks.map((item) => ({
      ...item,
      cards: item.cards.map((card) => (card.id === cardId ? updater(card) : card))
    }))
  };
}

function rebuildDeckProgress(deck: DeckState): DeckState {
  return {
    ...deck,
    decks: deck.decks.map((item) => {
      const completedCards = item.cards.filter((card) => card.status === "completed" || card.status === "rewarded").length;
      return {
        ...item,
        completedCards,
        deckStatus: completedCards === item.totalCards ? "completed" : item.cards.some((card) => card.status === "frozen") ? "frozen" : "active"
      };
    })
  };
}

function createProofRecord(card: TaskCard, deckTitle: string, status: ProofRecord["status"], action: string): ProofRecord {
  const actualMinutes = Math.max(1, Math.ceil(card.elapsedSeconds / 60 || card.estimatedMinutes / 2));
  return {
    id: makeId("proof"),
    goalTitle: deckTitle,
    source: "text",
    status,
    progress: status === "completed" || status === "rewarded" ? 100 : 45,
    completedCards: status === "completed" || status === "rewarded" ? 1 : 0,
    frozenCards: status === "frozen" ? 1 : 0,
    actualMinutes,
    timeStatus: card.urgencyStage === "burning" ? "burning-completed" : status === "frozen" ? "frozen-rescheduled" : "on-time",
    timeDamageEvents: card.damageEffect === "none" ? [] : [card.damageEffect],
    lastDamageEffect: card.damageEffect === "none" ? undefined : card.damageEffect,
    lastAction: action,
    nextSuggestion: status === "frozen" ? "系统会在更轻的时间窗口重新推送这张卡。" : "继续打开下一张卡，保持小步推进。",
    createdAt: nowIso()
  };
}

function createJournal(card: TaskCard, deckTitle: string, action: string): FlowJournalEntry {
  return {
    id: makeId("journal"),
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    goal: deckTitle,
    action,
    urgencyStage: card.urgencyStage,
    actualMinutes: Math.max(1, Math.ceil(card.elapsedSeconds / 60 || card.estimatedMinutes / 2)),
    nextSuggestion: card.status === "frozen" ? "稍后重排" : "继续下一张"
  };
}

export const useCodeXStore = create<AppState>()(
  persist(
    (set, get) => ({
      mode: "input",
      inputs: emptyInputs,
      plans: emptyPlans,
      taskFlow: null,
      deck: emptyDeck,
      proofs: emptyProofs,
      analysisVisible: false,
      statusBarVisible: false,
      freezePromptVisible: false,
      sparksVisible: false,

      setMode: (mode) => set({ mode, statusBarVisible: false, freezePromptVisible: false }),
      setInputText: (text) => set((state) => ({ inputs: { ...state.inputs, text, sourceType: detectSourceType({ ...state.inputs, text }) } })),
      useDemoGoal: () =>
        set({
          inputs: {
            text: "去高数课，快迟到了，帮我拆成现在能完成的卡片",
            attachments: [],
            imageSchedule: { id: "img-demo", name: "mock-course-table.png", kind: "mock-image" },
            parsedText: "周三 08:00 高等数学 A 教学楼 302",
            sourceType: "image"
          }
        }),
      attachMockFile: () =>
        set((state) => ({
          inputs: {
            ...state.inputs,
            attachments: [{ id: "file-demo", name: "assignment-notice.md", kind: "mock-file" }],
            parsedText: "作业通知：今晚 20:00 前提交最低可用版本。",
            sourceType: "attachment"
          }
        })),
      attachMockImage: () =>
        set((state) => ({
          inputs: {
            ...state.inputs,
            imageSchedule: { id: "image-course", name: "course-table.png", kind: "mock-image" },
            parsedText: "识别结果：明早 08:00 高数课，教学楼 302。",
            sourceType: "image"
          }
        })),
      generatePlans: () => {
        const analysis = mockAnalyzeInput(get().inputs);
        set({
          analysisVisible: true,
          plans: {
            goalUnderstanding: analysis.goalUnderstanding,
            constraints: analysis.constraints,
            timeStrategy: analysis.timeStrategy,
            options: mockGeneratePlanOptions(analysis),
            selectedPlanId: null,
            regenerateCount: 0
          }
        });
      },
      regeneratePlans: () => {
        const state = get();
        const options = mockRegeneratePlanOptions(state.inputs, state.plans.options);
        const analysis = mockAnalyzeInput(state.inputs);
        set({
          plans: {
            goalUnderstanding: analysis.goalUnderstanding,
            constraints: analysis.constraints,
            timeStrategy: analysis.timeStrategy,
            options,
            selectedPlanId: null,
            regenerateCount: state.plans.regenerateCount + 1
          }
        });
      },
      executePlan: (planId) => {
        const state = get();
        const selectedPlan = state.plans.options.find((option) => option.id === planId);
        if (!selectedPlan) return;
        const goalTitle = state.inputs.text.includes("高数") || state.inputs.parsedText.includes("高数") ? "去高数课" : state.plans.goalUnderstanding;
        const taskFlow = mockGenerateTaskFlow(selectedPlan, goalTitle);
        const newDeck = mockGenerateDeckFromPlan(selectedPlan, taskFlow);
        set({
          mode: "deck",
          taskFlow,
          plans: { ...state.plans, selectedPlanId: planId },
          deck: {
            ...state.deck,
            decks: [newDeck, ...state.deck.decks],
            activeDeckId: newDeck.id,
            currentCardId: newDeck.cards[0]?.id ?? null,
            activeTimeMode: "idle"
          }
        });
      },
      openDeck: (deckId) => {
        const deck = get().deck.decks.find((item) => item.id === deckId);
        const currentCard = deck?.cards.find((card) => card.status === "active" || card.status === "queued");
        set((state) => ({
          mode: "deck",
          deck: {
            ...state.deck,
            activeDeckId: deckId,
            currentCardId: currentCard?.id ?? null,
            activeTimeMode: "idle"
          },
          statusBarVisible: false,
          freezePromptVisible: false
        }));
      },
      completeCurrentCard: () => {
        const state = get();
        const activeDeck = findActiveDeck(state.deck);
        const currentCard = findCurrentCard(state.deck);
        if (!activeDeck || !currentCard) return;
        let nextDeck = updateCardInDeck(state.deck, currentCard.id, (card) => ({ ...card, status: "completed", elapsedSeconds: card.elapsedSeconds || card.estimatedMinutes * 45 }));
        nextDeck = rebuildDeckProgress(nextDeck);
        const updatedActiveDeck = nextDeck.decks.find((item) => item.id === activeDeck.id);
        const nextCard = updatedActiveDeck?.cards.find((card) => card.status === "queued");
        if (nextCard) {
          nextDeck = updateCardInDeck(nextDeck, nextCard.id, (card) => ({ ...card, status: "active" }));
        }
        const completedAll = !nextCard;
        const reward = completedAll
          ? {
              id: makeId("reward"),
              deckId: activeDeck.id,
              title: "一摞卡完成",
              summary: "你把一个目标推进成了可见证据。",
              actualMinutes: Math.max(1, Math.ceil(currentCard.elapsedSeconds / 60 || currentCard.estimatedMinutes)),
              timePerformance: currentCard.urgencyStage === "burning" ? "燃烧模式完成 1 张卡" : "按时完成当前卡",
              createdAt: nowIso()
            }
          : null;
        const proofRecord = createProofRecord(currentCard, activeDeck.coverTitle, completedAll ? "rewarded" : "completed", completedAll ? "完成整组卡片并获得奖励" : "完成一张任务卡");
        const records = [proofRecord, ...state.proofs.records];
        set({
          deck: {
            ...nextDeck,
            currentCardId: nextCard?.id ?? null,
            completedCardIds: [...new Set([...nextDeck.completedCardIds, currentCard.id])],
            rewardCards: reward ? [...nextDeck.rewardCards, reward] : nextDeck.rewardCards,
            activeTimeMode: "idle"
          },
          proofs: {
            records,
            journal: [createJournal(currentCard, activeDeck.coverTitle, proofRecord.lastAction), ...state.proofs.journal],
            summaryDocument: mockGenerateProofSummary(records)
          },
          statusBarVisible: false,
          freezePromptVisible: false
        });
      },
      revealStatusBar: () => set({ statusBarVisible: true }),
      hideStatusBar: () => set({ statusBarVisible: false }),
      triggerFreezePrompt: () => set({ statusBarVisible: true, freezePromptVisible: true }),
      continueCurrentCard: () => set({ freezePromptVisible: false, statusBarVisible: true }),
      freezeCurrentCard: () => {
        const state = get();
        const activeDeck = findActiveDeck(state.deck);
        const currentCard = findCurrentCard(state.deck);
        if (!activeDeck || !currentCard || !state.taskFlow) return;
        const rescheduledCard = mockRescheduleFrozenCard({ ...currentCard, status: "frozen", damageEffect: "freeze" }, state.taskFlow);
        let nextDeck = updateCardInDeck(state.deck, currentCard.id, () => rescheduledCard);
        const updatedDeck = nextDeck.decks.find((item) => item.id === activeDeck.id);
        const nextCard = updatedDeck?.cards.find((card) => card.status === "queued");
        if (nextCard) nextDeck = updateCardInDeck(nextDeck, nextCard.id, (card) => ({ ...card, status: "active" }));
        nextDeck = rebuildDeckProgress(nextDeck);
        const proofRecord = createProofRecord(rescheduledCard, activeDeck.coverTitle, "frozen", "冻结当前卡并加入重新安排队列");
        const records = [proofRecord, ...state.proofs.records];
        set({
          deck: {
            ...nextDeck,
            currentCardId: nextCard?.id ?? null,
            frozenCardIds: [...new Set([...nextDeck.frozenCardIds, currentCard.id])],
            rescheduleQueue: [...new Set([...nextDeck.rescheduleQueue, currentCard.id])],
            activeTimeMode: "paused"
          },
          proofs: {
            records,
            journal: [createJournal(rescheduledCard, activeDeck.coverTitle, proofRecord.lastAction), ...state.proofs.journal],
            summaryDocument: mockGenerateProofSummary(records)
          },
          freezePromptVisible: false,
          statusBarVisible: false
        });
      },
      startTiming: () => {
        const state = get();
        const currentCard = findCurrentCard(state.deck);
        if (!currentCard) return;
        set({
          sparksVisible: true,
          deck: updateCardInDeck(state.deck, currentCard.id, (card) => ({
            ...card,
            startedAt: card.startedAt ?? nowIso(),
            urgencyStage: card.urgencyStage === "calm" ? "warm" : card.urgencyStage,
            burnLevel: Math.max(card.burnLevel, 1) as TaskCard["burnLevel"]
          })),
        });
        window.setTimeout(() => set({ sparksVisible: false }), 700);
      },
      enterBurning: () => {
        const state = get();
        const currentCard = findCurrentCard(state.deck);
        if (!currentCard) return;
        set({
          sparksVisible: true,
          deck: {
            ...updateCardInDeck(state.deck, currentCard.id, (card) => ({
              ...card,
              startedAt: card.startedAt ?? nowIso(),
              urgencyStage: "burning",
              damageEffect: "burn",
              damageProgress: Math.max(card.damageProgress, 76),
              burnLevel: 3
            })),
            activeTimeMode: "burning"
          }
        });
        window.setTimeout(() => set({ sparksVisible: false }), 700);
      },
      tickActiveCard: () => {
        const state = get();
        const currentCard = findCurrentCard(state.deck);
        if (!currentCard || !currentCard.startedAt) return;
        set({
          deck: updateCardInDeck(state.deck, currentCard.id, (card) =>
            mockUpdateCardUrgency({
              ...card,
              elapsedSeconds: card.elapsedSeconds + 1,
              remainingSeconds: card.remainingSeconds === null ? null : Math.max(0, card.remainingSeconds - 1)
            })
          )
        });
      },
      closeReward: () => set((state) => ({ deck: { ...state.deck, currentCardId: null } }))
    }),
    {
      name: "next-card-state",
      partialize: (state) => ({
        inputs: state.inputs,
        plans: state.plans,
        taskFlow: state.taskFlow,
        deck: state.deck,
        proofs: state.proofs
      })
    }
  )
);
