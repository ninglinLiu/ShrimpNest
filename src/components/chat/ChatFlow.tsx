import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import InputBar from './InputBar';
import ScenarioTrigger from './ScenarioTrigger';
import { useShrimpStore } from '../../store/shrimpStore';
import { getAgentById } from '../../data/agents';

export default function ChatFlow() {
  const { messages, isTyping, typingAgentId, activeAgentIds } = useShrimpStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-4 py-2"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 flex items-center justify-center text-lg"
            style={{
              background: 'rgba(212, 84, 26, 0.2)',
              border: '1px solid rgba(212, 84, 26, 0.5)',
              boxShadow: '0 0 12px rgba(212, 84, 26, 0.3)',
            }}
          >
            👑
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: 'var(--accent-primary)' }}>
              虾王指挥中枢
            </div>
            <div className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
              KING-Ω · Commander Channel
            </div>
          </div>
        </div>

        {/* Active agent indicators */}
        <div className="flex items-center gap-1">
          {Array.from(activeAgentIds).slice(0, 6).map((id) => {
            const agent = getAgentById(id);
            return agent ? (
              <div
                key={id}
                title={agent.nameCN}
                className="w-5 h-5 flex items-center justify-center text-xs"
                style={{
                  background: `${agent.colorPrimary}20`,
                  border: `1px solid ${agent.colorPrimary}60`,
                  fontSize: '10px',
                }}
              >
                {agent.emoji}
              </div>
            ) : null;
          })}
          {activeAgentIds.size > 6 && (
            <span className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
              +{activeAgentIds.size - 6}
            </span>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 min-h-0">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isTyping && (
            <TypingIndicator key="typing" agentId={typingAgentId} />
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Scenario triggers */}
      <ScenarioTrigger />

      {/* Input */}
      <InputBar />
    </div>
  );
}
