import { useCallback, useRef } from 'react';
import { useShrimpStore } from '../store/shrimpStore';
import type { DemoScenario, ChatMessage } from '../data/scenarios';

export function useOrchestrator() {
  const store = useShrimpStore();
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const playScenario = useCallback(
    (scenario: DemoScenario) => {
      // Reset state
      clearAllTimeouts();
      store.clearMessages();
      store.clearActionCards();
      store.clearHighlights();
      store.setIsPlayingScenario(true);
      store.setCurrentScenario(scenario.id);
      store.setRightPanelTab('status');

      // Activate involved agents visually
      store.setActiveAgents(scenario.involvedAgentIds);

      // Schedule messages with delays
      let baseDelay = 300;
      const addedDelays: Record<string, number> = {};

    scenario.messages.forEach((msg) => {
      const absoluteDelay = baseDelay + msg.delay;
      addedDelays[msg.id] = absoluteDelay;

        const t1 = setTimeout(() => {
          // Show typing indicator before agent messages
          if (msg.role === 'agent' || msg.role === 'king') {
            store.setTyping(true, msg.agentId || null);
          }
        }, absoluteDelay - 400);
        timeoutsRef.current.push(t1);

        const t2 = setTimeout(() => {
          store.setTyping(false);
          store.addMessage(msg);

          // Highlight dispatch messages
          if (msg.isDispatch && msg.involvedAgents) {
            store.setHighlights(
              [msg.agentId || 'king', ...msg.involvedAgents],
              []
            );
          }
        }, absoluteDelay);
        timeoutsRef.current.push(t2);

        baseDelay = absoluteDelay;
      });

      // Schedule Neural Links highlights
      const highlightDelay = baseDelay + 500;
      const t3 = setTimeout(() => {
        store.setHighlights(scenario.highlightNodes, []);
        store.setRightPanelTab('neural');
      }, highlightDelay);
      timeoutsRef.current.push(t3);

      // Schedule status updates
      scenario.statusUpdates.forEach(({ key, value, delta, delay }) => {
        const t = setTimeout(() => {
          const metrics = useShrimpStore.getState().metrics;
          const metric = metrics.find((m) => m.key === key);
          if (metric) {
            const newValue = delta !== undefined ? metric.value + delta : value;
            const trend = delta !== undefined ? (delta > 0 ? 'up' : 'down') : 'stable';
            store.updateMetric(key, newValue, trend);
          }
        }, baseDelay + delay);
        timeoutsRef.current.push(t);
      });

      // Schedule action cards
      scenario.actionCards.forEach((card) => {
        const t = setTimeout(() => {
          store.addActionCard(card);
        }, baseDelay + card.delay);
        timeoutsRef.current.push(t);
      });

      // Mark scenario as finished
      const totalDelay = baseDelay + 2000 + Math.max(...scenario.actionCards.map((c) => c.delay), 0);
      const t4 = setTimeout(() => {
        store.setIsPlayingScenario(false);
      }, totalDelay);
      timeoutsRef.current.push(t4);
    },
    [store, clearAllTimeouts]
  );

  const sendUserMessage = useCallback(
    (content: string) => {
      if (!content.trim()) return;

      // Add user message immediately
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: content.trim(),
        delay: 0,
      };
      store.addMessage(userMsg);

      // King shrimp acknowledges
      store.setTyping(true, 'king');
      const t1 = setTimeout(() => {
        store.setTyping(false);
        const kingMsg: ChatMessage = {
          id: `king-${Date.now()}`,
          role: 'king',
          agentId: 'king',
          agentName: '虾王',
          content: '信号已收到。正在分析你的需求，调度相应的虾——请稍等。\n\n（可以点击下方演示场景，看虾巢完整运作流程。）',
          delay: 0,
          involvedAgents: [],
        };
        store.addMessage(kingMsg);
      }, 1200);

      return () => clearTimeout(t1);
    },
    [store]
  );

  const stopScenario = useCallback(() => {
    clearAllTimeouts();
    store.setIsPlayingScenario(false);
    store.setTyping(false);
  }, [clearAllTimeouts, store]);

  return { playScenario, sendUserMessage, stopScenario };
}
