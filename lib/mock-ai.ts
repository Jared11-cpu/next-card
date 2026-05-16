import type {
  InputAnalysis,
  InputsState,
  PlanOption,
  ProofRecord,
  SourceType,
  TaskCard,
  TaskDeck,
  TaskFlowState,
  UrgencyStage
} from "@/lib/types";

const nowIso = () => new Date().toISOString();
const id = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;

export function detectSourceType(input: InputsState): SourceType {
  if (input.imageSchedule && input.attachments.length > 0) return "mixed";
  if (input.imageSchedule) return "image";
  if (input.attachments.length > 0) return "attachment";
  return "text";
}

export function mockAnalyzeInput(input: InputsState): InputAnalysis {
  const text = input.text.trim() || "去高数课";
  const isCourse = text.includes("高数") || text.includes("课") || Boolean(input.imageSchedule);
  const goal = isCourse ? "按时完成去高数课前的准备与出发" : `推进目标：${text.slice(0, 28)}`;

  return {
    goalUnderstanding: goal,
    sourceType: detectSourceType(input),
    constraints: isCourse
      ? ["课程窗口接近，需要优先出门准备", "材料与路线必须先确认", "第一张卡进入 burning demo 时间窗口"]
      : ["目标需要拆成低阻力行动", "先交付最低可见进展", "默认以 30-45 分钟行动窗口推进"],
    decomposition: isCourse
      ? ["确认课程信息", "整理课本与作业", "准备出门", "到课后记录 proof"]
      : ["读懂任务", "做最低版本", "补关键细节", "沉淀 proof"],
    timeStrategy: isCourse
      ? ["立即处理准备卡", "3 分钟内进入 burning 提醒", "无法继续时冻结并推迟到下一次课前"]
      : ["先执行 10 分钟卡", "接近截止时进入 burning", "疲劳时冻结并重新安排"]
  };
}

export function mockGeneratePlanOptions(analysis: InputAnalysis, regenerateCount = 0): PlanOption[] {
  const suffix = regenerateCount > 0 ? ` v${regenerateCount + 1}` : "";
  return [
    {
      id: "plan-1",
      name: `方案一：急速最低可行${suffix}`,
      style: "urgent",
      summary: "先做能立刻降低现实损失的动作，快速进入第一张时间卡。",
      estimatedTime: "12-20 min",
      detailLevel: "high",
      steps: [analysis.decomposition[0], "立刻完成最小动作", "用 burning 检查窗口", "记录 proof"]
    },
    {
      id: "plan-2",
      name: `方案二：平衡推进${suffix}`,
      style: "balanced",
      summary: "把任务拆成 3-5 张卡，先稳住主线，再补细节。",
      estimatedTime: "25-40 min",
      detailLevel: "medium",
      steps: [analysis.decomposition[0], analysis.decomposition[1], analysis.decomposition[2], "奖励与复盘"]
    },
    {
      id: "plan-3",
      name: `方案三：低压继续${suffix}`,
      style: "gentle",
      summary: "只要求开始，不强迫一次做完，适合疲劳或长期目标。",
      estimatedTime: "8-15 min now, continue later",
      detailLevel: "low",
      steps: ["选一张最小卡", "完成或冻结", "重新安排", "写入 proof"]
    }
  ];
}

export function mockRegeneratePlanOptions(input: InputsState, previousOptions: PlanOption[]): PlanOption[] {
  const analysis = mockAnalyzeInput(input);
  return mockGeneratePlanOptions(analysis, previousOptions.length);
}

export function mockGenerateTaskFlow(selectedPlan: PlanOption, goalTitle = "去高数课"): TaskFlowState {
  const urgent = selectedPlan.style === "urgent";
  return {
    title: goalTitle,
    overallProgress: 0,
    nodes: [
      { id: "node-prepare", title: "准备入口", status: "active", progress: 0, timeLabel: urgent ? "剩 3 分钟" : "现在开始", urgencyStage: urgent ? "burning" : "warm" },
      { id: "node-action", title: "执行主动作", status: "not-started", progress: 0, timeLabel: urgent ? "还有 12 分钟" : "今晚前", urgencyStage: urgent ? "hot" : "calm" },
      { id: "node-proof", title: "生成 proof", status: "not-started", progress: 0, timeLabel: "完成后", urgencyStage: "calm" }
    ],
    edges: [
      { from: "node-prepare", to: "node-action" },
      { from: "node-action", to: "node-proof" }
    ]
  };
}

export function mockGenerateDeckFromPlan(selectedPlan: PlanOption, taskFlow: TaskFlowState): TaskDeck {
  const isCourse = taskFlow.title.includes("高数");
  const deckId = id("deck");
  const deadline = new Date(Date.now() + (selectedPlan.style === "urgent" ? 3 : 22) * 60 * 1000).toISOString();
  const actions = isCourse
    ? [
        ["确认教室和上课时间", "打开课程表，确认高数课教室和开始时间。", 3],
        ["整理课本和作业页", "把高数课本、笔、上次作业页放进包里。", 4],
        ["出门前检查路线", "看一眼路线和到达时间，只保留最短可行动作。", 5],
        ["到课后写 proof", "记录你完成了去高数课前的准备链路。", 2]
      ]
    : [
        ["圈出必须提交点", "打开要求，圈出必须完成的 3 个点。", 8],
        ["写最低可用版本", "用 10 分钟写出可以提交的骨架。", 10],
        ["补一个关键细节", "只补最影响结果的一处细节。", 8],
        ["生成行动记录", "把完成证据写入 proof。", 3]
      ];

  const cards: TaskCard[] = actions.map(([title, action, minutes], index) => ({
    id: `${deckId}-card-${index + 1}`,
    deckId,
    flowNodeId: index < 1 ? "node-prepare" : index < 3 ? "node-action" : "node-proof",
    title: String(title),
    action: String(action),
    estimatedMinutes: Number(minutes),
    deadlineAt: index === 0 ? deadline : null,
    suggestedStartAt: new Date(Date.now() + index * 8 * 60 * 1000).toISOString(),
    startedAt: null,
    elapsedSeconds: 0,
    remainingSeconds: index === 0 ? Math.max(180, Number(minutes) * 60) : Number(minutes) * 60,
    urgencyStage: index === 0 && selectedPlan.style === "urgent" ? "burning" : index === 1 ? "warm" : "calm",
    damageEffect: index === 0 && selectedPlan.style === "urgent" ? "burn" : "none",
    damageProgress: index === 0 && selectedPlan.style === "urgent" ? 62 : 0,
    burnLevel: index === 0 && selectedPlan.style === "urgent" ? 2 : 0,
    status: index === 0 ? "active" : "queued",
    encouragement: "只处理这一张卡，完成它就会推进总览。",
    cardBackNote: "如果现在不适合继续，可以冻结，系统会保留上下文。"
  }));

  return {
    id: deckId,
    coverTitle: taskFlow.title,
    coverIcon: isCourse ? "∫" : "✦",
    deckStatus: "active",
    cards,
    totalCards: cards.length,
    completedCards: 0,
    createdAt: nowIso()
  };
}

export function mockGenerateTimePlanForCard(card: TaskCard, selectedPlan: PlanOption): TaskCard {
  return {
    ...card,
    urgencyStage: selectedPlan.style === "urgent" ? "hot" : card.urgencyStage,
    burnLevel: selectedPlan.style === "urgent" ? 1 : card.burnLevel
  };
}

export function mockUpdateCardUrgency(card: TaskCard, now = new Date()): TaskCard {
  if (!card.deadlineAt || card.status !== "active") return card;
  const remaining = Math.max(0, Math.floor((new Date(card.deadlineAt).getTime() - now.getTime()) / 1000));
  let urgencyStage: UrgencyStage = "calm";
  if (remaining <= 0) urgencyStage = "expired";
  else if (remaining <= 180) urgencyStage = "burning";
  else if (remaining <= 1200) urgencyStage = "hot";
  else urgencyStage = "warm";

  return {
    ...card,
    remainingSeconds: remaining,
    urgencyStage,
    damageEffect: urgencyStage === "expired" ? "crack" : urgencyStage === "burning" || urgencyStage === "hot" ? "burn" : "none",
    damageProgress: urgencyStage === "expired" ? 100 : urgencyStage === "burning" ? 82 : urgencyStage === "hot" ? 44 : 0,
    burnLevel: urgencyStage === "burning" ? 3 : urgencyStage === "hot" ? 2 : urgencyStage === "warm" ? 1 : 0
  };
}

export function mockRescheduleFrozenCard(card: TaskCard, taskFlow: TaskFlowState): TaskCard {
  return {
    ...card,
    suggestedStartAt: new Date(Date.now() + 25 * 60 * 1000).toISOString(),
    urgencyStage: "warm",
    damageEffect: "freeze",
    cardBackNote: `已保存到 ${taskFlow.title} 的重新安排队列，25 分钟后适合再推送。`
  };
}

export function mockGenerateProofSummary(records: ProofRecord[]): string {
  if (records.length === 0) {
    return "还没有 proof。完成或冻结第一张卡后，这里会生成行动总结。";
  }
  const completed = records.filter((record) => record.status === "completed" || record.status === "rewarded").length;
  const frozen = records.filter((record) => record.status === "frozen").length;
  const burning = records.filter((record) => record.timeStatus === "burning-completed").length;
  return `今天你留下了 ${records.length} 条行动证据，其中 ${completed} 条完成，${frozen} 条冻结重排，${burning} 条来自快速燃烧。最有效的推进方式是先完成 10 分钟内能结束的小任务，再把结果写入 proof。`;
}
