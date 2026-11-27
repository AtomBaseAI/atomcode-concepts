import { useEffect, useId, useMemo, useRef } from 'react';
import { animate, stagger } from 'animejs';
import type { FlowSection, FlowNode } from '../../lib/types';

interface Props {
  section: FlowSection;
}

interface Geom {
  w: number;
  h: number;
}

function geomOf(n: FlowNode): Geom {
  const label = n.label ?? '';
  if (n.shape === 'diamond') return { w: Math.max(150, label.length * 9 + 64), h: 78 };
  if (n.shape === 'round') return { w: Math.max(120, label.length * 8.4 + 46), h: 46 };
  const w = Math.max(124, label.length * 8.4 + 40);
  return { w, h: n.sub ? 58 : 44 };
}

/* point on the border of node shape toward (tx,ty) */
function borderPoint(n: FlowNode, g: Geom, tx: number, ty: number) {
  const dx = tx - n.x;
  const dy = ty - n.y;
  if (dx === 0 && dy === 0) return { x: n.x, y: n.y };
  if (n.shape === 'diamond') {
    const hw = g.w / 2;
    const hh = g.h / 2;
    const denom = Math.abs(dy) * hw + Math.abs(dx) * hh;
    const s = denom === 0 ? 1 : (hw * hh) / denom;
    return { x: n.x + dx * s, y: n.y + dy * s };
  }
  const sx = dx !== 0 ? g.w / 2 / Math.abs(dx) : Infinity;
  const sy = dy !== 0 ? g.h / 2 / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy);
  return { x: n.x + (isFinite(s) ? dx * s : 0), y: n.y + (isFinite(s) ? dy * s : 0) };
}

export default function FlowChart({ section }: Props) {
  const uid = useId().replace(/[:]/g, '');
  const svgRef = useRef<SVGSVGElement | null>(null);

  const nodes = section.nodes;
  const geoms = useMemo(() => {
    const m = new Map<string, Geom>();
    nodes.forEach((n) => m.set(n.id, geomOf(n)));
    return m;
  }, [nodes]);

  const edges = useMemo(() => {
    return section.edges.map((e) => {
      const a = nodes.find((n) => n.id === e.from);
      const b = nodes.find((n) => n.id === e.to);
      if (!a || !b) return null;
      const ga = geoms.get(a.id)!;
      const gb = geoms.get(b.id)!;
      const p1 = borderPoint(a, ga, b.x, b.y);
      const p2 = borderPoint(b, gb, a.x, a.y);
      return { ...e, p1, p2, d: `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}` };
    });
  }, [section.edges, nodes, geoms]).filter((e): e is NonNullable<typeof e> => !!e);

  /* anime.js: staggered node entrance — with force-reveal safety nets */
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const groups = Array.from(svg.querySelectorAll('g.flow-node')) as unknown as SVGGElement[];
    if (!groups.length) return;
    const reveal = () => {
      groups.forEach((g) => {
        g.style.opacity = '1';
        g.style.transform = 'none';
      });
    };
    try {
      animate(groups, {
        opacity: [0, 1],
        translateY: [-14, 0],
        delay: stagger(110),
        duration: 520,
        ease: 'out(3)',
      });
    } catch {
      reveal();
    }
    /* safety net: if the animation library silently fails, reveal anyway */
    const safety = window.setTimeout(reveal, 1200);
    return () => window.clearTimeout(safety);
  }, [section]);

  return (
    <div className="flow-svg-wrap">
      <svg
        ref={svgRef}
        className="flow-svg"
        viewBox="0 0 900 520"
        role="img"
        aria-label={`${section.title} flowchart`}
      >
        <defs>
          <marker id={`arr-${uid}`} markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto-start-reverse">
            <path d="M0 0 L9 4.5 L0 9 Z" fill="var(--accent)" />
          </marker>
          <pattern id={`dots-${uid}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="rgba(139,92,246,0.12)" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="900" height="520" rx="16" fill={`url(#dots-${uid})`} />

        {/* edges */}
        {edges.map((e, i) => (
          <g key={`${e.from}-${e.to}-${i}`}>
            <path
              className="flow-edge"
              d={e.d}
              markerEnd={`url(#arr-${uid})`}
              pathLength={1}
              style={{ ['--i' as string]: String(i), animationDelay: `${0.15 + i * 0.16}s` }}
            />
            {/* traveling token */}
            <circle r="4.5" className="flow-dot" style={{ ['offsetPath' as string]: `path("${e.d}")`, animationDelay: `${i * 0.7}s` }} />
            {e.label && (
              <text
                className="flow-label-chip"
                x={(e.p1.x + e.p2.x) / 2}
                y={(e.p1.y + e.p2.y) / 2 - 7}
                textAnchor="middle"
                paintOrder="stroke"
                stroke="var(--bg)"
                strokeWidth="7"
              >
                {e.label}
              </text>
            )}
          </g>
        ))}

        {/* nodes */}
        {nodes.map((n) => {
          const g = geoms.get(n.id)!;
          const shape = n.shape ?? 'rect';
          const x = n.x - g.w / 2;
          const y = n.y - g.h / 2;
          const midY = n.y;
          return (
            <g key={n.id} className="flow-node" style={{ opacity: 0 }}>
              {shape === 'rect' && (
                <rect className="flow-node-rect" x={x} y={y} width={g.w} height={g.h} rx="12" />
              )}
              {shape === 'round' && (
                <rect className="flow-node-rect" x={x} y={y} width={g.w} height={g.h} rx={g.h / 2} />
              )}
              {shape === 'io' && (
                <polygon
                  className="flow-node-rect"
                  points={`${x + 14},${y} ${x + g.w},${y} ${x + g.w - 14},${y + g.h} ${x},${y + g.h}`}
                />
              )}
              {shape === 'db' && (
                <g>
                  <rect className="flow-node-rect" x={x} y={y + 8} width={g.w} height={g.h - 16} rx="8" />
                  <ellipse className="flow-node-rect" cx={n.x} cy={y + 8} rx={g.w / 2} ry="8" />
                  <ellipse className="flow-node-rect" cx={n.x} cy={y + g.h - 8} rx={g.w / 2} ry="8" />
                </g>
              )}
              {shape === 'diamond' && (
                <polygon
                  className="flow-node-rect"
                  points={`${n.x},${y} ${x + g.w},${midY} ${n.x},${y + g.h} ${x},${midY}`}
                />
              )}
              <text x={n.x} y={n.sub ? n.y - 3 : midY + 4} textAnchor="middle" fontSize={shape === 'diamond' ? 12.5 : 13.5}>
                {n.label}
              </text>
              {n.sub && (
                <text className="n-sub" x={n.x} y={n.y + 14} textAnchor="middle" fontSize="10.5">
                  {n.sub}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="flow-legend">
        <span><svg width="26" height="12"><rect x="1" y="1" width="24" height="10" rx="3" className="flow-node-rect" /></svg> process</span>
        <span><svg width="26" height="12"><polygon points="1,6 13,1 25,6 13,11" className="flow-node-rect" /></svg> decision</span>
        <span><svg width="26" height="12"><polygon points="1,1 25,1 21,11 5,11" className="flow-node-rect" /></svg> input / output</span>
        <span><svg width="26" height="12"><rect x="1" y="1" width="24" height="10" rx="5" className="flow-node-rect" /></svg> start / end</span>
      </div>
    </div>
  );
}
