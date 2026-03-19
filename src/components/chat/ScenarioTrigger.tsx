import { motion } from 'framer-motion';
import { DEMO_SCENARIOS } from '../../data/scenarios';
import { useShrimpStore } from '../../store/shrimpStore';
import { useOrchestrator } from '../../hooks/useOrchestrator';

export default function ScenarioTrigger() {
  const { isPlayingScenario, currentScenarioId } = useShrimpStore();
  const { playScenario, stopScenario } = useOrchestrator();

  return (
    <div
      className="flex-shrink-0 p-2 flex flex-col gap-1.5"
      style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-base)' }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
          ◈ 演示场景快速启动
        </span>
        {isPlayingScenario && (
          <button
            onClick={stopScenario}
            className="ml-auto text-xs font-mono px-2 py-0.5"
            style={{ color: 'var(--status-danger)', border: '1px solid var(--status-danger)', background: 'transparent' }}
          >
            ✕ 停止
          </button>
        )}
      </div>

      <div className="flex gap-2">
        {DEMO_SCENARIOS.map((scenario, i) => (
          <motion.button
            key={scenario.id}
            onClick={() => playScenario(scenario)}
            disabled={isPlayingScenario}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 py-2 px-2 text-xs font-mono text-left"
            style={{
              border: currentScenarioId === scenario.id
                ? '1px solid var(--accent-primary)'
                : '1px solid var(--border-subtle)',
              background: currentScenarioId === scenario.id
                ? 'rgba(212, 84, 26, 0.12)'
                : 'var(--bg-card)',
              color: isPlayingScenario && currentScenarioId !== scenario.id
                ? 'var(--text-dim)'
                : 'var(--text-primary)',
              opacity: isPlayingScenario && currentScenarioId !== scenario.id ? 0.5 : 1,
              cursor: isPlayingScenario ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <div className="flex items-center gap-1 mb-0.5">
              <span style={{ color: 'var(--accent-primary)', fontSize: '10px' }}>#{i + 1}</span>
              {currentScenarioId === scenario.id && isPlayingScenario && (
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full ml-1"
                  style={{ background: 'var(--status-warn)', display: 'inline-block' }}
                />
              )}
            </div>
            <div className="leading-tight" style={{ fontSize: '10px' }}>{scenario.triggerLabel}</div>
            <div className="mt-0.5" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>{scenario.subtitle}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
