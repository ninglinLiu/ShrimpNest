import type { ReactNode } from 'react';

interface HUDBorderProps {
  children: ReactNode;
  className?: string;
  color?: string;
  glowing?: boolean;
  title?: string;
}

export default function HUDBorder({ children, className = '', color = 'var(--accent-primary)', glowing = false, title }: HUDBorderProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        border: `1px solid var(--border-subtle)`,
        boxShadow: glowing ? `0 0 0 1px ${color}33, 0 0 16px ${color}22` : 'none',
      }}
    >
      {/* Corner accents */}
      <span className="absolute top-0 left-0 w-3 h-3" style={{ borderTop: `2px solid ${color}`, borderLeft: `2px solid ${color}` }} />
      <span className="absolute top-0 right-0 w-3 h-3" style={{ borderTop: `2px solid ${color}`, borderRight: `2px solid ${color}` }} />
      <span className="absolute bottom-0 left-0 w-3 h-3" style={{ borderBottom: `2px solid ${color}`, borderLeft: `2px solid ${color}` }} />
      <span className="absolute bottom-0 right-0 w-3 h-3" style={{ borderBottom: `2px solid ${color}`, borderRight: `2px solid ${color}` }} />

      {title && (
        <div
          className="absolute -top-3 left-4 px-2 text-xs font-mono tracking-widest uppercase"
          style={{ background: 'var(--bg-panel)', color: color }}
        >
          {title}
        </div>
      )}

      {children}
    </div>
  );
}
