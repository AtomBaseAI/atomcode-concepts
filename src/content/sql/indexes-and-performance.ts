import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'indexes-and-performance',
  title: 'Indexes and Performance',
  description:
    'Why some queries fly and others crawl — watch CREATE INDEX turn a slow full-table scan into an instant seek.',
  sections: [
    {
      kind: 'intro',
      title: 'Same query, different speed',
      lead: 'Without help, the engine answers every query by reading rows one by one. An index is a sorted lookup structure that lets it jump straight to the answer.',
      points: [
        {
          heading: 'Full scan',
          text: 'No index? The planner reads every row of the table — fine at 6 rows, painful at 6 million.',
        },
        {
          heading: 'Index',
          text: 'CREATE INDEX builds a sorted structure of column values, each with a pointer to its row.',
        },
        {
          heading: 'Index seek',
          text: 'The planner walks the sorted structure directly to matching entries — a handful of reads instead of all of them.',
        },
        {
          heading: 'The write tax',
          text: 'Every index must be updated on INSERT and UPDATE — reads get faster, writes pay a small fee.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Create an index, then watch the plan change',
      caption:
        'Press play: the SQL text never mentions the index — the planner finds it and swaps the full scan for a seek.',
      programs: [
        {
          file: 'create_index.sql',
          code: `-- Find a row without reading them all
CREATE INDEX idx_emp_name
ON employees (name);

SELECT salary
FROM employees
WHERE name = 'Ava';`,
          steps: [
            {
              line: 2,
              explain: 'CREATE INDEX builds a sorted lookup structure over the name column.',
              out: 'Index created: idx_emp_name.',
            },
            {
              line: 3,
              explain: 'Each index entry stores a name plus a pointer to its row — like the index of a book.',
            },
            {
              line: 5,
              explain: 'The same query as always. Nothing in the SQL text mentions the index.',
            },
            {
              line: 6,
              explain: 'The planner notices WHERE name = ... matches the indexed column.',
              out: 'Plan chosen: index seek',
            },
            {
              line: 7,
              explain: 'The seek jumps straight to the A section and finds Ava — one row read instead of six.',
              out: '1 row returned.',
            },
            {
              line: 7,
              explain: 'Drop the index and the planner falls back to reading every row: a full scan.',
            },
          ],
        },
        {
          file: 'write_cost.sql',
          code: `-- Every index slows its table down on writes
CREATE INDEX idx_emp_salary
ON employees (salary);

UPDATE employees
SET salary = 76000
WHERE name = 'Ben';`,
          steps: [
            {
              line: 2,
              explain: 'A second index, this time on salary.',
              out: 'Index created: idx_emp_salary.',
            },
            {
              line: 5,
              explain: 'An UPDATE changes row 2: Ben.',
            },
            {
              line: 6,
              explain: 'The salary moves 74000 to 76000.',
              out: '1 row updated.',
            },
            {
              line: 6,
              explain: 'But salary is indexed — the entry must move to its sorted spot too.',
              out: 'Index idx_emp_salary updated.',
            },
            {
              line: 7,
              explain: 'That is the trade-off: reads get faster, every write pays a small tax.',
            },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'An indexed query, end to end',
      caption: 'Click each stage — this is the fast path a planner picks when an index fits the filter.',
      stages: [
        {
          id: 'in',
          label: 'Query in',
          sub: 'WHERE name = ...',
          detail: 'A query filters on a column that happens to have an index.',
        },
        {
          id: 'plan',
          label: 'Planner',
          sub: 'picks a plan',
          detail: 'The planner compares costs: a seek via the index beats scanning every row.',
        },
        {
          id: 'seek',
          label: 'Index seek',
          sub: 'few pages read',
          detail: 'The engine walks the sorted index directly to the matching entry.',
        },
        {
          id: 'fetch',
          label: 'Row fetch',
          sub: 'pointer used',
          detail: 'The index pointer leads straight to the matching row in the table.',
        },
        {
          id: 'out',
          label: 'Result out',
          sub: 'rows in ms',
          detail: 'A couple of page reads instead of the whole table — that is the speed-up.',
        },
      ],
      finalLabel: 'fast result',
    },
    {
      kind: 'flow',
      title: 'Index or full scan?',
      caption: 'For every query the planner asks one question: does an index fit this filter?',
      nodes: [
        { id: 'start', label: 'Query arrives', x: 450, y: 45, shape: 'round' },
        { id: 'q', label: 'Indexed column?', x: 450, y: 150, shape: 'diamond' },
        { id: 'seek', label: 'Index seek', x: 180, y: 260, shape: 'rect' },
        { id: 'scan', label: 'Full scan', x: 720, y: 260, shape: 'rect' },
        { id: 'few', label: 'Read few pages', x: 180, y: 375, shape: 'rect' },
        { id: 'all', label: 'Read every row', x: 720, y: 375, shape: 'rect' },
        { id: 'done', label: 'Rows returned', x: 450, y: 465, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'q' },
        { from: 'q', to: 'seek', label: 'yes' },
        { from: 'q', to: 'scan', label: 'no' },
        { from: 'seek', to: 'few' },
        { from: 'scan', to: 'all' },
        { from: 'few', to: 'done' },
        { from: 'all', to: 'done' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the performance vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'Index', right: 'A sorted lookup structure built on one or more columns' },
        { left: 'Full scan', right: 'Reading every row of the table to answer a query' },
        { left: 'Index seek', right: 'Jumping straight to matching rows via the index' },
        { left: 'Planner', right: 'Chooses between seek and scan by estimating costs' },
        { left: 'Write tax', right: 'Each extra index makes INSERT and UPDATE slightly slower' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'An index turns a read-everything scan into a targeted seek.',
        'The SQL text never changes — the planner finds the index by itself.',
        'Indexes are not free: they cost disk space and slow down writes.',
        'Index the columns you filter and join on, not every column you own.',
        'Small tables are fast anyway — indexes shine when data grows.',
      ],
    },
  ],
};
