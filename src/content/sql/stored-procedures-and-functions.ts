import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'stored-procedures-and-functions',
  title: 'Stored Procedures and Functions',
  description:
    'Store whole SQL mini-programs inside the database — then run them with one CALL instead of ten statements.',
  sections: [
    {
      kind: 'intro',
      title: 'Programs that live in the database',
      lead: 'Instead of sending the same five statements from every app, save them once inside the database under a name — then call them like a function.',
      points: [
        {
          heading: 'Stored procedure',
          text: 'CREATE PROCEDURE saves a named block of SQL in the database itself, ready to run again and again.',
        },
        {
          heading: 'Parameters',
          text: 'IN parameters are inputs filled at call time — one procedure can serve every employee.',
        },
        {
          heading: 'CALL',
          text: 'CALL give_raise(Dev, 5000) runs the stored body with your arguments plugged in.',
        },
        {
          heading: 'Functions return',
          text: 'A stored function is the sibling that RETURNS a value you can use right inside a SELECT.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Create a procedure, then CALL it',
      caption:
        'Press play: the body is stored once, and CALL runs it with real arguments — parameters fill in as the body executes.',
      programs: [
        {
          file: 'give_raise.sql',
          code: `-- A saved mini-program inside the database
CREATE PROCEDURE give_raise(
  IN emp_name VARCHAR(20),
  IN raise INT
)
BEGIN
  UPDATE employees
  SET salary = salary + raise
  WHERE name = emp_name;
END;

-- One line to run it:
CALL give_raise('Dev', 5000);`,
          steps: [
            {
              line: 2,
              explain:
                'CREATE PROCEDURE stores a named block of SQL inside the database itself — ready to run again and again.',
              out: 'Procedure created.',
            },
            {
              line: 3,
              explain: 'The two IN parameters are inputs: emp_name receives a name, raise receives a number.',
            },
            {
              line: 7,
              explain: 'The body between BEGIN and END runs on every call. Here it is one UPDATE.',
            },
            {
              line: 9,
              explain: 'WHERE name = emp_name uses the parameter — one procedure serves the entire team.',
            },
            {
              line: 13,
              explain: 'CALL runs the procedure with real arguments: emp_name = Dev and raise = 5000.',
              out: 'CALL give_raise(Dev, 5000)',
              vars: [
                { name: 'emp_name', value: 'Dev' },
                { name: 'raise', value: '5000' },
              ],
            },
            {
              line: 13,
              explain: 'The body executed with those values: Dev 55000 becomes 60000.',
              out: '1 row updated. Dev now earns 60000.',
            },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Anatomy of a procedure call',
      caption: 'Click each stage — from one CALL line to rows changed in the table.',
      stages: [
        {
          id: 'call',
          label: 'CALL name(...)',
          sub: 'one line',
          detail: 'You invoke the stored procedure by name, passing arguments.',
        },
        {
          id: 'bind',
          label: 'Bind params',
          sub: 'args slot in',
          detail: 'Each IN parameter receives its argument value for this run.',
        },
        {
          id: 'body',
          label: 'Body runs',
          sub: 'SQL executes',
          detail: 'The stored statements execute exactly as they would if you typed them out.',
        },
        {
          id: 'apply',
          label: 'Changes apply',
          sub: 'rows updated',
          detail: 'Rows change like any plain UPDATE — Dev earned 5000 more.',
        },
        {
          id: 'status',
          label: 'Status back',
          sub: 'done message',
          detail: 'The client reports how it went: rows affected, or an error if the body failed.',
        },
      ],
      finalLabel: 'procedure done',
    },
    {
      kind: 'match',
      title: 'Match the procedure vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'Stored procedure', right: 'A named block of SQL saved inside the database' },
        { left: 'CALL', right: 'Runs a stored procedure with its arguments' },
        { left: 'IN parameter', right: 'An input value passed into the procedure' },
        { left: 'Stored function', right: 'Like a procedure, but RETURNS a value usable in queries' },
        { left: 'Body', right: 'The BEGIN ... END block that runs on every call' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the function call',
      caption: 'This stored function pays 10 percent. What does the SELECT return?',
      file: 'bonus.sql',
      code: `CREATE FUNCTION bonus(salary INT)
RETURNS INT
BEGIN
  RETURN salary * 10 / 100;
END;

SELECT name, bonus(salary)
FROM employees
WHERE dept = 'Marketing';`,
      output: ['Finn 6200'],
      hint: 'The function runs once per row: 10 percent of 62000 is 6200. Marketing has only Finn.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A stored procedure is a saved SQL script the database executes on CALL.',
        'Parameters make one procedure serve many different cases.',
        'Functions RETURN a value; procedures perform actions.',
        'Logic in the database means one tested copy — not one per app.',
        'CALL replaces whole bundles of statements with a single line.',
      ],
    },
  ],
};
