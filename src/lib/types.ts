/* ==========================================================================
   Atom Concepts — content model
   Every lesson ("topic") is an ordered list of interactive sections.
   ========================================================================== */

export type Lang = 'c' | 'cpp' | 'python' | 'java' | 'ruby' | 'sql';

/* ---------- A whole topic (lesson page) ---------- */
export interface Topic {
  slug: string; // url slug, e.g. "introduction-to-java"
  title: string;
  description: string;
  sections: Section[];
}

/* ---------- Section union ---------- */
export type Section =
  | IntroSection
  | PipelineSection
  | FlowSection
  | StepperSection
  | Memory3DSection
  | SqlSection
  | PredictSection
  | MatchSection
  | CalloutSection;

/* 1. Minimal theory: lead + numbered point cards + optional timeline */
export interface IntroSection {
  kind: 'intro';
  title: string;
  lead?: string;
  points: { heading: string; text: string }[];
  timeline?: { tag: string; title: string; text: string }[];
}

/* 2. Animated block pipeline (e.g. compilation stages). Click stage for detail. */
export interface PipelineSection {
  kind: 'pipeline';
  title: string;
  caption?: string;
  stages: { id: string; label: string; sub?: string; detail: string }[];
  finalLabel?: string; // label of the produced artifact chip, e.g. "a.out"
}

/* 3. SVG flowchart with animated edges + traveling token */
export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  x: number; // 0..900
  y: number; // 0..520
  shape?: 'rect' | 'round' | 'diamond' | 'io' | 'db';
}
export interface FlowEdge {
  from: string;
  to: string;
  label?: string; // e.g. "yes" / "no"
}
export interface FlowSection {
  kind: 'flow';
  title: string;
  caption?: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

/* 4. Step-by-step program execution visualizer (the core widget) */
export interface ExecStep {
  line: number; // 1-based source line to highlight
  explain: string; // what happens at this step
  vars?: { name: string; value: string }[]; // full variable state after this step (diffs are auto-detected)
  out?: string; // console output appended by this step
  scope?: string; // call-stack frame label, e.g. "main"
}
export interface Program {
  file: string; // filename tab, e.g. "HelloWorld.java"
  code: string;
  steps: ExecStep[];
}
export interface StepperSection {
  kind: 'stepper';
  title: string;
  caption?: string;
  programs: Program[]; // multiple programs render as tabs
}

/* 5. three.js 3D memory visualizer */
export type MemoryPreset = 'stack' | 'array' | 'pointer';
export interface Mem3DScript {
  action: 'push' | 'pop' | 'write' | 'highlight' | 'point';
  index?: number; // frame / cell index
  value?: string; // value to write / frame label to push
  note: string; // caption shown while playing this action
}
export interface Memory3DSection {
  kind: 'memory3d';
  title: string;
  caption?: string;
  preset: MemoryPreset;
  labels?: string[]; // initial cell labels (array preset) or variable names (pointer preset)
  script?: Mem3DScript[]; // guided playback
}

/* 6. Live SQL query visualizer */
export interface SqlTable {
  name: string;
  columns: string[];
  rows: (string | number)[][];
}
export interface SqlStep {
  explain: string;
  focus?: number[]; // highlight rows (per table, applies to table of same index)
  dim?: number[]; // dim rows
  result?: (string | number)[][]; // rows appended to the result grid at this step
  joinPairs?: { l: number; r: number }[]; // for two-table queries: draw connector lines
}
export interface SqlSection {
  kind: 'sql';
  title: string;
  caption?: string;
  query: string;
  tables: SqlTable[]; // 1 table (SELECT/WHERE/GROUP BY) or 2 tables (JOIN)
  resultColumns: string[];
  steps: SqlStep[];
}

/* 7. Predict-the-output challenge */
export interface PredictSection {
  kind: 'predict';
  title: string;
  caption?: string;
  file: string;
  code: string;
  output: string[]; // expected output lines
  hint?: string;
}

/* 8. Click-to-match pairs */
export interface MatchSection {
  kind: 'match';
  title: string;
  caption?: string;
  pairs: { left: string; right: string }[];
}

/* 9. Key takeaways callout */
export interface CalloutSection {
  kind: 'callout';
  title: string;
  items: string[];
}

/* ---------- Course registry ---------- */
export interface Course {
  slug: Lang;
  name: string;
  tagline: string;
  icon: 'c' | 'cpp' | 'python' | 'java' | 'ruby' | 'sql';
  topics: Topic[];
}
