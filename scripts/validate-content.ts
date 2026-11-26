/* Mechanical validation of authored topic content.
   Run: bun scripts/validate-content.ts */
import { courses } from '../src/lib/courses';
import type { Section, Topic } from '../src/lib/types';

let errors = 0;
function err(path: string, msg: string) {
  errors += 1;
  console.log(`ERROR [${path}] ${msg}`);
}

function validateTopic(lang: string, t: Topic, seen: Set<string>) {
  const path = `${lang}/${t.slug}`;
  if (seen.has(path)) err(path, 'duplicate topic slug across languages');
  seen.add(path);
  if (!t.title) err(path, 'missing title');
  if (!t.description) err(path, 'missing description');
  if (!Array.isArray(t.sections) || t.sections.length < 5) err(path, `needs >= 5 sections, has ${t.sections.length}`);

  const kinds = new Set(t.sections.map((s) => s.kind));
  const interactive = ['stepper', 'sql', 'predict', 'match', 'memory3d', 'flow', 'pipeline'];
  if (![...kinds].some((k) => interactive.includes(k))) err(path, 'no interactive sections at all');
  if (kinds.has('quiz')) err(path, 'quiz sections are not allowed (removed from the product)');
  if (!kinds.has('stepper') && !kinds.has('sql')) err(path, 'needs a stepper or sql section');

  t.sections.forEach((s: Section, i) => {
    const sp = `${path}#s${i}(${s.kind})`;
    if (!s.title) err(sp, 'missing title');

    if (s.kind === 'stepper') {
      if (!s.programs.length) err(sp, 'no programs');
      s.programs.forEach((p) => {
        const lineCount = p.code.split('\n').length;
        if (p.steps.length < 5) err(sp, `program ${p.file}: needs >= 5 steps, has ${p.steps.length}`);
        if (p.steps.length > 18) err(sp, `program ${p.file}: too many steps (${p.steps.length}), trim to <= 18`);
        if (lineCount > 26) err(sp, `program ${p.file}: code too long (${lineCount} lines), keep <= 26`);
        p.steps.forEach((st, j) => {
          if (st.line < 1 || st.line > lineCount) err(sp, `program ${p.file} step ${j + 1}: line ${st.line} out of range (1..${lineCount})`);
          if (!st.explain) err(sp, `program ${p.file} step ${j + 1}: missing explain`);
          st.vars?.forEach((v) => {
            if (typeof v.name !== 'string' || typeof v.value !== 'string') err(sp, `program ${p.file} step ${j + 1}: vars must be strings`);
          });
        });
        /* steps should visit increasing lines overall (allow small back-jumps for loops) */
        let maxLine = 0;
        p.steps.forEach((st, j) => {
          if (st.line < maxLine - 2) err(sp, `program ${p.file} step ${j + 1}: jumps back > 2 lines (execution order?)`);
          maxLine = Math.max(maxLine, st.line);
        });
      });
    }

    if (s.kind === 'predict') {
      const lineCount = s.code.split('\n').length;
      if (lineCount > 24) err(sp, 'predict code too long, keep <= 24 lines');
      if (!s.output.length) err(sp, 'predict needs expected output');
      if (!s.hint) err(sp, 'predict missing hint');
    }

    if (s.kind === 'match') {
      if (s.pairs.length < 4) err(sp, 'match needs >= 4 pairs');
      s.pairs.forEach((p, j) => {
        if (!p.left || !p.right) err(sp, `pair ${j + 1}: empty side`);
        if (p.right.length > 90) err(sp, `pair ${j + 1}: right text too long (>${90} chars)`);
      });
    }

    if (s.kind === 'memory3d') {
      if (!['stack', 'array', 'pointer'].includes(s.preset)) err(sp, 'bad preset');
      if (s.preset === 'array' && s.script?.some((x) => x.action === 'push')) err(sp, 'array preset cannot push');
      if (s.preset === 'stack' && s.script?.some((x) => x.action === 'write' && x.index !== undefined && x.index > 3)) err(sp, 'stack write index too high');
      if (s.preset === 'pointer' && s.script?.some((x) => x.action === 'point' && (x.index ?? 0) > 1)) err(sp, 'pointer preset supports targets 0..1');
    }

    if (s.kind === 'flow') {
      if (s.nodes.length < 3) err(sp, 'flow needs >= 3 nodes');
      const ids = new Set(s.nodes.map((n) => n.id));
      s.nodes.forEach((n) => {
        if (n.x < 50 || n.x > 850 || n.y < 30 || n.y > 490) err(sp, `node ${n.id} outside viewBox margins (${n.x},${n.y})`);
        if (n.label.length > 22) err(sp, `node ${n.id} label too long: "${n.label}"`);
      });
      s.edges.forEach((e) => {
        if (!ids.has(e.from) || !ids.has(e.to)) err(sp, `edge ${e.from}->${e.to} references unknown node`);
      });
    }

    if (s.kind === 'pipeline') {
      if (s.stages.length < 3 || s.stages.length > 7) err(sp, 'pipeline needs 3..7 stages');
      s.stages.forEach((st) => {
        if (!st.detail) err(sp, `stage ${st.id}: missing detail`);
        if (st.label.length > 18) err(sp, `stage ${st.id}: label too long`);
      });
    }

    if (s.kind === 'sql') {
      if (!s.tables.length || s.tables.length > 2) err(sp, 'sql needs 1 or 2 tables');
      s.tables.forEach((t2) => {
        if (!t2.rows.length) err(sp, `table ${t2.name}: no rows`);
        if (t2.rows.length > 8) err(sp, `table ${t2.name}: too many rows (max 8)`);
        if (t2.columns.length !== (t2.rows[0]?.length ?? 0)) err(sp, `table ${t2.name}: column count mismatch`);
      });
      if (!s.resultColumns.length) err(sp, 'missing resultColumns');
      if (s.steps.length < 3) err(sp, 'sql needs >= 3 steps');
      s.steps.forEach((st, j) => {
        if (!st.explain) err(sp, `step ${j + 1}: missing explain`);
        st.focus?.forEach((r) => {
          if (r < 0 || r >= s.tables[0].rows.length) err(sp, `step ${j + 1}: focus row ${r} out of range`);
        });
        st.dim?.forEach((r) => {
          if (r < 0 || r >= s.tables[0].rows.length) err(sp, `step ${j + 1}: dim row ${r} out of range`);
        });
        if (st.joinPairs) {
          if (s.tables.length !== 2) err(sp, `step ${j + 1}: joinPairs but only one table`);
          st.joinPairs.forEach((p) => {
            if (p.l >= s.tables[0].rows.length || p.r >= (s.tables[1]?.rows.length ?? 0)) err(sp, `step ${j + 1}: join pair out of range`);
          });
        }
      });
    }
  });
}

const seen = new Set<string>();
let totalTopics = 0;
let totalSections = 0;
for (const c of courses) {
  if (c.topics.length === 0) {
    console.log(`WARN course ${c.slug}: no topics yet`);
    continue;
  }
  for (const t of c.topics) {
    totalTopics += 1;
    totalSections += t.sections.length;
    validateTopic(c.slug, t, seen);
  }
}

console.log(`\nChecked ${totalTopics} topics, ${totalSections} sections across ${courses.length} courses.`);
if (errors > 0) {
  console.log(`FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('ALL OK');
