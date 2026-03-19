import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight } from 'lucide-react';
import AgentCard from './AgentCard';
import { CORE_AGENTS, SECONDARY_AGENTS, RESERVE_AGENTS, KING_AGENT } from '../../data/agents';
import { useShrimpStore } from '../../store/shrimpStore';

export default function AgentGrid() {
  const [showSecondary, setShowSecondary] = useState(true);
  const [showReserve, setShowReserve] = useState(false);
  const { leftPanelTab, setLeftPanelTab } = useShrimpStore();

  const coreSansKing = CORE_AGENTS.filter((a) => a.id !== 'king');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Panel header */}
      <div
        className="flex-shrink-0 px-3 py-2 flex items-center justify-between"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: 'var(--accent-primary)' }}>
            ◈ 军团
          </span>
          <span className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
            20 UNITS
          </span>
        </div>
        <div className="flex gap-1">
          {(['core', 'all'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setLeftPanelTab(tab)}
              className="px-2 py-0.5 text-xs font-mono"
              style={{
                background: leftPanelTab === tab ? 'var(--accent-primary)' : 'transparent',
                color: leftPanelTab === tab ? '#fff' : 'var(--text-dim)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {tab === 'core' ? 'A层' : '全部'}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">

        {/* King - always shown first */}
        <div>
          <div className="px-1 mb-1">
            <span className="text-xs font-mono" style={{ color: 'var(--accent-gold)', fontSize: '9px', letterSpacing: '0.1em' }}>
              ◆ COMMANDER
            </span>
          </div>
          <AgentCard agent={KING_AGENT} />
        </div>

        {/* Core agents */}
        <div>
          <div className="px-1 mb-1 mt-1">
            <span className="text-xs font-mono" style={{ color: 'var(--accent-primary)', fontSize: '9px', letterSpacing: '0.1em' }}>
              ▲ CORE · A层主战虾
            </span>
          </div>
          <div className="space-y-1">
            {coreSansKing.map((agent, i) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <AgentCard agent={agent} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Secondary agents */}
        {(leftPanelTab === 'all' || showSecondary) && (
          <div>
            <button
              onClick={() => setShowSecondary(!showSecondary)}
              className="w-full flex items-center gap-1 px-1 py-1 mb-1"
              style={{ color: 'var(--accent-signal)', fontSize: '9px', fontFamily: 'monospace', letterSpacing: '0.1em' }}
            >
              {showSecondary ? <ChevronDown size={10} /> : <ChevronRight size={10} />}
              ◉ SECONDARY · B层第二梯队 ({SECONDARY_AGENTS.length})
            </button>

            <AnimatePresence>
              {(showSecondary || leftPanelTab === 'all') && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-0.5 overflow-hidden"
                >
                  {SECONDARY_AGENTS.map((agent, i) => (
                    <motion.div
                      key={agent.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <AgentCard agent={agent} compact />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Reserve agents */}
        <div>
          <button
            onClick={() => setShowReserve(!showReserve)}
            className="w-full flex items-center gap-1 px-1 py-1 mb-1"
            style={{ color: 'var(--text-dim)', fontSize: '9px', fontFamily: 'monospace', letterSpacing: '0.1em' }}
          >
            {showReserve ? <ChevronDown size={10} /> : <ChevronRight size={10} />}
            ○ RESERVE · C层展示梯队 ({RESERVE_AGENTS.length})
          </button>

          <AnimatePresence>
            {showReserve && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-0.5 overflow-hidden"
              >
                {RESERVE_AGENTS.map((agent, i) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <AgentCard agent={agent} compact />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer stats */}
        <div
          className="mt-2 pt-2 flex justify-between"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <div className="text-center">
            <div className="text-xs font-mono" style={{ color: 'var(--status-ok)' }}>8</div>
            <div className="text-xs" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>主战</div>
          </div>
          <div className="text-center">
            <div className="text-xs font-mono" style={{ color: 'var(--accent-signal)' }}>8</div>
            <div className="text-xs" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>第二梯队</div>
          </div>
          <div className="text-center">
            <div className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>4</div>
            <div className="text-xs" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>预留</div>
          </div>
        </div>
      </div>
    </div>
  );
}
