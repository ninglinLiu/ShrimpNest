import { motion } from 'framer-motion';
import type { ChatMessage } from '../../data/scenarios';
import { getAgentById } from '../../data/agents';

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const agent = message.agentId ? getAgentById(message.agentId) : null;
  const isUser = message.role === 'user';
  const isKing = message.agentId === 'king';
  const isSystem = message.role === 'system';

  if (isSystem) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center my-2"
      >
        <span
          className="px-3 py-1 text-xs font-mono"
          style={{
            color: 'var(--text-dim)',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-base)',
          }}
        >
          {message.content}
        </span>
      </motion.div>
    );
  }

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-end mb-3"
      >
        <div className="max-w-xs">
          <div
            className="px-3 py-2 text-sm"
            style={{
              background: 'rgba(212, 84, 26, 0.15)',
              border: '1px solid rgba(212, 84, 26, 0.4)',
              color: 'var(--text-primary)',
              borderRadius: '2px 2px 0 2px',
            }}
          >
            {message.content}
          </div>
          <div className="text-xs font-mono mt-0.5 text-right" style={{ color: 'var(--text-dim)' }}>
            你
          </div>
        </div>
      </motion.div>
    );
  }

  const color = agent?.colorPrimary ?? 'var(--accent-primary)';
  const glow = agent?.colorGlow ?? 'rgba(212, 84, 26, 0.3)';
  const emoji = agent?.emoji ?? '🤖';

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex gap-2 mb-3"
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div
          className="w-7 h-7 flex items-center justify-center text-sm"
          style={{
            background: `${color}20`,
            border: `1px solid ${color}60`,
            boxShadow: isKing ? `0 0 8px ${glow}` : 'none',
          }}
        >
          {emoji}
        </div>
      </div>

      {/* Bubble content */}
      <div className="flex-1 min-w-0">
        {/* Agent label */}
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-xs font-mono font-bold" style={{ color }}>
            {message.agentName ?? 'Agent'}
          </span>
          {message.isDispatch && (
            <span
              className="text-xs px-1 font-mono"
              style={{
                background: `${color}20`,
                color: color,
                border: `1px solid ${color}40`,
                fontSize: '9px',
              }}
            >
              ◈ 调度令
            </span>
          )}
          {message.involvedAgents && message.involvedAgents.length > 0 && (
            <div className="flex gap-1">
              {message.involvedAgents.map((id) => {
                const a = getAgentById(id);
                return a ? (
                  <span key={id} className="text-xs" title={a.nameCN}>
                    {a.emoji}
                  </span>
                ) : null;
              })}
            </div>
          )}
        </div>

        {/* Message text */}
        <div
          className="px-3 py-2 text-sm leading-relaxed"
          style={{
            background: isKing
              ? `linear-gradient(135deg, ${color}12, var(--bg-card))`
              : 'var(--bg-card)',
            border: `1px solid ${color}30`,
            color: 'var(--text-primary)',
            boxShadow: isKing ? `0 0 8px ${glow}` : 'none',
            borderRadius: '0 2px 2px 2px',
            whiteSpace: 'pre-line',
          }}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
}
