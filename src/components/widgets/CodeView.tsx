import { useMemo, useEffect, useRef } from 'react';
import { FileCode } from 'lucide-react';
import { highlight } from '../../lib/highlight';

interface Props {
  code: string;
  lang: string;
  activeLine?: number | null;
  filename?: string;
  maxHeight?: number;
}

export default function CodeView({ code, lang, activeLine = null, filename, maxHeight = 480 }: Props) {
  const lines = useMemo(() => highlight(code, lang), [code, lang]);
  const activeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [activeLine]);

  return (
    <div className="code-panel">
      {filename && (
        <div className="code-titlebar">
          <span className="code-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <FileCode size={13} strokeWidth={2.2} aria-hidden={true} />
            {filename}
          </span>
        </div>
      )}
      <div className="code-scroll" style={{ maxHeight }}>
        <pre className="code-area" aria-label={filename ? `Source code of ${filename}` : 'Source code'}>
          {lines.map((html, i) => {
            const n = i + 1;
            const isActive = activeLine === n;
            return (
              <div
                key={i}
                ref={isActive ? activeRef : undefined}
                className={`code-line${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="code-ln">{n}</span>
                <code dangerouslySetInnerHTML={{ __html: html }} />
              </div>
            );
          })}
        </pre>
      </div>
    </div>
  );
}

/* force re-transform: hydration cache bust */
