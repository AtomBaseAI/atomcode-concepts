import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'group-by-and-having',
  title: 'GROUP BY and HAVING',
  description:
    'Bucket rows by city, count each bucket, then let HAVING throw away the groups that are too small to matter.',
  sections: [
    {
      kind: 'intro',
      title: 'Buckets, counts, and the group filter',
      lead: 'GROUP BY deals the rows into buckets; aggregates summarise each bucket; HAVING then throws away buckets you do not want.',
      points: [
        {
          heading: 'GROUP BY buckets',
          text: 'Rows sharing a value — same city, same dept — land in the same bucket before counting.',
        },
        {
          heading: 'One row per bucket',
          text: 'Each bucket collapses into a single summary row in the result.',
        },
        {
          heading: 'WHERE vs HAVING',
          text: 'WHERE filters rows BEFORE grouping; HAVING filters the finished groups AFTER.',
        },
        {
          heading: 'HAVING needs aggregates',
          text: 'Conditions like COUNT(*) >= 2 make sense only per group — that is the job of HAVING.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'Watch groups form and HAVING judge them',
      caption:
        'Press play: rows are bucketed by city, counted, then HAVING drops every bucket with fewer than 2 rows.',
      query: `SELECT city, COUNT(*)
FROM students
GROUP BY city
HAVING COUNT(*) >= 2;`,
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
      resultColumns: ['city', 'COUNT(*)'],
      steps: [
        {
          explain: 'GROUP BY city buckets the rows: the Oslo bucket catches Ava, Ben and Emma.',
          focus: [0, 1, 4],
        },
        {
          explain: 'COUNT(*) counts the Oslo bucket — 3 rows — and its summary row is emitted.',
          focus: [0, 1, 4],
          result: [['Oslo', 3]],
        },
        {
          explain: 'Next bucket: Lima catches Chloe and Dev.',
          focus: [2, 3],
        },
        {
          explain: 'COUNT(*) = 2 for Lima.',
          focus: [2, 3],
          result: [['Lima', 2]],
        },
        {
          explain: 'Paris catches Finn alone — a bucket of one.',
          focus: [5],
        },
        {
          explain:
            'HAVING COUNT(*) >= 2 tests each group: Paris has 1, so it is filtered out. HAVING filters groups the way WHERE filters rows.',
          focus: [5],
          dim: [5],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'SQL runs clauses in order',
      caption:
        'Click through the assembly line: every clause hands its output to the next — and HAVING only sees groups.',
      stages: [
        {
          id: 'from',
          label: 'FROM',
          sub: 'gather rows',
          detail: 'students hands over all six rows — the raw material.',
        },
        {
          id: 'where',
          label: 'WHERE',
          sub: 'filter rows',
          detail: 'Single rows that fail WHERE are dropped before grouping. There is no WHERE here.',
        },
        {
          id: 'group',
          label: 'GROUP BY',
          sub: 'bucket rows',
          detail: 'Rows sharing the same city land in the same bucket.',
        },
        {
          id: 'having',
          label: 'HAVING',
          sub: 'filter groups',
          detail: 'WHOLE buckets that fail HAVING are dropped — Paris goes here.',
        },
        {
          id: 'select',
          label: 'SELECT',
          sub: 'project groups',
          detail: 'Each surviving bucket becomes one row: its city and its COUNT(*).',
        },
        {
          id: 'order',
          label: 'ORDER BY',
          sub: 'sort last',
          detail: 'Only now are summary rows sorted. ORDER BY always acts last.',
        },
      ],
      finalLabel: 'one row per group',
    },
    {
      kind: 'predict',
      title: 'Predict the city report',
      caption: 'The full assembly line at work: group, judge, sort. What does the client print?',
      file: 'cities.sql',
      code: `-- students(id, name, score, city)
-- Ava 92 Oslo · Ben 82 Oslo · Chloe 85 Lima
-- Dev 68 Lima · Emma 95 Oslo · Finn 88 Paris

SELECT city, COUNT(*) FROM students
GROUP BY city
HAVING COUNT(*) > 1
ORDER BY city;`,
      output: ['Lima | 2', 'Oslo | 3'],
      hint: 'HAVING drops the tiny Paris group first; then ORDER BY sorts the survivors A to Z.',
    },
    {
      kind: 'match',
      title: 'Match the grouping tools',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'GROUP BY', right: 'Buckets rows with the same value before aggregating' },
        { left: 'HAVING', right: 'Filters whole groups after aggregation' },
        { left: 'WHERE', right: 'Filters single rows before they are grouped' },
        { left: 'COUNT(*)', right: 'Counts the rows inside each bucket' },
        { left: 'One row per group', right: 'The fixed shape of every GROUP BY result' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'GROUP BY deals rows into buckets; every bucket emits exactly one row.',
        'WHERE filters rows before grouping; HAVING filters groups after.',
        'If your condition uses COUNT, SUM or AVG, it belongs in HAVING.',
        'The result has one row per surviving group — not one per source row.',
        'ORDER BY sorts the finished summary rows and always runs last.',
      ],
    },
  ],
};
