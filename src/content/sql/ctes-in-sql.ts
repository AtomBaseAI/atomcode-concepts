import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'ctes-in-sql',
  title: 'Common Table Expressions (CTEs)',
  description:
    'Give a subquery a name and reuse it — watch a WITH clause build a temporary result the main query can read.',
  sections: [
    {
      kind: 'intro',
      title: 'Name it, then use it',
      lead: 'A CTE is a subquery with a name. The WITH clause computes it once up front, and the main query reads the result like a real table.',
      points: [
        {
          heading: 'WITH declares',
          text: 'WITH name AS ( SELECT ... ) attaches a name to a query before the main SELECT starts.',
        },
        {
          heading: 'Runs first',
          text: 'The CTE query executes and its rows are held as a temporary result for this one statement.',
        },
        {
          heading: 'Reads like a table',
          text: 'FROM high_paid works exactly like FROM any_table — the rows come from the temp result.',
        },
        {
          heading: 'Chains nicely',
          text: 'Several CTEs can be declared, and later ones may read earlier ones — step by step.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Watch a CTE materialize, then get read',
      caption:
        'Press play: the CTE builds a small temp result first, then the main query treats it like a table.',
      programs: [
        {
          file: 'with_clause.sql',
          code: `-- High earners per department, via a CTE
WITH high_paid AS (
  SELECT name, dept, salary
  FROM employees
  WHERE salary > 70000
)
SELECT name, dept
FROM high_paid
WHERE dept = 'Engineering'
ORDER BY name;`,
          steps: [
            {
              line: 2,
              explain:
                'WITH gives a subquery a name: high_paid. The main query below will read it like a table.',
            },
            {
              line: 5,
              explain: 'The CTE query runs first: salary > 70000 keeps Ava, Ben and Emma.',
              out: 'CTE high_paid: 3 rows',
            },
            {
              line: 6,
              explain:
                'The CTE is materialized — think of it as a temporary table that lives for this one query only.',
              vars: [{ name: 'high_paid', value: '3 rows (temp)' }],
            },
            {
              line: 8,
              explain: 'The main query starts at FROM high_paid — reading the temp result, not the base table.',
            },
            {
              line: 9,
              explain: 'dept = Engineering filters the CTE rows. All three high earners are Engineering.',
            },
            {
              line: 10,
              explain: 'ORDER BY name sorts the final grid alphabetically.',
              out: '3 rows returned: Ava, Ben, Emma',
            },
          ],
        },
        {
          file: 'chained_ctes.sql',
          code: `-- CTEs can build on each other
WITH engineering AS (
  SELECT name, salary
  FROM employees
  WHERE dept = 'Engineering'
),
top_eng AS (
  SELECT name, salary
  FROM engineering
  WHERE salary > 75000
)
SELECT * FROM top_eng;`,
          steps: [
            {
              line: 2,
              explain: 'First CTE: engineering grabs the whole Engineering department.',
            },
            {
              line: 5,
              explain: 'Its result: Ava 92000, Ben 74000 and Emma 81000.',
              out: 'engineering: 3 rows',
            },
            {
              line: 7,
              explain: 'A second CTE can read the first one — top_eng filters the engineering result.',
            },
            {
              line: 10,
              explain: 'salary > 75000 drops Ben and keeps two rows.',
              out: 'top_eng: Ava, Emma',
            },
            {
              line: 12,
              explain: 'The main query reads the last CTE. Chained CTEs read like a recipe.',
              out: '2 rows returned',
            },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How a WITH query executes',
      caption: 'Click each stage — the CTE is built before the main query ever starts reading.',
      stages: [
        {
          id: 'declare',
          label: 'WITH line',
          sub: 'names the query',
          detail: 'WITH declares one or more named queries. Nothing runs yet — the engine just notes the names.',
        },
        {
          id: 'build',
          label: 'CTE runs',
          sub: 'builds temp rows',
          detail: 'The named SELECT executes and its rows are held as a temporary result for this statement.',
        },
        {
          id: 'read',
          label: 'Main query',
          sub: 'reads the name',
          detail: 'FROM high_paid works exactly like reading a real table — but the rows come from the temp result.',
        },
        {
          id: 'filter',
          label: 'Filter & sort',
          sub: 'outer clauses',
          detail: 'WHERE and ORDER BY in the main query apply on top of the CTE rows.',
        },
        {
          id: 'done',
          label: 'Result',
          sub: 'temp table gone',
          detail: 'Rows are returned and the CTE evaporates. The next query needs its own WITH.',
        },
      ],
      finalLabel: 'rows returned',
    },
    {
      kind: 'predict',
      title: 'Predict the CTE count',
      caption: 'The CTE holds a filtered copy. What does COUNT(*) see?',
      file: 'count_sales.sql',
      code: `WITH sales_staff AS (
  SELECT name, salary
  FROM employees
  WHERE dept = 'Sales'
)
SELECT COUNT(*)
FROM sales_staff;`,
      output: ['2'],
      hint: 'The CTE holds the two Sales employees, Chloe and Dev. COUNT(*) just counts the rows it received.',
    },
    {
      kind: 'match',
      title: 'Match the CTE vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'WITH', right: 'Introduces named, temporary result sets before the main query' },
        { left: 'CTE', right: 'A named subquery you can read like a table inside one query' },
        { left: 'Materialize', right: 'Actually compute the CTE rows and hold them in memory' },
        { left: 'Chained CTEs', right: 'Later CTEs may read earlier ones, step by step' },
        { left: 'Scope', right: 'The CTE exists only for the statement that declares it' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'WITH names a subquery so the main query can read it like a table.',
        'The CTE runs first; its rows live only for that one statement.',
        'Chained CTEs turn a monster query into readable, testable steps.',
        'A CTE used twice keeps its logic in one place instead of copy-paste.',
        'If a query is getting hard to read, promote its parts to CTEs.',
      ],
    },
  ],
};
