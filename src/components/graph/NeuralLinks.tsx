import { useEffect, useRef } from 'react';
import { NEURAL_NODES, NEURAL_LINKS } from '../../data/links';
import { useShrimpStore } from '../../store/shrimpStore';

interface LayoutNode {
  id: string;
  x: number;
  y: number;
  label: string;
  color: string;
  size: number;
  tier: string;
}

function computeLayout(width: number, height: number): LayoutNode[] {
  const cx = width / 2;
  const cy = height / 2;

  const coreNodes = NEURAL_NODES.filter((n) => n.tier === 'core');
  const secNodes = NEURAL_NODES.filter((n) => n.tier === 'secondary');

  const nodes: LayoutNode[] = [];

  const king = coreNodes.find((n) => n.id === 'king');
  if (king) nodes.push({ ...king, x: cx, y: cy });

  const innerR = Math.min(width, height) * 0.3;
  const coreRing = coreNodes.filter((n) => n.id !== 'king');
  coreRing.forEach((n, i) => {
    const angle = (i / coreRing.length) * Math.PI * 2 - Math.PI / 2;
    nodes.push({ ...n, x: cx + innerR * Math.cos(angle), y: cy + innerR * Math.sin(angle) });
  });

  const outerR = Math.min(width, height) * 0.46;
  secNodes.forEach((n, i) => {
    const angle = (i / secNodes.length) * Math.PI * 2 - Math.PI / 4;
    nodes.push({ ...n, x: cx + outerR * Math.cos(angle), y: cy + outerR * Math.sin(angle) });
  });

  return nodes;
}

export default function NeuralLinks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    nodes: [] as LayoutNode[],
    time: 0,
    hlNodes: [] as string[],
    rafId: 0,
  });

  // Subscribe to highlights from store
  const hlNodes = useShrimpStore((s) => s.highlightedNodes);

  useEffect(() => {
    stateRef.current.hlNodes = hlNodes;
  }, [hlNodes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = rect.width;
      canvas.height = rect.height;
      stateRef.current.nodes = computeLayout(rect.width, rect.height);
    };

    resize();

    const observer = new ResizeObserver(() => resize());
    observer.observe(container);

    const draw = () => {
      const { nodes, hlNodes: hl } = stateRef.current;
      stateRef.current.time += 0.02;
      const t = stateRef.current.time;

      if (!canvas || canvas.width === 0 || canvas.height === 0) {
        stateRef.current.rafId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const highlightSet = new Set(hl);
      const hasHighlight = hl.length > 0;

      // Draw links
      NEURAL_LINKS.forEach((link) => {
        const src = nodes.find((n) => n.id === link.source);
        const tgt = nodes.find((n) => n.id === link.target);
        if (!src || !tgt) return;

        const isHighlighted = !hasHighlight || (highlightSet.has(link.source) && highlightSet.has(link.target));
        const alpha = isHighlighted
          ? Math.min(0.8, link.strength * 0.6 + Math.sin(t * 2) * 0.1)
          : link.strength * 0.12;

        const toHex = (v: number) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0');
        const aHex = toHex(alpha * 255);

        ctx.beginPath();
        ctx.moveTo(src.x, src.y);
        ctx.lineTo(tgt.x, tgt.y);
        ctx.strokeStyle = isHighlighted ? `${src.color}${aHex}` : `#ffffff${aHex}`;
        ctx.lineWidth = isHighlighted ? 1.5 : 0.6;
        ctx.shadowBlur = isHighlighted ? 6 : 0;
        ctx.shadowColor = isHighlighted ? src.color : 'transparent';
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Particle on active links
        if (isHighlighted && hasHighlight) {
          const progress = (t * 0.5) % 1;
          const px = src.x + (tgt.x - src.x) * progress;
          const py = src.y + (tgt.y - src.y) * progress;
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#00d4ff';
          ctx.shadowColor = '#00d4ff';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Draw nodes
      nodes.forEach((node) => {
        const isHighlighted = !hasHighlight || highlightSet.has(node.id);
        const pulse = isHighlighted && hasHighlight ? 1 + Math.sin(t * 3) * 0.12 : 1;
        const r = node.size * pulse;

        if (isHighlighted && hasHighlight) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 5, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}22`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isHighlighted ? node.color : `${node.color}55`;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = isHighlighted ? (hasHighlight ? 14 : 4) : 0;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = isHighlighted ? node.color : `${node.color}77`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = `${node.id === 'king' ? 'bold 10' : '9'}px monospace`;
        ctx.fillStyle = isHighlighted ? node.color : `${node.color}88`;
        ctx.textAlign = 'center';
        ctx.shadowBlur = 0;
        ctx.fillText(node.label, node.x, node.y + r + 12);
      });

      stateRef.current.rafId = requestAnimationFrame(draw);
    };

    stateRef.current.rafId = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(stateRef.current.rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative" style={{ minHeight: '200px' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      <div
        className="absolute top-2 left-2 text-xs font-mono pointer-events-none"
        style={{ color: 'var(--text-dim)', fontSize: '9px', letterSpacing: '0.1em' }}
      >
        NEURAL LINKS · {NEURAL_NODES.length} NODES · {NEURAL_LINKS.length} CONNECTIONS
      </div>
      {hlNodes.length > 0 && (
        <div
          className="absolute top-2 right-2 text-xs font-mono pointer-events-none"
          style={{ color: 'var(--accent-signal)', fontSize: '9px' }}
        >
          {hlNodes.length} ACTIVE
        </div>
      )}
    </div>
  );
}
