/* ==========================================================================
   Atom Concepts — content model
   Every lesson ("topic") is an ordered list of interactive sections.
   ========================================================================== */

export type Lang = 'c' | 'cpp' | 'python' | 'java' | 'ruby' | 'sql' | 'dsa-cpp' | 'dsa-java' | 'dsa-python';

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
  | CalloutSection
  | AlgoVizSection;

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

/* 10. AlgoViz — animated, step-driven algorithm/data-structure visualizer.
   Each step is a declarative snapshot; omitted fields inherit the previous step. */
export type VizState = 'idle' | 'active' | 'compare' | 'done' | 'dim';
export interface VizCell {
  value: string;
  state?: VizState;
  sub?: string; // tiny caption under the cell value, e.g. an index or node id
}
export interface VizPointer {
  index: number; // cell index this arrow sits under
  label: string; // arrow text, e.g. "low", "mid", "curr"
  tone?: 'accent' | 'good' | 'bad';
}
export interface VizNode {
  id: string;
  label: string;
  sub?: string;
  x: number; // percent of stage width, 0..100
  y: number; // percent of stage height, 0..100
  state?: VizState;
}
export interface VizEdge {
  from: string; // node id
  to: string; // node id
  label?: string; // e.g. edge weight
  state?: 'idle' | 'active' | 'done' | 'dim';
}
export interface AlgoVizStep {
  note: string; // caption shown in the player for this step
  cells?: VizCell[]; // array / bars / list / queue body (ordered)
  stack?: string[]; // stack preset: bottom → top
  pointers?: VizPointer[]; // arrows under array/queue/list cells
  nodes?: VizNode[]; // tree / graph layout
  edges?: VizEdge[]; // tree / graph connections
  rows?: VizCell[][]; // grid preset: DP table rows
  rowHeaders?: string[]; // grid preset: labels for rows
  colHeaders?: string[]; // grid preset: labels for columns
  output?: string[]; // cumulative output lines shown beside the viz
}
export type AlgoVizPreset = 'array' | 'bars' | 'list' | 'stack' | 'queue' | 'tree' | 'graph' | 'grid';
export interface AlgoVizSection {
  kind: 'algoviz';
  title: string;
  caption?: string;
  preset: AlgoVizPreset;
  initial: AlgoVizStep; // starting state (its `note` is used as the first caption)
  steps: AlgoVizStep[]; // playback continues from `initial`
  rowHeaders?: string[]; // grid preset convenience: headers declared once at section level
  colHeaders?: string[]; // (per-step header overrides still win)
}

/* ---------- Course registry ---------- */
export interface Course {
  slug: Lang;
  name: string;
  tagline: string;
  /** glyph shown in neumorphic icon tiles — DSA courses reuse their host language glyph */
  icon: 'c' | 'cpp' | 'python' | 'java' | 'ruby' | 'sql';
  topics: Topic[];
}
