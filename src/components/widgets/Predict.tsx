import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import type { PredictSection } from '../../lib/types';
import CodeView from './CodeView';

interface Props {
  section: PredictSection;
  lang: string;
}

const norm = (s: string) => s.trim().replace(/\s+/g, ' ').toLowerCase();

export default function Predict({ section, lang }: Props) {
  const [guess, setGuess] = useState('');
  const [phase, setPhase] = useState<'edit' | 'checked'>('edit');

  const userLines = guess.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
  const expected = section.output;

  const checked = userLines.map((ul, i) => {
    const ok = i < expected.length && norm(ul) === norm(expected[i]);
    return { text: ul, ok };
  });
  const allGood =
    userLines.length === expected.length && userLines.every((ul, i) => norm(ul) === norm(expected[i]));

  return (
    <div>
      <div className="predict-grid">
        <CodeView code={section.code} lang={lang} filename={section.file} maxHeight={330} />

        <div className="predict-area">
          <div className="panel-label">Your predicted output — one line per console line</div>
          <textarea
            value={guess}
            onChange={(e) => { setGuess(e.target.value); setPhase('edit'); }}
            placeholder={'Hello, World!\nTotal: 42'}
            aria-label="Predicted output"
          />
          {section.hint && phase === 'edit' && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '0.84rem', color: 'var(--ink-faint)', margin: '10px 0 0' }}>
              Hint: {section.hint}
            </motion.p>
          )}
          <div className="toolbar">
            {phase === 'edit' ? (
              <button className="nm-btn nm-btn-primary" onClick={() => setPhase('checked')} disabled={guess.trim() === ''}>
                Check my answer
              </button>
            ) : (
              <button className="nm-btn" onClick={() => { setPhase('edit'); }}>
                Edit my guess
              </button>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {phase === 'checked' && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{ marginTop: 18 }}
            aria-live="polite"
          >
            <div className="result-label-row">
              <span className={`nm-chip ${allGood ? 'is-good' : 'is-bad'}`}>
                {allGood ? 'Exactly right!' : 'Almost — compare line by line'}
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
              <div>
                <div className="panel-label">Your lines</div>
                <div className="nm-inset" style={{ padding: 12, minHeight: 60 }}>
                  {checked.length === 0 && <span className="console-line is-empty">nothing</span>}
                  {checked.map((l, i) => (
                    <div key={i} className={`predict-line ${l.ok ? 'is-ok' : 'is-bad'}`}>
                      <span aria-hidden="true" style={{ display: 'inline-flex' }}>
                        {l.ok ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
                      </span>
                      <span style={{ fontFamily: 'var(--mono)' }}>{l.text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="panel-label">Real output</div>
                <div className="console-panel" style={{ minHeight: 60 }}>
                  {expected.map((l, i) => (
                    <div key={i} className="console-line">{l}</div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
