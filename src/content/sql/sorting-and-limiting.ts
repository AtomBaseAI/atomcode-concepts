import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'sorting-and-limiting',
  title: 'Sorting and Limiting',
  description:
    'Turn a jumbled table into a leaderboard: ORDER BY lines the rows up and LIMIT keeps only the top of the list.',
  sections: [
    {
      kind: 'intro',
      title: 'Put the rows in order, then cut',
      lead: 'Raw scan order is random soup. ORDER BY cooks the rows into a ranking; LIMIT serves only the top slices.',
      points: [
        {
          heading: 'ORDER BY sorts',
          text: 'Names a column to sort by. ASC (small to big) is the default; DESC flips it.',
        },
        {
          heading: 'LIMIT trims',
          text: 'Keeps only the first N rows of the finished result.',
        },
        {
          heading: 'Order matters',
          text: 'Sorting happens BEFORE the limit: LIMIT 3 returns the top 3 of the sorted list.',
        },
        {
          heading: 'Top-N pattern',
          text: 'ORDER BY ... LIMIT is the classic leaderboard query behind games, shops and feeds.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'Watch a leaderboard build',
      caption:
        'Press play: all six rows are read, sorted by score from high to low, then trimmed to the top 3.',
      query: `SELECT name, score
FROM students
ORDER BY score DESC
LIMIT 3;`,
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
      resultColumns: ['name', 'score'],
      steps: [
        {
          explain: 'FROM hands the engine all six rows of students — in storage order, not ranked yet.',
          focus: [0, 1, 2],
        },
        {
          explain: 'The scan finishes. Nothing is returned yet: sorting comes first.',
          focus: [3, 4, 5],
        },
        {
          explain:
            'ORDER BY score DESC lines the rows up, biggest score first: 95, 92, 88, 85, 82, 68.',
        },
        {
          explain: 'LIMIT 3 keeps only the first three rows of the sorted list — the rest are cut.',
          result: [
            ['Emma', 95],
            ['Ava', 92],
            ['Finn', 88],
          ],
        },
        {
          explain: '6 rows in, 3 rows out: ORDER BY sorted, LIMIT trimmed. That is a leaderboard.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Sort first, then trim',
      caption: 'The engine always finishes the sort before applying any limit.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 55, shape: 'round' },
        { id: 'scan', label: 'Scan the table', x: 450, y: 150, shape: 'rect' },
        { id: 'sort', label: 'ORDER BY sorts', x: 450, y: 250, shape: 'rect' },
        { id: 'q', label: 'LIMIT set?', x: 450, y: 350, shape: 'diamond' },
        { id: 'all', label: 'Return every row', x: 200, y: 450, shape: 'rect' },
        { id: 'top', label: 'Keep first N rows', x: 660, y: 450, shape: 'rect' },
      ],
      edges: [
        { from: 'start', to: 'scan' },
        { from: 'scan', to: 'sort' },
        { from: 'sort', to: 'q' },
        { from: 'q', to: 'all', label: 'no' },
        { from: 'q', to: 'top', label: 'yes' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the bottom of the class',
      caption: 'Flip the direction and cut. Which two names come back?',
      file: 'lowScores.sql',
      code: `-- students(id, name, score, city)
-- Ava 92 · Ben 82 · Chloe 85
-- Dev 68 · Emma 95 · Finn 88

SELECT name FROM students
ORDER BY score ASC
LIMIT 2;`,
      output: ['Dev', 'Ben'],
      hint: 'ASC sorts smallest first — and LIMIT 2 acts after the sort, on the sorted list.',
    },
    {
      kind: 'match',
      title: 'Match the sorting tools',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'ORDER BY score', right: 'Sorts by score, smallest first by default' },
        { left: 'DESC', right: 'Flips the sort: largest or Z to A first' },
        { left: 'ASC', right: 'Explicit ascending order — same as the default' },
        { left: 'LIMIT 5', right: 'Keeps only the first 5 rows of the result' },
        { left: 'Top-N query', right: 'ORDER BY plus LIMIT: the leaderboard pattern' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'ORDER BY column sorts the result; DESC flips to biggest-first.',
        'ASC is the default — you rarely need to write it.',
        'LIMIT cuts the result AFTER sorting, keeping the first N rows.',
        'ORDER BY ... LIMIT builds leaderboards: highest scores, newest posts, cheapest items.',
        'No ORDER BY? Then row order is whatever the engine felt like.',
      ],
    },
  ],
};
