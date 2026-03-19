import { useState, useEffect } from 'react';
import { useShrimpStore } from '../../store/shrimpStore';

const THEMES = [
  { id: 'default', label: '熔炉赤核' },
  { id: 'deep-sea', label: '深海虾港' },
  { id: 'arctic', label: '北境银舱' },
  { id: 'forest', label: '森屿巢穴' },
];

export default function TopBar() {
  const { theme, setTheme, isPlayingScenario, currentScenarioId } = useShrimpStore();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const timeStr = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' });

  return (
    <header
      className="relative z-30 flex items-center justify-between px-4 py-2 flex-shrink-0"
      style={{
        background: 'rgba(13, 13, 15, 0.95)',
        borderBottom: '1px solid var(--border-subtle)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Logo / Brand */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🦞</span>
          <div>
            <div
              className="text-sm font-bold tracking-widest uppercase"
              style={{ color: 'var(--accent-primary)', fontFamily: 'monospace', letterSpacing: '0.2em' }}
            >
              ShrimpNest
            </div>
            <div className="text-xs" style={{ color: 'var(--text-dim)', fontFamily: 'monospace' }}>
              虾巢 · AI 生活操作系统 v1.0
            </div>
          </div>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2 ml-4">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: isPlayingScenario ? 'var(--status-warn)' : 'var(--status-ok)',
              boxShadow: isPlayingScenario
                ? '0 0 6px var(--status-warn)'
                : '0 0 6px var(--status-ok)',
              animation: 'pulse 2s infinite',
            }}
          />
          <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            {isPlayingScenario ? `场景运行中` : '全员待命'}
          </span>
        </div>

        {/* Agent count */}
        <div
          className="ml-4 px-2 py-0.5 text-xs font-mono"
          style={{
            border: '1px solid var(--border-subtle)',
            color: 'var(--accent-signal)',
          }}
        >
          20 AGENTS ONLINE
        </div>
      </div>

      {/* Center - scenario indicator */}
      {currentScenarioId && (
        <div
          className="absolute left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-mono"
          style={{
            border: '1px solid var(--accent-primary)',
            color: 'var(--accent-primary)',
            background: 'rgba(212, 84, 26, 0.1)',
          }}
        >
          ◈ 演示场景 {currentScenarioId.replace('scenario', '#')} 激活
        </div>
      )}

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Theme selector */}
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="text-xs font-mono px-2 py-1 outline-none cursor-pointer"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          {THEMES.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>

        {/* Clock */}
        <div className="text-right">
          <div className="text-xs font-mono" style={{ color: 'var(--accent-gold)' }}>
            {timeStr}
          </div>
          <div className="text-xs" style={{ color: 'var(--text-dim)' }}>
            {dateStr}
          </div>
        </div>
      </div>
    </header>
  );
}
