import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'subqueries-in-sql',
  title: 'Subqueries',
  description:
    'A query inside a query — watch the engine run the inner SELECT first and feed its answer to the outer one.',
  sections: [
    {
      kind: 'intro',
      title: 'A query inside a query',
      lead: 'Some questions cannot be answered in one flat WHERE — like "who earns more than the average?". The answer needs two queries, and SQL lets you nest one inside the other.',
      points: [
        {
          heading: 'Nested queries',
          text: 'A subquery is a complete SELECT wrapped in parentheses, living inside another statement.',
        },
        {
          heading: 'Inner runs first',
          text: 'The engine evaluates the innermost query, then hands its result up to the outer query.',
        },
        {
          heading: 'One value or a list',
          text: 'A scalar subquery returns a single value usable like a number; IN ( ... ) consumes a whole list of values.',
        },
        {
          heading: 'Readable questions',
          text: 'Who earns above average? is awkward in one WHERE but natural as two small queries.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'The inner query always runs first',
      caption:
        'Press play: the engine dives into the parentheses, computes the average, then pastes the number into the outer WHERE.',
      programs: [
        {
          file: 'avg_salary.sql',
          code: `-- Who earns more than the average salary?
SELECT name, salary
FROM employees
WHERE salary > (
  SELECT AVG(salary)
  FROM employees
);`,
          steps: [
            {
              line: 1,
              explain:
                'The question: find everyone above the company average. The average is itself a query — so it lives in parentheses.',
            },
            {
              line: 5,
              explain:
                'The engine cannot check the outer WHERE until it knows the average, so it dives into the inner query first.',
            },
            {
              line: 6,
              explain: 'The inner scan walks all six salaries: 92000, 74000, 81000, 68000, 55000 and 62000.',
            },
            {
              line: 6,
              explain: 'Inner query done: the six salaries average exactly 72000.',
              out: 'AVG(salary) = 72000',
              vars: [{ name: 'avg_salary', value: '72000' }],
            },
            {
              line: 4,
              explain:
                'The single number 72000 is pasted into the outer WHERE — the subquery has become an ordinary value.',
            },
            {
              line: 4,
              explain:
                'The outer scan begins over employees: each row keeps its name and salary, then is tested against salary > 72000.',
            },
            { line: 4, explain: 'Ava: 92000 > 72000 is true — she stays.', out: 'Ava 92000 — kept' },
            { line: 4, explain: 'Ben: 74000 > 72000 is true.', out: 'Ben 74000 — kept' },
            { line: 4, explain: 'Emma: 81000 > 72000 is true.', out: 'Emma 81000 — kept' },
            { line: 4, explain: 'Chloe: 68000 > 72000 is false — filtered out.', out: 'Chloe 68000 — dropped' },
            { line: 4, explain: 'Dev: 55000 > 72000 is false.', out: 'Dev 55000 — dropped' },
            { line: 4, explain: 'Finn: 62000 > 72000 is false.', out: 'Finn 62000 — dropped' },
            {
              line: 7,
              explain: 'Statement ends: 3 rows returned — Ava, Ben and Emma, all above average.',
              out: '3 rows returned.',
            },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How a subquery executes',
      caption: 'Click each stage — the value travels from the inner query up into the outer one.',
      stages: [
        {
          id: 'outer',
          label: 'Outer query',
          sub: 'asks a question',
          detail:
            'The outer SELECT wants to filter rows, but its condition needs a value it does not have yet.',
        },
        {
          id: 'inner',
          label: 'Inner query',
          sub: 'runs first',
          detail: 'The subquery in parentheses executes on its own, as if it were the only query in the world.',
        },
        {
          id: 'value',
          label: 'One value back',
          sub: '72000',
          detail: 'A scalar subquery returns exactly one value — here the average of all six salaries.',
        },
        {
          id: 'subst',
          label: 'Substitute',
          sub: 'value slots in',
          detail: 'The engine drops the result into the outer WHERE, as if you had typed 72000 yourself.',
        },
        {
          id: 'result',
          label: 'Outer runs',
          sub: 'rows filtered',
          detail: 'Only now does the outer query execute — and 3 employees survive the test.',
        },
      ],
      finalLabel: '3 rows',
    },
    {
      kind: 'match',
      title: 'Match the subquery vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'Subquery', right: 'A whole SELECT nested inside another statement' },
        { left: 'Inner query', right: 'The query in parentheses — it always runs first' },
        { left: 'Scalar subquery', right: 'Returns a single value, usable like a number' },
        { left: 'IN ( ... )', right: 'True when the outer value appears in the subquery list' },
        { left: 'Nesting', right: 'Stacking queries so one output feeds another input' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the top earner query',
      caption: 'The subquery finds a number first. What does the outer query return?',
      file: 'top_earner.sql',
      code: `-- employees has 6 rows
SELECT name
FROM employees
WHERE salary = (
  SELECT MAX(salary)
  FROM employees
);`,
      output: ['Ava'],
      hint: 'MAX runs first and finds 92000. The outer query then keeps the one name whose salary equals it.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'The inner query runs first, all by itself.',
        'Its result is pasted into the outer query as a value or a list.',
        'A scalar subquery gives one value; IN ( ... ) takes a whole list.',
        'Parentheses mark the boundary — the engine reads them before anything else.',
        'If a question needs two steps, write two queries and nest them.',
      ],
    },
  ],
};
