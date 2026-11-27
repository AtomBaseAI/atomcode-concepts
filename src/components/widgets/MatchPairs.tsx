import { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  Asterisk,
  Braces,
  Check,
  ChevronDown,
  ChevronsRight,
  CircleSlash,
  Combine,
  Database,
  Divide,
  Equal,
  Hash,
  Key,
  Layers,
  ListOrdered,
  Minus,
  MousePointerClick,
  MoveHorizontal,
  Percent,
  Plus,
  Repeat,
  Sparkles,
  Superscript,
  Type,
} from 'lucide-react';
import type { MatchSection } from '../../lib/types';

/* ------------------------------------------------------------------ */
/* Visual Example Explorer — replaces the old click-to-match game.    */
/* Same props signature, so no other file needs to change.            */
/* ------------------------------------------------------------------ */

type IconProps = {
  size?: number;
  strokeWidth?: number;
  className?: string;
  'aria-hidden'?: true;
};
type IconCmp = ComponentType<IconProps>;

/* keyword -> lucide icon heuristic (checks the operator chip first) */
function iconFor(left: string, right: string): IconCmp {
  const l = left.toLowerCase();
  const t = `${left} ${right}`.toLowerCase();
  if (l.includes('**') || /power|exponent|squared|cubed/.test(t)) return Superscript;
  if (l.includes('++')) return ChevronsRight;
  if (l.includes('==') || /equal|compare|comparison|same value/.test(t)) return Equal;
  if (l.includes('%') || /modulo|remainder|\bmod\b/.test(t)) return Percent;
  if (/&&|\|\||\band\s*\/\s*or\b|combining conditions|condition/.test(t)) return Combine;
  if (l.includes('/') || /divid/.test(t)) return Divide;
  if (l.includes('*') || /multipl|\btimes\b/.test(t)) return Asterisk;
  if (l.includes('+') || /plus|add|concat|append|glue|push/.test(t)) return Plus;
  if (l.includes('-') || /minus|subtract/.test(t)) return Minus;
  if (/<=|>=|<|>/.test(l)) return ArrowLeftRight;
  if (/each|loop|iterat|repeat|while|every element/.test(t)) return Repeat;
  if (/\[[^\]]*\]/.test(l) || /index|element at|count from zero|subscript|negative index/.test(t)) return ListOrdered;
  if (/length|count|size|how many/.test(t)) return Hash;
  if (/keys?\b/.test(t)) return Key;
  if (/values?\b|hash|dict|\bmap\b|lookup/.test(t)) return Database;
  if (/nil|null|none|undefined|not found|missing/.test(t)) return CircleSlash;
  if (/def|function|method|block|proc|lambda/.test(t)) return Braces;
  if (/=>|->|assign|returns\b/.test(t)) return ArrowRight;
  if (/string|text|quote|interpolat/.test(t)) return Type;
  if (/first|last|range|between/.test(t)) return MoveHorizontal;
  if (/array|list|stack|collection/.test(t)) return Layers;
  return Sparkles;
}

/* --- auto-detected worked example: "7 / 2 is 3" style equations --- */
interface Eq {
  a: string;
  op: string;
  b: string;
  r: string;
}

function findEquation(text: string): Eq | null {
  const m = text.match(
    /(\d+(?:\.\d+)?)\s*(\*\*|==|<=|>=|&&|\|\||!=|[+\-*/%<>])\s*(\d+(?:\.\d+)?)\s*(?:is|gives|equals?|returns?|→|=>|=)\s*(-?\d+(?:\.\d+)?)/i,
  );
  if (!m) return null;
  return { a: m[1], op: m[2], b: m[3], r: m[4] };
}

/* loop timings (framer-motion keyframes) — transform/opacity only */
const EQ_TIMES = [0, 0.08, 0.18, 0.26, 0.62, 0.8, 0.9, 1];
const EQ_T = { duration: 3.4, times: EQ_TIMES, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' as const };
const CHECK_T = { duration: 3.4, times: [0, 0.18, 0.26, 0.36, 0.44, 0.8, 0.9, 1], repeat: Infinity, repeatDelay: 1.2, ease: 'easeOut' as const };
const FLY_T = { duration: 3, times: [0, 0.12, 0.34, 0.74, 0.9, 1], repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' as const };

function EquationDemo({ eq, reduce }: { eq: Eq; reduce: boolean }) {
  if (reduce) {
    return (
      <div className="vx-demo" aria-hidden="true">
        <span className="vx-tok">{eq.a}</span>
        <span className="vx-tok vx-op">{eq.op}</span>
        <span className="vx-tok">{eq.b}</span>
        <span className="vx-eq-sign">=</span>
        <span className="vx-tok vx-res is-static">{eq.r}</span>
        <span className="vx-res-ok is-static"><Check size={11} strokeWidth={3.2} /></span>
      </div>
    );
  }
  return (
    <div className="vx-demo" aria-hidden="true">
      <span className="vx-tok">{eq.a}</span>
      <motion.span
        className="vx-tok vx-op"
        animate={{ scale: [1, 1, 1.22, 1, 1, 1, 1, 1] }}
        transition={EQ_T}
      >
        {eq.op}
      </motion.span>
      <span className="vx-tok">{eq.b}</span>
      <motion.span className="vx-eq-sign" animate={{ opacity: [0, 0, 1, 1, 1, 1, 1, 0] }} transition={EQ_T}>
        =
      </motion.span>
      <motion.span
        className="vx-tok vx-res"
        animate={{ scale: [0, 0, 1.25, 1, 1, 1, 1, 0], opacity: [0, 0, 1, 1, 1, 1, 1, 0] }}
        transition={EQ_T}
      >
        {eq.r}
      </motion.span>
      <motion.span
        className="vx-res-ok"
        animate={{ scale: [0.3, 0.3, 0.3, 1.5, 1, 1, 1, 0.4], opacity: [0, 0, 0, 1, 1, 1, 1, 0] }}
        transition={CHECK_T}
      >
        <Check size={11} strokeWidth={3.2} />
      </motion.span>
    </div>
  );
}

function SlideDemo({ sym, reduce }: { sym: string; reduce: boolean }) {
  if (reduce) {
    return (
      <div className="vx-demo" aria-hidden="true">
        <span className="vx-slot"><span className="vx-fly is-static">{sym}</span></span>
        <span className="vx-slot-note">drops into place</span>
      </div>
    );
  }
  return (
    <div className="vx-demo" aria-hidden="true">
      <span className="vx-slot">
        <motion.span
          className="vx-qmark"
          animate={{ opacity: [1, 1, 0, 0, 0, 1] }}
          transition={FLY_T}
        >
          ?
        </motion.span>
        <motion.span
          className="vx-fly"
          animate={{
            x: [-36, -36, 0, 0, 0, -6],
            opacity: [0, 0, 1, 1, 1, 0],
            scale: [0.7, 0.7, 1.12, 1, 1, 0.9],
          }}
          transition={FLY_T}
        >
          {sym}
        </motion.span>
      </span>
      <span className="vx-slot-note">drops into place</span>
    </div>
  );
}

function PairCard({
  left,
  right,
  index,
}: {
  left: string;
  right: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const Icon = useMemo(() => iconFor(left, right), [left, right]);
  const eq = useMemo(() => findEquation(right), [right]);

  /* hover tilt — spring-smoothed motion values, no re-render per move */
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 240, damping: 20 });
  const springY = useSpring(rotY, { stiffness: 240, damping: 20 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotY.set(px * 9);
    rotX.set(-py * 9);
  }
  function onLeave() {
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <motion.div
      className={`vx-card${open ? ' is-open' : ''}`}
      role="listitem"
      initial={{ opacity: 0, y: 26, rotateX: -8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: Math.min(index * 0.06, 0.42), duration: 0.5, ease: 'easeOut' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      whileHover={{ scale: 1.014 }}
    >
      <button
        type="button"
        className="vx-head"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${left}: ${right}. ${open ? 'Collapse' : 'Expand'} details`}
      >
        <span className="vx-sym" aria-hidden="true">{left}</span>
        <span className="vx-ico" aria-hidden="true">
          <Icon size={17} strokeWidth={2.2} />
        </span>
        <span className="vx-desc">{right}</span>
        <ChevronDown size={16} strokeWidth={2.4} className="vx-chev" aria-hidden={true} />
      </button>

      {eq ? <EquationDemo eq={eq} reduce={reduce} /> : <SlideDemo sym={left} reduce={reduce} />}

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="vx-more"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: 'easeInOut' }}
          >
            <div className="vx-more-in">
              {eq ? (
                <>
                  <div className="vx-break" aria-hidden="true">
                    <span className="vx-cell"><b>{eq.a}</b><i>operand</i></span>
                    <span className="vx-cell vx-cell-op"><b>{eq.op}</b><i>operator</i></span>
                    <span className="vx-cell"><b>{eq.b}</b><i>operand</i></span>
                    <span className="vx-cell"><b>=</b><i /></span>
                    <span className="vx-cell is-res"><b>{eq.r}</b><i>result</i></span>
                  </div>
                  <p className="vx-note">
                    Reading it left to right: <code>{eq.a} {eq.op} {eq.b}</code> evaluates to{' '}
                    <code>{eq.r}</code>.
                  </p>
                </>
              ) : (
                <p className="vx-note">
                  <code>{left}</code> — {right} Watch the mini demo above to see it drop into
                  place.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function MatchPairs({ section }: { section: MatchSection }) {
  const pairs = section.pairs;

  return (
    <div className="vx-root">
      <div className="vx-topbar">
        <span className="nm-chip is-accent">
          <Braces size={13} strokeWidth={2.4} aria-hidden={true} />
          {pairs.length} concepts
        </span>
        <span className="vx-hint">
          <MousePointerClick size={13} strokeWidth={2.2} aria-hidden={true} />
          Tap a card to expand
        </span>
      </div>

      <div className="vx-grid" role="list" aria-label={section.title}>
        {pairs.map((p, i) => (
          <PairCard key={`${p.left}-${i}`} left={p.left} right={p.right} index={i} />
        ))}
      </div>
    </div>
  );
}
