import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'triggers-and-events',
  title: 'Triggers and Events',
  description:
    'Make the database react on its own — watch an UPDATE fire a trigger that quietly writes an audit row.',
  sections: [
    {
      kind: 'intro',
      title: 'SQL that fires itself',
      lead: 'A trigger is a mini-program welded to a table event. When the event happens, the database runs it automatically — no one has to remember to call it.',
      points: [
        {
          heading: 'CREATE TRIGGER',
          text: 'CREATE TRIGGER name AFTER UPDATE ON table attaches the program to that event.',
        },
        {
          heading: 'BEFORE or AFTER',
          text: 'BEFORE runs first — handy for checks; AFTER runs after — handy for logs.',
        },
        {
          heading: 'FOR EACH ROW',
          text: 'If one statement touches five rows, the trigger fires five times, once per row.',
        },
        {
          heading: 'OLD and NEW',
          text: 'Inside the trigger, OLD is the row before the change and NEW is the row after.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'One UPDATE, one automatic audit row',
      caption:
        'Press play: the trigger is armed first, then a plain UPDATE on employees makes it fire — nobody calls it.',
      programs: [
        {
          file: 'audit_trigger.sql',
          code: `-- Every raise must leave a paper trail
CREATE TRIGGER log_raise
AFTER UPDATE ON employees
FOR EACH ROW
BEGIN
  INSERT INTO salary_log
  VALUES (NEW.name, OLD.salary, NEW.salary);
END;

UPDATE employees
SET salary = 76000
WHERE name = 'Ben';`,
          steps: [
            {
              line: 2,
              explain: 'CREATE TRIGGER welds a mini-program onto an event of a table. Nobody calls it — events do.',
              out: 'Trigger created.',
            },
            {
              line: 3,
              explain: 'AFTER UPDATE ON employees: the trigger waits for updates on that table.',
            },
            {
              line: 4,
              explain: 'FOR EACH ROW: if a statement touches 5 rows, the trigger fires 5 times.',
            },
            {
              line: 7,
              explain: 'OLD is the row before the change, NEW is the row after — the trigger can read both.',
            },
            {
              line: 12,
              explain: 'The long-awaited raise lands: Ben 74000 becomes 76000.',
              out: '1 row updated.',
            },
            {
              line: 12,
              explain: 'And with nobody watching, the trigger fires on its own.',
              out: 'Trigger fired: salary_log row inserted.',
            },
            {
              line: 12,
              explain: 'One statement, two effects: the raise itself plus an audit row that can never be forgotten.',
            },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The life of one UPDATE with a trigger',
      caption: 'The change lands first — then the attached program fires, all inside the same statement.',
      nodes: [
        { id: 'arrive', label: 'UPDATE arrives', x: 450, y: 45, shape: 'round' },
        { id: 'change', label: 'Row changes', x: 450, y: 145, shape: 'rect' },
        { id: 'q', label: 'Trigger attached?', x: 450, y: 250, shape: 'diamond' },
        { id: 'fire', label: 'Trigger fires', x: 180, y: 360, shape: 'rect' },
        { id: 'log', label: 'Log row written', x: 180, y: 455, shape: 'rect' },
        { id: 'done', label: 'Statement done', x: 640, y: 400, shape: 'round' },
      ],
      edges: [
        { from: 'arrive', to: 'change' },
        { from: 'change', to: 'q' },
        { from: 'q', to: 'fire', label: 'yes' },
        { from: 'q', to: 'done', label: 'no' },
        { from: 'fire', to: 'log' },
        { from: 'log', to: 'done' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the trigger vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'Trigger', right: 'A mini-program that fires automatically on a table event' },
        { left: 'BEFORE / AFTER', right: 'Whether the trigger runs before or after the change' },
        { left: 'FOR EACH ROW', right: 'Fires once per affected row, not per statement' },
        { left: 'OLD and NEW', right: 'The row values before and after the change' },
        { left: 'Audit log', right: 'A table recording who changed what, and when' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the fired trigger',
      caption: 'An INSERT arrives on a table with an AFTER INSERT trigger. What does the client report?',
      file: 'new_account.sql',
      code: `-- A trigger is attached to accounts:
-- AFTER INSERT -> copies owner into audit_log

INSERT INTO accounts VALUES (3, 'Mia', 400);`,
      output: ['1 row affected.', 'Trigger fired: audit_log row inserted.'],
      hint: 'The INSERT touches one row — and the AFTER INSERT trigger adds exactly one audit row for it.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A trigger is SQL the database runs for you when an event happens.',
        'BEFORE suits validation; AFTER suits logging and follow-up writes.',
        'FOR EACH ROW means one firing per changed row.',
        'OLD and NEW give the trigger both sides of the change.',
        'Perfect for audit trails and rules nobody is allowed to forget.',
      ],
    },
  ],
};
