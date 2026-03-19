import { motion } from 'framer-motion';
import { getAgentById } from '../../data/agents';

interface TypingIndicatorProps {
  agentId: string | null;
}

export default function TypingIndicator({ agentId }: TypingIndicatorProps) {
  const agent = agentId ? getAgentById(agentId) : null;
  const color = agent?.colorPrimary ?? 'var(--accent-primary)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className="flex gap-2 mb-3"
    >
      <div
        className="w-7 h-7 flex items-center justify-center text-sm flex-shrink-0"
        style={{ background: `${color}20`, border: `1px solid ${color}60` }}
      >
        {agent?.emoji ?? '🤖'}
      </div>
      <div className="flex items-center gap-1 px-3 py-2" style={{ background: 'var(--bg-card)', border: `1px solid ${color}30` }}>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: color }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
        <span className="ml-1 text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
          {agent?.nameCN ?? '虾'} 思考中...
        </span>
      </div>
    </motion.div>
  );
}
