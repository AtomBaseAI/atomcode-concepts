import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { animate, stagger } from 'animejs';
import type { PipelineSection } from '../../lib/types';

interface Props {
  section: PipelineSection;
}

export default function Pipeline({ section }: Props) {
  const [active, setActive] = useState(-1);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const stages = section.stages;

  /* anime.js staggered entrance — with force-reveal safety nets */
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const items = Array.from(row.querySelectorAll('.pipe-stage')) as unknown as HTMLElement[];
    if (!items.length) return;
    const reveal = () => {
      items.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    };
    try {
      animate(items, { opacity: [0, 1], translateY: [18, 0], delay: stagger(90), duration: 500, ease: 'out(3)' });
    } catch {
      reveal();
    }
    /* safety net: if the animation library silently fails, reveal anyway */
    const safety = window.setTimeout(reveal, 1200);
    return () => window.clearTimeout(safety);
  }, [section]);

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  function run() {
    if (running) return;
    setActive(-1);
    setDone(new Set());
    setSelected(null);
    setRunning(true);
    let i = 0;
    timerRef.current = window.setInterval(() => {
      setActive(i);
      setSelected(i);
      setDone((d) => {
        const nd = new Set(d);
        if (i > 0) nd.add(i - 1);
        return nd;
      });
      i += 1;
      if (i >= stages.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDone(new Set(stages.map((_, k) => k)));
        setRunning(false);
      }
    }, 850);
  }

  const allDone = done.size === stages.length;

  return (
    <div>
      <div className="toolbar" style={{ marginTop: 0, marginBottom: 6 }}>
        <button className="nm-btn nm-btn-primary" onClick={run} disabled={running} aria-label="Run the pipeline animation">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z" /></svg>
          {allDone ? 'Run again' : 'Run'}
        </button>
        <AnimatePresence>
          {allDone && section.finalLabel && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="nm-chip is-good"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
              {section.finalLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="pipe-row" ref={rowRef} role="list" aria-label={section.title}>
        {stages.map((s, i) => (
          <button
            key={s.id}
            role="listitem"
            className={`pipe-stage${active === i ? ' is-hot' : ''}${done.has(i) ? ' is-done' : ''}`}
            onClick={() => setSelected(i)}
            style={{ opacity: 0 }}
            aria-label={`Stage ${i + 1}: ${s.label}. ${s.sub ?? ''}`}
          >
            <h4>{s.label}</h4>
            {s.sub && <div className="ps-sub">{s.sub}</div>}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selected !== null && stages[selected] && (
          <motion.div
            key={stages[selected].id}
            className="pipe-detail nm-inset"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span className="nm-chip is-accent">Stage {selected + 1}</span>
              <strong style={{ fontSize: '0.95rem' }}>{stages[selected].label}</strong>
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-soft)' }}>{stages[selected].detail}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
