import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-sql',
  title: 'Introduction to Databases and SQL',
  description:
    'Meet the database that powers every app — then watch your first SQL query travel the pipeline and come back as rows.',
  sections: [
    {
      kind: 'intro',
      title: 'What is SQL?',
      lead: 'Databases store data in tables. SQL is the language you use to ask them questions.',
      points: [
        {
          heading: 'Declarative',
          text: 'You describe WHAT you want, not how to fetch it. The database engine figures out the HOW.',
        },
        {
          heading: 'Tables & rows',
          text: 'Data lives in tables, like spreadsheets. Each row is one record; each column is one field.',
        },
        {
          heading: 'Born in the 1970s',
          text: 'SQL was created at IBM in 1974 and became the worldwide standard for databases.',
        },
        {
          heading: 'Everywhere',
          text: 'Apps, banks, games and websites all query their data with SQL.',
        },
      ],
      timeline: [
        {
          tag: '1974',
          title: 'SEQUEL at IBM',
          text: 'Chamberlin and Boyce design a query language for the System R research project.',
        },
        {
          tag: '1986',
          title: 'ANSI standard',
          text: 'SQL becomes an official standard, portable between vendors and platforms.',
        },
        {
          tag: 'Today',
          title: 'Still on top',
          text: 'MySQL, PostgreSQL, SQLite and SQL Server all speak this same 50-year-old language.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The journey of a query',
      caption:
        'Press Run to send a query on its journey — then click any stage to see what happens inside.',
      stages: [
        {
          id: 'write',
          label: 'You write SQL',
          sub: 'SELECT ...',
          detail:
            'You type a statement like SELECT name, score FROM students. To you it is a question; to the database it is a job.',
        },
        {
          id: 'parse',
          label: 'Parser',
          sub: 'checks syntax',
          detail:
            'The parser reads your text and checks the grammar. A missing keyword or semicolon is rejected right here.',
        },
        {
          id: 'plan',
          label: 'Planner',
          sub: 'builds steps',
          detail:
            'The query planner decides HOW to get the data: the order to read tables and which indexes to use.',
        },
        {
          id: 'storage',
          label: 'Storage Engine',
          sub: 'reads rows',
          detail:
            'The storage engine reads the actual rows from disk or memory, following the plan step by step.',
        },
        {
          id: 'result',
          label: 'Result Grid',
          sub: 'rows on screen',
          detail:
            'The matched rows come back as a grid — exactly the columns you asked for, nothing more.',
        },
      ],
      finalLabel: 'rows returned',
    },
    {
      kind: 'sql',
      title: 'Watch a query run',
      caption:
        'Press play: the engine scans the students table row by row, keeps two columns, and fills the result grid.',
      query: `SELECT name, score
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
      resultColumns: ['name', 'score'],
      steps: [
        {
          explain: 'FROM hands the engine the students table; the scan starts at the top.',
          focus: [0, 1, 2],
        },
        {
          explain: 'The scan continues — every row of students is read, top to bottom.',
          focus: [3, 4, 5],
        },
        {
          explain: 'SELECT keeps only the name and score columns — the first projected rows land in the result grid.',
          result: [
            ['Ava', 92],
            ['Ben', 82],
          ],
        },
        {
          explain: 'Each scanned row shrinks to two columns: name and score.',
          result: [
            ['Chloe', 85],
            ['Dev', 68],
          ],
        },
        {
          explain: 'The last rows are projected and appended to the grid.',
          result: [
            ['Emma', 95],
            ['Finn', 88],
          ],
        },
        {
          explain: 'Scan complete: 6 rows in, 6 rows out. SELECT chose the columns, FROM chose the table.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'From tap to table',
      caption:
        'Every app you use follows this path: you tap, the app sends SQL, the database sends rows back.',
      nodes: [
        { id: 'app', label: 'Your app', x: 80, y: 250, shape: 'rect' },
        { id: 'send', label: 'Send SQL', x: 250, y: 250, shape: 'rect' },
        { id: 'parse', label: 'Parser checks it', x: 450, y: 120, shape: 'rect' },
        { id: 'exec', label: 'Engine executes', x: 450, y: 380, shape: 'db' },
        { id: 'rows', label: 'Rows come back', x: 660, y: 250, shape: 'rect' },
        { id: 'ui', label: 'Grid on screen', x: 820, y: 250, shape: 'rect' },
      ],
      edges: [
        { from: 'app', to: 'send' },
        { from: 'send', to: 'parse' },
        { from: 'parse', to: 'app', label: 'syntax error!' },
        { from: 'parse', to: 'exec', label: 'ok' },
        { from: 'exec', to: 'rows' },
        { from: 'rows', to: 'ui' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the SQL building blocks',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'SELECT', right: 'Chooses which columns to show' },
        { left: 'FROM', right: 'Names the table to read rows from' },
        { left: 'Semicolon ;', right: 'Marks the end of a SQL statement' },
        { left: 'Row', right: 'One record inside a table' },
        { left: 'Column', right: 'One field of data, like name' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'SQL is declarative: you describe the result, the engine finds the way.',
        'A query reads a table (FROM) and picks columns (SELECT).',
        'The planner decides how to execute; the storage engine reads the rows.',
        'Statements end with a semicolon, and results come back as a grid.',
      ],
    },
  ],
};
