import { useMemo } from 'react';
import type { ComponentType } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  Boxes,
  Braces,
  Check,
  CheckCircle2,
  Database,
  Divide,
  Equal,
  Hash,
  Key,
  Layers,
  Lightbulb,
  ListChecks,
  MemoryStick,
  Percent,
  Plus,
  Repeat,
  ShieldCheck,

  Superscript,
  Type,
  Workflow,
  Zap,
} from 'lucide-react';

interface Props {
  title: string;
  items: string[];
}

type IconProps = {
  size?: number;
  strokeWidth?: number;
  className?: string;
  'aria-hidden'?: true;
};
type IconCmp = ComponentType<IconProps>;

/* curated keyword -> icon pick */
function iconFor(text: string): IconCmp {
  const t = text.toLowerCase();
  if (/equal|compare|==/.test(t)) return Equal;
  if (/%|modulo|remainder/.test(t)) return Percent;
  if (/\*\*|power|exponent|squared/.test(t)) return Superscript;
  if (/divid|\//.test(t)) return Divide;
  if (/add|plus|concat|append|\+/.test(t)) return Plus;
  if (/loop|iterat|each|repeat|while|until|every/.test(t)) return Repeat;
  if (/hash|dict|key\b|lookup|map\b/.test(t)) return Key;
  if (/array|list|collect|stack|queue/.test(t)) return Boxes;
  if (/memory|pointer|reference|address|variable|store/.test(t)) return MemoryStick;
  if (/data|database|table|record|row|sql|query/.test(t)) return Database;
  if (/safety|safe|error|rescue|guard|nil|null|check|shield|crash/.test(t)) return ShieldCheck;
  if (/flow|pipeline|step|stage|compile|process|order/.test(t)) return Workflow;
  if (/fast|performance|optimi|shortcut|quick|efficient/.test(t)) return Zap;
  if (/idea|tip|remember|note|concept|think/.test(t)) return Lightbulb;
  if (/string|text|interpolat|quote|print/.test(t)) return Type;
  if (/number|count|index|length|size/.test(t)) return Hash;
  if (/braces|block|scope|syntax|code/.test(t)) return Braces;
  if (/structure|nest|grid|layout|element/.test(t)) return Layers;
  return CheckCircle2;
}

/* ------------------------------------------------------------------ */
/* Inline mono chips for code-like tokens only (never plain words).   */
/* ------------------------------------------------------------------ */
interface Part {
  text: string;
  chip: boolean;
}

const ALT = [
  '`[^`]+`', // `code`
  String.raw`\b\d+(?:\.\d+)?\s*(?:\*\*|==|<=|>=|&&|\|\||!=|//|[+\-*/%<>])\s*(?:\d+(?:\.\d+)?|[A-Za-z_]\w*)\b`, // 7 / 2, 2 ** 3, x == 4
  String.raw`\b[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*\([^)]*\)`, // push("x"), fruits.push("x")
  String.raw`\b(?:puts|print|printf|println|echo|return|def|new|include|nil|true|false)\b(?:\s+[A-Za-z_]\w*)?(?=[.,;:!?)\s]|$)`, // puts x
  String.raw`\b[A-Za-z_]\w*\[[^\]]+\]`, // fruits[0]
  String.raw`\b[A-Za-z_]\w*\.[A-Za-z_]\w*\b`, // fruits.length
  String.raw`\s(?:=>|::|->|\*\*|[+\-*/%=<>!&|~^]{1,3})(?=\s|[.,;:!?)\]]|$)`, // standalone operators
  String.raw`\b\d+(?:\.\d+)?\b`, // numbers
].join('|');
const TOKEN_RE = new RegExp(ALT, 'g');

const NOT_CODE = /^(e\.g|e\.g\.|i\.e|i\.e\.|etc)$/i;

function tokenize(text: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  TOKEN_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = TOKEN_RE.exec(text))) {
    const raw = m[0];
    if (raw.length === 0) {
      TOKEN_RE.lastIndex += 1;
      continue;
    }
    let lead = '';
    let chunk = raw;
    if (/^\s/.test(chunk)) {
      lead = chunk[0];
      chunk = chunk.slice(1);
    }
    if (m.index + raw.length > last) {
      if (m.index > last) parts.push({ text: text.slice(last, m.index), chip: false });
      if (lead) parts.push({ text: lead, chip: false });
    }
    parts.push({ text: chunk, chip: !NOT_CODE.test(chunk) });
    last = m.index + raw.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), chip: false });
  return parts;
}

function renderTokens(parts: Part[]) {
  return parts.map((p, i) =>
    p.chip ? (
      <code key={i} className="tk-token">
        {p.text}
      </code>
    ) : (
      <span key={i}>{p.text}</span>
    ),
  );
}

/* ------------------------------------------------------------------ */

function TkCard({ text, index }: { text: string; index: number }) {
  const reduce = useReducedMotion() ?? false;
  const Icon = useMemo(() => iconFor(text), [text]);
  const parts = useMemo(() => tokenize(text), [text]);

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 240, damping: 20 });
  const springY = useSpring(rotY, { stiffness: 240, damping: 20 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotY.set(px * 8);
    rotX.set(-py * 8);
  }
  function onLeave() {
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <motion.div
      className="tk-card"
      initial={{ opacity: 0, y: 22, rotateX: -28 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: Math.min(index * 0.08, 0.5), duration: 0.5, ease: 'easeOut' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 800 }}
      whileHover={reduce ? undefined : { y: -4 }}
    >
      <span className="tk-badge" aria-hidden="true">
        <Icon size={16} strokeWidth={2.2} />
      </span>
      <span className="tk-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <p className="tk-text">{renderTokens(parts)}</p>
      <span className="tk-check" aria-hidden="true">
        <Check size={13} strokeWidth={3} />
      </span>
    </motion.div>
  );
}

export default function Takeaways({ title, items }: Props) {
  return (
    <div className="tk-root">
      <div className="tk-topbar">
        <span className="tk-toplabel">
          <ListChecks size={16} strokeWidth={2.2} aria-hidden={true} />
          {title}
        </span>
        <span className="nm-chip is-accent">{items.length} takeaways</span>
      </div>
      <div className="tk-line" aria-hidden="true">
        <motion.i
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
        />
      </div>
      <div className="tk-grid">
        {items.map((it, i) => (
          <TkCard key={i} text={it} index={i} />
        ))}
      </div>
    </div>
  );
}
