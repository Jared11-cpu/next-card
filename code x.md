# Code X Web App 总执行提示词

你是本项目的结对工程师。请基于下面规格实现一个可运行、可演示的 Web App。先用最小可行实现跑通完整闭环，再做视觉与交互 polish。不要把它做成普通 Todo，也不要做成后台 dashboard；它应当像一个轻量、现代、可滑动的任务卡片行动系统。

## 1. 项目目标

项目名：Code X Card

一句话目标：

把用户的一句话目标、文字计划、附件、图片课程表等输入，交给 AI 进行类似 Codex Plan Mode 的初步分析，生成多个执行方案，再把选定方案拆成可滑动完成的任务卡组；完成、继续、冻结、奖励等行为最终沉淀到 proof 模块，形成直观、有颜色、有图形的行动记录。

核心闭环：

```text
进入主界面
-> 顶部子菜单选择 input / deck / proof
-> input 输入文字、附件或图片课程表
-> AI 初步分析目标
-> AI 生成方案一、方案二、方案三
-> 用户选择执行方案或重新生成
-> 生成任务总览流程图
-> 进入 deck 卡片滑动执行
-> 卡片上的时间 UI 显示预计时间、截止压力、燃烧状态
-> 完成、继续、冻结、奖励
-> proof 记录结果、提醒、图表与总结文档
```

## 2. 顶部子菜单与页面结构

主界面顶部必须有三个可点击子菜单，点击后在同一应用内切换页面模式。

### 2.1 input

input 是默认首页，位于最左侧，名称必须显示为 `input`。

功能要求：

- 提供类似 ChatGPT 的输入体验。
- 支持输入一句话目标，例如“今晚完成高数作业并复习英语”。
- 支持输入长文本计划、通知、作业要求、课程表文字。
- 支持附件入口，MVP 可以先 mock 文件解析。
- 支持图片课程表入口，MVP 可以先 mock OCR，不接真实 OCR。
- 输入区应简洁、有主行动按钮，例如“生成执行方案”。
- 输入后进入 AI 计划模式，先显示分析过程，再展示三个方案。
- AI 必须从输入中提取时间信息，例如截止时间、课程开始时间、预计耗时、可用时间窗口；如果没有明确时间，则生成一个温和默认时间建议。

### 2.2 deck

deck 是卡组页面，名称必须显示为 `deck`。

功能要求：

- 保存先前生成过的卡组。
- 用户可点击历史卡组继续执行。
- 当前执行模式使用任务卡片交互。
- 页面不能做成 Todo 列表，首屏只展示当前最重要的一张任务卡。
- 卡片必须是已经被拆解后的行动任务，不是单词卡，不是普通笔记。
- 每张任务卡上必须有时间 UI，显示预计时间、倒计时或时间窗口、当前时间压力。

### 2.3 proof

proof 是行动记录页面，名称必须显示为 `proof`。

功能要求：

- 记录用户已完成的目标。
- 记录用户仍在继续完成的目标。
- 记录冻结、继续、奖励、提醒等关键事件。
- 使用直观、有颜色的记录表展示完成情况。
- 使用图形显示完成程度，例如环形进度、条形进度、时间线、热力块或简洁统计卡。
- 自动生成可读的总结文档，说明用户完成了什么、还剩什么、接下来建议什么。

## 3. AI 计划模式

AI 分析流程必须模仿 Codex Plan Mode 的感觉：先理解输入，再拆目标，再提出可选择方案，而不是直接生成一堆任务。

输入可以是：

- 一句话要做的事情。
- 课程表文字。
- 图片课程表 mock 解析结果。
- 作业通知。
- 多个目标混合文本。

AI 输出必须包含：

1. 目标理解：用简短语言说明它认为用户要完成什么。
2. 关键约束：时间、难度、截止时间、精力压力、依赖关系。
3. 初步拆解：把目标拆成几个阶段。
4. 三个执行方案。
5. 时间策略：说明哪些任务要立即做、哪些可以稍后推送、哪些适合冻结后重新安排。

三个方案必须有明显差异：

- 方案一：急速执行，适合时间紧、压力高、先交最低可用结果。
- 方案二：平衡执行，适合正常推进，细节和速度均衡。
- 方案三：缓慢稳妥，适合疲劳、长期目标或需要低压推进。

三个方案还要体现这些维度差异：

- 从急到缓。
- 从详细到简略。
- 从长时间到短时间，或从完整版本到最小可行动作。

用户选择区必须提供四个按钮：

- 执行方案一
- 执行方案二
- 执行方案三
- 否，重新生成

选择方案后，生成任务总览与任务卡组。重新生成时保留原始输入，刷新三个方案。

## 4. 任务总览流程图

选择执行方案后，必须先生成一个新颖、简洁的任务总览流程图。

流程图要求：

- 不是复杂甘特图，不做后台项目管理感。
- 使用轻量节点、连线、进度状态表达任务路径。
- 每个节点代表一个阶段或一组卡片。
- 节点颜色表达状态：未开始、进行中、完成、冻结、需要继续。
- 页面上能看到总任务完成程度。
- 用户可以从总览进入卡片执行。
- 流程图节点要能显示时间压力，例如“还有 25 分钟”“今晚前”“明早课前”。

建议状态颜色：

- 未开始：浅灰。
- 进行中：蓝色或青色。
- 完成：绿色。
- 冻结：冰蓝色。
- 奖励：金色或暖色。
- 需要注意：橙色。

## 5. Deck 卡片交互

deck 页面是核心体验。它要像国外主流简洁滚动单词打卡页面一样清爽，也可参考《Reigns》式卡片决策交互，但内容必须是行动任务，不是单词。
参考游戏店的卡包/炉石传说的卡组，有一套牌，比如，目标：去高数课，那么，卡组就要有标识（名字）去高数课，然后表示图标是一摞卡，内部记载拆分后的目标卡。点击之后，进入类似王权的滑动决策。

Deck 的时间 UI 必须发生在任务卡片上，而不是只放在总览页。用户看一张卡时，应当立刻知道：这张卡预计用多久、是否接近截止、现在是平静/提醒/燃烧/过期中的哪一种状态。

### 5.1 卡片内容

每张任务卡至少包含：

- 任务标题。
- 一句话行动说明。
- 预计时间。
- 截止时间或建议完成窗口。
- 卡片顶部或边缘的时间 UI。
- 当前任务属于哪个总目标。
- 完成后会推进哪个节点。
- 卡背可记载简短鼓励或提示。

卡片内容必须是已经拆解过的任务，例如：

- “打开作业要求，圈出必须提交的 3 个点。”
- “用 10 分钟写出最低可提交版本。”
- “把课程表里的明天早八课程加入今日提醒。”

避免生成：

- “学习数学”这种过大的任务。
- “完成作业”这种未拆解任务。
- 单词卡式内容。

### 5.2 卡片时间 UI

每张任务卡必须内置时间 UI，用来表达任务的时间压力和行动节奏。

时间 UI 必须显示：

- 预计用时，例如 `10 min`。
- 剩余时间或建议开始时间，例如 `剩 25 min`、`今晚 20:00 前`、`明早课前`。
- 时间压力状态，例如 calm、warm、hot、burning、expired。
- 一个视觉化时间条、环形计时器、火焰边缘或燃烧进度。
- 当前卡片是否已经开始计时。

时间 UI 状态定义：

```text
calm：时间充足，卡片边缘保持冷静浅色。
warm：需要开始，出现暖色提示线。
hot：接近截止，卡片边缘出现火星和轻微闪动。
burning：进入快速燃烧，倒计时强提醒，但不能羞辱用户。
expired：错过最佳时间，进入冻结/重新安排/碎裂反馈。
```

视觉要求：

- 时间 UI 是卡片的一部分，可以放在卡片顶部、右上角、底部进度轨或卡片边框。
- 不要把时间 UI 做成复杂番茄钟页面。
- 默认状态要克制；只有 hot / burning 才明显升温。
- burning 不是惩罚，而是提醒用户“这张卡正在接近最后可行动窗口”。
- expired 后不要直接骂用户失败，要提示“这张卡错过了最佳窗口，系统可以帮你重新安排”。

交互要求：

- 第一次打开卡片时，可以显示预计时间，不强制开始倒计时。
- 点击卡片一次：展开详情或显示时间说明。
- 点击两下：播放打火石式音效或视觉反馈，出现火星子，表示开始专注计时。
- 点击三下：进入快速燃烧模式，时间 UI 变为 burning，显示短倒计时。
- 用户完成卡片后，记录实际用时。
- 用户冻结卡片后，记录冻结发生时的剩余时间，并让 AI 按轻重缓急找新时间重新推送。

燃烧效果要求：

- 卡片边缘出现暖色光线或小火星。
- burning 阶段可以有轻微火焰动效、边框升温、进度条快速减少。
- 不使用夸张大火覆盖正文，不能影响阅读任务内容。
- 快速燃烧模式结束时，如果用户未完成，进入“是否冻结/重新安排”的询问。
- burning 结果必须写入 proof，例如“快速燃烧 6 分钟后完成”或“燃烧结束后转入重新安排”。

### 5.3 滑动行为

必须支持这些交互：

- 右滑：标记当前任务已完成。
- 左滑：也可标记当前任务已完成，用于让左右滑都成为快速完成动作。
- 下滑：显示状态栏，展示总任务总览和完成情况。
- 继续下滑：触发冰冻特效，并询问用户是否还要继续完成该任务。如果否，卡片碎掉，如果是，进入待办，按照事件的轻重缓急找个时间重新推送。
- 点击两下：出现打火石的音效或视觉反馈，然后出现火星子，开始计时。
- 点击三下：进入快速燃烧模式。
注意：燃烧效果来自时间 UI，不是独立玩法。
下滑状态栏必须显示：

- 总任务名称。
- 当前完成百分比。
- 已完成卡片数量。
- 剩余卡片数量。
- 当前节点状态。
- 一个图形化完成程度，例如环形进度或横向进度条。
- 当前卡片时间状态，例如 calm / warm / hot / burning / expired。
- 当前卡片实际已用时间和剩余时间。

继续下滑冰冻效果要求：

- 页面出现冰蓝色冻结视觉。
- 卡片或背景有冻结/霜化感。
- 显示问题：“你还想继续完成这个任务吗？”
- 提供按钮：“继续完成”和“先冻结”。
- 选择继续完成时，保留当前卡并降低压力文案。
- 选择先冻结时，把卡片状态记录为 frozen，并进入下一张或返回总览。
- 如果用户选择“不继续”，可以播放卡片碎裂或冰裂效果，但文案必须保持温和。
- frozen 卡片必须进入待办/重新安排池，由系统按照轻重缓急找新时间重新推送。

### 5.4 完成一摞卡后的奖励

当一组卡片完成后，显示奖励卡片页面。

奖励页面要求：

- 不是游戏化过度的低级经验值页面。
- 使用正反馈语言，强调“你把一个目标推进成了可见证据”。
- 可显示完成节点、用时、完成数量、下一步建议。
- 显示时间表现，例如“比预计快 4 分钟完成”“燃烧模式完成 1 张卡”“冻结后重新安排 1 张卡”。
- 奖励卡必须写入 proof 模块。

## 6. Proof 模块

proof 模块负责把用户行为变成可见记录。

必须展示：

- 今日完成目标数。
- 继续完成中的目标。
- 冻结任务数量。
- 已获得奖励卡数量。
- 今日实际投入时间。
- burning 模式完成次数。
- frozen 后重新安排次数。
- 每个目标的完成百分比。
- 彩色记录表。
- 图形统计。
- AI 总结文档。

彩色记录表建议列：

```text
目标 | 来源 | 当前状态 | 完成度 | 完成卡片 | 冻结卡片 | 实际用时 | 时间状态 | 最近行动 | 下一步建议
```

状态示例：

- completed
- in-progress
- frozen
- rewarded
- needs-review

AI 总结文档示例：

```text
今天你完成了 2 个阶段目标，其中 1 个来自课程表任务，1 个来自作业通知。
你有 1 张卡片选择了先冻结，系统已保留上下文，适合明天继续。
你在 1 张卡片上使用了快速燃烧模式，并在 6 分钟内完成了最低可行动作。
最有效的推进方式是先完成 10 分钟内能结束的小任务。
```

## 7. 状态对象与数据结构

实现时至少设计这些状态对象。可以使用 Zustand、React state 或其他本地状态方案；MVP 优先本地状态和 localStorage。

### 7.1 inputs

用于保存用户输入与 mock 解析结果。

字段建议：

```ts
type InputsState = {
  text: string;
  attachments: UploadedAttachment[];
  imageSchedule: UploadedImage | null;
  parsedText: string;
  sourceType: "text" | "attachment" | "image" | "mixed";
};
```

### 7.2 plans

用于保存 AI 生成的方案。

字段建议：

```ts
type PlanOption = {
  id: "plan-1" | "plan-2" | "plan-3";
  name: string;
  style: "urgent" | "balanced" | "gentle";
  summary: string;
  estimatedTime: string;
  detailLevel: "high" | "medium" | "low";
  steps: string[];
};

type PlansState = {
  goalUnderstanding: string;
  constraints: string[];
  options: PlanOption[];
  selectedPlanId: string | null;
  regenerateCount: number;
};
```

### 7.3 taskFlow

用于保存总览流程图。

字段建议：

```ts
type TaskFlowNode = {
  id: string;
  title: string;
  status: "not-started" | "active" | "completed" | "frozen" | "rewarded" | "attention";
  progress: number;
  timeLabel: string;
  urgencyStage: "calm" | "warm" | "hot" | "burning" | "expired";
};

type TaskFlowState = {
  title: string;
  nodes: TaskFlowNode[];
  edges: { from: string; to: string }[];
  overallProgress: number;
};
```

### 7.4 deck

用于保存卡组与当前卡。

字段建议：

```ts
type TaskCard = {
  id: string;
  deckId: string;
  flowNodeId: string;
  title: string;
  action: string;
  estimatedMinutes: number;
  deadlineAt: string | null;
  suggestedStartAt: string | null;
  startedAt: string | null;
  elapsedSeconds: number;
  remainingSeconds: number | null;
  urgencyStage: "calm" | "warm" | "hot" | "burning" | "expired";
  burnLevel: 0 | 1 | 2 | 3;
  status: "queued" | "active" | "completed" | "frozen" | "rewarded";
  encouragement: string;
};

type DeckState = {
  decks: TaskDeck[];
  activeDeckId: string | null;
  currentCardId: string | null;
  completedCardIds: string[];
  frozenCardIds: string[];
  rewardCards: RewardCard[];
  rescheduleQueue: string[];
  activeTimeMode: "idle" | "timing" | "burning" | "paused";
};
```

### 7.5 proofs

用于保存行动记录。

字段建议：

```ts
type ProofRecord = {
  id: string;
  goalTitle: string;
  source: "text" | "attachment" | "image" | "mixed";
  status: "completed" | "in-progress" | "frozen" | "rewarded" | "needs-review";
  progress: number;
  completedCards: number;
  frozenCards: number;
  actualMinutes: number;
  timeStatus: "on-time" | "burning-completed" | "frozen-rescheduled" | "expired";
  lastAction: string;
  nextSuggestion: string;
  createdAt: string;
};

type ProofsState = {
  records: ProofRecord[];
  summaryDocument: string;
};
```

## 8. Mock AI 要求

MVP 阶段不要接真实 OCR、真实后端、真实 OpenAI API。先实现 mock AI，确保流程稳定。

必须提供 mock 函数：

```ts
mockAnalyzeInput(input)
mockGeneratePlanOptions(analysis)
mockRegeneratePlanOptions(input, previousOptions)
mockGenerateTaskFlow(selectedPlan)
mockGenerateDeckFromPlan(selectedPlan, taskFlow)
mockGenerateTimePlanForCard(card, selectedPlan)
mockUpdateCardUrgency(card, now)
mockRescheduleFrozenCard(card, taskFlow)
mockGenerateProofSummary(proofs)
```

mock 数据要有真实感，至少覆盖：

- 一句话目标。
- 作业通知。
- 图片课程表 mock 解析。

## 9. 视觉风格

整体风格关键词：

- 新颖。
- 简洁。
- 轻量。
- 现代。
- 有颜色，但不花。
- 少文字说明，多图形状态。
- 不做后台 dashboard。
- 不做营销落地页。

具体要求：

- 第一屏就是可用的 input，不要先做大篇幅介绍。
- 顶部子菜单清晰、可点击、有当前状态。
- input 像 AI 对话输入框，但不要完全复制 ChatGPT。
- deck 卡片要大、安静、可滑动，移动端也能用。
- 卡片时间 UI 要像卡面的一部分，不要像外部插件；calm 时安静，burning 时才明显。
- 燃烧、火星、冰冻效果要服务于任务状态，不能遮挡卡片正文。
- proof 表格要彩色但克制，像行动记录，不像 Excel。
- 卡片、按钮、进度图要保持稳定尺寸，避免文字撑破布局。
- 图标优先使用 lucide-react。
- 不要使用大面积单一紫色、深蓝、棕橙、米黄色主题。

## 10. 实现限制

- 先做 Web MVP。
- 优先 Next.js App Router + TypeScript + Tailwind CSS。
- 可使用 Zustand 做状态管理。
- 可使用 Framer Motion 做卡片滑动和冰冻动效。
- 可使用 CSS animation 或 Framer Motion 做火星、燃烧、时间条动效。
- 可使用 localStorage 保存历史卡组与 proof。
- 不接真实 OCR。
- 不接真实后端。
- 不接真实 OpenAI API。
- 不做登录注册。
- 不做复杂日历同步。
- 不做普通 Todo 列表。

## 11. 推荐页面与组件

推荐页面：

```text
app/page.tsx                 // 主界面，包含 input / deck / proof 三模式
app/layout.tsx
```

如果使用路由模式，也可以：

```text
app/input/page.tsx
app/deck/page.tsx
app/proof/page.tsx
```

推荐组件：

```text
components/TopModeTabs.tsx
components/input/InputComposer.tsx
components/input/PlanModePanel.tsx
components/input/PlanOptionCard.tsx
components/flow/TaskFlowOverview.tsx
components/deck/DeckLibrary.tsx
components/deck/SwipeTaskCard.tsx
components/deck/CardTimeUI.tsx
components/deck/BurnTimer.tsx
components/deck/DeckStatusBar.tsx
components/deck/FreezePrompt.tsx
components/deck/RewardCard.tsx
components/proof/ProofDashboard.tsx
components/proof/ProofTable.tsx
components/proof/ProofCharts.tsx
components/proof/SummaryDocument.tsx
lib/mock-ai.ts
lib/types.ts
store/useCodeXStore.ts
```

## 12. 验收标准

最终必须能跑通这些场景：

1. 打开应用后看到顶部 `input / deck / proof` 三个子菜单。
2. 点击三个子菜单能切换不同页面模式。
3. 在 input 输入一句话目标后，能生成 AI 分析和三个执行方案。
4. 点击“否，重新生成”能刷新三个方案。
5. 点击“执行方案一 / 二 / 三”任意一个后，生成任务总览流程图。
6. 从任务总览进入 deck，看到一张已拆解任务卡。
7. 卡片上能看到时间 UI，包括预计用时、剩余时间或建议时间窗口、时间压力状态。
8. 点击两下卡片后，出现火星反馈并开始计时。
9. 点击三下卡片后，进入快速燃烧模式，卡片时间 UI 变为 burning。
10. 左滑或右滑卡片后，当前卡标记完成，进度和实际用时更新。
11. 下滑卡片后，显示状态栏、图形完成程度、当前时间状态和已用时间。
12. 继续下滑后，出现冰冻特效和“继续完成 / 先冻结”询问。
13. 选择“先冻结”后，该卡记录为 frozen，并进入重新安排队列。
14. 完成一组卡片后，显示正反馈奖励卡，包含时间表现。
15. proof 页面能看到彩色记录表、图形统计、实际用时、燃烧/冻结记录和 AI 总结文档。
16. 刷新页面后，历史卡组、时间状态和 proof 记录尽量保留。

技术验收：

```bash
pnpm lint
pnpm build
```

如果项目配置了测试，也要通过：

```bash
pnpm test
```

## 13. 执行方式

请按以下顺序实现：

1. 初始化项目和基础样式。
2. 实现顶部 `input / deck / proof` 子菜单切换。
3. 实现 input 输入框和 mock AI 方案生成。
4. 实现方案选择与重新生成。
5. 实现任务总览流程图。
6. 实现 deck 历史卡组和单张任务卡。
7. 实现卡片时间 UI：预计时间、时间压力、计时、燃烧状态。
8. 实现左右滑完成、下滑状态栏、继续下滑冻结。
9. 实现冻结后的重新安排队列。
10. 实现奖励卡，并把时间表现写入奖励内容。
11. 实现 proof 彩色表格、图形统计、实际用时、燃烧/冻结总结文档。
12. 加 localStorage 持久化。
13. 跑 lint/build，修复错误。

完成后输出：

- 改动摘要。
- 如何运行。
- 验证结果。
- 仍然保留的 mock 能力。
- 后续可接真实 OCR / OpenAI API / 后端的扩展点。
