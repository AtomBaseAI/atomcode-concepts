import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'views-in-sql',
  title: 'Views',
  description:
    'Save a query under a name and query it like a table — watch CREATE VIEW and a SELECT from the view run.',
  sections: [
    {
      kind: 'intro',
      title: 'A saved query wearing a table costume',
      lead: 'A view is a SELECT statement stored in the database under a name. Query the view, and the engine quietly runs the stored query for you.',
      points: [
        {
          heading: 'CREATE VIEW',
          text: 'CREATE VIEW name AS SELECT ... saves the query text. No rows are copied anywhere.',
        },
        {
          heading: 'Virtual table',
          text: 'The view holds a query, not data — that is why people call it a virtual table.',
        },
        {
          heading: 'Always current',
          text: 'Every query against the view re-runs the stored SELECT, so results always reflect fresh data.',
        },
        {
          heading: 'Simplify and protect',
          text: 'Views hide complex joins behind one name, and expose only the columns callers should see.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Create a view, then query it',
      caption:
        'Press play: the view stores its SELECT once, and every later query against it re-runs that SELECT.',
      programs: [
        {
          file: 'create_view.sql',
          code: `-- A saved query wearing a table costume
CREATE VIEW engineering_staff AS
SELECT id, name, salary
FROM employees
WHERE dept = 'Engineering';

-- Use it like any table
SELECT name, salary
FROM engineering_staff
WHERE salary > 75000;`,
          steps: [
            {
              line: 2,
              explain: 'CREATE VIEW stores the query text under a name. No rows are copied yet.',
              out: 'View created.',
            },
            {
              line: 5,
              explain:
                'The inner SELECT defines what the view shows: Engineering rows with id, name and salary.',
            },
            {
              line: 8,
              explain: 'Now the view acts like a table — a plain SELECT reads it.',
            },
            {
              line: 9,
              explain:
                'The engine secretly swaps in the stored SELECT: FROM engineering_staff becomes the saved query.',
            },
            {
              line: 10,
              explain: 'salary > 75000 filters the view rows: only Ava 92000 and Emma 81000 pass.',
            },
            {
              line: 10,
              explain: 'The result is live data — every query against the view re-runs the stored SELECT.',
              out: '2 rows returned.',
            },
          ],
        },
        {
          file: 'secure_view.sql',
          code: `-- Hide salaries behind a view
CREATE VIEW team_names AS
SELECT id, name, dept
FROM employees;

-- interns get the view, not the table
GRANT SELECT ON team_names TO intern_role;

SELECT name, dept FROM team_names;`,
          steps: [
            {
              line: 2,
              explain: 'This view exposes only three columns — salary is simply left out of the SELECT.',
            },
            {
              line: 3,
              explain: 'The column list is the security policy: whatever is not listed stays invisible.',
            },
            {
              line: 4,
              explain: 'Underneath, the view still reads the real employees table.',
              out: 'View created.',
            },
            {
              line: 7,
              explain: 'GRANT lets the intern role query the view — but not the base table.',
              out: 'GRANT OK: intern_role reads team_names.',
            },
            {
              line: 9,
              explain: 'An intern query can only ever see id, name and dept.',
              out: '6 rows returned.',
            },
            {
              line: 9,
              explain: 'The salary column never left the vault — the view is the only door.',
            },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'What happens when you query a view',
      caption: 'Click each stage — your query and the stored one quietly merge into a single execution.',
      stages: [
        {
          id: 'ask',
          label: 'Your SELECT',
          sub: 'FROM my_view',
          detail: 'You write a normal query against the view name, as if it were a table.',
        },
        {
          id: 'lookup',
          label: 'Lookup',
          sub: 'find stored SQL',
          detail: 'The catalog looks up the SELECT statement saved under that view name.',
        },
        {
          id: 'rewrite',
          label: 'Rewrite',
          sub: 'queries merge',
          detail: 'The engine merges your conditions into the stored query — one bigger query runs.',
        },
        {
          id: 'read',
          label: 'Base table',
          sub: 'rows are read',
          detail: 'The underlying table is scanned fresh, so the view always shows current data.',
        },
        {
          id: 'give',
          label: 'Result',
          sub: 'only exposed cols',
          detail: 'You receive exactly the columns the view chose to expose.',
        },
      ],
      finalLabel: 'view rows',
    },
    {
      kind: 'match',
      title: 'Match the view vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'CREATE VIEW', right: 'Saves a SELECT under a name for reuse' },
        { left: 'Virtual table', right: 'A view holds a query, not data' },
        { left: 'Base table', right: 'The real table the view reads from' },
        { left: 'Always current', right: 'Every view query re-runs the stored SELECT' },
        { left: 'DROP VIEW', right: 'Deletes the saved query; the base table is untouched' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the view query',
      caption: 'The view filters to Sales first, then your query filters again. Who is left?',
      file: 'sales_team.sql',
      code: `CREATE VIEW sales_team AS
SELECT name, salary
FROM employees
WHERE dept = 'Sales';

SELECT name
FROM sales_team
WHERE salary > 60000;`,
      output: ['Chloe'],
      hint: 'The view holds Chloe 68000 and Dev 55000. Only Chloe clears the 60000 bar.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A view is a saved query dressed up as a table.',
        'No data is stored in the view — it always reads the base table live.',
        'Views simplify: hide joins and extra columns behind one friendly name.',
        'Views protect: expose a safe column list and grant access to the view only.',
        'DROP VIEW removes the saved query but never the base table.',
      ],
    },
  ],
};
