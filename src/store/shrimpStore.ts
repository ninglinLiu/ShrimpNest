import { create } from 'zustand';
import type { Agent } from '../data/agents';
import { KING_AGENT } from '../data/agents';
import type { ChatMessage, ActionCard, StatusUpdate } from '../data/scenarios';

export interface StatusMetric {
  key: string;
  label: string;
  icon: string;
  value: number;
  maxValue: number;
  unit: string;
  color: string;
  trend?: 'up' | 'down' | 'stable';
}

export interface ShrimpState {
  // Agent selection
  selectedAgent: Agent | null;
  activeAgentIds: Set<string>;

  // Chat
  messages: ChatMessage[];
  isTyping: boolean;
  typingAgentId: string | null;

  // Status metrics
  metrics: StatusMetric[];

  // Scenario
  currentScenarioId: string | null;
  isPlayingScenario: boolean;

  // Neural Links highlights
  highlightedNodes: string[];
  highlightedLinks: string[];

  // Action cards
  actionCards: ActionCard[];

  // UI state
  theme: string;
  leftPanelTab: 'core' | 'all';
  rightPanelTab: 'status' | 'neural' | 'detail';

  // Actions
  selectAgent: (agent: Agent | null) => void;
  setActiveAgents: (ids: string[]) => void;
  addMessage: (msg: ChatMessage) => void;
  setMessages: (msgs: ChatMessage[]) => void;
  clearMessages: () => void;
  setTyping: (typing: boolean, agentId?: string | null) => void;
  updateMetric: (key: string, value: number, trend?: 'up' | 'down' | 'stable') => void;
  applyStatusUpdates: (updates: StatusUpdate[]) => void;
  setCurrentScenario: (id: string | null) => void;
  setIsPlayingScenario: (playing: boolean) => void;
  setHighlights: (nodes: string[], links: string[]) => void;
  clearHighlights: () => void;
  addActionCard: (card: ActionCard) => void;
  clearActionCards: () => void;
  setTheme: (theme: string) => void;
  setLeftPanelTab: (tab: 'core' | 'all') => void;
  setRightPanelTab: (tab: 'status' | 'neural' | 'detail') => void;
}

const defaultMetrics: StatusMetric[] = [
  { key: 'calories', label: '今日热量', icon: '🔥', value: 0, maxValue: 2000, unit: 'kcal', color: '#ff8c42', trend: 'stable' },
  { key: 'sleep', label: '睡眠质量', icon: '🌙', value: 78, maxValue: 100, unit: '%', color: '#7b6cf6', trend: 'stable' },
  { key: 'mood', label: '情绪指数', icon: '🫀', value: 72, maxValue: 100, unit: '%', color: '#ff6b9d', trend: 'stable' },
  { key: 'spending', label: '支出风险', icon: '💰', value: 35, maxValue: 100, unit: '%', color: '#c8a84b', trend: 'stable' },
  { key: 'social', label: '社交连接', icon: '🤝', value: 60, maxValue: 100, unit: '%', color: '#e91e8c', trend: 'stable' },
  { key: 'energy', label: '活力指数', icon: '⚡', value: 68, maxValue: 100, unit: '%', color: '#3ddc84', trend: 'stable' },
];

const welcomeMessages: ChatMessage[] = [
  {
    id: 'welcome-1',
    role: 'king',
    agentId: 'king',
    agentName: '虾王',
    content: '虾巢系统已上线。20 只龙虾 Agent 就绪，等待指令。',
    delay: 0,
  },
  {
    id: 'welcome-2',
    role: 'king',
    agentId: 'king',
    agentName: '虾王',
    content: '你可以直接告诉我你今天的状况——吃了什么、心情如何、钱够不够用——我来协调军团给你一个可执行的方案。',
    delay: 0,
  },
  {
    id: 'welcome-3',
    role: 'system',
    content: '或者点击下方演示场景，直接看虾巢如何运作。',
    delay: 0,
  },
];

export const useShrimpStore = create<ShrimpState>((set, get) => ({
  selectedAgent: KING_AGENT,
  activeAgentIds: new Set(['king']),
  messages: welcomeMessages,
  isTyping: false,
  typingAgentId: null,
  metrics: defaultMetrics,
  currentScenarioId: null,
  isPlayingScenario: false,
  highlightedNodes: [],
  highlightedLinks: [],
  actionCards: [],
  theme: 'default',
  leftPanelTab: 'core',
  rightPanelTab: 'status',

  selectAgent: (agent) => set({ selectedAgent: agent }),

  setActiveAgents: (ids) => set({ activeAgentIds: new Set(ids) }),

  addMessage: (msg) =>
    set((state) => ({ messages: [...state.messages, msg] })),

  setMessages: (msgs) => set({ messages: msgs }),

  clearMessages: () => set({ messages: welcomeMessages }),

  setTyping: (typing, agentId = null) =>
    set({ isTyping: typing, typingAgentId: agentId }),

  updateMetric: (key, value, trend) =>
    set((state) => ({
      metrics: state.metrics.map((m) =>
        m.key === key ? { ...m, value: Math.max(0, Math.min(m.maxValue, value)), trend: trend ?? m.trend } : m
      ),
    })),

  applyStatusUpdates: (updates) => {
    const state = get();
    updates.forEach(({ key, value, delta, delay }) => {
      setTimeout(() => {
        const metric = state.metrics.find((m) => m.key === key);
        if (metric) {
          const newValue = delta !== undefined ? metric.value + delta : value;
          const trend = delta !== undefined ? (delta > 0 ? 'up' : 'down') : 'stable';
          get().updateMetric(key, newValue, trend);
        }
      }, delay);
    });
  },

  setCurrentScenario: (id) => set({ currentScenarioId: id }),

  setIsPlayingScenario: (playing) => set({ isPlayingScenario: playing }),

  setHighlights: (nodes, links) =>
    set({ highlightedNodes: nodes, highlightedLinks: links }),

  clearHighlights: () => set({ highlightedNodes: [], highlightedLinks: [] }),

  addActionCard: (card) =>
    set((state) => ({ actionCards: [...state.actionCards, card] })),

  clearActionCards: () => set({ actionCards: [] }),

  setTheme: (theme) => {
    document.documentElement.setAttribute('data-theme', theme === 'default' ? '' : theme);
    set({ theme });
  },

  setLeftPanelTab: (tab) => set({ leftPanelTab: tab }),

  setRightPanelTab: (tab) => set({ rightPanelTab: tab }),
}));

// Derived helpers
export const useSelectedAgent = () => useShrimpStore((s) => s.selectedAgent);
export const useMessages = () => useShrimpStore((s) => s.messages);
export const useMetrics = () => useShrimpStore((s) => s.metrics);
export const useActionCards = () => useShrimpStore((s) => s.actionCards);
export const useHighlights = () =>
  useShrimpStore((s) => ({ nodes: s.highlightedNodes, links: s.highlightedLinks }));
