import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { highlight } from '../../lib/highlight';
import type { SqlSection, SqlStep } from '../../lib/types';

interface Props {
  section: SqlSection;
}

const BASE_MS = 1700;

export default function SqlDemo({ section }: Props) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = section.steps.length;

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setIdx((v) => {
        if (v >= total - 1) {
          setPlaying(false);
          return v;
        }
        return v + 1;
      });
    }, BASE_MS);
    return () => window.clearInterval(t);
  }, [playing, total]);

  const isJoin = section.tables.length === 2;

  /* accumulated dims (persist) minus current focus; focus is transient */
  const rowState = useMemo(() => {
    const step: SqlStep | undefined = section.steps[idx];
    const dimSet = new Set<number>();
    for (let i = 0; i <= idx; i++) {
      section.steps[i].dim?.forEach((r) => dimSet.add(r));
    }
    (step?.focus ?? []).forEach((r) => dimSet.delete(r));
    return { dim: dimSet, focus: new Set<number>(step?.focus ?? []) };
  }, [section, idx]);

  const resultRows = useMemo(() => {
    const rows: (string | number)[][] = [];
    for (let i = 0; i <= idx; i++) {
      section.steps[i].result?.forEach((r) => rows.push(r));
    }
    return rows;
  }, [section, idx]);

  const queryHtml = useMemo(() => highlight(section.query, 'sql').join('\n'), [section.query]);

  /* join connectors */
  const gridRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef(new Map<string, HTMLTableRowElement>());
  const [joinLines, setJoinLines] = useState<{ d: string }[]>([]);

  const currentJoin = section.steps[idx]?.joinPairs;

  useLayoutEffect(() => {
    if (!isJoin || !currentJoin?.length || !gridRef.current) {
      setJoinLines([]);
      return;
    }
    const gb = gridRef.current.getBoundingClientRect();
    const lines: { d: string }[] = [];
    currentJoin.forEach((p) => {
      const a = rowRefs.current.get(`0-${p.l}`);
      const b = rowRefs.current.get(`1-${p.r}`);
      if (!a || !b) return;
      const ab = a.getBoundingClientRect();
      const bb = b.getBoundingClientRect();
      const x1 = ab.right - gb.left;
      const y1 = ab.top + ab.height / 2 - gb.top;
      const x2 = bb.left - gb.left;
      const y2 = bb.top + bb.height / 2 - gb.top;
      lines.push({ d: `M ${x1} ${y1} C ${x1 + 34} ${y1}, ${x2 - 34} ${y2}, ${x2} ${y2}` });
    });
    setJoinLines(lines);
  }, [idx, isJoin, currentJoin]);

  const progress = ((idx + 1) / total) * 100;

  function renderTable(tableIdx: number) {
    const t = section.tables[tableIdx];
    return (
      <div className="nm-inset" style={{ padding: 14 }}>
        <div className="panel-label" style={{ color: 'var(--accent-ink)' }}>{t.name}</div>
        <div className="table-wrap">
          <table className="nm-table">
            <thead>
              <tr>{t.columns.map((c) => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {t.rows.map((row, ri) => {
                let cls = '';
                if (rowState.focus.has(ri)) cls = 'is-focus';
                else if (rowState.dim.has(ri)) cls = 'is-dim';
                return (
                  <tr
                    key={ri}
                    className={cls}
                    ref={(el) => {
                      if (el) rowRefs.current.set(`${tableIdx}-${ri}`, el);
                      else rowRefs.current.delete(`${tableIdx}-${ri}`);
                    }}
                  >
                    {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="query-panel" aria-label="SQL query">
        <code dangerouslySetInnerHTML={{ __html: queryHtml }} />
      </div>

      <div className={`sql-grid${isJoin ? ' has-join' : ''}`} ref={gridRef} style={{ position: 'relative', marginTop: 16 }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }} aria-hidden="true">
          {joinLines.map((l, i) => (
            <path
              key={i}
              d={l.d}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeDasharray="7 5"
              strokeLinecap="round"
              opacity="0.85"
            />
          ))}
        </svg>

        {section.tables.map((t, i) => (
          <div key={t.name}>{renderTable(i)}</div>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <div className="result-label-row">
          <div className="panel-label" style={{ margin: 0 }}>Result</div>
          <span className="nm-chip is-accent">{resultRows.length} row{resultRows.length === 1 ? '' : 's'}</span>
        </div>
        <div className="nm-inset" style={{ padding: 14 }}>
          <div className="table-wrap">
            <table className="nm-table" aria-label="Query result">
              <thead>
                <tr>{section.resultColumns.map((c) => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {resultRows.length === 0 && (
                  <tr><td style={{ color: 'var(--ink-faint)', fontStyle: 'italic' }}>press play — rows will appear here</td></tr>
                )}
                {resultRows.map((r, ri) => (
                  <tr key={ri} className="is-new">
                    {r.map((c, ci) => <td key={ci}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="nm-inset" style={{ padding: '14px 18px', marginTop: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="nm-chip is-accent">Step {idx + 1}/{total}</span>
        <p style={{ margin: 0, fontSize: '0.93rem' }} aria-live="polite">{section.steps[idx]?.explain}</p>
      </div>

      <div className="toolbar" role="group" aria-label="Query playback controls">
        <button className="nm-btn" onClick={() => { setIdx(0); setPlaying(false); }} aria-label="Reset query demo">
          <RotateCcw size={14} strokeWidth={2.2} aria-hidden={true} />
          Reset
        </button>
        <button className="nm-btn" onClick={() => { setPlaying(false); setIdx((v) => Math.max(0, v - 1)); }} disabled={idx === 0} aria-label="Previous step">
          <SkipBack size={14} strokeWidth={2.2} aria-hidden={true} />
          Prev
        </button>
        <button className="nm-btn nm-btn-primary" onClick={() => { if (idx >= total - 1) setIdx(0); setPlaying((p) => !p); }} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? (
            <Pause size={14} strokeWidth={2.2} aria-hidden={true} />
          ) : (
            <Play size={14} strokeWidth={2.2} aria-hidden={true} />
          )}
          {playing ? 'Pause' : 'Play'}
        </button>
        <button className="nm-btn" onClick={() => { setPlaying(false); setIdx((v) => Math.min(total - 1, v + 1)); }} disabled={idx >= total - 1} aria-label="Next step">
          Next
          <SkipForward size={14} strokeWidth={2.2} aria-hidden={true} />
        </button>
        <div className="progress-track nm-inset" style={{ flex: 1, minWidth: 120, marginTop: 0 }} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
