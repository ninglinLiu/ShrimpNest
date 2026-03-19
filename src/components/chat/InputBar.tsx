import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Send } from 'lucide-react';
import { useOrchestrator } from '../../hooks/useOrchestrator';
import { useShrimpStore } from '../../store/shrimpStore';

export default function InputBar() {
  const [value, setValue] = useState('');
  const { sendUserMessage } = useOrchestrator();
  const { isPlayingScenario } = useShrimpStore();

  const handleSend = () => {
    if (value.trim() && !isPlayingScenario) {
      sendUserMessage(value);
      setValue('');
    }
  };

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const placeholder = isPlayingScenario
    ? '场景演示中，请稍候...'
    : '告诉虾王你今天的状态——吃了什么、心情如何、钱够不够用...';

  return (
    <div
      className="flex-shrink-0 flex gap-2 p-2"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder={placeholder}
        disabled={isPlayingScenario}
        rows={2}
        className="flex-1 resize-none text-sm px-3 py-2 outline-none"
        style={{
          background: 'var(--bg-base)',
          border: '1px solid var(--border-subtle)',
          color: 'var(--text-primary)',
          fontFamily: 'inherit',
          opacity: isPlayingScenario ? 0.5 : 1,
        }}
      />
      <button
        onClick={handleSend}
        disabled={!value.trim() || isPlayingScenario}
        className="flex items-center justify-center w-10 flex-shrink-0 transition-all"
        style={{
          background: value.trim() && !isPlayingScenario ? 'var(--accent-primary)' : 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          color: value.trim() && !isPlayingScenario ? '#fff' : 'var(--text-dim)',
          cursor: value.trim() && !isPlayingScenario ? 'pointer' : 'not-allowed',
        }}
      >
        <Send size={14} />
      </button>
    </div>
  );
}
