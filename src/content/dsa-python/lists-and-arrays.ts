import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'lists-and-arrays',
  title: 'Lists and Arrays',
  description:
    'Watch insert(2, 25) shove neighbors aside, slice a list apart, and see why b = a copies a reference instead of a list.',
  sections: [
    {
      kind: 'intro',
      title: 'The workhorse container',
      lead: 'The list is Python’s array: ordered, mutable, indexed from 0. Master its costs and half of DSA becomes bookkeeping.',
      points: [
        {
          heading: 'Indexing is O(1)',
          text: 'nums[3] jumps straight to slot 3 — the list stores its elements in one contiguous block with the length on the side.',
        },
        {
          heading: 'Inserting is O(n)',
          text: 'nums.insert(2, 25) shifts every element from index 2 rightward. On a 10,000-element list at the front, that is 10,000 moves.',
        },
        {
          heading: 'append is O(1) amortised',
          text: 'Python over-allocates spare slots, so appending usually touches one slot. insert(0, x) is the O(n) villain.',
        },
        {
          heading: 'Slices copy',
          text: 'nums[1:4] builds a NEW list of three elements — the stop index is excluded, so the length is stop − start.',
        },
        {
          heading: 'Assignment aliases',
          text: 'b = a copies the reference, not the list. Two names, one object — append through b and a sees it too. Use a.copy() to escape.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Insert in motion',
      caption: 'insert(2, 25) must shove 30 and 40 right first — then append lands free.',
      preset: 'array',
      initial: {
        note: 'nums = [10, 20, 30, 40] plus one spare slot. Target: 25 at index 2, between 20 and 30.',
        cells: [
          { value: '10', sub: '0' },
          { value: '20', sub: '1' },
          { value: '30', sub: '2' },
          { value: '40', sub: '3' },
          { value: '·', state: 'dim', sub: '4' },
        ],
        pointers: [{ index: 2, label: 'ins' }],
      },
      steps: [
        {
          note: 'insert(2, 25) opens a gap at index 2 — everything from there must move right.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '30', state: 'active', sub: '2' },
            { value: '40', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
          ],
        },
        {
          note: 'Shift backwards from the end: 40 moves first, into the spare slot at index 4.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '30', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '40', state: 'active', sub: '4' },
          ],
        },
        {
          note: '30 shifts right into index 3.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '30', state: 'active', sub: '3' },
            { value: '40', sub: '4' },
          ],
        },
        {
          note: 'The gap sits at index 2 — two shifts for two displaced elements.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '30', sub: '3' },
            { value: '40', sub: '4' },
          ],
        },
        {
          note: 'Write 25 into the gap.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '25', state: 'active', sub: '2' },
            { value: '30', sub: '3' },
            { value: '40', sub: '4' },
          ],
        },
        {
          note: 'insert(2, 25) cost 2 shifts + 1 write. At the FRONT of 10,000 elements, all 10,000 shift — that is O(n).',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '25', state: 'done', sub: '2' },
            { value: '30', state: 'done', sub: '3' },
            { value: '40', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'append(50) is the opposite story: 50 lands straight into the next free slot — nothing moves.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '25', sub: '2' },
            { value: '30', sub: '3' },
            { value: '40', sub: '4' },
            { value: '50', state: 'active', sub: '5' },
          ],
        },
        {
          note: 'Rule of thumb: append freely; insert(0, x) and del a[0] are the O(n) villains on big lists.',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '25', state: 'done', sub: '2' },
            { value: '30', state: 'done', sub: '3' },
            { value: '40', state: 'done', sub: '4' },
            { value: '50', state: 'done', sub: '5' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Traversal flow',
      caption: 'Every scan, sum and extrema hunt is this loop wearing a different hat.',
      nodes: [
        { id: 'start', label: 'i = 0', shape: 'round', x: 450, y: 40 },
        { id: 'cond', label: 'i < len(nums)?', shape: 'diamond', x: 450, y: 145 },
        { id: 'end', label: 'done', shape: 'round', x: 780, y: 145 },
        { id: 'read', label: 'item = nums[i]', shape: 'rect', x: 450, y: 250 },
        { id: 'work', label: 'process item', shape: 'rect', x: 450, y: 350 },
        { id: 'inc', label: 'i += 1', shape: 'rect', x: 450, y: 455 },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'end', label: 'no' },
        { from: 'cond', to: 'read', label: 'yes' },
        { from: 'read', to: 'work' },
        { from: 'work', to: 'inc' },
        { from: 'inc', to: 'cond' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A hand-rolled minimum scan, then the append / insert / slice / remove toolbox in one script.',
      programs: [
        {
          file: 'minmax.py',
          code: `scores = [34, 12, 8, 27, 15]
smallest = scores[0]
for s in scores:
    if s < smallest:
        smallest = s
print("min:", smallest)`,
          steps: [
            { line: 1, explain: 'Five scores, no order required.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }] },
            { line: 2, explain: 'smallest starts as the first element — 34.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '34' }] },
            { line: 3, explain: 'First candidate: s = 34.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '34' }, { name: 's', value: '34' }] },
            { line: 4, explain: '34 < 34 is False — no update.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '34' }, { name: 's', value: '34' }] },
            { line: 3, explain: 's = 12.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '34' }, { name: 's', value: '12' }] },
            { line: 4, explain: '12 < 34 is True — new champion.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '34' }, { name: 's', value: '12' }] },
            { line: 5, explain: 'smallest = 12.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '12' }, { name: 's', value: '12' }] },
            { line: 3, explain: 's = 8.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '12' }, { name: 's', value: '8' }] },
            { line: 4, explain: '8 < 12 is True.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '12' }, { name: 's', value: '8' }] },
            { line: 5, explain: 'smallest = 8 — the real minimum so far.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '8' }, { name: 's', value: '8' }] },
            { line: 3, explain: 's = 27 — the if says no, 27 < 8 is False.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '8' }, { name: 's', value: '27' }] },
            { line: 3, explain: 's = 15 — also rejected. The loop ends.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '8' }, { name: 's', value: '15' }] },
            { line: 6, explain: 'One pass, n comparisons, O(1) extra space. min() does the same job.', scope: 'module', vars: [{ name: 'scores', value: '[34, 12, 8, 27, 15]' }, { name: 'smallest', value: '8' }], out: 'min: 8' },
          ],
        },
        {
          file: 'ops.py',
          code: `queue = ["Ann", "Ben", "Cal"]
queue.append("Dee")
queue.insert(1, "Eli")
head = queue[:2]
tail = queue[-1]
queue.remove("Ben")
print(queue)
print(head, tail)`,
          steps: [
            { line: 1, explain: 'A three-name queue.', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Ben', 'Cal']" }] },
            { line: 2, explain: 'append puts Dee at the end — O(1), nothing shifts.', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Ben', 'Cal', 'Dee']" }] },
            { line: 3, explain: 'insert(1, Eli) shifts Ben, Cal, Dee right by one — O(n).', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Eli', 'Ben', 'Cal', 'Dee']" }] },
            { line: 4, explain: 'queue[:2] builds a NEW list: start at 0, stop before 2 — exclusive stop.', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Eli', 'Ben', 'Cal', 'Dee']" }, { name: 'head', value: "['Ann', 'Eli']" }] },
            { line: 5, explain: 'Negative index −1 means the last element — Dee.', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Eli', 'Ben', 'Cal', 'Dee']" }, { name: 'head', value: "['Ann', 'Eli']" }, { name: 'tail', value: "'Dee'" }] },
            { line: 6, explain: 'remove(Ben) finds the first match and closes the gap — the tail shifts left.', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Eli', 'Cal', 'Dee']" }, { name: 'head', value: "['Ann', 'Eli']" }, { name: 'tail', value: "'Dee'" }] },
            { line: 7, explain: 'Lists print with brackets and commas.', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Eli', 'Cal', 'Dee']" }, { name: 'head', value: "['Ann', 'Eli']" }, { name: 'tail', value: "'Dee'" }], out: "['Ann', 'Eli', 'Cal', 'Dee']" },
            { line: 8, explain: 'head was a copy — it never felt the remove. tail is just the string Dee.', scope: 'module', vars: [{ name: 'queue', value: "['Ann', 'Eli', 'Cal', 'Dee']" }, { name: 'head', value: "['Ann', 'Eli']" }, { name: 'tail', value: "'Dee'" }], out: "['Ann', 'Eli'] Dee" },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Slicing rules',
      caption: 'nums[1:4] — the start is in, the stop is a wall. Negative indexes count from the end.',
      preset: 'array',
      initial: {
        note: 'nums = [10, 20, 30, 40, 50, 60]. A slice asks for a run of cells — we want nums[1:4].',
        cells: [
          { value: '10', sub: '0' },
          { value: '20', sub: '1' },
          { value: '30', sub: '2' },
          { value: '40', sub: '3' },
          { value: '50', sub: '4' },
          { value: '60', sub: '5' },
        ],
      },
      steps: [
        {
          note: 'start = 1 — index 1 is INCLUDED.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', state: 'active', sub: '1' },
            { value: '30', sub: '2' },
            { value: '40', sub: '3' },
            { value: '50', sub: '4' },
            { value: '60', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'start' }],
        },
        {
          note: 'stop = 4 — index 4 is EXCLUDED. The stop index is a wall, not a cell.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', state: 'active', sub: '1' },
            { value: '30', sub: '2' },
            { value: '40', sub: '3' },
            { value: '50', state: 'dim', sub: '4' },
            { value: '60', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'start' },
            { index: 4, label: 'stop' },
          ],
        },
        {
          note: 'The slice walks indexes 1, 2, 3 and stops before 4.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', state: 'active', sub: '1' },
            { value: '30', state: 'active', sub: '2' },
            { value: '40', state: 'active', sub: '3' },
            { value: '50', state: 'dim', sub: '4' },
            { value: '60', sub: '5' },
          ],
        },
        {
          note: 'Result: [20, 30, 40] — length is stop − start = 3. Slices always build a new list.',
          cells: [
            { value: '10', state: 'dim', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '30', state: 'done', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '50', state: 'dim', sub: '4' },
            { value: '60', sub: '5' },
          ],
          output: ['nums[1:4] → [20, 30, 40]'],
        },
        {
          note: 'Negative indexes count from the end: nums[-2] is 50.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '30', sub: '2' },
            { value: '40', sub: '3' },
            { value: '50', state: 'active', sub: '4' },
            { value: '60', sub: '5' },
          ],
          pointers: [{ index: 4, label: '-2' }],
        },
        {
          note: 'nums[-2:] grabs the last two cells — 50, 60. Handy for tails.',
          cells: [
            { value: '10', sub: '0' },
            { value: '20', sub: '1' },
            { value: '30', sub: '2' },
            { value: '40', sub: '3' },
            { value: '50', state: 'done', sub: '4' },
            { value: '60', state: 'done', sub: '5' },
          ],
          output: ['nums[1:4] → [20, 30, 40]', 'nums[-2:] → [50, 60]'],
        },
        {
          note: 'nums[:] with no bounds copies the WHOLE list — the one-line escape from aliasing.',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '30', state: 'done', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '50', state: 'done', sub: '4' },
            { value: '60', state: 'done', sub: '5' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two names, one list — aliasing in three lines.',
      file: 'predict.py',
      hint: 'b = a copies the reference, not the list. Appending through b is visible through a — and a is b is True.',
      code: `a = [1, 2, 3]
b = a
b.append(4)
print(a)
print(a is b)`,
      output: ['[1, 2, 3, 4]', 'True'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'append(x)', right: 'Add at the end — amortised O(1), no shifting' },
        { left: 'insert(0, x)', right: 'Shove every element right first — O(n) on the front' },
        { left: 'nums[1:4]', right: 'Indexes 1, 2, 3 — the stop index 4 is excluded' },
        { left: 'b = a', right: 'Copies the reference: two names, one list object' },
        { left: 'a.copy()', right: 'A real second list — changes no longer leak across' },
        { left: 'len(a)', right: 'O(1) — the list stores its own length' },
        { left: 'queue[-1]', right: 'Last element; negative indexes count from the end' },
        { left: 'del a[2]', right: 'Remove and close the gap — elements shift left, O(n)' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Indexing is O(1); inserting or deleting in the middle is O(n) because neighbours shift.',
        'append is amortised O(1) — Python over-allocates spare slots at the end.',
        'The slice stop is exclusive: nums[1:4] has length 3, not 4.',
        'b = a aliases; use a.copy() or a[:] when you need an independent list.',
        'for item in nums walks values; range(len(nums)) walks indexes — prefer the first unless you need i.',
        'min(), max() and sum() replace hand-rolled scans when a plain pass is enough.',
      ],
    },
  ],
};
