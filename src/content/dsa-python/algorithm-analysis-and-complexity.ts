import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'algorithm-analysis-and-complexity',
  title: 'Algorithm Analysis and Complexity',
  description:
    'Race four growth curves on one shared scale as n doubles from 4 to 16, then fill a step-count table for a thousand items.',
  sections: [
    {
      kind: 'intro',
      title: 'Counting the cost',
      lead: 'Big-O answers one question: how does the work grow as the input grows? Get the shape right and the constants stop mattering.',
      points: [
        {
          heading: 'The race that matters',
          text: 'For n = 1,000: O(1) does 1 step, O(log n) about 10, O(n) 1,000, O(n²) 1,000,000. Same data, wildly different bills.',
        },
        {
          heading: 'Counting steps',
          text: 'Big-O drops constants and small terms: 3n + 50 is written O(n). Only the fastest-growing piece survives.',
        },
        {
          heading: 'Nested = multiplied',
          text: 'Two loops over the same n multiply: n × n. That is why 4 people need 6 pairwise handshakes, not 8.',
        },
        {
          heading: 'Halving = logarithm',
          text: 'Cut the problem in half every step and you get O(log n) — 1,000,000 items take about 20 halvings.',
        },
        {
          heading: 'Space counts too',
          text: 'Memory gets its own Big-O: a running total is O(1) extra; a full copy of the input is O(n) auxiliary space.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Growth race',
      caption: 'Four complexity classes, one shared scale. Double the input and watch who moves.',
      preset: 'bars',
      initial: {
        note: 'Four algorithms on one shared scale. Input n = 4 — bar height is steps of work.',
        cells: [
          { value: '1', sub: 'O(1)' },
          { value: '2', sub: 'O(log n)' },
          { value: '4', sub: 'O(n)' },
          { value: '16', sub: 'O(n²)' },
        ],
      },
      steps: [
        {
          note: 'O(1): one operation no matter how big n gets — len(a) or a.append(x).',
          cells: [
            { value: '1', state: 'active', sub: 'O(1)' },
            { value: '2', sub: 'O(log n)' },
            { value: '4', sub: 'O(n)' },
            { value: '16', sub: 'O(n²)' },
          ],
        },
        {
          note: 'O(log n): 4 items need 2 halvings — binary search territory.',
          cells: [
            { value: '1', state: 'idle', sub: 'O(1)' },
            { value: '2', state: 'active', sub: 'O(log n)' },
            { value: '4', sub: 'O(n)' },
            { value: '16', sub: 'O(n²)' },
          ],
        },
        {
          note: 'O(n): one pass over the data — summing or scanning the whole list costs 4 steps here.',
          cells: [
            { value: '2', state: 'idle', sub: 'O(log n)' },
            { value: '4', state: 'active', sub: 'O(n)' },
            { value: '16', sub: 'O(n²)' },
          ],
        },
        {
          note: 'O(n²): every pair checked — 4 × 4 = 16 steps. Already the tallest bar.',
          cells: [
            { value: '4', state: 'idle', sub: 'O(n)' },
            { value: '16', state: 'active', sub: 'O(n²)' },
          ],
        },
        {
          note: 'Now double the input: n = 8. Guess which bar moves most.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '3', sub: 'O(log n)' },
            { value: '8', sub: 'O(n)' },
            { value: '64', sub: 'O(n²)' },
          ],
        },
        {
          note: 'Linear work doubled: 4 → 8 steps. Exactly proportional — the O(n) contract.',
          cells: [
            { value: '8', state: 'active', sub: 'O(n)' },
            { value: '64', sub: 'O(n²)' },
          ],
        },
        {
          note: 'Quadratic work quadrupled: 16 → 64. Doubling n squared the damage.',
          cells: [
            { value: '8', state: 'idle', sub: 'O(n)' },
            { value: '64', state: 'active', sub: 'O(n²)' },
          ],
        },
        {
          note: 'n = 16: linear does 16 steps, quadratic does 256. The gap is now 16×.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '4', sub: 'O(log n)' },
            { value: '16', sub: 'O(n)' },
            { value: '256', sub: 'O(n²)' },
          ],
        },
        {
          note: 'Extrapolate: at n = 1,000 the quadratic bar would be 1,000,000 steps — you feel that wall, not see it.',
          cells: [
            { value: '256', state: 'active', sub: 'O(n²)' },
            { value: '16', state: 'idle', sub: 'O(n)' },
          ],
        },
        {
          note: 'Halving is the antidote: 16 items need 4 probes, 1,000,000 need about 20. That flatness is the whole prize.',
          cells: [
            { value: '256', state: 'idle', sub: 'O(n²)' },
            { value: '4', state: 'active', sub: 'O(log n)' },
          ],
        },
        {
          note: 'Big-O keeps the dominant term: 3n² + 5n + 2 is written O(n²) — constants and small terms drop.',
          cells: [
            { value: '4', state: 'idle', sub: 'O(log n)' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Counting pair checks',
      caption: 'The nested double loop — i picks a person, j picks everyone they have not greeted yet.',
      nodes: [
        { id: 'start', label: 'count = 0, i = 0', shape: 'round', x: 450, y: 40 },
        { id: 'out', label: 'i < n?', shape: 'diamond', x: 450, y: 140 },
        { id: 'done', label: 'print count', shape: 'round', x: 780, y: 140 },
        { id: 'in', label: 'j = i + 1', shape: 'rect', x: 450, y: 240 },
        { id: 'inn', label: 'j < n?', shape: 'diamond', x: 450, y: 340 },
        { id: 'add', label: 'count += 1', shape: 'rect', x: 140, y: 340 },
        { id: 'jinc', label: 'j += 1', shape: 'rect', x: 760, y: 340 },
        { id: 'iinc', label: 'i += 1', shape: 'rect', x: 450, y: 455 },
      ],
      edges: [
        { from: 'start', to: 'out' },
        { from: 'out', to: 'done', label: 'no' },
        { from: 'out', to: 'in', label: 'yes' },
        { from: 'in', to: 'inn' },
        { from: 'inn', to: 'add', label: 'yes' },
        { from: 'add', to: 'jinc' },
        { from: 'jinc', to: 'inn' },
        { from: 'inn', to: 'iinc', label: 'no' },
        { from: 'iinc', to: 'out' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Count nested-loop iterations by hand, then watch halving collapse 1,000 into 9 steps.',
      programs: [
        {
          file: 'handshakes.py',
          code: `n = 4
count = 0
for i in range(n):
    for j in range(i + 1, n):
        count += 1
print(count, "handshakes")`,
          steps: [
            { line: 1, explain: 'n = 4 people at the orientation.', scope: 'module', vars: [{ name: 'n', value: '4' }] },
            { line: 2, explain: 'count = 0 — the pair counter.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '0' }] },
            { line: 3, explain: 'i = 0 — person 0 greets everyone after them.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '0' }, { name: 'i', value: '0' }] },
            { line: 4, explain: 'The inner loop runs j = 1..3 — three partners for person 0.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '0' }, { name: 'i', value: '0' }] },
            { line: 5, explain: 'j = 1: count = 1.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '1' }, { name: 'i', value: '0' }, { name: 'j', value: '1' }] },
            { line: 5, explain: 'j = 2: count = 2.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '2' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }] },
            { line: 5, explain: 'j = 3: count = 3. Person 0 is done.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '3' }, { name: 'i', value: '0' }, { name: 'j', value: '3' }] },
            { line: 3, explain: 'i = 1 — person 1 greets only 2 and 3 (0 is already counted).', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '3' }, { name: 'i', value: '1' }] },
            { line: 5, explain: 'j = 2 and j = 3: count climbs to 5.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '5' }, { name: 'i', value: '1' }, { name: 'j', value: '3' }] },
            { line: 3, explain: 'i = 2 — one partner left: j = 3.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '5' }, { name: 'i', value: '2' }] },
            { line: 5, explain: 'count = 6. That is 4 + 3 + 2 + 1 = n(n-1)/2.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '6' }, { name: 'i', value: '2' }, { name: 'j', value: '3' }] },
            { line: 3, explain: 'i = 3: the inner range(4, 4) is empty — nothing to add.', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '6' }, { name: 'i', value: '3' }] },
            { line: 6, explain: 'Six handshakes — half of n², still O(n²).', scope: 'module', vars: [{ name: 'n', value: '4' }, { name: 'count', value: '6' }], out: '6 handshakes' },
          ],
        },
        {
          file: 'halving.py',
          code: `n = 1000
steps = 0
while n > 1:
    n = n // 2
    steps += 1
print(steps, "halvings")`,
          steps: [
            { line: 1, explain: 'n = 1000 — the input size.', scope: 'module', vars: [{ name: 'n', value: '1000' }] },
            { line: 2, explain: 'steps = 0 — counting halvings.', scope: 'module', vars: [{ name: 'n', value: '1000' }, { name: 'steps', value: '0' }] },
            { line: 3, explain: '1000 > 1 — halve it.', scope: 'module', vars: [{ name: 'n', value: '1000' }, { name: 'steps', value: '0' }] },
            { line: 4, explain: 'n = 1000 // 2 = 500. The // floors the division.', scope: 'module', vars: [{ name: 'n', value: '500' }, { name: 'steps', value: '0' }] },
            { line: 5, explain: 'steps = 1.', scope: 'module', vars: [{ name: 'n', value: '500' }, { name: 'steps', value: '1' }] },
            { line: 4, explain: 'n = 250.', scope: 'module', vars: [{ name: 'n', value: '250' }, { name: 'steps', value: '1' }] },
            { line: 5, explain: 'steps = 2.', scope: 'module', vars: [{ name: 'n', value: '250' }, { name: 'steps', value: '2' }] },
            { line: 4, explain: 'n = 125.', scope: 'module', vars: [{ name: 'n', value: '125' }, { name: 'steps', value: '2' }] },
            { line: 5, explain: 'steps = 3.', scope: 'module', vars: [{ name: 'n', value: '125' }, { name: 'steps', value: '3' }] },
            { line: 3, explain: '125 > 1 — the loop keeps going.', scope: 'module', vars: [{ name: 'n', value: '125' }, { name: 'steps', value: '3' }] },
            { line: 6, explain: 'Six more halvings compress here: 125 → 62 → 31 → 15 → 7 → 3 → 1. Total: 9. That is why 1,000 items need about 10 binary-search probes.', scope: 'module', vars: [{ name: 'n', value: '1' }, { name: 'steps', value: '9' }], out: '9 halvings' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Step-count table',
      caption: 'Three algorithms, three input sizes — fill the grid and read the verdict across.',
      preset: 'grid',
      initial: {
        note: 'A step-count table: three algorithms, three input sizes. Cells fill as we count the work.',
        rows: [
          [],
          [],
          [],
        ],
        rowHeaders: ['linear O(n)', 'binary O(log n)', 'pairs O(n²)'],
        colHeaders: ['n = 8', 'n = 100', 'n = 1,000'],
      },
      steps: [
        {
          note: 'Linear scan of 8 items: 8 checks. Work grows one-for-one with n.',
          rows: [[{ value: '8', state: 'active' }], [], []],
        },
        {
          note: 'n = 100 → 100 checks. Double the input, double the work.',
          rows: [[{ value: '8', state: 'done' }, { value: '100', state: 'active' }], [], []],
        },
        {
          note: 'n = 1,000 → 1,000 checks. Linear stays proportional — but every item gets touched.',
          rows: [[{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'active' }], [], []],
        },
        {
          note: 'Binary search on 8 sorted items: 4 probes worst case (8 → 4 → 2 → 1).',
          rows: [
            [{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'done' }],
            [{ value: '4', state: 'active' }],
            [],
          ],
        },
        {
          note: 'n = 100 → 7 probes. Halving barely grows.',
          rows: [
            [{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'done' }],
            [{ value: '4', state: 'done' }, { value: '7', state: 'active' }],
            [],
          ],
        },
        {
          note: 'n = 1,000 → 10 probes. A million items would need about 20.',
          rows: [
            [{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'done' }],
            [{ value: '4', state: 'done' }, { value: '7', state: 'done' }, { value: '10', state: 'active' }],
            [],
          ],
        },
        {
          note: 'All pairs on 8 items: 8 × 8 = 64 comparisons.',
          rows: [
            [{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'done' }],
            [{ value: '4', state: 'done' }, { value: '7', state: 'done' }, { value: '10', state: 'done' }],
            [{ value: '64', state: 'active' }],
          ],
        },
        {
          note: 'n = 100 → 10,000. The quadratic row is already leaving orbit.',
          rows: [
            [{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'done' }],
            [{ value: '4', state: 'done' }, { value: '7', state: 'done' }, { value: '10', state: 'done' }],
            [{ value: '64', state: 'done' }, { value: '10,000', state: 'active' }],
          ],
        },
        {
          note: 'n = 1,000 → 1,000,000. Nested loops multiply — that is the bill O(n²) charges.',
          rows: [
            [{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'done' }],
            [{ value: '4', state: 'done' }, { value: '7', state: 'done' }, { value: '10', state: 'done' }],
            [{ value: '64', state: 'done' }, { value: '10,000', state: 'done' }, { value: '1,000,000', state: 'active' }],
          ],
        },
        {
          note: 'Read the finished table across: 1,000 items cost 1,000 or 10 or 1,000,000 steps depending only on the algorithm’s shape.',
          rows: [
            [{ value: '8', state: 'done' }, { value: '100', state: 'done' }, { value: '1,000', state: 'done' }],
            [{ value: '4', state: 'done' }, { value: '7', state: 'done' }, { value: '10', state: 'done' }],
            [{ value: '64', state: 'done' }, { value: '10,000', state: 'done' }, { value: '1,000,000', state: 'done' }],
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The inner loop starts at i, not 0 — count carefully.',
      file: 'predict.py',
      hint: 'The inner loop shrinks as i grows: 4 + 3 + 2 + 1. Triangular numbers, not squares.',
      code: `count = 0
n = 4
for i in range(n):
    for j in range(i, n):
        count += 1
print(count)`,
      output: ['10'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'O(1)', right: 'Constant: len(a) or a.append(x) — same cost for 10 or 10,000 items' },
        { left: 'O(log n)', right: 'Halving: 1,000,000 items need about 20 binary-search probes' },
        { left: 'O(n)', right: 'One pass: summing or scanning a list of n items costs n steps' },
        { left: 'O(n²)', right: 'All pairs: two nested loops — 1,000 items mean 1,000,000 checks' },
        { left: 'drop constants', right: '3n + 2 and n + 500 are both just O(n)' },
        { left: 'Ω vs O', right: 'Ω is the best case (target found first try), O is the worst' },
        { left: 'amortised append', right: 'list.append is O(1) per call — occasional resizes average out to constant' },
        { left: 'auxiliary space', right: 'Extra memory beyond the input: a counter is O(1), a copy is O(n)' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Count the loops, not the lines: two nested loops over the same n usually mean O(n²).',
        'Doubling n doubles O(n) work but quadruples O(n²) work.',
        'O(log n) barely grows: 8 items → 4 probes, 1,000 → 10, 1,000,000 → 20.',
        'Big-O is the worst case, Ω the best; Θ names the tight band between them.',
        'list.append is amortised O(1) — Python over-allocates so most appends touch a single slot.',
        'Auxiliary space is a second bill: swapping in place is O(1), building a copy is O(n).',
      ],
    },
  ],
};
