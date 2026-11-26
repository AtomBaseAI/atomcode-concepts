import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'transactions-and-acid',
  title: 'Transactions and ACID',
  description:
    'All or nothing — watch BEGIN, COMMIT and ROLLBACK group bank transfers so they land together or not at all.',
  sections: [
    {
      kind: 'intro',
      title: 'One unit of work',
      lead: 'A transfer is really two updates: one account down, one account up. If the second fails, the first must undo itself. Transactions make that automatic.',
      points: [
        {
          heading: 'BEGIN',
          text: 'Opens a transaction. Every change after it belongs to one all-or-nothing unit.',
        },
        {
          heading: 'COMMIT',
          text: 'Makes every change in the transaction permanent and visible to everyone.',
        },
        {
          heading: 'ROLLBACK',
          text: 'Discards every change since BEGIN — as if nothing ever happened.',
        },
        {
          heading: 'ACID',
          text: 'The four promises: Atomic, Consistent, Isolated, Durable. Transactions exist to keep them.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'A transfer commits — or rolls back',
      caption:
        'Press play twice: the first tab commits a clean transfer, the second tab catches a mistake and rolls it back.',
      programs: [
        {
          file: 'transfer.sql',
          code: `-- Move 200 from Ava to Ben: all or nothing
BEGIN;

UPDATE accounts
SET balance = balance - 200
WHERE owner = 'Ava';

UPDATE accounts
SET balance = balance + 200
WHERE owner = 'Ben';

COMMIT;`,
          steps: [
            {
              line: 2,
              explain: 'BEGIN opens a transaction. From here, every change belongs to one all-or-nothing unit.',
              out: 'Transaction started.',
            },
            {
              line: 6,
              explain:
                'Ava is debited: 500 to 300. The change is visible to this transaction only — not committed yet.',
              out: '1 row updated. (uncommitted)',
              vars: [
                { name: 'Ava', value: '300 (uncommitted)' },
                { name: 'Ben', value: '300' },
              ],
            },
            {
              line: 10,
              explain: 'Ben is credited: 300 to 500. Two changes now pending in the same transaction.',
              out: '1 row updated. (uncommitted)',
              vars: [
                { name: 'Ava', value: '300 (uncommitted)' },
                { name: 'Ben', value: '500 (uncommitted)' },
              ],
            },
            {
              line: 12,
              explain: 'COMMIT makes both changes permanent and visible to every other connection.',
              out: 'Transaction committed.',
              vars: [
                { name: 'Ava', value: '300' },
                { name: 'Ben', value: '500' },
              ],
            },
            {
              line: 12,
              explain: 'If the power died before COMMIT, both updates would vanish together. That is atomicity.',
            },
          ],
        },
        {
          file: 'rollback.sql',
          code: `-- A mistake mid-transaction? Undo everything.
BEGIN;

UPDATE accounts
SET balance = balance - 200
WHERE owner = 'Ava';

-- wrong amount! undo it all
ROLLBACK;

SELECT owner, balance FROM accounts;`,
          steps: [
            {
              line: 2,
              explain: 'The same transfer begins.',
              out: 'Transaction started.',
            },
            {
              line: 6,
              explain: 'Ava 500 to 300 — still an uncommitted, private change.',
              out: '1 row updated. (uncommitted)',
              vars: [{ name: 'Ava', value: '300 (uncommitted)' }],
            },
            {
              line: 8,
              explain: 'The comment marks the catch: 200 was the wrong amount.',
            },
            {
              line: 9,
              explain: 'ROLLBACK rewinds the database to exactly the state at BEGIN.',
              out: 'Transaction rolled back.',
              vars: [{ name: 'Ava', value: '500' }],
            },
            {
              line: 11,
              explain: 'A fresh SELECT proves the undo: Ava is back at 500.',
              out: 'Ava 500 | Ben 300',
            },
            {
              line: 11,
              explain: 'Ben never saw a phantom 200 — uncommitted work is invisible to others.',
            },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Commit or roll back?',
      caption: 'Every transaction ends the same way: one door in, two doors out.',
      nodes: [
        { id: 'begin', label: 'BEGIN', x: 450, y: 45, shape: 'round' },
        { id: 'run', label: 'Run statements', x: 450, y: 150, shape: 'rect' },
        { id: 'ok', label: 'All steps valid?', x: 450, y: 255, shape: 'diamond' },
        { id: 'commit', label: 'COMMIT', x: 180, y: 360, shape: 'rect' },
        { id: 'rollback', label: 'ROLLBACK', x: 720, y: 360, shape: 'rect' },
        { id: 'done', label: 'Changes final', x: 450, y: 460, shape: 'round' },
      ],
      edges: [
        { from: 'begin', to: 'run' },
        { from: 'run', to: 'ok' },
        { from: 'ok', to: 'commit', label: 'yes' },
        { from: 'ok', to: 'rollback', label: 'no' },
        { from: 'commit', to: 'done' },
        { from: 'rollback', to: 'done' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the ACID vocabulary',
      caption: 'Click a term, then click its promise to lock the pair.',
      pairs: [
        { left: 'BEGIN', right: 'Opens a transaction — changes start grouping up' },
        { left: 'COMMIT', right: 'Makes every change in the transaction permanent' },
        { left: 'ROLLBACK', right: 'Discards all changes since BEGIN, as if nothing ran' },
        { left: 'Atomicity', right: 'All statements in the group succeed, or none do' },
        { left: 'Isolation', right: 'Uncommitted changes stay invisible to other users' },
        { left: 'Durability', right: 'A committed transaction survives crashes and restarts' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the rollback',
      caption: 'A debit, then a rollback, then a SELECT. What does the SELECT see?',
      file: 'undo.sql',
      code: `BEGIN;
UPDATE accounts
SET balance = balance - 500
WHERE owner = 'Ava';
ROLLBACK;

SELECT owner, balance FROM accounts;`,
      output: ['Ava 500', 'Ben 300'],
      hint: 'The debit happens inside the transaction, but ROLLBACK cancels everything — the SELECT sees the original 500 and 300.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A transaction is one all-or-nothing unit of work.',
        'COMMIT makes it real; ROLLBACK pretends it never happened.',
        'Mid-transaction changes are private until committed.',
        'ACID is the promise: atomic, consistent, isolated, durable.',
        'Wrap any multi-step change in BEGIN and COMMIT — money and inventory love it.',
      ],
    },
  ],
};
