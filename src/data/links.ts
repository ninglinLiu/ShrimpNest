// Neural Links - 虾之间的协作关系图数据

export interface NeuralNode {
  id: string;
  label: string;
  tier: 'core' | 'secondary' | 'reserve';
  color: string;
  size: number;
}

export interface NeuralLink {
  source: string;
  target: string;
  strength: number; // 0-1, affects line opacity/width
  label?: string;
}

export const NEURAL_NODES: NeuralNode[] = [
  { id: 'king', label: '虾王', tier: 'core', color: '#d4541a', size: 18 },
  { id: 'nutrition', label: '营养虾', tier: 'core', color: '#3ddc84', size: 12 },
  { id: 'sleep', label: '作息虾', tier: 'core', color: '#7b6cf6', size: 12 },
  { id: 'emotion', label: '情绪虾', tier: 'core', color: '#ff6b9d', size: 12 },
  { id: 'schedule', label: '日程虾', tier: 'core', color: '#00d4ff', size: 12 },
  { id: 'finance', label: '财务虾', tier: 'core', color: '#c8a84b', size: 12 },
  { id: 'fitness', label: '健身虾', tier: 'core', color: '#ff8c42', size: 11 },
  { id: 'social', label: '社交虾', tier: 'core', color: '#e91e8c', size: 11 },
  { id: 'study', label: '学习虾', tier: 'secondary', color: '#4fc3f7', size: 8 },
  { id: 'memory', label: '记忆虾', tier: 'secondary', color: '#ce93d8', size: 8 },
  { id: 'decision', label: '决策虾', tier: 'secondary', color: '#90a4ae', size: 8 },
  { id: 'shopping', label: '采购虾', tier: 'secondary', color: '#ffcc02', size: 8 },
];

export const NEURAL_LINKS: NeuralLink[] = [
  // 虾王连接所有核心虾
  { source: 'king', target: 'nutrition', strength: 0.9 },
  { source: 'king', target: 'sleep', strength: 0.9 },
  { source: 'king', target: 'emotion', strength: 0.9 },
  { source: 'king', target: 'schedule', strength: 0.9 },
  { source: 'king', target: 'finance', strength: 0.9 },
  { source: 'king', target: 'fitness', strength: 0.8 },
  { source: 'king', target: 'social', strength: 0.8 },
  // 核心虾之间的协作关系
  { source: 'nutrition', target: 'sleep', strength: 0.7, label: '饮食影响睡眠' },
  { source: 'nutrition', target: 'fitness', strength: 0.8, label: '营养-运动联动' },
  { source: 'nutrition', target: 'finance', strength: 0.6, label: '饮食预算' },
  { source: 'emotion', target: 'social', strength: 0.8, label: '情绪-社交联动' },
  { source: 'emotion', target: 'schedule', strength: 0.7, label: '情绪影响日程' },
  { source: 'emotion', target: 'sleep', strength: 0.7, label: '情绪影响睡眠' },
  { source: 'finance', target: 'social', strength: 0.6, label: '社交成本' },
  { source: 'finance', target: 'shopping', strength: 0.8, label: '采购预算' },
  { source: 'schedule', target: 'study', strength: 0.7, label: '学习时间块' },
  { source: 'fitness', target: 'sleep', strength: 0.6, label: '运动影响睡眠' },
  // 二级虾连接
  { source: 'king', target: 'study', strength: 0.5 },
  { source: 'king', target: 'memory', strength: 0.5 },
  { source: 'king', target: 'decision', strength: 0.5 },
  { source: 'king', target: 'shopping', strength: 0.4 },
  { source: 'memory', target: 'schedule', strength: 0.5 },
  { source: 'decision', target: 'finance', strength: 0.6 },
];

// 场景触发的高亮节点和连线定义
export const SCENARIO_HIGHLIGHTS: Record<string, { nodes: string[]; links: string[] }> = {
  scenario1: {
    nodes: ['king', 'nutrition', 'sleep', 'emotion'],
    links: ['king-nutrition', 'king-sleep', 'king-emotion', 'nutrition-sleep', 'emotion-sleep'],
  },
  scenario2: {
    nodes: ['king', 'emotion', 'social', 'schedule'],
    links: ['king-emotion', 'king-social', 'king-schedule', 'emotion-social', 'emotion-schedule'],
  },
  scenario3: {
    nodes: ['king', 'finance', 'nutrition', 'social', 'schedule'],
    links: ['king-finance', 'king-nutrition', 'king-social', 'king-schedule', 'nutrition-finance', 'finance-social'],
  },
};
