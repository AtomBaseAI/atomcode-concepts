import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Gauge, Pause, Play, RotateCcw, Terminal } from 'lucide-react';
import type { AlgoVizPreset, AlgoVizSection, AlgoVizStep, VizCell, VizEdge, VizNode, VizPointer } from '../../lib/types';

/* ------------------------------------------------------------------ */
/* AlgoViz — step-driven algorithm visualizer.                         */
/* Frames are declarative snapshots folded left-to-right: any field    */
/* omitted in a step inherits the previous frame. framer-motion        */
/* animates every transition (swaps, push/pop, pointer glides, edges). */
/* ------------------------------------------------------------------ */

const SPEEDS = [1100, 550, 2200];
const SPEED_LABEL = ['1x', '2x', '0.5x'];

function fold(initial: AlgoVizStep, steps: AlgoVizStep[]): AlgoVizStep[] {
  const frames: AlgoVizStep[] = [initial];
  let cur = initial;
  for (const s of steps) {
    cur = { ...cur, ...s };
    frames.push(cur);
  }
  return frames;
}

const cellCls = (state?: string) => `vz-cell${state && state !== 'idle' ? ` is-${state}` : ''}`;

/* ---------------- small building blocks ---------------- */

function CellBox({ cell, bars, maxV }: { cell: VizCell; bars?: boolean; maxV?: number }) {
  const num = Number.parseFloat(cell.value);
  const h = Number.isFinite(num) && maxV ? Math.max(12, Math.round((num / maxV) * 100)) : 46;
  if (bars) {
    return (
      <motion.div layout className="vz-bar-wrap">
        <motion.div
          layout
          className={`vz-bar${cell.state && cell.state !== 'idle' ? ` is-${cell.state}` : ''}`}
          animate={{ height: `${h}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        >
          <span className="vz-bar-val">{cell.value}</span>
        </motion.div>
        {cell.sub && <span className="vz-cell-sub">{cell.sub}</span>}
      </motion.div>
    );
  }
  return (
    <motion.div layout className="vz-cell-wrap">
      <motion.div
        layout
        className={cellCls(cell.state)}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        <span className="vz-cell-val">{cell.value}</span>
      </motion.div>
      {cell.sub && <span className="vz-cell-sub">{cell.sub}</span>}
    </motion.div>
  );
}

/* pointer chip — keyed by label with a shared layoutId so it GLIDES between cells */
function PointerChip({ p, above }: { p: VizPointer; above?: boolean }) {
  return (
    <motion.div
      layoutId={`vz-ptr-${p.label}`}
      className={`vz-pointer${p.tone && p.tone !== 'accent' ? ` is-${p.tone}` : ''}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
    >
      <span className="vz-pointer-label">{p.label}</span>
      <span className={`vz-pointer-arrow${above ? ' is-down' : ''}`} />
    </motion.div>
  );
}

function CellsStage({ f, bars, maxV, links, pointersAbove }: { f: AlgoVizStep; bars?: boolean; maxV?: number; links?: boolean; pointersAbove?: boolean }) {
  const cells = f.cells ?? [];
  const pointers = f.pointers ?? [];
  return (
    <div className="vz-cells-zone">
      <div className={`vz-cells${bars ? ' is-bars' : ''}`}>
        <AnimatePresence initial={false} mode="popLayout">
          {cells.map((c, idx) => (
            <motion.div
              key={`slot-${idx}`}
              className="vz-slot"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              style={{ position: 'relative' }}
            >
              {links && idx > 0 && <span className="vz-link" aria-hidden="true" />}
              <div className="vz-slot-col">
                {pointersAbove && (
                  <div className="vz-ptr-slot">
                    <AnimatePresence>
                      {pointers.filter((p) => p.index === idx).map((p) => (
                        <PointerChip key={p.label} p={p} above />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
                <CellBox cell={c} bars={bars} maxV={maxV} />
                {!pointersAbove && (
                  <div className="vz-ptr-slot">
                    <AnimatePresence>
                      {pointers.filter((p) => p.index === idx).map((p) => (
                        <PointerChip key={p.label} p={p} />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {links && cells.length > 0 && <span className="vz-null">null</span>}
      </div>
    </div>
  );
}

function StackStage({ f }: { f: AlgoVizStep }) {
  const items = f.stack ?? [];
  return (
    <div className="vz-stack-zone">
      <div className="vz-stack-base" aria-hidden="true" />
      <div className="vz-stack">
        <AnimatePresence initial={false}>
          {items.map((v, idx) => (
            <motion.div
              key={`${idx}-${v}`}
              className={`vz-cell is-stack${idx === items.length - 1 ? ' is-active' : ''}`}
              initial={{ opacity: 0, y: 26, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -26, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <span className="vz-cell-val">{v}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="vz-stack-hint">{items.length === 0 ? 'empty — top is -1' : `top → ${items[items.length - 1]}`}</div>
    </div>
  );
}

function NetStage({ f }: { f: AlgoVizStep }) {
  const nodes: VizNode[] = f.nodes ?? [];
  const edges: VizEdge[] = f.edges ?? [];
  const byId = new Map(nodes.map((n) => [n.id, n]));
  return (
    <div className="vz-net">
      <svg className="vz-net-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <AnimatePresence initial={false}>
          {edges.map((e) => {
            const a = byId.get(e.from);
            const b = byId.get(e.to);
            if (!a || !b) return null;
            const cls = e.state && e.state !== 'idle' ? ` is-${e.state}` : '';
            return (
              <motion.line
                key={`${e.from}-${e.to}`}
                className={`vz-edge${cls}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{ opacity: 1, pathLength: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </AnimatePresence>
      </svg>
      <AnimatePresence initial={false}>
        {edges
          .filter((e) => e.label && byId.has(e.from) && byId.has(e.to))
          .map((e) => {
            const a = byId.get(e.from)!;
            const b = byId.get(e.to)!;
            return (
              <motion.span
                key={`lbl-${e.from}-${e.to}`}
                className={`vz-edge-label${e.state && e.state !== 'idle' ? ` is-${e.state}` : ''}`}
                initial={{ opacity: 0, left: `${(a.x + b.x) / 2}%`, top: `${(a.y + b.y) / 2}%`, x: '-50%', y: '-50%' }}
                animate={{ opacity: 1, left: `${(a.x + b.x) / 2}%`, top: `${(a.y + b.y) / 2}%`, x: '-50%', y: '-50%' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {e.label}
              </motion.span>
            );
          })}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {nodes.map((n) => (
          <motion.div
            key={n.id}
            className={`vz-node${n.state && n.state !== 'idle' ? ` is-${n.state}` : ''}`}
            initial={{ opacity: 0, scale: 0.5, left: `${n.x}%`, top: `${n.y}%`, x: '-50%', y: '-50%' }}
            animate={{ opacity: 1, scale: 1, left: `${n.x}%`, top: `${n.y}%`, x: '-50%', y: '-50%' }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <span className="vz-node-val">{n.label}</span>
            {n.sub && <span className="vz-node-sub">{n.sub}</span>}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function GridStage({ f, secRowHeaders, secColHeaders }: { f: AlgoVizStep; secRowHeaders?: string[]; secColHeaders?: string[] }) {
  const rows = f.rows ?? [];
  const colHeaders = f.colHeaders ?? secColHeaders ?? [];
  const rowHeaders = f.rowHeaders ?? secRowHeaders ?? [];
  const cols = Math.max(colHeaders.length, ...rows.map((r) => r.length), 1);
  return (
    <div className="vz-grid-zone">
      <div className="vz-grid" style={{ gridTemplateColumns: `auto repeat(${cols}, minmax(52px, 1fr))` }}>
        <span />
        {colHeaders.map((h, i) => (
          <span key={`ch-${i}`} className="vz-grid-head">{h}</span>
        ))}
        <AnimatePresence initial={false}>
          {rows.map((row, r) => (
            <motion.div
              key={`row-${r}`}
              className="vz-grid-row"
              style={{ display: 'contents' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="vz-grid-head">{rowHeaders[r] ?? ''}</span>
              {Array.from({ length: cols }, (_, c) => {
                const cell = row[c];
                return (
                  <motion.span
                    key={`c-${r}-${c}`}
                    className={cell ? cellCls(cell.state) : 'vz-cell is-empty'}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(c * 0.04, 0.3) }}
                  >
                    {cell ? <span className="vz-cell-val">{cell.value}</span> : ''}
                  </motion.span>
                );
              })}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- main component ---------------- */

export default function AlgoViz({ section }: { section: AlgoVizSection }) {
  const frames = useMemo(() => fold(section.initial, section.steps), [section]);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(0);
  const reduce = useReducedMotion() ?? false;
  const zoneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    if (!playing) return;
    if (i >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setI((v) => Math.min(v + 1, frames.length - 1)), SPEEDS[speedIdx]);
    return () => clearTimeout(t);
  }, [playing, i, speedIdx, frames.length]);

  const f = frames[Math.min(i, frames.length - 1)];
  const preset: AlgoVizPreset = section.preset;
  const hasOutput = (f.output?.length ?? 0) > 0;

  const maxV = useMemo(() => {
    if (preset !== 'bars') return undefined;
    let max = 1;
    for (const fr of frames) for (const c of fr.cells ?? []) {
      const n = Number.parseFloat(c.value);
      if (Number.isFinite(n)) max = Math.max(max, n);
    }
    return max;
  }, [frames, preset]);

  const restart = () => { setI(0); setPlaying(true); };

  return (
    <div className="vz" data-preset={preset}>
      <div className="vz-progress" aria-hidden="true">
        <motion.span className="vz-progress-fill" animate={{ width: `${((i + 1) / frames.length) * 100}%` }} />
      </div>

      <div className="vz-stage-row">
        <div className="vz-stage" ref={zoneRef}>
          {preset === 'stack' ? <StackStage f={f} /> : null}
          {preset === 'tree' || preset === 'graph' ? <NetStage f={f} /> : null}
          {preset === 'grid' ? <GridStage f={f} secRowHeaders={section.rowHeaders} secColHeaders={section.colHeaders} /> : null}
          {(preset === 'array' || preset === 'bars' || preset === 'list' || preset === 'queue') && (
            <CellsStage f={f} bars={preset === 'bars'} maxV={maxV} links={preset === 'list'} pointersAbove={preset === 'list'} />
          )}
        </div>

        {hasOutput && (
          <div className="vz-output" aria-label="Output produced so far">
            <div className="vz-output-head">
              <Terminal size={12} strokeWidth={2.4} aria-hidden="true" /> output
            </div>
            <AnimatePresence initial={false}>
              {(f.output ?? []).map((line, idx) => (
                <motion.div
                  key={`${idx}-${line}`}
                  className="vz-output-line"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {line}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="vz-note" aria-live="polite">
        <span className="vz-step-chip">{i + 1} / {frames.length}</span>
        <p>{f.note}</p>
      </div>

      <div className="vz-controls">
        <button type="button" className="vz-btn" onClick={restart} aria-label="Restart animation" title="Restart">
          <RotateCcw size={15} strokeWidth={2.4} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="vz-btn"
          onClick={() => { setPlaying(false); setI((v) => Math.max(0, v - 1)); }}
          disabled={i === 0}
          aria-label="Previous step"
          title="Previous step"
        >
          <ChevronLeft size={16} strokeWidth={2.4} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="vz-btn vz-btn-play"
          onClick={() => {
            if (i >= frames.length - 1) restart();
            else setPlaying((v) => !v);
          }}
          aria-label={playing ? 'Pause' : 'Play'}
          title={playing ? 'Pause' : 'Play'}
        >
          {playing ? <Pause size={16} strokeWidth={2.4} aria-hidden="true" /> : <Play size={16} strokeWidth={2.4} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="vz-btn"
          onClick={() => { setPlaying(false); setI((v) => Math.min(frames.length - 1, v + 1)); }}
          disabled={i >= frames.length - 1}
          aria-label="Next step"
          title="Next step"
        >
          <ChevronRight size={16} strokeWidth={2.4} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="vz-btn vz-btn-speed"
          onClick={() => setSpeedIdx((v) => (v + 1) % SPEEDS.length)}
          aria-label={`Playback speed ${SPEED_LABEL[speedIdx]}`}
          title="Playback speed"
        >
          <Gauge size={14} strokeWidth={2.4} aria-hidden="true" />
          {SPEED_LABEL[speedIdx]}
        </button>
      </div>
    </div>
  );
}
