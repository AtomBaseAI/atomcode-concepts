import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'aggregate-functions',
  title: 'Aggregate Functions',
  description:
    'Six rows in, one number out — watch COUNT, SUM, AVG, MIN and MAX squeeze a whole table into a single row.',
  sections: [
    {
      kind: 'intro',
      title: 'Many rows in, one number out',
      lead: 'Aggregates are squeeze functions: COUNT, SUM, AVG, MIN and MAX collapse a whole column of rows into a single value.',
      points: [
        {
          heading: 'COUNT(*)',
          text: 'Counts how many rows survived the query — the quickest popularity test there is.',
        },
        {
          heading: 'SUM & AVG',
          text: 'SUM adds the values up; AVG divides the sum by how many values there were.',
        },
        {
          heading: 'MIN & MAX',
          text: 'The smallest and largest value — the two boundaries of the column.',
        },
        {
          heading: 'One row out',
          text: 'Without GROUP BY, an aggregate query returns exactly one summary row.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'Watch the table collapse',
      caption:
        'Press play: the engine reads all six rows, then five aggregates squeeze them into one summary row.',
      query: `SELECT COUNT(*), SUM(score), AVG(score),
       MIN(score), MAX(score)
FROM students;`,
      tables: [
        {
          name: 'students',
          columns: ['id', 'name', 'score', 'city'],
          rows: [
            [1, 'Ava', 92, 'Oslo'],
            [2, 'Ben', 82, 'Oslo'],
            [3, 'Chloe', 85, 'Lima'],
            [4, 'Dev', 68, 'Lima'],
            [5, 'Emma', 95, 'Oslo'],
            [6, 'Finn', 88, 'Paris'],
          ],
        },
      ],
      resultColumns: ['COUNT(*)', 'SUM(score)', 'AVG(score)', 'MIN(score)', 'MAX(score)'],
      steps: [
        {
          explain: 'FROM scans students — aggregates need to see every row before they can answer.',
          focus: [0, 1, 2],
        },
        {
          explain: 'Scan complete: six rows collected for summarising.',
          focus: [3, 4, 5],
        },
        {
          explain:
            'COUNT(*) tallies rows -> 6. SUM(score) adds 92 + 82 + 85 + 68 + 95 + 88 -> 510.',
        },
        {
          explain:
            'AVG(score) divides: 510 / 6 = 85. MIN finds 68; MAX finds 95. The summary row lands.',
          result: [[6, 510, 85, 68, 95]],
        },
        {
          explain:
            'Five aggregates, one row. Without GROUP BY, the answer is always a single row — whatever the table size.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How one row becomes a summary',
      caption: 'Click each stage: aggregates sit at the end of the normal query pipeline.',
      stages: [
        {
          id: 'scan',
          label: 'Scan all rows',
          sub: 'FROM',
          detail: 'The engine reads every row of students — aggregates need the whole set.',
        },
        {
          id: 'filter',
          label: 'Filter (WHERE)',
          sub: 'trim first',
          detail: 'If WHERE is present, it drops rows BEFORE any maths happens.',
        },
        {
          id: 'collapse',
          label: 'Collapse',
          sub: 'COUNT · SUM · AVG',
          detail: 'Each aggregate squeezes all surviving rows into a single number.',
        },
        {
          id: 'emit',
          label: 'Emit one row',
          sub: 'the summary',
          detail: 'The result is exactly one row, no matter how many rows went in.',
        },
      ],
      finalLabel: 'one summary row',
    },
    {
      kind: 'predict',
      title: 'Predict the boundaries',
      caption: 'Two queries, one table. Careful — WHERE runs before the aggregate in the second one.',
      file: 'summary.sql',
      code: `-- students(id, name, score, city)
-- Ava 92 · Ben 82 · Chloe 85
-- Dev 68 · Emma 95 · Finn 88

SELECT MIN(score), MAX(score) FROM students;

SELECT COUNT(*) FROM students
WHERE score > 90;`,
      output: ['68 | 95', '2'],
      hint: 'WHERE runs before the aggregate — only rows scoring above 90 are around to be counted.',
    },
    {
      kind: 'match',
      title: 'Match the aggregates',
      caption: 'Click a function, then click its job to lock the pair.',
      pairs: [
        { left: 'COUNT(*)', right: 'How many rows the query kept' },
        { left: 'SUM(score)', right: 'Adds every score into one total' },
        { left: 'AVG(score)', right: 'SUM divided by the number of rows' },
        { left: 'MIN / MAX', right: 'Smallest and largest value in the column' },
        { left: 'Aggregate', right: 'A function that turns many rows into one value' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'COUNT counts rows, SUM adds, AVG divides, MIN and MAX find the edges.',
        'Aggregates look at every surviving row — after WHERE has done its trimming.',
        'No GROUP BY means exactly one result row, whatever the table size.',
        'AVG = SUM / COUNT — check that by hand to trust the engine.',
        'NULLs are skipped by SUM, AVG, MIN and MAX (COUNT(*) never skips rows).',
      ],
    },
  ],
};
