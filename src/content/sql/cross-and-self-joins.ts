import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'cross-and-self-joins',
  title: 'Cross and Self Joins',
  description:
    'Meet the wildest joins: CROSS JOIN pairs every row with every row, while a self-join makes one table play two roles.',
  sections: [
    {
      kind: 'intro',
      title: 'Joins that break the pattern',
      lead: 'Most joins match rows by a shared column. These two do something different: one multiplies, the other folds a table against itself.',
      points: [
        {
          heading: 'CROSS JOIN',
          text: 'Pairs every row of table A with every row of table B. Three rows times three rows make nine — no ON clause at all.',
        },
        {
          heading: 'Cartesian product',
          text: 'That every-row-times-every-row output is called a cartesian product. Row counts explode fast, so reach for it on purpose.',
        },
        {
          heading: 'Self join',
          text: 'A table can join itself: employees holds workers AND managers. Aliases give the two copies different names.',
        },
        {
          heading: 'Same table, two roles',
          text: 'FROM employees e JOIN employees m ON e.manager_id = m.id reads one table twice, once per alias.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'Watch a self-join pair workers with managers',
      caption:
        'Press play: the engine reads employees twice — as e (each worker) and m (the manager directory) — and links matching rows.',
      query: `SELECT e.name AS employee, m.name AS manager
FROM employees e
JOIN employees m
  ON e.manager_id = m.id;`,
      tables: [
        {
          name: 'employees e',
          columns: ['id', 'name', 'dept', 'salary', 'manager_id'],
          rows: [
            [1, 'Ava', 'Engineering', 92000, 1],
            [2, 'Ben', 'Engineering', 74000, 1],
            [3, 'Emma', 'Engineering', 81000, 1],
            [4, 'Chloe', 'Sales', 68000, 1],
            [5, 'Dev', 'Sales', 55000, 4],
            [6, 'Finn', 'Marketing', 62000, 1],
          ],
        },
        {
          name: 'employees m',
          columns: ['id', 'name', 'dept', 'salary', 'manager_id'],
          rows: [
            [1, 'Ava', 'Engineering', 92000, 1],
            [2, 'Ben', 'Engineering', 74000, 1],
            [3, 'Emma', 'Engineering', 81000, 1],
            [4, 'Chloe', 'Sales', 68000, 1],
            [5, 'Dev', 'Sales', 55000, 4],
            [6, 'Finn', 'Marketing', 62000, 1],
          ],
        },
      ],
      resultColumns: ['employee', 'manager'],
      steps: [
        {
          explain:
            'FROM lists the same table twice: employees e is the worker side, employees m is the manager side. One table, two aliases.',
          focus: [0, 1, 2, 3, 4, 5],
        },
        {
          explain:
            'Worker Ava (manager_id 1): the engine finds the m row with id 1 — Ava herself, the founder who reports to herself.',
          focus: [0],
          joinPairs: [{ l: 0, r: 0 }],
          result: [['Ava', 'Ava']],
        },
        {
          explain: 'Worker Ben (manager_id 1): matched with the m row id 1 — manager Ava.',
          focus: [1],
          joinPairs: [{ l: 1, r: 0 }],
          result: [['Ben', 'Ava']],
        },
        {
          explain: 'Worker Emma (manager_id 1): matched with Ava again. One manager row can serve many workers.',
          focus: [2],
          joinPairs: [{ l: 2, r: 0 }],
          result: [['Emma', 'Ava']],
        },
        {
          explain: 'Worker Chloe (manager_id 1): matched with Ava too.',
          focus: [3],
          joinPairs: [{ l: 3, r: 0 }],
          result: [['Chloe', 'Ava']],
        },
        {
          explain: 'Worker Dev (manager_id 4): a different target — the m row with id 4 is Chloe.',
          focus: [4],
          joinPairs: [{ l: 4, r: 3 }],
          result: [['Dev', 'Chloe']],
        },
        {
          explain: 'Worker Finn (manager_id 1): back to Ava. Six workers, one shared manager plus one exception.',
          focus: [5],
          joinPairs: [{ l: 5, r: 0 }],
          result: [['Finn', 'Ava']],
        },
        {
          explain:
            'Done: one result row per worker. The aliases made a single table look like two — that is the whole trick of a self-join.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The loop behind a self-join',
      caption: 'Same nested-loop plan as any join — the engine just reads the same table twice under two names.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 50, shape: 'round' },
        { id: 'take', label: 'Take next e row', x: 450, y: 140, shape: 'rect' },
        { id: 'left', label: 'Rows left in e?', x: 450, y: 245, shape: 'diamond' },
        { id: 'done', label: 'Done', x: 160, y: 245, shape: 'round' },
        { id: 'scan', label: 'Scan m for match', x: 450, y: 350, shape: 'rect' },
        { id: 'check', label: 'm.id = e.manager_id?', x: 450, y: 450, shape: 'diamond' },
        { id: 'emit', label: 'Merge into result', x: 740, y: 450, shape: 'rect' },
      ],
      edges: [
        { from: 'start', to: 'take' },
        { from: 'take', to: 'left' },
        { from: 'left', to: 'scan', label: 'yes' },
        { from: 'left', to: 'done', label: 'no' },
        { from: 'scan', to: 'check' },
        { from: 'check', to: 'emit', label: 'yes' },
        { from: 'check', to: 'scan', label: 'no' },
        { from: 'emit', to: 'take' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the cross join',
      caption: 'A CROSS JOIN needs no ON clause. How many rows come back, and in what order?',
      file: 'menu.sql',
      code: `-- sizes has 3 rows: S, M, L
-- colors has 2 rows: Red, Blue

SELECT size, color
FROM sizes
CROSS JOIN colors
ORDER BY size, color;`,
      output: ['L Blue', 'L Red', 'M Blue', 'M Red', 'S Blue', 'S Red'],
      hint: 'CROSS JOIN makes 3 × 2 = 6 rows. ORDER BY sorts alphabetically, so L comes before M, and Blue before Red.',
    },
    {
      kind: 'match',
      title: 'Match the join vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'CROSS JOIN', right: 'Pairs every row of one table with every row of another' },
        { left: 'Self join', right: 'A table joined to itself using two aliases' },
        { left: 'Alias (e, m)', right: 'A temporary name for a table inside one query' },
        { left: 'Cartesian product', right: 'The every-row-times-every-row result of a CROSS JOIN' },
        { left: 'ON e.manager_id = m.id', right: 'The match condition linking each worker to a manager row' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'CROSS JOIN multiplies: A rows × B rows, with no ON clause.',
        'Cartesian products grow fast — cross join small tables on purpose.',
        'A self join reads one table twice under two aliases.',
        'e.manager_id = m.id turns flat rows into a reporting chain.',
        'Aliases are what make one table play two roles.',
      ],
    },
  ],
};
