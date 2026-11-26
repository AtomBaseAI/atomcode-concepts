import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'set-operations',
  title: 'Set Operations',
  description:
    'UNION stacks, INTERSECT overlaps, EXCEPT subtracts — combine whole result grids like building blocks.',
  sections: [
    {
      kind: 'intro',
      title: 'Combining whole results',
      lead: 'WHERE filters rows inside one query. Set operators do something bigger: they take two entire query results and stack, overlap or subtract them.',
      points: [
        {
          heading: 'UNION',
          text: 'Glues two result grids on top of each other and removes duplicate rows.',
        },
        {
          heading: 'UNION ALL',
          text: 'Same stacking, but duplicates stay. It is faster because nothing is checked.',
        },
        {
          heading: 'INTERSECT and EXCEPT',
          text: 'INTERSECT keeps rows present in both results; EXCEPT keeps rows from the first that miss the second.',
        },
        {
          heading: 'The one rule',
          text: 'Both queries must return the same number of columns, with compatible types.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Four operators, one script',
      caption:
        'Press play: two small lists are built first, then combined with UNION ALL, UNION, INTERSECT and EXCEPT.',
      programs: [
        {
          file: 'setops.sql',
          code: `-- List 1: everyone in Sales
SELECT name FROM employees
WHERE dept = 'Sales';
-- List 2: everyone earning over 60000
SELECT name FROM employees
WHERE salary > 60000;

-- UNION ALL: stack both lists, duplicates stay
SELECT name FROM employees WHERE dept = 'Sales'
UNION ALL
SELECT name FROM employees WHERE salary > 60000;

-- UNION: stack both lists, duplicates removed
SELECT name FROM employees WHERE dept = 'Sales'
UNION
SELECT name FROM employees WHERE salary > 60000;

-- INTERSECT: names found in BOTH lists
SELECT name FROM employees WHERE dept = 'Sales'
INTERSECT
SELECT name FROM employees WHERE salary > 60000;

-- EXCEPT: names in list 1 but NOT in list 2
SELECT name FROM employees WHERE dept = 'Sales'
EXCEPT
SELECT name FROM employees WHERE salary > 60000;`,
          steps: [
            {
              line: 2,
              explain: 'The first query lists the Sales employees and returns two names.',
              out: 'List 1 → Chloe, Dev',
            },
            {
              line: 5,
              explain: 'The second query lists everyone earning over 60000 — five names qualify.',
              out: 'List 2 → Ava, Ben, Emma, Chloe, Finn',
            },
            {
              line: 10,
              explain: 'UNION ALL simply stacks list 2 under list 1 — every row is kept.',
              out: 'UNION ALL → 7 rows',
            },
            {
              line: 10,
              explain:
                'Chloe appears twice because she is in both lists. UNION ALL never removes duplicates.',
            },
            {
              line: 15,
              explain: 'UNION does the same stacking but deletes duplicate rows on the way.',
              out: 'UNION → 6 rows: the whole company',
            },
            {
              line: 15,
              explain: 'Every employee now shows up exactly once. Same data, fewer rows.',
            },
            {
              line: 20,
              explain: 'INTERSECT keeps only the names that exist in BOTH lists.',
              out: 'INTERSECT → 1 row: Chloe',
            },
            {
              line: 25,
              explain: 'EXCEPT keeps list-1 names that never appear in list 2 — Dev earns 55000, under the bar.',
              out: 'EXCEPT → 1 row: Dev',
            },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Which set operator do you need?',
      caption: 'Follow the questions: duplicates, overlap, or differences — one keyword matches each need.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 45, shape: 'round' },
        { id: 'q1', label: 'Duplicates OK?', x: 450, y: 145, shape: 'diamond' },
        { id: 'ua', label: 'UNION ALL', x: 180, y: 235, shape: 'rect' },
        { id: 'q2', label: 'Need overlap?', x: 450, y: 235, shape: 'diamond' },
        { id: 'inter', label: 'INTERSECT', x: 180, y: 335, shape: 'rect' },
        { id: 'q3', label: 'Need differences?', x: 450, y: 335, shape: 'diamond' },
        { id: 'union', label: 'UNION', x: 180, y: 435, shape: 'rect' },
        { id: 'except', label: 'EXCEPT', x: 730, y: 435, shape: 'rect' },
      ],
      edges: [
        { from: 'start', to: 'q1' },
        { from: 'q1', to: 'ua', label: 'yes' },
        { from: 'q1', to: 'q2', label: 'no' },
        { from: 'q2', to: 'inter', label: 'yes' },
        { from: 'q2', to: 'q3', label: 'no' },
        { from: 'q3', to: 'except', label: 'yes' },
        { from: 'q3', to: 'union', label: 'no' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the set operators',
      caption: 'Click an operator, then click its job to lock the pair.',
      pairs: [
        { left: 'UNION', right: 'Stacks two result sets and removes duplicate rows' },
        { left: 'UNION ALL', right: 'Stacks two result sets and keeps every duplicate' },
        { left: 'INTERSECT', right: 'Keeps only rows that appear in both result sets' },
        { left: 'EXCEPT', right: 'Keeps rows from the first set that are missing from the second' },
        { left: 'Column rule', right: 'Both queries must return the same number of columns' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the intersection',
      caption: 'Two filters, one INTERSECT between them. Which names survive?',
      file: 'who_qualifies.sql',
      code: `SELECT name FROM employees
WHERE dept = 'Marketing'
INTERSECT
SELECT name FROM employees
WHERE salary > 60000;`,
      output: ['Finn'],
      hint: 'Marketing holds only Finn — and 62000 is over 60000, so he appears in both lists and survives INTERSECT.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'UNION stacks results; UNION ALL is faster because it skips duplicate removal.',
        'INTERSECT is the overlap; EXCEPT is the difference (first set minus second).',
        'Both queries must return the same number of compatible columns.',
        'Want every row, duplicates included? Say UNION ALL out loud.',
        'Set operators combine whole results — WHERE only filters inside one result.',
      ],
    },
  ],
};
