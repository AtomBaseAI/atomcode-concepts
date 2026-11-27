import { useMemo } from 'react';
import type { ComponentType, CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Braces,
  Database,
  Equal,
  Hash,
  Key,
  Layers,
  Lightbulb,
  MemoryStick,
  Percent,
  Repeat,
  ShieldCheck,
  Sparkles,
  Terminal,
  Type,
  Variable,
  Workflow,
} from 'lucide-react';

interface Props {
  title: string;
  points: { heading: string; text: string }[];
}

type IconProps = {
  size?: number;
  strokeWidth?: number;
  className?: string;
  'aria-hidden'?: true;
};
type IconCmp = ComponentType<IconProps>;

/* sub-topic heading -> lucide icon */
function iconFor(heading: string, text: string): IconCmp {
  const t = `${heading} ${text}`.toLowerCase();
  if (/variable|declare|assign|store a/.test(t)) return Variable;
  if (/type|integer|float|number|bool|value kind/.test(t)) return Type;
  if (/operator|expression|math/.test(t)) return Percent;
  if (/equal|compare|condition/.test(t)) return Equal;
  if (/loop|iterat|repeat|each|while/.test(t)) return Repeat;
  if (/function|method|def|procedure|call/.test(t)) return Braces;
  if (/array|list|collect|stack/.test(t)) return Layers;
  if (/hash|dict|key|map|lookup/.test(t)) return Key;
  if (/string|text|word|print/.test(t)) return Type;
  if (/memory|pointer|reference|address/.test(t)) return MemoryStick;
  if (/data|database|table|record/.test(t)) return Database;
  if (/output|console|result|return/.test(t)) return Terminal;
  if (/flow|control|branch|step|process|pipeline/.test(t)) return Workflow;
  if (/safe|error|guard|check|nil|null/.test(t)) return ShieldCheck;
  if (/index|count|size|length/.test(t)) return Hash;
  if (/idea|concept|tip|think/.test(t)) return Lightbulb;
  if (/arrow|chain|next|then|=>|pointer to/.test(t)) return ArrowRight;
  return Sparkles;
}

/* Orbiting sub-topic map: central topic node + icon satellite cards,
   SVG connector lines, floating motion, conic glow behind the core.
   On <=640px the same DOM re-flows into a 2-column chip grid (CSS only). */
export default function IntroVisual({ title, points }: Props) {
  const n = points.length;
  const reduce = useReducedMotion() ?? false;

  const layout = useMemo(
    () =>
      points.map((_, i) => {
        const a = ((360 / Math.max(n, 1)) * i - 90) * (Math.PI / 180);
        return { x: Math.cos(a) * 38, y: Math.sin(a) * 38 };
      }),
    [points, n],
  );

  return (
    <div className="iv-wrap" role="img" aria-label={`${title} — sub-topic map with ${n} parts`}>
      <div className="iv-stage">
        {/* rotating conic glow behind the core */}
        <div className="iv-glow" aria-hidden="true" />

        {/* dashed orbit rings */}
        <div className="iv-ring iv-ring-a" aria-hidden="true" />
        <div className="iv-ring iv-ring-b" aria-hidden="true" />

        {/* SVG connectors core -> nodes (animated dash draw on inview) */}
        <svg className="iv-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {layout.map((p, i) => (
            <motion.line
              key={i}
              x1="50"
              y1="50"
              x2={50 + p.x}
              y2={50 + p.y}
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.42"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.1, duration: 0.7, ease: 'easeOut' }}
            />
          ))}
        </svg>

        {/* pulsing core — framer keeps translate(-50%,-50%) via x/y so centering survives */}
        <motion.div
          className="iv-core"
          style={{ x: '-50%', y: '-50%' }}
          animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {title}
        </motion.div>

        {/* satellites: plain positioned wrapper (CSS layout) + motion entrance + float loop */}
        {points.map((p, i) => {
          const Icon = iconFor(p.heading, p.text);
          const pos = { left: `${50 + layout[i].x}%`, top: `${50 + layout[i].y}%` } as CSSProperties;
          return (
            <div key={p.heading} className="iv-node" style={pos}>
              <motion.div
                className="iv-node-in"
                initial={{ opacity: 0, scale: 0.55 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.12, type: 'spring', stiffness: 260, damping: 18 }}
              >
                <motion.div
                  className="iv-bob"
                  animate={reduce ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.45 }}
                >
                  <span className="iv-ico" aria-hidden="true">
                    <Icon size={14} strokeWidth={2.2} />
                  </span>
                  <span className="iv-label">{p.heading}</span>
                  <span className="iv-idx" aria-hidden="true">{i + 1}</span>
                  <span className="iv-tip" aria-hidden="true">{p.text}</span>
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </div>
      <div className="iv-caption" aria-hidden="true">
        {n} building blocks make up {title}
      </div>
    </div>
  );
}
