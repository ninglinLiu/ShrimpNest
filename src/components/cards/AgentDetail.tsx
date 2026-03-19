import { motion } from 'framer-motion';
import type { Agent } from '../../data/agents';

interface AgentDetailProps {
  agent: Agent;
}

const statusLabels = {
  active: '激活',
  idle: '待命',
  warning: '警告',
  locked: '锁定',
  standby: '待机',
};

export default function AgentDetail({ agent }: AgentDetailProps) {
  return (
    <motion.div
      key={agent.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-3 h-full overflow-y-auto"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 flex items-center justify-center text-2xl flex-shrink-0"
          style={{
            background: `${agent.colorPrimary}20`,
            border: `1px solid ${agent.colorPrimary}60`,
            boxShadow: `0 0 16px ${agent.colorGlow}`,
          }}
        >
          {agent.emoji}
        </div>
        <div>
          <div className="text-base font-bold" style={{ color: agent.colorPrimary }}>
            {agent.nameCN}
          </div>
          <div className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
            {agent.nameEN} · {agent.codename}
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: agent.colorPrimary, boxShadow: `0 0 4px ${agent.colorGlow}` }}
            />
            <span className="text-xs" style={{ color: 'var(--text-dim)' }}>
              {statusLabels[agent.status]} · 评分 {agent.score}
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div
        className="p-2 mb-3 text-xs leading-relaxed"
        style={{ background: 'var(--bg-base)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}
      >
        {agent.bio}
      </div>

      {/* Personality */}
      <div className="mb-3">
        <div className="text-xs font-mono mb-1" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>
          人格标签
        </div>
        <div className="flex flex-wrap gap-1">
          {agent.personality.map((p) => (
            <span
              key={p}
              className="px-1.5 py-0.5 text-xs"
              style={{
                background: `${agent.colorPrimary}15`,
                color: agent.colorPrimary,
                border: `1px solid ${agent.colorPrimary}30`,
                fontSize: '10px',
              }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mb-3">
        <div className="text-xs font-mono mb-1" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>
          核心技能
        </div>
        <div className="space-y-1">
          {agent.skills.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              <span style={{ color: agent.colorPrimary }}>▸</span>
              {skill}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Score bar */}
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-xs font-mono" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>
            战力指数
          </span>
          <span className="text-xs font-mono" style={{ color: agent.colorPrimary }}>
            {agent.score} / 100
          </span>
        </div>
        <div className="h-1.5" style={{ background: 'var(--border-subtle)' }}>
          <motion.div
            className="h-full"
            initial={{ width: 0 }}
            animate={{ width: `${agent.score}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              background: `linear-gradient(90deg, ${agent.colorPrimary}80, ${agent.colorPrimary})`,
              boxShadow: `0 0 6px ${agent.colorGlow}`,
            }}
          />
        </div>
      </div>

      {/* Tier badge */}
      <div className="mt-3 flex items-center gap-2">
        <span
          className="px-2 py-0.5 text-xs font-mono"
          style={{
            background: agent.tier === 'core' ? 'rgba(212,84,26,0.15)' : agent.tier === 'secondary' ? 'rgba(0,212,255,0.1)' : 'rgba(255,255,255,0.05)',
            color: agent.tier === 'core' ? 'var(--accent-primary)' : agent.tier === 'secondary' ? 'var(--accent-signal)' : 'var(--text-dim)',
            border: '1px solid currentColor',
            fontSize: '9px',
          }}
        >
          {agent.tier === 'core' ? 'CORE · A层' : agent.tier === 'secondary' ? 'SECONDARY · B层' : 'RESERVE · C层'}
        </span>
        <span
          className="px-2 py-0.5 text-xs font-mono"
          style={{
            color: agent.interactable ? 'var(--status-ok)' : 'var(--text-dim)',
            border: '1px solid currentColor',
            fontSize: '9px',
          }}
        >
          {agent.interactable ? '可交互' : '预留位'}
        </span>
      </div>
    </motion.div>
  );
}
