// ShrimpNest - 3个核心Demo场景的完整mock数据

export type MessageRole = 'user' | 'king' | 'agent' | 'system';
export type CardType = 'diet' | 'sleep' | 'social' | 'finance' | 'action' | 'reminder';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  agentId?: string;
  agentName?: string;
  content: string;
  delay: number; // ms after previous message
  involvedAgents?: string[];
  isDispatch?: boolean;
}

export interface StatusUpdate {
  key: string;
  label: string;
  value: number;
  maxValue: number;
  unit: string;
  delta?: number;
  delay: number;
}

export interface ActionCard {
  id: string;
  type: CardType;
  title: string;
  subtitle: string;
  items: string[];
  copyable?: string;
  tags: string[];
  priority: 'high' | 'medium' | 'low';
  delay: number;
}

export interface DemoScenario {
  id: string;
  title: string;
  subtitle: string;
  userInput: string;
  triggerLabel: string;
  involvedAgentIds: string[];
  highlightNodes: string[];
  messages: ChatMessage[];
  statusUpdates: StatusUpdate[];
  actionCards: ActionCard[];
}

// ─── 场景1：饮食输入 → 营养/作息/情绪三虾联动 ────────────────────────────
const scenario1: DemoScenario = {
  id: 'scenario1',
  title: '饮食分析联动',
  subtitle: '吃完饭，虾巢自动分析你的今日状态',
  userInput: '今天中午吃了红烧肉、米饭和青菜，晚上打算吃泡面凑合一下。',
  triggerLabel: '🥗 饮食联动',
  involvedAgentIds: ['king', 'nutrition', 'sleep', 'emotion'],
  highlightNodes: ['king', 'nutrition', 'sleep', 'emotion'],
  messages: [
    {
      id: 's1-u1',
      role: 'user',
      content: '今天中午吃了红烧肉、米饭和青菜，晚上打算吃泡面凑合一下。',
      delay: 0,
    },
    {
      id: 's1-k1',
      role: 'king',
      agentId: 'king',
      agentName: '虾王',
      content: '收到。饮食记录已接收，正在调度营养虾、作息虾、情绪虾进行联合分析——',
      delay: 800,
      isDispatch: true,
      involvedAgents: ['nutrition', 'sleep', 'emotion'],
    },
    {
      id: 's1-a1',
      role: 'agent',
      agentId: 'nutrition',
      agentName: '营养虾 NTR-7',
      content: '午餐分析完毕：红烧肉约580kcal，总摄入约850kcal。警告 → 脂肪摄入偏高（约38g，建议≤30g）。晚餐若吃泡面，今日钠摄入将严重超标（预计达2800mg，建议≤2000mg）。建议改为：水煮蛋+番茄汤+杂粮饼，热量约280kcal，更有利于明日精力恢复。',
      delay: 1200,
    },
    {
      id: 's1-a2',
      role: 'agent',
      agentId: 'sleep',
      agentName: '作息虾 RHY-3',
      content: '高脂高钠饮食将影响今晚睡眠质量。建议：① 晚饭时间控制在19:00前 ② 21:30后不进食 ③ 睡前30分钟可喝一杯温牛奶中和影响。今晚预计睡眠深度 -15%，已加入修复建议。',
      delay: 1800,
    },
    {
      id: 's1-a3',
      role: 'agent',
      agentId: 'emotion',
      agentName: '情绪虾 MOD-5',
      content: '检测到饮食-情绪关联信号：高碳水+高脂肪饮食后2-3小时，血糖波动可能导致情绪低落感。建议今晚18:00安排15分钟散步，激活多巴胺回路，对冲疲劳感。',
      delay: 2400,
    },
    {
      id: 's1-k2',
      role: 'king',
      agentId: 'king',
      agentName: '虾王',
      content: '三虾联动分析完成。核心结论：今日饮食需纠偏，已生成《今晚行动卡》→ 包含替换晚餐方案 + 睡眠保护措施 + 情绪疏导建议。执行建议已就绪。',
      delay: 3200,
      involvedAgents: ['nutrition', 'sleep', 'emotion'],
    },
  ],
  statusUpdates: [
    { key: 'calories', label: '今日热量', value: 850, maxValue: 2000, unit: 'kcal', delta: 850, delay: 1200 },
    { key: 'sleep', label: '预测睡眠质量', value: 62, maxValue: 100, unit: '%', delta: -15, delay: 1800 },
    { key: 'mood', label: '情绪指数', value: 65, maxValue: 100, unit: '%', delta: -8, delay: 2400 },
    { key: 'sodium', label: '钠摄入预警', value: 78, maxValue: 100, unit: '%', delta: 28, delay: 1200 },
  ],
  actionCards: [
    {
      id: 's1-card1',
      type: 'diet',
      title: '今晚替换晚餐方案',
      subtitle: '营养虾 × 作息虾 联合出品',
      items: [
        '水煮蛋 2个 (~140kcal)',
        '番茄蛋花汤 1碗 (~80kcal)',
        '杂粮饼 1张 (~60kcal)',
        '总热量：~280kcal，钠摄入控制在600mg以内',
      ],
      tags: ['低钠', '易消化', '护睡眠'],
      priority: 'high',
      delay: 3200,
    },
    {
      id: 's1-card2',
      type: 'sleep',
      title: '今晚睡眠保护计划',
      subtitle: '作息虾 RHY-3 出品',
      items: [
        '19:00 前完成晚餐',
        '21:30 放下手机，开启夜间模式',
        '22:00 温牛奶 1杯（中和高脂影响）',
        '22:30 目标入睡',
      ],
      tags: ['睡眠修复', '今晚执行', '高优先级'],
      priority: 'high',
      delay: 3600,
    },
  ],
};

// ─── 场景2：情绪低落 → 情绪/社交/日程联动 ────────────────────────────────
const scenario2: DemoScenario = {
  id: 'scenario2',
  title: '情绪低落联动',
  subtitle: '孤独感袭来，虾巢给你一个可执行的解法',
  userInput: '今天有点孤独，不太想说话，但又感觉很想被人关心。',
  triggerLabel: '🫀 情绪联动',
  involvedAgentIds: ['king', 'emotion', 'social', 'schedule'],
  highlightNodes: ['king', 'emotion', 'social', 'schedule'],
  messages: [
    {
      id: 's2-u1',
      role: 'user',
      content: '今天有点孤独，不太想说话，但又感觉很想被人关心。',
      delay: 0,
    },
    {
      id: 's2-k1',
      role: 'king',
      agentId: 'king',
      agentName: '虾王',
      content: '情绪信号已捕获。这是一个典型的"矛盾孤独态"——需要连接，但又没有主动出击的能量。正在调度情绪虾优先响应，社交虾准备生成低成本连接方案，日程虾加入今晚修复计划——',
      delay: 600,
      isDispatch: true,
      involvedAgents: ['emotion', 'social', 'schedule'],
    },
    {
      id: 's2-a1',
      role: 'agent',
      agentId: 'emotion',
      agentName: '情绪虾 MOD-5',
      content: '检测到：矛盾性孤独感（渴望连接 + 社交回避共存）。这很正常，独居状态下发生率约34%。不需要"强迫自己去社交"，而是给自己创造一个"被动温暖"的触点就够了。已标记今日情绪状态：黄色预警。建议不要独自待在家里超过3小时不做任何输出。',
      delay: 1000,
    },
    {
      id: 's2-a2',
      role: 'agent',
      agentId: 'social',
      agentName: '社交虾 SOC-8',
      content: '低能量社交方案已生成。以下消息可直接发送给一位你想起来的朋友 ↓',
      delay: 1800,
    },
    {
      id: 's2-a2b',
      role: 'agent',
      agentId: 'social',
      agentName: '社交虾 SOC-8',
      content: '"最近怎样？突然想起你了，不用特地回，就是想说一声。"\n\n这条消息门槛极低，对方不需要即时回复，但连接已经建立。',
      delay: 2400,
    },
    {
      id: 's2-a3',
      role: 'agent',
      agentId: 'schedule',
      agentName: '日程虾 CAL-9',
      content: '今晚修复计划已安排：\n18:30 出门散步20分钟（移动优先）\n20:00 看一部你喜欢的剧（不需要思考的内容消费）\n21:30 写3行今日日记（输出清空感）\n23:00 目标入睡',
      delay: 3000,
    },
    {
      id: 's2-k2',
      role: 'king',
      agentId: 'king',
      agentName: '虾王',
      content: '三虾协同完成。今天不需要做很多，只需要做三件事：① 发出那条消息 ② 出去走走 ③ 今晚好好睡一觉。明天会好一点的。',
      delay: 3800,
      involvedAgents: ['emotion', 'social', 'schedule'],
    },
  ],
  statusUpdates: [
    { key: 'mood', label: '情绪指数', value: 42, maxValue: 100, unit: '%', delta: -18, delay: 1000 },
    { key: 'social', label: '社交连接度', value: 30, maxValue: 100, unit: '%', delta: -20, delay: 1800 },
    { key: 'sleep', label: '预测睡眠质量', value: 55, maxValue: 100, unit: '%', delta: -10, delay: 3000 },
    { key: 'energy', label: '活力指数', value: 45, maxValue: 100, unit: '%', delta: -15, delay: 3000 },
  ],
  actionCards: [
    {
      id: 's2-card1',
      type: 'social',
      title: '可直接发送的消息',
      subtitle: '社交虾 SOC-8 生成 · 低门槛触发',
      items: ['"最近怎样？突然想起你了，不用特地回，就是想说一声。"'],
      copyable: '最近怎样？突然想起你了，不用特地回，就是想说一声。',
      tags: ['低门槛', '可直接发送', '维系关系'],
      priority: 'high',
      delay: 2400,
    },
    {
      id: 's2-card2',
      type: 'action',
      title: '今晚情绪修复计划',
      subtitle: '情绪虾 × 日程虾 联合出品',
      items: [
        '18:30 出门散步 20 分钟',
        '20:00 看一集喜欢的剧',
        '21:30 写 3 行今日日记',
        '23:00 目标入睡',
      ],
      tags: ['情绪修复', '今晚', '简单可执行'],
      priority: 'medium',
      delay: 3800,
    },
  ],
};

// ─── 场景3：预算焦虑 → 财务/营养/社交/日程四虾联动 ───────────────────────
const scenario3: DemoScenario = {
  id: 'scenario3',
  title: '预算纠偏联动',
  subtitle: '月末钱不够，虾巢帮你找回节奏',
  userInput: '我这个月花钱有点超了，下个月感觉要穷了，有点焦虑。',
  triggerLabel: '💰 预算联动',
  involvedAgentIds: ['king', 'finance', 'nutrition', 'social', 'schedule'],
  highlightNodes: ['king', 'finance', 'nutrition', 'social', 'schedule'],
  messages: [
    {
      id: 's3-u1',
      role: 'user',
      content: '我这个月花钱有点超了，下个月感觉要穷了，有点焦虑。',
      delay: 0,
    },
    {
      id: 's3-k1',
      role: 'king',
      agentId: 'king',
      agentName: '虾王',
      content: '财务压力信号已接收。这类焦虑可以被解构——调度财务虾先做分析，营养虾给出省钱饮食方案，社交虾给出低成本社交策略，日程虾生成三天纠偏计划——',
      delay: 600,
      isDispatch: true,
      involvedAgents: ['finance', 'nutrition', 'social', 'schedule'],
    },
    {
      id: 's3-a1',
      role: 'agent',
      agentId: 'finance',
      agentName: '财务虾 FIN-2',
      content: '预算压力分析：本月超支通常由以下3类构成 → ① 外卖/餐饮 ② 冲动消费 ③ 社交支出。建议立即启动"三日冷静期"：暂停非必要支出，先稳住现金流再做规划。三天节省潜力：如果执行饮食方案 + 减少外卖，可节省约180-240元。',
      delay: 1000,
    },
    {
      id: 's3-a2',
      role: 'agent',
      agentId: 'nutrition',
      agentName: '营养虾 NTR-7',
      content: '省钱饮食方案已生成（3天，每天饮食成本控制在25-35元以内）：\n早餐：燕麦 + 煮鸡蛋（≈5元）\n午餐：自带便当或食堂套餐（≈12元）\n晚餐：番茄炒蛋 + 米饭（≈8元）\n营养不缩水，钱包有救了。',
      delay: 1800,
    },
    {
      id: 's3-a3',
      role: 'agent',
      agentId: 'social',
      agentName: '社交虾 SOC-8',
      content: '低成本社交方案：① 约朋友一起做饭（成本分摊，还有连接感）② 公园散步+咖啡（人均不超过15元）③ 分享一首歌或一篇文章给朋友（0成本，高质量联系）。不必因为钱少就切断社交——低成本连接同样有效。',
      delay: 2500,
    },
    {
      id: 's3-a4',
      role: 'agent',
      agentId: 'schedule',
      agentName: '日程虾 CAL-9',
      content: '三天纠偏计划已排入日程：\n今天：整理月度账单，找出超支来源\n明天：执行省钱饮食方案，午饭自带\n后天：规划下月预算，设置消费上限提醒',
      delay: 3200,
    },
    {
      id: 's3-k2',
      role: 'king',
      agentId: 'king',
      agentName: '虾王',
      content: '四虾联动完成。焦虑可以解构，钱的问题可以管理。三天纠偏方案已就绪，执行优先级：财务分析 → 饮食替换 → 日程安排 → 低成本社交维系。你不需要完全消失，只需要暂时降速。',
      delay: 4000,
      involvedAgents: ['finance', 'nutrition', 'social', 'schedule'],
    },
  ],
  statusUpdates: [
    { key: 'spending', label: '支出风险', value: 85, maxValue: 100, unit: '%', delta: 25, delay: 1000 },
    { key: 'calories', label: '今日热量', value: 0, maxValue: 2000, unit: 'kcal', delay: 1800 },
    { key: 'social', label: '社交连接度', value: 55, maxValue: 100, unit: '%', delta: -10, delay: 2500 },
    { key: 'mood', label: '情绪指数', value: 50, maxValue: 100, unit: '%', delta: -20, delay: 1000 },
  ],
  actionCards: [
    {
      id: 's3-card1',
      type: 'finance',
      title: '三天省钱饮食方案',
      subtitle: '营养虾 × 财务虾 联合出品',
      items: [
        '早餐：燕麦+煮鸡蛋 ≈5元',
        '午餐：自带便当/食堂套餐 ≈12元',
        '晚餐：番茄炒蛋+米饭 ≈8元',
        '每天饮食成本控制在 25-35 元',
        '三天节省潜力：180-240 元',
      ],
      tags: ['省钱', '营养不缩水', '可立即执行'],
      priority: 'high',
      delay: 1800,
    },
    {
      id: 's3-card2',
      type: 'action',
      title: '三天财务纠偏计划',
      subtitle: '财务虾 × 日程虾 联合出品',
      items: [
        '今天 20:00：整理本月账单，找出超支项',
        '明天：全天执行省钱方案，午饭自带',
        '后天 19:00：规划下月预算，设置消费提醒',
      ],
      tags: ['三天执行', '财务修复', '高优先级'],
      priority: 'high',
      delay: 4000,
    },
  ],
};

export const DEMO_SCENARIOS: DemoScenario[] = [scenario1, scenario2, scenario3];

export const getScenarioById = (id: string) =>
  DEMO_SCENARIOS.find((s) => s.id === id);
