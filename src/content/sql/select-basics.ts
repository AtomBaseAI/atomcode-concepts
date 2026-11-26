import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'select-basics',
  title: 'SELECT Basics',
  description:
    'Ask a table for exactly the columns you want and watch the result grid fill, one projected row at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'Two keywords, one grid',
      lead: 'Almost every SQL story starts the same way: SELECT the columns, FROM the table. Everything else is decoration.',
      points: [
        {
          heading: 'SELECT picks columns',
          text: 'List the columns you want, separated by commas, in the order you want them.',
        },
        {
          heading: 'FROM picks the table',
          text: 'The engine scans that table and hands each row to SELECT for trimming.',
        },
        {
          heading: 'The star shorthand',
          text: 'SELECT * means every column, in table order. Great for exploring, wasteful in production.',
        },
        {
          heading: 'Rows keep their order',
          text: 'Without ORDER BY, rows come back in whatever order the scan found them.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'Watch SELECT * run',
      caption:
        'Press play: the engine scans students and passes every column through — the grid mirrors the whole table.',
      query: `SELECT *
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
      resultColumns: ['id', 'name', 'score', 'city'],
      steps: [
        {
          explain: 'FROM locates students and the scan begins. The star in SELECT means every column.',
          focus: [0, 1, 2],
        },
        {
          explain: 'Scan complete — six rows read, top to bottom.',
          focus: [3, 4, 5],
        },
        {
          explain: 'SELECT * passes every column through — no trimming at all.',
          result: [
            [1, 'Ava', 92, 'Oslo'],
            [2, 'Ben', 82, 'Oslo'],
          ],
        },
        {
          explain: 'Rows arrive exactly as stored, columns in table order.',
          result: [
            [3, 'Chloe', 85, 'Lima'],
            [4, 'Dev', 68, 'Lima'],
          ],
        },
        {
          explain: 'The final rows complete the grid.',
          result: [
            [5, 'Emma', 95, 'Oslo'],
            [6, 'Finn', 88, 'Paris'],
          ],
        },
        {
          explain:
            'SELECT * returns rows exactly as stored. Handy for exploring — but listing columns is kinder to your network.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The life of a SELECT',
      caption: 'Click each stage to see what the engine does between your keystroke and the grid.',
      stages: [
        {
          id: 'from',
          label: 'FROM',
          sub: 'find the table',
          detail: 'FROM names the table. The engine locates students before touching any rows.',
        },
        {
          id: 'scan',
          label: 'Scan rows',
          sub: 'read every row',
          detail: 'The storage engine reads the rows one by one, top to bottom.',
        },
        {
          id: 'project',
          label: 'Project',
          sub: 'keep chosen columns',
          detail:
            'SELECT keeps only the listed columns — SELECT * keeps them all. Rows are never dropped here, only trimmed.',
        },
        {
          id: 'grid',
          label: 'Result grid',
          sub: 'rows on screen',
          detail: 'The projected rows stream back as a grid, in the order they were read.',
        },
      ],
      finalLabel: 'rows returned',
    },
    {
      kind: 'predict',
      title: 'Predict the pet shop',
      caption: 'Same table, three queries. Only the column list changes — do the outputs?',
      file: 'pets.sql',
      code: `-- pets(id, name, legs)
-- (1, 'Cat', 4), (2, 'Bird', 2)

SELECT name, legs FROM pets;
SELECT legs, name FROM pets;
SELECT * FROM pets;`,
      output: [
        'Cat | 4',
        'Bird | 2',
        '4 | Cat',
        '2 | Bird',
        '1 | Cat | 4',
        '2 | Bird | 2',
      ],
      hint:
        'The result columns appear in exactly the order you list them — and * means every column, in table order.',
    },
    {
      kind: 'match',
      title: 'Match the SELECT vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'SELECT', right: 'Chooses which columns to show' },
        { left: 'FROM', right: 'Names the table to read rows from' },
        { left: '*', right: 'Shorthand for every column' },
        { left: 'Projection', right: 'Trimming each row down to the chosen columns' },
        { left: 'Result grid', right: 'The table-shaped answer the query returns' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every query has the shape SELECT columns FROM table.',
        'Projection trims columns; it never trims rows.',
        'SELECT * returns the table exactly as stored — columns in table order.',
        'You can list columns in any order; the result follows your list.',
        'Without ORDER BY, row order in the result is not guaranteed.',
      ],
    },
  ],
};
