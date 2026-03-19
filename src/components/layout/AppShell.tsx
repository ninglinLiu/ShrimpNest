import type { ReactNode } from 'react';
import ParticleField from '../effects/ParticleField';
import ScanLine from '../effects/ScanLine';
import TopBar from './TopBar';

interface AppShellProps {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
}

export default function AppShell({ left, center, right }: AppShellProps) {
  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      {/* Background effects */}
      <ParticleField />
      <ScanLine />

      {/* Top bar */}
      <TopBar />

      {/* Main content - three columns */}
      <div className="relative z-20 flex flex-1 gap-2 p-2 overflow-hidden min-h-0">
        {/* Left panel - Agent cards */}
        <aside
          className="flex-shrink-0 flex flex-col overflow-hidden"
          style={{
            width: '280px',
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 0 0 1px rgba(212, 84, 26, 0.08)',
          }}
        >
          {left}
        </aside>

        {/* Center panel - Chat */}
        <main
          className="flex-1 flex flex-col overflow-hidden min-w-0"
          style={{
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {center}
        </main>

        {/* Right panel - Status + Neural + Detail */}
        <aside
          className="flex-shrink-0 flex flex-col overflow-hidden"
          style={{
            width: '320px',
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {right}
        </aside>
      </div>
    </div>
  );
}
