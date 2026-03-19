import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, BookmarkCheck, CalendarPlus } from 'lucide-react';
import type { ActionCard as ActionCardType } from '../../data/scenarios';

interface ActionCardProps {
  card: ActionCardType;
}

const cardTypeConfig = {
  diet: { color: '#3ddc84', icon: '🥗', label: '饮食建议' },
  sleep: { color: '#7b6cf6', icon: '🌙', label: '作息计划' },
  social: { color: '#e91e8c', icon: '🤝', label: '社交行动' },
  finance: { color: '#c8a84b', icon: '💰', label: '财务纠偏' },
  action: { color: '#d4541a', icon: '⚡', label: '行动方案' },
  reminder: { color: '#00d4ff', icon: '🔔', label: '提醒事项' },
};

const priorityConfig = {
  high: { label: '高优先', color: 'var(--status-danger)' },
  medium: { label: '中优先', color: 'var(--status-warn)' },
  low: { label: '低优先', color: 'var(--text-dim)' },
};

export default function ActionCard({ card }: ActionCardProps) {
  const [copied, setCopied] = useState(false);
  const [done, setDone] = useState(false);
  const [scheduled, setScheduled] = useState(false);

  const typeConfig = cardTypeConfig[card.type];
  const prio = priorityConfig[card.priority];

  const handleCopy = async () => {
    const text = card.copyable ?? card.items.join('\n');
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: done ? 0.5 : 1, y: 0, scale: 1 }}
      className="relative overflow-hidden"
      style={{
        border: `1px solid ${typeConfig.color}50`,
        background: `linear-gradient(135deg, ${typeConfig.color}08, var(--bg-base))`,
        boxShadow: done ? 'none' : `0 0 12px ${typeConfig.color}15`,
      }}
    >
      {/* Top glow strip */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, transparent, ${typeConfig.color}, transparent)` }}
      />

      {/* Priority badge */}
      <div
        className="absolute top-0 right-0 px-2 py-0.5 text-xs font-mono"
        style={{
          background: `${prio.color}20`,
          color: prio.color,
          borderBottom: `1px solid ${prio.color}40`,
          borderLeft: `1px solid ${prio.color}40`,
          fontSize: '9px',
        }}
      >
        {prio.label}
      </div>

      <div className="p-3">
        {/* Header */}
        <div className="flex items-start gap-2 mb-2 pr-12">
          <span style={{ fontSize: '16px' }}>{typeConfig.icon}</span>
          <div>
            <div className="text-sm font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
              {card.title}
            </div>
            <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>
              {card.subtitle}
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-1 mb-2">
          {card.items.map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span style={{ color: typeConfig.color, flexShrink: 0, marginTop: '1px' }}>▸</span>
              <span className="leading-relaxed">{item}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {card.tags.map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 text-xs"
              style={{
                background: `${typeConfig.color}15`,
                color: typeConfig.color,
                border: `1px solid ${typeConfig.color}30`,
                fontSize: '9px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-1.5 pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          {/* Copy */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 text-xs font-mono transition-all"
            style={{
              background: copied ? `${typeConfig.color}20` : 'var(--bg-base)',
              border: `1px solid ${typeConfig.color}40`,
              color: copied ? typeConfig.color : 'var(--text-dim)',
              cursor: 'pointer',
            }}
          >
            {copied ? <Check size={10} /> : <Copy size={10} />}
            {copied ? '已复制' : '复制'}
          </button>

          {/* Mark done */}
          <button
            onClick={() => setDone(!done)}
            className="flex items-center gap-1 px-2 py-1 text-xs font-mono transition-all"
            style={{
              background: done ? `${typeConfig.color}20` : 'var(--bg-base)',
              border: `1px solid var(--border-subtle)`,
              color: done ? typeConfig.color : 'var(--text-dim)',
              cursor: 'pointer',
            }}
          >
            <BookmarkCheck size={10} />
            {done ? '已完成' : '标记完成'}
          </button>

          {/* Add to schedule */}
          <button
            onClick={() => setScheduled(!scheduled)}
            className="flex items-center gap-1 px-2 py-1 text-xs font-mono transition-all"
            style={{
              background: scheduled ? 'rgba(0,212,255,0.1)' : 'var(--bg-base)',
              border: `1px solid var(--border-subtle)`,
              color: scheduled ? 'var(--accent-signal)' : 'var(--text-dim)',
              cursor: 'pointer',
            }}
          >
            <CalendarPlus size={10} />
            {scheduled ? '已加入' : '加入日程'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
