import { AnimatePresence, motion } from 'framer-motion';
import { useShrimpStore } from '../../store/shrimpStore';
import StatusDashboard from './StatusDashboard';
import NeuralLinks from '../graph/NeuralLinks';
import AgentDetail from '../cards/AgentDetail';
import ActionCard from './ActionCard';

type Tab = 'status' | 'neural' | 'detail';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'status', label: '状态', icon: '📊' },
  { id: 'neural', label: '神经链', icon: '🕸️' },
  { id: 'detail', label: '虾详情', icon: '🦞' },
];

export default function RightPanel() {
  const { rightPanelTab, setRightPanelTab, selectedAgent, actionCards } = useShrimpStore();

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tab bar */}
      <div
        className="flex-shrink-0 flex"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setRightPanelTab(tab.id)}
            className="flex-1 flex items-center justify-center gap-1 py-2 text-xs font-mono transition-all"
            style={{
              background: rightPanelTab === tab.id ? 'rgba(212, 84, 26, 0.1)' : 'transparent',
              color: rightPanelTab === tab.id ? 'var(--accent-primary)' : 'var(--text-dim)',
              borderBottom: rightPanelTab === tab.id ? '1px solid var(--accent-primary)' : '1px solid transparent',
            }}
          >
            <span style={{ fontSize: '10px' }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-hidden min-h-0">
        <AnimatePresence mode="wait">
          {rightPanelTab === 'status' && (
            <motion.div
              key="status"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full overflow-y-auto"
            >
              <StatusDashboard />
            </motion.div>
          )}

          {rightPanelTab === 'neural' && (
            <motion.div
              key="neural"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
              style={{ minHeight: '300px' }}
            >
              <NeuralLinks />
            </motion.div>
          )}

          {rightPanelTab === 'detail' && (
            <motion.div
              key="detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full overflow-y-auto"
            >
              {selectedAgent ? (
                <AgentDetail agent={selectedAgent} />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl mb-2">🦞</div>
                    <div className="text-xs" style={{ color: 'var(--text-dim)' }}>
                      点击左侧卡牌查看虾详情
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action cards area - always visible when cards exist */}
      {actionCards.length > 0 && (
        <div
          className="flex-shrink-0 overflow-y-auto max-h-72"
          style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-base)' }}
        >
          <div className="p-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono" style={{ color: 'var(--accent-primary)', fontSize: '9px', letterSpacing: '0.1em' }}>
                ◈ 行动输出卡 ({actionCards.length})
              </span>
            </div>
            <div className="space-y-2">
              {actionCards.map((card) => (
                <ActionCard key={card.id} card={card} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
