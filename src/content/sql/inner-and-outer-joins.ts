import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'inner-and-outer-joins',
  title: 'INNER and OUTER Joins',
  description:
    'Two tables, one answer — watch INNER JOIN link matching rows, and see what LEFT JOIN would do with the leftovers.',
  sections: [
    {
      kind: 'intro',
      title: 'Why tables live apart',
      lead: 'Copying the same course name onto every student row would waste space and invite typos. Databases split data into tables and stitch them back together with JOINs.',
      points: [
        {
          heading: 'One fact, one place',
          text: 'Students live in one table, courses in another. Nothing is duplicated between them.',
        },
        {
          heading: 'Foreign key',
          text: 'A column like course_id points at a row in another table. It is the thread that connects them.',
        },
        {
          heading: 'JOIN stitches',
          text: 'JOIN reads two tables at once and combines matching rows into single result rows.',
        },
        {
          heading: 'INNER JOIN',
          text: 'Keeps only pairs that match on both sides. Unmatched rows are left out.',
        },
        {
          heading: 'LEFT JOIN (outer)',
          text: 'Keeps every row of the left table — unmatched ones get NULL in the right-side columns.',
        },
      ],
    },
    {
      kind: 'sql',
      title: 'Watch an INNER JOIN match rows',
      caption:
        'Press play: the engine tries to link every student to a course. Dashed lines show live matches.',
      query: `SELECT name, title
FROM students
INNER JOIN courses
  ON students.course_id = courses.course_id;`,
      tables: [
        {
          name: 'students',
          columns: ['id', 'name', 'course_id'],
          rows: [
            [1, 'Ava', 1],
            [2, 'Ben', 2],
            [3, 'Chloe', 9],
            [4, 'Dev', 3],
          ],
        },
        {
          name: 'courses',
          columns: ['course_id', 'title'],
          rows: [
            [1, 'Databases'],
            [2, 'Java Basics'],
            [3, 'Robotics'],
          ],
        },
      ],
      resultColumns: ['name', 'title'],
      steps: [
        {
          explain: 'Ava took course_id 1 — the engine finds course 1, Databases, and draws the link.',
          joinPairs: [{ l: 0, r: 0 }],
        },
        {
          explain: 'Ben has course_id 2 — matched with Java Basics.',
          joinPairs: [{ l: 1, r: 1 }],
        },
        {
          explain: 'Chloe has course_id 9 — no course has that id. No match, no link.',
        },
        {
          explain: 'Dev has course_id 3 — matched with Robotics.',
          joinPairs: [{ l: 3, r: 2 }],
        },
        {
          explain:
            'Every matched pair merges into one row: the name from students plus the title from courses.',
          result: [
            ['Ava', 'Databases'],
            ['Ben', 'Java Basics'],
          ],
        },
        {
          explain: 'Dev merges too. Chloe never merged — the result holds 3 rows, not 4.',
          result: [['Dev', 'Robotics']],
        },
        {
          explain:
            'INNER JOIN keeps only matches. A LEFT JOIN would have kept Chloe too — with NULL in her title slot.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The matching loop behind a JOIN',
      caption:
        'For each student the engine hunts through the courses table looking for one matching id.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 55, shape: 'round' },
        { id: 'next', label: 'Take next student', x: 500, y: 150, shape: 'rect' },
        { id: 'more', label: 'More students?', x: 450, y: 255, shape: 'diamond' },
        { id: 'done', label: 'Done', x: 180, y: 255, shape: 'round' },
        { id: 'scan', label: 'Scan courses table', x: 450, y: 360, shape: 'rect' },
        { id: 'check', label: 'Check a course', x: 240, y: 445, shape: 'rect' },
        { id: 'equal', label: 'course_id equal?', x: 450, y: 445, shape: 'diamond' },
        { id: 'emit', label: 'Add to result', x: 720, y: 445, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'next' },
        { from: 'next', to: 'more' },
        { from: 'more', to: 'scan', label: 'yes' },
        { from: 'more', to: 'done', label: 'no' },
        { from: 'scan', to: 'check' },
        { from: 'check', to: 'equal' },
        { from: 'equal', to: 'emit', label: 'yes' },
        { from: 'equal', to: 'scan', label: 'no' },
        { from: 'emit', to: 'next' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the LEFT JOIN',
      caption:
        'Same two tables, but the outer join refuses to drop anyone. What does the grid look like now?',
      file: 'leftjoin.sql',
      code: `-- students(id, name, course_id)
-- 1 Ava 1 · 2 Ben 2 · 3 Chloe 9 · 4 Dev 3
-- courses(course_id, title)
-- 1 Databases · 2 Java Basics · 3 Robotics

SELECT name, title
FROM students
LEFT JOIN courses
  ON students.course_id = courses.course_id;`,
      output: ['Ava | Databases', 'Ben | Java Basics', 'Chloe | NULL', 'Dev | Robotics'],
      hint:
        'LEFT keeps every student. Chloe has no matching course — her title slot fills with NULL.',
    },
    {
      kind: 'match',
      title: 'Match the join vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'INNER JOIN', right: 'Keeps only rows that match in BOTH tables' },
        { left: 'LEFT JOIN', right: 'Keeps every left-table row, filling unmatched gaps with NULL' },
        { left: 'ON', right: 'The condition that says how the tables connect' },
        { left: 'foreign key', right: 'A column pointing to a row in another table' },
        { left: 'primary key', right: 'The unique id of a row in its own table' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Tables stay small and clean; JOINs combine them at query time.',
        'A foreign key (course_id) points into another table.',
        'ON defines the match condition, tested for every row pair.',
        'INNER JOIN drops unmatched rows from BOTH tables.',
        'LEFT JOIN keeps every left row — missing matches arrive as NULL.',
      ],
    },
  ],
};
