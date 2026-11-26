import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'ddl-in-sql',
  title: 'Data Definition Language (DDL)',
  description:
    'Build a school database from nothing: CREATE the tables, ALTER them when plans change, DROP them when they must go.',
  sections: [
    {
      kind: 'intro',
      title: 'Tables are built, changed, torn down',
      lead: 'DDL is the construction crew of SQL: it shapes the containers before any data moves in.',
      points: [
        {
          heading: 'CREATE',
          text: 'Builds a new table: a name plus a column list, each column with a type and rules.',
        },
        {
          heading: 'ALTER',
          text: 'Changes a table that already exists — add a column, rename one, attach a rule.',
        },
        {
          heading: 'DROP',
          text: 'Deletes the table and every row inside it. There is no undo button.',
        },
        {
          heading: 'DDL vs DML',
          text: 'DDL shapes the container (the table); DML moves the cargo (the rows). DML gets its own lesson next.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Build it, reshape it, tear it down',
      caption:
        'Press play through schema.sql, then switch to the evolution.sql tab to watch ALTER and DROP work.',
      programs: [
        {
          file: 'schema.sql',
          code: `-- schema.sql: build the school database
CREATE TABLE students (
  id INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  score INT DEFAULT 0
);

CREATE TABLE courses (
  course_id INT PRIMARY KEY,
  title VARCHAR(60) NOT NULL
);

CREATE TABLE enrollments (
  enrollment_id INT PRIMARY KEY,
  student_id INT NOT NULL,
  course_id INT NOT NULL
);`,
          steps: [
            {
              line: 1,
              explain:
                'The client opens schema.sql. The database is completely empty — three tables are about to be born.',
              vars: [{ name: 'tables in database', value: '(none)' }],
            },
            {
              line: 2,
              explain:
                'CREATE TABLE students: the parser reads the column list, checking each type and each rule.',
              vars: [{ name: 'tables in database', value: '(none)' }],
            },
            {
              line: 6,
              explain:
                'The semicolon ends the statement — the table exists on disk, empty but fully shaped.',
              out: 'Table students created.',
              vars: [{ name: 'tables in database', value: 'students' }],
            },
            {
              line: 8,
              explain: 'Same recipe for courses: a name, a column list, a semicolon.',
            },
            {
              line: 11,
              explain: 'Two down, one to go. Each CREATE builds exactly one table.',
              out: 'Table courses created.',
              vars: [{ name: 'tables in database', value: 'students, courses' }],
            },
            {
              line: 13,
              explain:
                'The last table glues the other two together: enrollments will record who takes what.',
            },
            {
              line: 17,
              explain:
                'Schema complete: three empty tables, zero data. DDL built the containers — DML will fill them in a later lesson.',
              out: 'Table enrollments created.',
              vars: [{ name: 'tables in database', value: 'students, courses, enrollments' }],
            },
          ],
        },
        {
          file: 'evolution.sql',
          code: `-- evolution.sql: change what exists
ALTER TABLE students
  ADD COLUMN city VARCHAR(40);

ALTER TABLE courses
  RENAME COLUMN title TO course_name;

ALTER TABLE enrollments
  ADD FOREIGN KEY (student_id)
  REFERENCES students (id);

DROP TABLE enrollments;`,
          steps: [
            {
              line: 2,
              explain:
                'Weeks have passed and students holds six rows. ALTER TABLE changes the shape without touching the data.',
            },
            {
              line: 3,
              explain: 'city now exists on every row — blank until each student fills it in.',
              out: 'Column city added (6 rows affected).',
              vars: [{ name: 'students columns', value: 'id, name, score, city' }],
            },
            {
              line: 6,
              explain: 'Renaming a column updates the blueprint, not the values.',
              out: 'Column title renamed to course_name.',
              vars: [{ name: 'courses columns', value: 'course_id, course_name' }],
            },
            {
              line: 10,
              explain:
                'A foreign key rule is bolted on: every student_id must now point at a real row in students.',
              out: 'Foreign key added to enrollments.',
            },
            {
              line: 12,
              explain:
                'DROP TABLE deletes the table AND its data, in one sweep. Irreversible — handle with care.',
              out: 'Table enrollments dropped.',
              vars: [{ name: 'tables in database', value: 'students, courses' }],
            },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Which DDL verb do you need?',
      caption: 'Ask three quick questions and the right statement picks itself.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 55, shape: 'round' },
        { id: 'q1', label: 'New table?', x: 150, y: 170, shape: 'diamond' },
        { id: 'q2', label: 'New column?', x: 450, y: 170, shape: 'diamond' },
        { id: 'q3', label: 'Table obsolete?', x: 750, y: 170, shape: 'diamond' },
        { id: 'c1', label: 'CREATE TABLE', x: 150, y: 300, shape: 'rect' },
        { id: 'c2', label: 'ALTER TABLE', x: 450, y: 300, shape: 'rect' },
        { id: 'c3', label: 'DROP TABLE', x: 750, y: 300, shape: 'rect' },
        { id: 'done', label: 'Schema updated', x: 450, y: 420, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'q1' },
        { from: 'start', to: 'q2' },
        { from: 'start', to: 'q3' },
        { from: 'q1', to: 'c1', label: 'yes' },
        { from: 'q2', to: 'c2', label: 'yes' },
        { from: 'q3', to: 'c3', label: 'yes' },
        { from: 'c1', to: 'done' },
        { from: 'c2', to: 'done' },
        { from: 'c3', to: 'done' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the client output',
      caption: 'A short script for the club database. What does the client print, line by line?',
      file: 'club.sql',
      code: `CREATE TABLE club (
  id INT PRIMARY KEY,
  name VARCHAR(20) NOT NULL
);

INSERT INTO club VALUES (1, 'Chess');
INSERT INTO club VALUES (2, 'Drama');

ALTER TABLE club ADD COLUMN spots INT DEFAULT 10;

DROP TABLE club;

SELECT * FROM club;`,
      output: [
        'Table club created.',
        '1 row affected.',
        '1 row affected.',
        'Column spots added.',
        'Table club dropped.',
        "ERROR: Table 'club' doesn't exist.",
      ],
      hint: 'DROP TABLE removes the table completely — what does a SELECT aimed at a table that no longer exists return?',
    },
    {
      kind: 'match',
      title: 'Match the DDL vocabulary',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'CREATE TABLE', right: 'Builds a brand-new table from a column list' },
        { left: 'ALTER TABLE', right: 'Changes an existing table: add or rename columns, add rules' },
        { left: 'DROP TABLE', right: 'Deletes the table and all of its data for good' },
        { left: 'PRIMARY KEY', right: 'The column that uniquely identifies each row' },
        { left: 'VARCHAR(50)', right: 'Text that can hold up to 50 characters' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'CREATE TABLE builds the container; the column list is the blueprint.',
        'ALTER TABLE changes the shape later — data already inside is kept.',
        'DROP TABLE is irreversible: table and data vanish together.',
        'DDL statements end with a semicolon and report messages like "Table created."',
        'Types and constraints are declared at CREATE time and enforced forever after.',
      ],
    },
  ],
};
