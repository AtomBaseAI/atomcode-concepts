import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'data-types-and-constraints',
  title: 'Data Types and Constraints',
  description:
    'Give every column a type and every table rules — then watch four guards reject the rows that break them.',
  sections: [
    {
      kind: 'intro',
      title: 'Types and rules, declared up front',
      lead: 'A column type says what fits inside; a constraint says what is allowed. Declare both when the table is born.',
      points: [
        {
          heading: 'Types guard values',
          text: 'INT holds whole numbers, VARCHAR(20) text up to 20 characters, DATE calendar days, DECIMAL(5,2) exact money.',
        },
        {
          heading: 'PRIMARY KEY',
          text: 'The column that uniquely identifies each row — duplicates and NULLs are impossible.',
        },
        {
          heading: 'NOT NULL & UNIQUE',
          text: 'NOT NULL forbids empty; UNIQUE forbids repeats. Two different guards, one column each.',
        },
        {
          heading: 'DEFAULT & CHECK',
          text: 'DEFAULT fills in a value when the insert skips one; CHECK is a rule every row must satisfy.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Four guards on duty',
      caption:
        'Four inserts try to get past the constraints of the members table. Three of them will not make it.',
      programs: [
        {
          file: 'constraints.sql',
          code: `CREATE TABLE members (
  id INT PRIMARY KEY,
  nick VARCHAR(20) UNIQUE,
  joined DATE NOT NULL,
  fee DECIMAL(5,2) DEFAULT 9.90,
  age INT CHECK (age >= 13)
);

-- four attempts, three rejections
INSERT INTO members VALUES
  (1, 'Ava', '2024-09-01', 12.50, 15);
INSERT INTO members VALUES
  (1, 'Ben', '2024-09-02', 9.90, 14);
INSERT INTO members VALUES
  (2, 'Ava', '2024-09-03', 9.90, 14);
INSERT INTO members VALUES
  (3, 'Cato', '2024-09-04', 9.90, 11);`,
          steps: [
            {
              line: 1,
              explain:
                'CREATE TABLE members: five columns, five different jobs. The table starts completely empty.',
              vars: [{ name: 'members rows', value: '0' }],
            },
            {
              line: 7,
              explain:
                'The guards are armed: PRIMARY KEY on id, UNIQUE on nick, NOT NULL on joined, DEFAULT 9.90 on fee, CHECK on age.',
              out: 'Table members created.',
              vars: [{ name: 'members rows', value: '0' }],
            },
            {
              line: 11,
              explain:
                'Attempt 1: id 1 is new, nick Ava is new, joined is set, fee given, age 15 >= 13 — every guard passes.',
              out: '1 row affected.',
              vars: [{ name: 'members rows', value: '1 — Ava' }],
            },
            {
              line: 13,
              explain:
                'Attempt 2 reuses id 1. PRIMARY KEY demands uniqueness — the whole insert is rejected.',
              out: "ERROR: Duplicate entry '1' for key PRIMARY.",
              vars: [{ name: 'members rows', value: '1 — Ava' }],
            },
            {
              line: 15,
              explain:
                'Attempt 3: id 2 is fine, but nick Ava is already taken — UNIQUE says no. (fee would have defaulted to 9.90.)',
              out: "ERROR: Duplicate entry 'Ava' for key nick.",
              vars: [{ name: 'members rows', value: '1 — Ava' }],
            },
            {
              line: 17,
              explain: 'Attempt 4: age 11 breaks CHECK (age >= 13). Rejected before it is stored.',
              out: 'ERROR: Check constraint violated: age >= 13.',
              vars: [{ name: 'members rows', value: '1 — Ava' }],
            },
            {
              line: 17,
              explain:
                'Four attempts, one survivor. The guards never sleep — they face every insert, update and delete, forever.',
              vars: [{ name: 'members rows', value: '1 — Ava' }],
            },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'A row meets its guards',
      caption:
        'Before any row is stored it walks the gauntlet. Click each stage to see the check it performs.',
      stages: [
        {
          id: 'parse',
          label: 'Parse INSERT',
          sub: 'read the row',
          detail:
            'The engine turns the INSERT text into an actual row of values, column by column, type by type.',
        },
        {
          id: 'pk',
          label: 'PRIMARY KEY',
          sub: 'id unique?',
          detail:
            'Is the id different from every row already stored? A repeat kills the insert right here.',
        },
        {
          id: 'nn',
          label: 'NOT NULL',
          sub: 'required set?',
          detail: 'Columns marked NOT NULL must carry a real value — NULL is rejected.',
        },
        {
          id: 'uniq',
          label: 'UNIQUE',
          sub: 'nick taken?',
          detail: 'UNIQUE columns allow no repeats: a second Ava would be bounced.',
        },
        {
          id: 'chk',
          label: 'CHECK',
          sub: 'rule true?',
          detail:
            'CHECK conditions like age >= 13 must evaluate to true for the row exactly as it will be stored.',
        },
        {
          id: 'store',
          label: 'Row stored',
          sub: 'all guards passed',
          detail:
            'Only now is the row written. Any column the insert skipped is filled with its DEFAULT value first.',
        },
      ],
      finalLabel: '1 row affected',
    },
    {
      kind: 'match',
      title: 'Match the types',
      caption: 'Click a type, then click a value it could hold to lock the pair.',
      pairs: [
        { left: 'INT', right: 'Whole numbers, like 42 or -7' },
        { left: 'VARCHAR(20)', right: 'Text up to 20 characters long' },
        { left: 'DATE', right: 'A calendar day, written like 2024-09-01' },
        { left: 'DECIMAL(5,2)', right: 'Exact money: up to 5 digits, 2 after the point' },
        { left: 'CHECK', right: 'A rule every row must satisfy to be stored' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the tag table',
      caption: 'Two inserts get rejected. How many rows survive for the final count?',
      file: 'tags.sql',
      code: `CREATE TABLE tags (
  id INT PRIMARY KEY,
  label VARCHAR(6) NOT NULL,
  uses INT DEFAULT 1
);

INSERT INTO tags VALUES (1, 'sql', 3);
INSERT INTO tags VALUES (1, 'db', 2);
INSERT INTO tags VALUES (2, NULL, 1);

SELECT COUNT(*) FROM tags;`,
      output: [
        'Table tags created.',
        '1 row affected.',
        "ERROR: Duplicate entry '1' for key PRIMARY.",
        "ERROR: Column 'label' cannot be NULL.",
        '1',
      ],
      hint: 'Two inserts are rejected by the guards. How many rows are left for COUNT(*) to count?',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every column has a type — the type is checked on every insert, forever.',
        'PRIMARY KEY means unique and never NULL, one per table.',
        'A rejected insert is protection, not failure: the bad row never got in.',
        'DEFAULT saves typing; CHECK saves explaining to users later.',
        'Constraints apply to UPDATE too — you cannot sneak a bad value in the back door.',
      ],
    },
  ],
};
