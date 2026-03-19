import { motion } from 'framer-motion';
import { useMetrics } from '../../store/shrimpStore';

function getBarColor(key: string, value: number, maxValue: number): string {
  const pct = (value / maxValue) * 100;
  if (key === 'spending') {
    if (pct > 70) return 'var(--status-danger)';
    if (pct > 50) return 'var(--status-warn)';
    return 'var(--status-ok)';
  }
  if (key === 'calories') {
    if (pct > 90) return 'var(--status-warn)';
    if (pct > 60) return 'var(--accent-primary)';
    return 'var(--accent-signal)';
  }
  if (pct < 30) return 'var(--status-danger)';
  if (pct < 50) return 'var(--status-warn)';
  return undefined as unknown as string;
}

export default function StatusDashboard() {
  const metrics = useMetrics();

  const healthScore = Math.round(
    metrics.reduce((sum, m) => {
      const pct = (m.value / m.maxValue) * 100;
      if (m.key === 'spending') return sum + (100 - pct);
      if (m.key === 'calories') {
        const ideal = Math.abs(pct - 60);
        return sum + Math.max(0, 100 - ideal * 2);
      }
      return sum + pct;
    }, 0) / metrics.length
  );

  const healthLevel =
    healthScore >= 75 ? { label: '状态良好', color: 'var(--status-ok)' } :
    healthScore >= 55 ? { label: '需要关注', color: 'var(--status-warn)' } :
    { label: '建议干预', color: 'var(--status-danger)' };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-3 gap-3">

      {/* Nest Health Score */}
      <div
        className="relative p-3"
        style={{
          border: `1px solid ${healthLevel.color}40`,
          background: `${healthLevel.color}08`,
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>
            ◆ 今日虾巢健康度
          </span>
          <span className="text-xs font-mono" style={{ color: healthLevel.color, fontSize: '9px' }}>
            {healthLevel.label}
          </span>
        </div>

        <div className="flex items-end gap-3">
          <motion.span
            className="font-mono"
            key={healthScore}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontSize: '2.5rem',
              lineHeight: 1,
              color: healthLevel.color,
              fontWeight: 700,
              textShadow: `0 0 16px ${healthLevel.color}`,
            }}
          >
            {healthScore}
          </motion.span>
          <div className="mb-1">
            <div className="text-xs" style={{ color: 'var(--text-dim)' }}>/ 100</div>
          </div>
        </div>

        {/* Health bar */}
        <div className="mt-2 h-1.5 rounded-none" style={{ background: 'var(--border-subtle)' }}>
          <motion.div
            className="h-full"
            animate={{ width: `${healthScore}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              background: `linear-gradient(90deg, ${healthLevel.color}80, ${healthLevel.color})`,
              boxShadow: `0 0 6px ${healthLevel.color}`,
            }}
          />
        </div>

        {/* Corner accents */}
        <span className="absolute top-0 left-0 w-2 h-2" style={{ borderTop: `1px solid ${healthLevel.color}`, borderLeft: `1px solid ${healthLevel.color}` }} />
        <span className="absolute bottom-0 right-0 w-2 h-2" style={{ borderBottom: `1px solid ${healthLevel.color}`, borderRight: `1px solid ${healthLevel.color}` }} />
      </div>

      {/* Metrics grid */}
      <div>
        <div className="mb-2 px-0.5">
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>
            ◈ 生活维度监测
          </span>
        </div>

        <div className="space-y-2">
          {metrics.map((metric) => {
            const pct = Math.min(100, (metric.value / metric.maxValue) * 100);
            const barColor = getBarColor(metric.key, metric.value, metric.maxValue) || metric.color;

            return (
              <motion.div
                key={metric.key}
                layout
                className="relative"
                style={{
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-base)',
                  padding: '6px 8px',
                }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span style={{ fontSize: '12px' }}>{metric.icon}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {metric.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {metric.trend === 'up' && (
                      <span className="text-xs" style={{ color: metric.key === 'spending' ? 'var(--status-danger)' : 'var(--status-ok)', fontSize: '10px' }}>▲</span>
                    )}
                    {metric.trend === 'down' && (
                      <span className="text-xs" style={{ color: metric.key === 'spending' ? 'var(--status-ok)' : 'var(--status-warn)', fontSize: '10px' }}>▼</span>
                    )}
                    <motion.span
                      key={metric.value}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs font-mono font-bold"
                      style={{ color: barColor }}
                    >
                      {metric.value}
                      <span className="font-normal" style={{ color: 'var(--text-dim)', fontSize: '9px' }}>
                        {metric.unit}
                      </span>
                    </motion.span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-1 rounded-none" style={{ background: 'var(--border-subtle)' }}>
                  <motion.div
                    className="h-full"
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    style={{
                      background: `linear-gradient(90deg, ${barColor}80, ${barColor})`,
                    }}
                  />
                </div>

                {/* Max label */}
                <div className="mt-0.5 text-right">
                  <span style={{ color: 'var(--text-dim)', fontSize: '8px', fontFamily: 'monospace' }}>
                    / {metric.maxValue}{metric.unit}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
