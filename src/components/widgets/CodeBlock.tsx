import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { highlight } from '../../lib/highlight';

export default function CodeBlock({ code, lang, filename }: { code: string; lang: string; filename?: string }) {
  const [copied, setCopied] = useState(false);
  const lines = highlight(code, lang);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="code-panel">
      <div className="code-titlebar">
        <span className="code-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>{filename ?? 'snippet'}</span>
        <button
          onClick={copy}
          style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, background: 'transparent', border: '1px solid #3a3f52', color: '#9aa0b8', borderRadius: 8, padding: '3px 10px', cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: '0.75rem' }}
          aria-label="Copy code"
        >
          {copied ? <Check size={13} strokeWidth={2.6} aria-hidden={true} /> : <Copy size={13} strokeWidth={2.2} aria-hidden={true} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="code-scroll" style={{ maxHeight: 420 }}>
        <pre className="code-area">
          {lines.map((html, i) => (
            <div key={i} className="code-line">
              <span className="code-ln">{i + 1}</span>
              <code dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
