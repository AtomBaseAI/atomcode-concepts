import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'filtering-with-where',
  title: 'Filtering with WHERE',
  description:
    'Teach the engine to say no — watch WHERE test every row against your condition and keep only the survivors.',
  sections: [
    {
      kind: 'intro',
      title: 'Asking narrower questions',
      lead: 'A table can hold thousands of rows. WHERE lets you keep only the ones you care about.',
      points: [
        {
          heading: 'The row filter',
          text: 'WHERE tests a condition on each row. Rows that pass go to the result; the rest are skipped.',
        },
        {
          heading: 'Comparison operators',
          text: '=, <>, < and >= compare values. score >= 85 is true only for strong results.',
        },
        {
          heading: 'AND / OR',
          text: 'AND needs both conditions true. OR is satisfied when at least one holds.',
        },
        {
          heading: 'Empty is fine',
          text: 'A WHERE that matches nothing returns an empty result — not an error.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'WHERE tests every row',
      caption:
        'Press play: each student faces the score >= 85 test. Failing rows dim out and never reach the result.',
      query: `SELECT name, score
FROM students
WHERE score >= 85;`,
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
          explain: 'Row 1: is 92 >= 85? True — Ava passes and lands in the result.',
          focus: [0],
          result: [['Ava', 92]],
        },
        {
          explain: 'Row 2: 82 >= 85 is false — Ben fails the test and dims out for good.',
          focus: [1],
          dim: [1],
        },
        {
          explain: 'Row 3: 85 >= 85 is true — the boundary counts, so Chloe just makes the cut.',
          focus: [2],
          result: [['Chloe', 85]],
        },
        {
          explain: 'Row 4: 68 >= 85 is false — Dev is out.',
          focus: [3],
          dim: [3],
        },
        {
          explain: 'Row 5: 95 >= 85 — Emma passes with room to spare.',
          focus: [4],
          result: [['Emma', 95]],
        },
        {
          explain: 'Row 6: 88 >= 85 — Finn is the last one through.',
          focus: [5],
          result: [['Finn', 88]],
        },
        {
          explain:
            'WHERE tested all 6 rows and kept 4. Failing rows were skipped, not deleted — the table is untouched.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How WHERE walks the table',
      caption:
        'For every row the engine asks the same two questions: any rows left, and does the condition hold?',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 55, shape: 'round' },
        { id: 'next', label: 'Take next row', x: 450, y: 150, shape: 'rect' },
        { id: 'more', label: 'Rows left?', x: 450, y: 270, shape: 'diamond' },
        { id: 'cond', label: 'condition true?', x: 240, y: 395, shape: 'diamond' },
        { id: 'keep', label: 'Send to result', x: 100, y: 475, shape: 'rect' },
        { id: 'skip', label: 'Discard row', x: 380, y: 475, shape: 'rect' },
        { id: 'done', label: 'Done', x: 700, y: 270, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'next' },
        { from: 'next', to: 'more' },
        { from: 'more', to: 'cond', label: 'yes' },
        { from: 'more', to: 'done', label: 'no' },
        { from: 'cond', to: 'keep', label: 'true' },
        { from: 'cond', to: 'skip', label: 'false' },
        { from: 'keep', to: 'next' },
        { from: 'skip', to: 'next' },
      ],
    },
    {
      kind: 'predict',
      title: 'Two conditions with AND',
      caption: 'A stricter rule for the same six students. Who survives this WHERE?',
      file: 'topScores.sql',
      code: `-- students(id, name, score, city)
-- Ava 92 Oslo · Ben 82 Oslo · Chloe 85 Lima
-- Dev 68 Lima · Emma 95 Oslo · Finn 88 Paris

SELECT name FROM students
WHERE score >= 90 AND city = 'Oslo';`,
      output: ['Ava', 'Emma'],
      hint: 'Both sides of the AND must hold. Check every row — some fail only one side.',
    },
    {
      kind: 'match',
      title: 'Match the operators',
      caption: 'Click an operator, then click its meaning to lock the pair.',
      pairs: [
        { left: '= (equals)', right: 'True when both values are exactly the same' },
        { left: '<> (not equal)', right: 'True when the two values are different' },
        { left: '>= (at least)', right: 'True when the left value is bigger or equal' },
        { left: 'AND', right: 'True only when BOTH conditions are true' },
        { left: 'OR', right: 'True when AT LEAST ONE condition is true' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'WHERE filters rows one by one before anything reaches the result.',
        'Failing rows are skipped, not errors — the table is never changed.',
        'AND requires both conditions; OR is satisfied by a single one.',
        'A WHERE matching zero rows simply returns an empty grid.',
        'Numbers compare as numbers: 85 >= 85 is true — the boundary counts.',
      ],
    },
  ],
};
