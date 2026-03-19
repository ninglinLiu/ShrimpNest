import { motion } from 'framer-motion';
import type { Agent, AgentStatus } from '../../data/agents';
import { useShrimpStore } from '../../store/shrimpStore';

interface AgentCardProps {
  agent: Agent;
  compact?: boolean;
}

const statusConfig: Record<AgentStatus, { label: string; color: string; pulse: boolean }> = {
  active: { label: '激活', color: 'var(--status-ok)', pulse: true },
  idle: { label: '待命', color: 'var(--text-dim)', pulse: false },
  warning: { label: '警告', color: 'var(--status-warn)', pulse: true },
  locked: { label: '锁定', color: 'var(--text-dim)', pulse: false },
  standby: { label: '待机', color: 'var(--accent-signal)', pulse: false },
};

export default function AgentCard({ agent, compact = false }: AgentCardProps) {
  const { selectedAgent, selectAgent, activeAgentIds } = useShrimpStore();
  const isSelected = selectedAgent?.id === agent.id;
  const isActive = activeAgentIds.has(agent.id);
  const status = statusConfig[isActive && agent.status === 'idle' ? 'active' : agent.status];
  const isKing = agent.id === 'king';

  const handleClick = () => {
    if (agent.id !== 'locked') {
      selectAgent(isSelected ? null : agent);
    }
  };

  if (compact) {
    return (
      <motion.div
        onClick={handleClick}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className="relative flex items-center gap-2 px-2 py-1.5 cursor-pointer select-none"
        style={{
          border: isSelected ? `1px solid ${agent.colorPrimary}` : '1px solid var(--border-subtle)',
          background: isSelected ? `${agent.colorPrimary}15` : 'transparent',
          boxShadow: isSelected ? `0 0 8px ${agent.colorGlow}` : 'none',
          transition: 'all 0.2s ease',
        }}
      >
        <span className="text-sm">{agent.emoji}</span>
        <span className="text-xs font-mono flex-1 truncate" style={{ color: isSelected ? agent.colorPrimary : 'var(--text-muted)' }}>
          {agent.nameCN}
        </span>
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{
            background: status.color,
            boxShadow: status.pulse ? `0 0 4px ${status.color}` : 'none',
          }}
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      onClick={handleClick}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="relative cursor-pointer select-none overflow-hidden"
      style={{
        border: isSelected
          ? `1px solid ${agent.colorPrimary}`
          : isActive
          ? `1px solid ${agent.colorPrimary}60`
          : '1px solid var(--border-subtle)',
        background: isSelected
          ? `linear-gradient(135deg, ${agent.colorPrimary}18, var(--bg-card))`
          : isActive
          ? `${agent.colorPrimary}0a`
          : 'var(--bg-card)',
        boxShadow: isSelected
          ? `0 0 16px ${agent.colorGlow}, inset 0 0 12px ${agent.colorPrimary}10`
          : isActive
          ? `0 0 8px ${agent.colorGlow}`
          : 'none',
        transition: 'all 0.25s ease',
        padding: isKing ? '12px' : '8px 10px',
      }}
    >
      {/* King special - top glow strip */}
      {isKing && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: `linear-gradient(90deg, transparent, ${agent.colorPrimary}, transparent)` }}
        />
      )}

      {/* Active pulse ring */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-none pointer-events-none"
          animate={{ opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ border: `1px solid ${agent.colorPrimary}`, }}
        />
      )}

      <div className="relative flex items-start gap-2">
        {/* Emoji + rank badge */}
        <div className="relative flex-shrink-0">
          <div
            className="flex items-center justify-center rounded-sm"
            style={{
              width: isKing ? 36 : 28,
              height: isKing ? 36 : 28,
              background: `${agent.colorPrimary}20`,
              border: `1px solid ${agent.colorPrimary}40`,
              fontSize: isKing ? '1.2rem' : '0.9rem',
            }}
          >
            {agent.emoji}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1">
            <div>
              <span
                className="text-xs font-bold"
                style={{ color: isSelected ? agent.colorPrimary : 'var(--text-primary)' }}
              >
                {agent.nameCN}
              </span>
              {isKing && (
                <span className="ml-1 text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
                  [{agent.codename}]
                </span>
              )}
            </div>

            {/* Status light */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <motion.span
                className="w-1.5 h-1.5 rounded-full"
                animate={status.pulse ? { opacity: [1, 0.3, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ background: status.color, boxShadow: status.pulse ? `0 0 4px ${status.color}` : 'none' }}
              />
            </div>
          </div>

          {/* Codename + score row */}
          <div className="flex items-center justify-between mt-0.5">
            <span className="text-xs font-mono" style={{ color: 'var(--text-dim)', fontSize: '10px' }}>
              {agent.codename}
            </span>
            <span className="text-xs font-mono" style={{ color: agent.colorPrimary, fontSize: '10px' }}>
              {agent.score}
            </span>
          </div>

          {/* Bio - only for non-compact full cards */}
          {!compact && !isKing && (
            <p className="mt-1 text-xs leading-tight line-clamp-2" style={{ color: 'var(--text-dim)', fontSize: '10px' }}>
              {agent.bio}
            </p>
          )}

          {isKing && (
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
              {agent.bio}
            </p>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-1">
            {agent.personality.slice(0, isKing ? 3 : 2).map((tag) => (
              <span
                key={tag}
                className="px-1 text-xs"
                style={{
                  background: `${agent.colorPrimary}15`,
                  color: agent.colorPrimary,
                  fontSize: '9px',
                  border: `1px solid ${agent.colorPrimary}30`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Score bar at bottom */}
      <div className="mt-2 h-px" style={{ background: 'var(--border-subtle)' }}>
        <motion.div
          className="h-full"
          initial={{ width: 0 }}
          animate={{ width: `${agent.score}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            background: `linear-gradient(90deg, ${agent.colorPrimary}80, ${agent.colorPrimary})`,
          }}
        />
      </div>
    </motion.div>
  );
}
