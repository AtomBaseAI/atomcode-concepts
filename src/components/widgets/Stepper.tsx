import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import type { ExecStep, Program } from '../../lib/types';
import CodeView from './CodeView';

interface Props {
  programs: Program[];
  lang: string;
}

const SPEEDS = [
  { label: '0.5x', factor: 0.5 },
  { label: '1x', factor: 1 },
  { label: '2x', factor: 2 },
];
const BASE_MS = 1600;

export default function Stepper({ programs, lang }: Props) {
  const [tab, setTab] = useState(0);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const program = programs[tab];
  const steps = program.steps;
  const total = steps.length;
  const atEnd = idx >= total - 1;

  useEffect(() => {
    setIdx(0);
    setPlaying(false);
  }, [tab]);

  useEffect(() => {
    if (!playing) return;
    const ms = Math.max(350, BASE_MS / speed);
    const t = window.setInterval(() => {
      setIdx((v) => {
        if (v >= total - 1) {
          setPlaying(false);
          return v;
        }
        return v + 1;
      });
    }, ms);
    return () => window.clearInterval(t);
  }, [playing, speed, total]);

  const current: ExecStep | undefined = steps[Math.min(idx, total - 1)];

  /* console output accumulated so far */
  const consoleLines = useMemo(
    () => steps.slice(0, idx + 1).map((s) => s.out).filter((o): o is string => !!o),
    [steps, idx]
  );

  /* effective variable state = last step at/before idx that defines vars */
  const vars = useMemo(() => {
    for (let i = Math.min(idx, total - 1); i >= 0; i--) {
      if (steps[i].vars) return steps[i].vars!;
    }
    return [];
  }, [steps, idx, total]);

  /* auto-diff vs previous variable state to flash changed chips */
  const changedNames = useMemo(() => {
    const prev: Record<string, string> = {};
    for (let i = Math.min(idx, total - 1) - 1; i >= 0; i--) {
      if (steps[i].vars) {
        steps[i].vars!.forEach((v) => (prev[v.name] = v.value));
        break;
      }
    }
    return new Set(vars.filter((v) => prev[v.name] !== v.value).map((v) => v.name));
  }, [steps, idx, total, vars]);

  const scopeNow = current?.scope;
  const progress = ((idx + 1) / total) * 100;
  const doneRef = useRef<HTMLDivElement | null>(null);

  return (
    <div>
      {programs.length > 1 && (
        <div className="toolbar" style={{ marginTop: 0, marginBottom: 14 }} role="tablist" aria-label="Program files">
          {programs.map((p, i) => (
            <button
              key={p.file}
              role="tab"
              aria-selected={tab === i}
              className={`nm-btn${tab === i ? ' is-active' : ''}`}
              style={{ padding: '8px 14px', minHeight: 40 }}
              onClick={() => setTab(i)}
            >
              {p.file}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: 'grid', gap: 18 }}>
        <CodeView code={program.code} lang={lang} filename={program.file} activeLine={current?.line ?? null} maxHeight={380} />

        <div style={{ display: 'grid', gap: 16 }}>
          {/* narration + scope */}
          <div className="nm-inset" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
            {scopeNow && <span className="nm-chip is-accent">{scopeNow}</span>}
            <AnimatePresence mode="wait">
              <motion.p
                key={`${tab}-${idx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                style={{ margin: 0, fontSize: '0.93rem', color: 'var(--ink)' }}
                aria-live="polite"
              >
                {current?.explain}
              </motion.p>
            </AnimatePresence>
          </div>

          <div>
            <div className="panel-label">Memory</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, minHeight: 42 }}>
              <AnimatePresence initial={false}>
                {vars.length === 0 && (
                  <motion.span key="empty" className="console-line is-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    no variables yet — press play
                  </motion.span>
                )}
                {vars.map((v) => {
                  const changed = changedNames.has(v.name);
                  return (
                    <motion.span
                      key={`${v.name}:${v.value}`}
                      className="var-chip"
                      layout
                      initial={changed ? { backgroundColor: 'rgba(139,92,246,0.28)', scale: 1.06 } : { opacity: 0, scale: 0.85 }}
                      animate={{ backgroundColor: 'rgba(232,234,243,1)', scale: 1, opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.4 }}
                      aria-label={`variable ${v.name} = ${v.value}`}
                    >
                      <span className="vn">{v.name}</span>
                      <span className="vv">= {v.value}</span>
                    </motion.span>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div>
            <div className="panel-label">Console</div>
            <div className="console-panel" ref={doneRef} aria-live="polite" aria-label="Program console output">
              {consoleLines.length === 0 ? (
                <span className="console-line is-empty">output appears as the program runs…</span>
              ) : (
                <AnimatePresence initial={false}>
                  {consoleLines.map((line, i) => (
                    <motion.div key={`${i}:${line}`} className="console-line" initial={{ opacity: 0, transform: 'translateY(4px)' }} animate={{ opacity: 1, transform: 'none' }}>
                      {line}
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>

        {/* controls */}
        <div className="toolbar" role="group" aria-label="Playback controls">
          <button className="nm-btn" onClick={() => { setIdx(0); setPlaying(false); }} aria-label="Reset to first step">
            <RotateCcw size={15} strokeWidth={2.2} aria-hidden={true} />
            Reset
          </button>
          <button className="nm-btn" onClick={() => { setPlaying(false); setIdx((v) => Math.max(0, v - 1)); }} disabled={idx === 0} aria-label="Previous step">
            <SkipBack size={15} strokeWidth={2.2} aria-hidden={true} />
            Prev
          </button>
          <button className="nm-btn nm-btn-primary" onClick={() => { if (atEnd) setIdx(0); setPlaying((p) => !p); }} aria-label={playing ? 'Pause execution' : 'Play execution'}>
            {playing ? (
              <Pause size={15} strokeWidth={2.2} aria-hidden={true} />
            ) : (
              <Play size={15} strokeWidth={2.2} aria-hidden={true} />
            )}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button className="nm-btn" onClick={() => { setPlaying(false); setIdx((v) => Math.min(total - 1, v + 1)); }} disabled={atEnd} aria-label="Next step">
            Next
            <SkipForward size={15} strokeWidth={2.2} aria-hidden={true} />
          </button>
          <span className="step-counter" aria-live="polite">Step {idx + 1}/{total}</span>
          <div style={{ display: 'inline-flex', gap: 6, marginLeft: 'auto' }} role="group" aria-label="Playback speed">
            {SPEEDS.map((s) => (
              <button
                key={s.label}
                className={`nm-btn${speed === s.factor ? ' is-active' : ''}`}
                style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }}
                onClick={() => setSpeed(s.factor)}
                aria-pressed={speed === s.factor}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="progress-track nm-inset" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Execution progress">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
