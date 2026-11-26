import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'window-functions',
  title: 'Window Functions',
  description:
    'Rank rows without squashing them — watch RANK() OVER PARTITION stamp every employee with a per-department rank.',
  sections: [
    {
      kind: 'intro',
      title: 'Aggregate without collapsing',
      lead: 'GROUP BY squashes each group into one row. Window functions compute over a group too — but every original row stays in the result, decorated with the calculation.',
      points: [
        {
          heading: 'OVER opens a window',
          text: 'RANK() OVER (...) tells the engine: look at a set of rows, compute, then write the answer back onto each row.',
        },
        {
          heading: 'PARTITION BY splits',
          text: 'PARTITION BY dept makes independent windows; every calculation restarts inside each one.',
        },
        {
          heading: 'ORDER BY inside',
          text: 'ORDER BY salary DESC lines up the rows of a window so ranks can be assigned.',
        },
        {
          heading: 'RANK vs ROW_NUMBER',
          text: 'ROW_NUMBER numbers 1, 2, 3 with no ties; RANK gives equal rows equal ranks and skips ahead after a tie.',
        },
      ],
      timeline: [
        {
          tag: 'SQL:2003',
          title: 'Standardized',
          text: 'Window functions became part of the official SQL standard.',
        },
        {
          tag: '2009',
          title: 'PostgreSQL 8.4',
          text: 'One of the first major engines to ship full window function support.',
        },
        {
          tag: '2018',
          title: 'MySQL 8.0',
          text: 'MySQL added OVER (PARTITION BY ...) — late but very welcome.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'Watch each department rank its own salaries',
      caption:
        'Press play: rows are split into per-department windows, sorted inside each one, then stamped with a rank.',
      query: `SELECT name, dept, salary,
       RANK() OVER (PARTITION BY dept
                    ORDER BY salary DESC) AS rank_in_dept
FROM employees
ORDER BY dept, salary DESC;`,
      tables: [
        {
          name: 'employees',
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
      resultColumns: ['name', 'dept', 'salary', 'rank_in_dept'],
      steps: [
        {
          explain:
            'PARTITION BY dept slices the 6 rows into three independent windows: Engineering, Sales and Marketing.',
          focus: [0, 1, 2, 3, 4, 5],
        },
        {
          explain:
            'Each window sorts itself by salary DESC. Engineering lines up: Ava 92000, Emma 81000, Ben 74000.',
          focus: [0, 2, 1],
        },
        {
          explain: 'RANK() stamps positions inside the window: Ava gets rank 1.',
          focus: [0],
          result: [['Ava', 'Engineering', 92000, 1]],
        },
        {
          explain: 'Emma follows at rank 2.',
          focus: [2],
          result: [['Emma', 'Engineering', 81000, 2]],
        },
        {
          explain: 'Ben completes Engineering at rank 3.',
          focus: [1],
          result: [['Ben', 'Engineering', 74000, 3]],
        },
        {
          explain: 'Marketing is a window of one — Finn is automatically rank 1.',
          focus: [5],
          result: [['Finn', 'Marketing', 62000, 1]],
        },
        {
          explain:
            'The Sales window starts fresh: Chloe 68000 takes rank 1, Dev 55000 rank 2. Ranking restarts per partition.',
          focus: [3, 4],
          result: [
            ['Chloe', 'Sales', 68000, 1],
            ['Dev', 'Sales', 55000, 2],
          ],
        },
        {
          explain:
            'The outer ORDER BY dept, salary sorts the final grid: six rows in, six rows out — nothing was collapsed. The rank rides along as an extra column.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How a window function runs',
      caption: 'Windows are built after the rows are read, but before anything is handed back to you.',
      nodes: [
        { id: 'rows', label: 'Rows arrive', x: 100, y: 240, shape: 'rect' },
        { id: 'split', label: 'Partition splits', x: 275, y: 240, shape: 'rect' },
        { id: 'sort', label: 'Sort each window', x: 450, y: 240, shape: 'rect' },
        { id: 'stamp', label: 'RANK stamps rows', x: 625, y: 240, shape: 'rect' },
        { id: 'out', label: 'All rows kept', x: 800, y: 240, shape: 'round' },
      ],
      edges: [
        { from: 'rows', to: 'split' },
        { from: 'split', to: 'sort' },
        { from: 'sort', to: 'stamp' },
        { from: 'stamp', to: 'out' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the window vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'OVER (...)', right: 'Defines the window of rows a function looks at' },
        { left: 'PARTITION BY', right: 'Splits rows into independent windows' },
        { left: 'ORDER BY (in OVER)', right: 'Orders rows inside each window before ranking' },
        { left: 'RANK()', right: 'Equal values share a rank; the next rank skips' },
        { left: 'ROW_NUMBER()', right: 'Every row gets a unique 1, 2, 3 position' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the global numbering',
      caption: 'Same trick, but no PARTITION BY this time. What does ROW_NUMBER produce?',
      file: 'global_rank.sql',
      code: `SELECT name,
       ROW_NUMBER() OVER (ORDER BY salary DESC) AS pos
FROM employees;`,
      output: ['Ava 1', 'Emma 2', 'Ben 3', 'Chloe 4', 'Finn 5', 'Dev 6'],
      hint: 'No PARTITION BY means one window over the whole table. ROW_NUMBER numbers strictly 1, 2, 3 by salary, highest first.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Window functions compute over a set of rows but keep every row visible.',
        'PARTITION BY restarts the calculation for each group.',
        'RANK allows ties and skips; ROW_NUMBER never ties.',
        'GROUP BY shrinks the result; a window function decorates it.',
        'Add ORDER BY inside OVER whenever the order matters for the ranking.',
      ],
    },
  ],
};
