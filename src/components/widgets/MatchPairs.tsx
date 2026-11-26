import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { MatchSection } from '../../lib/types';

interface Props {
  section: MatchSection;
}

/* deterministic shuffle (same on server + client) */
function shuffleDet<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed % 2147483647 || 1;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MatchPairs({ section }: Props) {
  const seed = useMemo(() => section.pairs.reduce((acc, p) => acc + p.left.length * 7 + p.right.length, 0), [section]);
  const rights = useMemo(
    () => shuffleDet(section.pairs.map((p, i) => ({ text: p.right, pair: i })), seed),
    [section, seed]
  );

  const [selLeft, setSelLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrongAt, setWrongAt] = useState<{ l: number; r: number; k: number } | null>(null);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const leftRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rightRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [lines, setLines] = useState<{ l: { x: number; y: number }; r: { x: number; y: number }; pair: number }[]>([]);

  const rightIndexByPair = useMemo(() => {
    const m = new Map<number, number>();
    rights.forEach((r, i) => m.set(r.pair, i));
    return m;
  }, [rights]);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const gb = grid.getBoundingClientRect();
    const next: typeof lines = [];
    matched.forEach((pair) => {
      const li = pair;
      const ri = rightIndexByPair.get(pair);
      const le = leftRefs.current[li];
      const re = ri !== undefined ? rightRefs.current[ri] : undefined;
      if (!le || !re) return;
      const lb = le.getBoundingClientRect();
      const rb = re.getBoundingClientRect();
      next.push({
        pair,
        l: { x: lb.right - gb.left, y: lb.top + lb.height / 2 - gb.top },
        r: { x: rb.left - gb.left, y: rb.top + rb.height / 2 - gb.top },
      });
    });
    setLines(next);
  }, [matched, rightIndexByPair]);

  function pickLeft(i: number) {
    if (matched.has(i)) return;
    setSelLeft(i === selLeft ? null : i);
  }

  function pickRight(j: number) {
    const pair = rights[j].pair;
    if (matched.has(pair)) return;
    if (selLeft === null) return;
    if (selLeft === pair) {
      setMatched((m) => new Set(m).add(pair));
      setSelLeft(null);
    } else {
      setWrongAt({ l: selLeft, r: j, k: Date.now() });
      window.setTimeout(() => setWrongAt(null), 500);
      setSelLeft(null);
    }
  }

  const done = matched.size === section.pairs.length;

  return (
    <div>
      <div className="result-label-row">
        <span className={`nm-chip ${done ? 'is-good' : 'is-accent'}`}>
          {done ? 'All pairs matched!' : `${matched.size} / ${section.pairs.length} matched`}
        </span>
        {selLeft !== null && <span className="nm-chip">Now click the matching description</span>}
      </div>

      <div className="match-grid" ref={gridRef} style={{ position: 'relative' }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} aria-hidden="true">
          {lines.map((l) => (
            <path
              key={l.pair}
              d={`M ${l.l.x} ${l.l.y} C ${l.l.x + 30} ${l.l.y}, ${l.r.x - 30} ${l.r.y}, ${l.r.x} ${l.r.y}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={1}
              style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: 'edgedraw 0.6s ease forwards' }}
            />
          ))}
        </svg>

        <div className="match-col">
          {section.pairs.map((p, i) => (
            <motion.button
              key={p.left}
              ref={(el) => { leftRefs.current[i] = el; }}
              className={`match-item${selLeft === i ? ' is-sel' : ''}${matched.has(i) ? ' is-locked' : ''}`}
              onClick={() => pickLeft(i)}
              animate={wrongAt?.l === i ? { x: [0, -7, 7, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              aria-label={`Term: ${p.left}`}
            >
              {p.left}
            </motion.button>
          ))}
        </div>

        <div className="match-mid" aria-hidden="true" />

        <div className="match-col">
          {rights.map((r, j) => {
            const isLocked = matched.has(r.pair);
            const isSel = selLeft !== null;
            return (
              <motion.button
                key={r.pair}
                ref={(el) => { rightRefs.current[j] = el; }}
                className={`match-item${isLocked ? ' is-locked' : ''}${isSel && !isLocked ? ' is-sel' : ''}`}
                onClick={() => pickRight(j)}
                animate={wrongAt?.r === j ? { x: [0, -7, 7, -4, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
                aria-label={`Description ${j + 1}: ${r.text}`}
              >
                {r.text}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
