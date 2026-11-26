import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'dml-in-sql',
  title: 'Data Manipulation (INSERT, UPDATE, DELETE)',
  description:
    'INSERT adds rows, UPDATE rewrites them, DELETE removes them — three verbs, one golden rule: mind your WHERE.',
  sections: [
    {
      kind: 'intro',
      title: 'Three verbs that change data',
      lead: 'SELECT only reads. INSERT, UPDATE and DELETE actually change the database — and WHERE decides how much they touch.',
      points: [
        {
          heading: 'INSERT',
          text: 'Adds one brand-new row per VALUES list. Nothing is overwritten — the table just grows.',
        },
        {
          heading: 'UPDATE ... SET',
          text: 'Rewrites values in rows that already exist. WHERE picks exactly which rows are rewritten.',
        },
        {
          heading: 'DELETE FROM',
          text: 'Removes whole rows — not columns, and never the table itself.',
        },
        {
          heading: 'The WHERE rule',
          text: 'UPDATE and DELETE without WHERE touch EVERY row. Read twice, run once.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Watch the roster change',
      caption:
        'Maya joins the class, her score is fixed, then a careless UPDATE hits everyone. Press play.',
      programs: [
        {
          file: 'changes.sql',
          code: `-- roster.sql: three ways to change data
INSERT INTO students (id, name, score)
VALUES (7, 'Maya', 82);

UPDATE students
SET score = 96
WHERE id = 7;

UPDATE students
SET score = 100;

DELETE FROM students
WHERE name = 'Maya';`,
          steps: [
            {
              line: 1,
              explain:
                'students currently holds six rows (ids 1-6): Ava, Ben, Chloe, Dev, Emma and Finn.',
              vars: [{ name: 'students rows', value: '6 — Ava to Finn' }],
            },
            {
              line: 3,
              explain: 'INSERT appends one brand-new row: id 7, Maya, score 82. The table grows by one.',
              out: '1 row affected.',
              vars: [{ name: 'students rows', value: '7 — Maya joined' }],
            },
            {
              line: 7,
              explain: 'UPDATE with WHERE id = 7 finds only Maya and rewrites her score to 96. Targeted.',
              out: '1 row affected.',
              vars: [{ name: 'students rows', value: 'Maya 82 to 96' }],
            },
            {
              line: 10,
              explain:
                'No WHERE this time — the engine rewrites EVERY row. One missing clause, seven changed scores.',
              out: '7 rows affected.',
              vars: [{ name: 'students rows', value: 'all scores = 100' }],
            },
            {
              line: 13,
              explain:
                'DELETE with WHERE name = Maya removes exactly her row. The other six survive untouched.',
              out: '1 row affected.',
              vars: [{ name: 'students rows', value: '6 — Maya removed' }],
            },
            {
              line: 13,
              explain:
                'Three verbs, three outcomes: a row born, every row rewritten, one row gone. WHERE is the difference between surgery and demolition.',
              vars: [{ name: 'students rows', value: '6 — Ava to Finn' }],
            },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The WHERE safety switch',
      caption:
        'UPDATE and DELETE are safe only when WHERE narrows them down. Follow the checks the engine makes.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 55, shape: 'round' },
        { id: 'pick', label: 'UPDATE or DELETE?', x: 450, y: 150, shape: 'diamond' },
        { id: 'add', label: 'INSERT adds a row', x: 150, y: 270, shape: 'rect' },
        { id: 'chk', label: 'WHERE present?', x: 450, y: 270, shape: 'diamond' },
        { id: 'safe', label: 'Only matches change', x: 240, y: 400, shape: 'rect' },
        { id: 'blast', label: 'Every row changes!', x: 660, y: 400, shape: 'rect' },
        { id: 'done', label: 'Committed', x: 450, y: 475, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'pick' },
        { from: 'pick', to: 'add', label: 'INSERT' },
        { from: 'pick', to: 'chk', label: 'yes' },
        { from: 'add', to: 'done' },
        { from: 'chk', to: 'safe', label: 'yes' },
        { from: 'chk', to: 'blast', label: 'no' },
        { from: 'safe', to: 'done' },
        { from: 'blast', to: 'done' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the pen shop',
      caption: 'Two inserts, one sweeping UPDATE, one targeted DELETE. What does the client report?',
      file: 'pens.sql',
      code: `CREATE TABLE pens (
  id INT PRIMARY KEY,
  color VARCHAR(10)
);

INSERT INTO pens VALUES (1, 'blue');
INSERT INTO pens VALUES (2, 'red');
UPDATE pens SET color = 'green';
DELETE FROM pens WHERE id = 2;

SELECT COUNT(*) FROM pens;`,
      output: [
        'Table pens created.',
        '1 row affected.',
        '1 row affected.',
        '2 rows affected.',
        '1 row affected.',
        '1',
      ],
      hint: 'The UPDATE has no WHERE — count how many rows it touches before you answer the final COUNT(*).',
    },
    {
      kind: 'match',
      title: 'Match the data verbs',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'INSERT INTO', right: 'Adds a brand-new row to a table' },
        { left: 'UPDATE ... SET', right: 'Rewrites values in rows that already exist' },
        { left: 'DELETE FROM', right: 'Removes whole rows from a table' },
        { left: 'WHERE', right: 'Picks which rows UPDATE or DELETE will touch' },
        { left: 'N rows affected', right: 'The client report of how big the change was' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'INSERT adds rows, UPDATE changes them, DELETE removes them.',
        'A missing WHERE turns a targeted change into a table-wide one.',
        '"N rows affected" tells you the blast radius — check it every time.',
        'Changes are permanent once committed — there is no Ctrl+Z in SQL.',
        'Test a risky UPDATE with a SELECT that uses the same WHERE first.',
      ],
    },
  ],
};
