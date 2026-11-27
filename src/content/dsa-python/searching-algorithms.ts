import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'searching-algorithms',
  title: 'Searching Algorithms',
  description:
    'Hunt for 60 in a sorted list as low, mid and high corner it in four probes — then watch linear search crawl.',
  sections: [
    {
      kind: 'intro',
      title: 'Why search fast',
      lead: 'Finding one value inside a million is the most common job in computing — the trick is to stop looking at values you can already rule out.',
      points: [
        {
          heading: 'Two contestants',
          text: 'Linear search checks every element one by one. Binary search needs sorted data — but pays off massively.',
        },
        {
          heading: 'The sorted shortcut',
          text: 'If a[mid] is smaller than the target, everything left of mid is smaller too. Half the list dies in one look.',
        },
        {
          heading: 'Halving power',
          text: '1,024 elements take at most 10 comparisons; 1,000,000 take about 20. Each comparison halves the window.',
        },
        {
          heading: 'Where you meet it',
          text: 'Dictionary pages, git bisect, database indexes and autocomplete all ride on binary search or its cousins.',
        },
        {
          heading: 'Python extras',
          text: 'x in lst is a linear scan. The bisect module gives you a tuned, C-implemented binary search for sorted lists.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Binary in motion',
      caption: 'Ten sorted scores, one target. Watch low, mid and high squeeze it to a single cell.',
      preset: 'array',
      initial: {
        note: 'A sorted list of 10 scores — we are hunting for 60. The window starts as the whole list: low = 0, high = 9.',
        cells: [
          { value: '9', sub: '0' },
          { value: '16', sub: '1' },
          { value: '23', sub: '2' },
          { value: '34', sub: '3' },
          { value: '41', sub: '4' },
          { value: '52', sub: '5' },
          { value: '60', sub: '6' },
          { value: '71', sub: '7' },
          { value: '88', sub: '8' },
          { value: '94', sub: '9' },
        ],
        pointers: [
          { index: 0, label: 'low' },
          { index: 9, label: 'high' },
        ],
      },
      steps: [
        {
          note: 'mid = (0 + 9) // 2 = 4. a[4] is 41 — 41 < 60, so the target must be to the RIGHT of mid.',
          cells: [
            { value: '9', sub: '0' },
            { value: '16', sub: '1' },
            { value: '23', sub: '2' },
            { value: '34', sub: '3' },
            { value: '41', state: 'compare', sub: '4' },
            { value: '52', sub: '5' },
            { value: '60', sub: '6' },
            { value: '71', sub: '7' },
            { value: '88', sub: '8' },
            { value: '94', sub: '9' },
          ],
          pointers: [
            { index: 0, label: 'low' },
            { index: 4, label: 'mid' },
            { index: 9, label: 'high' },
          ],
        },
        {
          note: 'Everything up to index 4 is ruled out. New window: low = 5, high = 9 — five candidates left.',
          cells: [
            { value: '9', state: 'dim', sub: '0' },
            { value: '16', state: 'dim', sub: '1' },
            { value: '23', state: 'dim', sub: '2' },
            { value: '34', state: 'dim', sub: '3' },
            { value: '41', state: 'dim', sub: '4' },
            { value: '52', sub: '5' },
            { value: '60', sub: '6' },
            { value: '71', sub: '7' },
            { value: '88', sub: '8' },
            { value: '94', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 9, label: 'high' },
          ],
        },
        {
          note: 'mid = (5 + 9) // 2 = 7. a[7] is 71 — 71 > 60, so the target must be to the LEFT of mid.',
          cells: [
            { value: '9', state: 'dim', sub: '0' },
            { value: '16', state: 'dim', sub: '1' },
            { value: '23', state: 'dim', sub: '2' },
            { value: '34', state: 'dim', sub: '3' },
            { value: '41', state: 'dim', sub: '4' },
            { value: '52', sub: '5' },
            { value: '60', sub: '6' },
            { value: '71', state: 'compare', sub: '7' },
            { value: '88', sub: '8' },
            { value: '94', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 7, label: 'mid' },
            { index: 9, label: 'high' },
          ],
        },
        {
          note: 'Indexes 7..9 are ruled out. The window shrinks to low = 5, high = 6 — just two candidates.',
          cells: [
            { value: '9', state: 'dim', sub: '0' },
            { value: '16', state: 'dim', sub: '1' },
            { value: '23', state: 'dim', sub: '2' },
            { value: '34', state: 'dim', sub: '3' },
            { value: '41', state: 'dim', sub: '4' },
            { value: '52', sub: '5' },
            { value: '60', sub: '6' },
            { value: '71', state: 'dim', sub: '7' },
            { value: '88', state: 'dim', sub: '8' },
            { value: '94', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'mid = (5 + 6) // 2 = 5. a[5] is 52 — still under 60, so the window jumps right of mid.',
          cells: [
            { value: '9', state: 'dim', sub: '0' },
            { value: '16', state: 'dim', sub: '1' },
            { value: '23', state: 'dim', sub: '2' },
            { value: '34', state: 'dim', sub: '3' },
            { value: '41', state: 'dim', sub: '4' },
            { value: '52', state: 'compare', sub: '5' },
            { value: '60', sub: '6' },
            { value: '71', state: 'dim', sub: '7' },
            { value: '88', state: 'dim', sub: '8' },
            { value: '94', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 5, label: 'mid' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'low = 6, high = 6 — the window is exactly one cell wide.',
          cells: [
            { value: '9', state: 'dim', sub: '0' },
            { value: '16', state: 'dim', sub: '1' },
            { value: '23', state: 'dim', sub: '2' },
            { value: '34', state: 'dim', sub: '3' },
            { value: '41', state: 'dim', sub: '4' },
            { value: '52', state: 'dim', sub: '5' },
            { value: '60', sub: '6' },
            { value: '71', state: 'dim', sub: '7' },
            { value: '88', state: 'dim', sub: '8' },
            { value: '94', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 6, label: 'low' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'mid = (6 + 6) // 2 = 6. a[6] is 60 — exact match with the target!',
          cells: [
            { value: '9', state: 'dim', sub: '0' },
            { value: '16', state: 'dim', sub: '1' },
            { value: '23', state: 'dim', sub: '2' },
            { value: '34', state: 'dim', sub: '3' },
            { value: '41', state: 'dim', sub: '4' },
            { value: '52', state: 'dim', sub: '5' },
            { value: '60', state: 'compare', sub: '6' },
            { value: '71', state: 'dim', sub: '7' },
            { value: '88', state: 'dim', sub: '8' },
            { value: '94', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 6, label: 'low' },
            { index: 6, label: 'mid' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'Found 60 at index 6 — four comparisons instead of seven linear steps. That is O(log n) earning its keep.',
          cells: [
            { value: '9', state: 'dim', sub: '0' },
            { value: '16', state: 'dim', sub: '1' },
            { value: '23', state: 'dim', sub: '2' },
            { value: '34', state: 'dim', sub: '3' },
            { value: '41', state: 'dim', sub: '4' },
            { value: '52', state: 'dim', sub: '5' },
            { value: '60', state: 'done', sub: '6' },
            { value: '71', state: 'dim', sub: '7' },
            { value: '88', state: 'dim', sub: '8' },
            { value: '94', state: 'dim', sub: '9' },
          ],
          pointers: [{ index: 6, label: 'found', tone: 'good' }],
          output: ['index: 6'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The flow',
      caption: 'One loop, one compare, one halve — the whole algorithm fits in a handful of boxes.',
      nodes: [
        { id: 'start', label: 'low = 0, high = len(a)-1', shape: 'round', x: 450, y: 40 },
        { id: 'cond', label: 'low <= high?', shape: 'diamond', x: 450, y: 140 },
        { id: 'miss', label: 'return -1', shape: 'rect', x: 770, y: 140 },
        { id: 'mid', label: 'mid = (low + high) // 2', shape: 'rect', x: 450, y: 240 },
        { id: 'eq', label: 'a[mid] == target?', shape: 'diamond', x: 450, y: 340 },
        { id: 'found', label: 'return mid', shape: 'rect', x: 770, y: 340 },
        { id: 'side', label: 'a[mid] < target?', shape: 'diamond', x: 450, y: 445 },
        { id: 'right', label: 'low = mid + 1', shape: 'rect', x: 750, y: 445 },
        { id: 'left', label: 'high = mid - 1', shape: 'rect', x: 150, y: 445 },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'miss', label: 'no' },
        { from: 'cond', to: 'mid', label: 'yes' },
        { from: 'mid', to: 'eq' },
        { from: 'eq', to: 'found', label: 'yes' },
        { from: 'eq', to: 'side', label: 'no' },
        { from: 'side', to: 'right', label: 'yes' },
        { from: 'side', to: 'left', label: 'no' },
        { from: 'right', to: 'cond' },
        { from: 'left', to: 'cond' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The same hunt in real Python — binary search first, then the linear scan for comparison.',
      programs: [
        {
          file: 'binary_search.py',
          code: `def binary_search(a, target):
    low = 0
    high = len(a) - 1
    while low <= high:
        mid = (low + high) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

nums = [9, 16, 23, 34, 41, 52, 60, 71, 88, 94]
print("index:", binary_search(nums, 60))`,
          steps: [
            { line: 1, explain: 'def stores the body — nothing runs until the call.', scope: 'module', vars: [{ name: 'binary_search', value: '<function>' }] },
            { line: 15, explain: 'The call opens a binary_search frame: a = the list, target = 60.', scope: 'binary_search', vars: [{ name: 'a', value: '[9, 16, 23, 34, 41, 52, 60, 71, 88, 94]' }, { name: 'target', value: '60' }] },
            { line: 2, explain: 'low = 0 — the left wall of the window.', scope: 'binary_search', vars: [{ name: 'a', value: '[9, 16, 23, 34, 41, 52, 60, 71, 88, 94]' }, { name: 'target', value: '60' }, { name: 'low', value: '0' }] },
            { line: 3, explain: 'high = 10 - 1 = 9 — the right wall.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '0' }, { name: 'high', value: '9' }] },
            { line: 4, explain: '0 <= 9 is True — the window is alive, enter the loop.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '0' }, { name: 'high', value: '9' }] },
            { line: 5, explain: 'mid = (0 + 9) // 2 = 4. The // floors, so no 4.5.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '0' }, { name: 'high', value: '9' }, { name: 'mid', value: '4' }] },
            { line: 6, explain: 'a[4] is 41 — not 60, keep hunting.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '0' }, { name: 'high', value: '9' }, { name: 'mid', value: '4' }] },
            { line: 9, explain: '41 < 60, so the target lives right of mid: low = 5.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '5' }, { name: 'high', value: '9' }, { name: 'mid', value: '4' }] },
            { line: 5, explain: 'The loop check held (5 <= 9). mid = (5 + 9) // 2 = 7.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '5' }, { name: 'high', value: '9' }, { name: 'mid', value: '7' }] },
            { line: 11, explain: 'a[7] is 71 — bigger than 60, so the else runs: high = 6.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '5' }, { name: 'high', value: '6' }, { name: 'mid', value: '7' }] },
            { line: 5, explain: '5 <= 6 held. mid = (5 + 6) // 2 = 5.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '5' }, { name: 'high', value: '6' }, { name: 'mid', value: '5' }] },
            { line: 9, explain: 'a[5] is 52 — still under 60: low = 6.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '6' }, { name: 'high', value: '6' }, { name: 'mid', value: '5' }] },
            { line: 5, explain: '6 <= 6 held. mid = (6 + 6) // 2 = 6.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '6' }, { name: 'high', value: '6' }, { name: 'mid', value: '6' }] },
            { line: 6, explain: 'a[6] is 60 — match!', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'low', value: '6' }, { name: 'high', value: '6' }, { name: 'mid', value: '6' }] },
            { line: 7, explain: 'return mid hands 6 back and pops the frame.', scope: 'binary_search', vars: [{ name: 'target', value: '60' }, { name: 'mid', value: '6' }] },
            { line: 15, explain: 'Back in the module: print shows the index. Four comparisons — a linear scan would need seven.', scope: 'module', vars: [{ name: 'nums', value: '[9, 16, 23, 34, 41, 52, 60, 71, 88, 94]' }], out: 'index: 6' },
          ],
        },
        {
          file: 'linear_search.py',
          code: `def linear_search(a, target):
    for i in range(len(a)):
        if a[i] == target:
            return i
    return -1

nums = [41, 9, 88, 60, 16, 71]
print("index:", linear_search(nums, 60))`,
          steps: [
            { line: 1, explain: 'The linear version — no sorted precondition at all.', scope: 'module', vars: [{ name: 'linear_search', value: '<function>' }] },
            { line: 8, explain: 'The call opens a linear_search frame.', scope: 'linear_search', vars: [{ name: 'a', value: '[41, 9, 88, 60, 16, 71]' }, { name: 'target', value: '60' }] },
            { line: 2, explain: 'i = 0 — start at the left edge.', scope: 'linear_search', vars: [{ name: 'a', value: '[41, 9, 88, 60, 16, 71]' }, { name: 'target', value: '60' }, { name: 'i', value: '0' }] },
            { line: 3, explain: 'a[0] is 41 — not 60.', scope: 'linear_search', vars: [{ name: 'target', value: '60' }, { name: 'i', value: '0' }] },
            { line: 2, explain: 'i = 1.', scope: 'linear_search', vars: [{ name: 'target', value: '60' }, { name: 'i', value: '1' }] },
            { line: 3, explain: 'a[1] is 9 — no match.', scope: 'linear_search', vars: [{ name: 'target', value: '60' }, { name: 'i', value: '1' }] },
            { line: 2, explain: 'i = 2.', scope: 'linear_search', vars: [{ name: 'target', value: '60' }, { name: 'i', value: '2' }] },
            { line: 3, explain: 'a[2] is 88 — no match.', scope: 'linear_search', vars: [{ name: 'target', value: '60' }, { name: 'i', value: '2' }] },
            { line: 2, explain: 'i = 3.', scope: 'linear_search', vars: [{ name: 'target', value: '60' }, { name: 'i', value: '3' }] },
            { line: 3, explain: 'a[3] is 60 — found it!', scope: 'linear_search', vars: [{ name: 'target', value: '60' }, { name: 'i', value: '3' }] },
            { line: 4, explain: 'return i — four checks versus binary search’s four on a ten-element list, but no sorting requirement.', scope: 'linear_search', vars: [{ name: 'i', value: '3' }] },
            { line: 8, explain: 'Back in the module: print shows the index.', scope: 'module', vars: [{ name: 'nums', value: '[41, 9, 88, 60, 16, 71]' }], out: 'index: 3' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Linear in motion',
      caption: 'Same target, no sorted order — linear search must peek into every box until it stumbles on 60.',
      preset: 'array',
      initial: {
        note: 'An unsorted list — binary search is off the table. Linear search starts at index 0 and walks right.',
        cells: [
          { value: '41', sub: '0' },
          { value: '9', sub: '1' },
          { value: '88', sub: '2' },
          { value: '60', sub: '3' },
          { value: '16', sub: '4' },
          { value: '71', sub: '5' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'a[0] is 41 — not 60. One element eliminated the slow way.',
          cells: [
            { value: '41', state: 'dim', sub: '0' },
            { value: '9', sub: '1' },
            { value: '88', sub: '2' },
            { value: '60', sub: '3' },
            { value: '16', sub: '4' },
            { value: '71', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'a[1] is 9 — still no match.',
          cells: [
            { value: '41', state: 'dim', sub: '0' },
            { value: '9', state: 'dim', sub: '1' },
            { value: '88', sub: '2' },
            { value: '60', sub: '3' },
            { value: '16', sub: '4' },
            { value: '71', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'a[2] is 88 — no match.',
          cells: [
            { value: '41', state: 'dim', sub: '0' },
            { value: '9', state: 'dim', sub: '1' },
            { value: '88', state: 'dim', sub: '2' },
            { value: '60', sub: '3' },
            { value: '16', sub: '4' },
            { value: '71', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'a[3] is 60 — match! Four checks here; the sorted version spent four probes too, but on ten elements with the option to halve further.',
          cells: [
            { value: '41', state: 'dim', sub: '0' },
            { value: '9', state: 'dim', sub: '1' },
            { value: '88', state: 'dim', sub: '2' },
            { value: '60', state: 'done', sub: '3' },
            { value: '16', sub: '4' },
            { value: '71', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'found', tone: 'good' }],
          output: ['index: 3'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Trace low, mid and high by hand — // floors, and every probe counts.',
      file: 'predict.py',
      hint: 'Probe 1: (0 + 6) // 2 = 3, a[3] is 11 — under 17, so low jumps to 4. Probe 2: (4 + 6) // 2 = 5 — a[5] is 17, bingo.',
      code: `a = [2, 5, 8, 11, 14, 17, 20]
target = 17
low, high = 0, len(a) - 1
probes = 0
while low <= high:
    mid = (low + high) // 2
    probes += 1
    if a[mid] == target:
        break
    if a[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
print(probes, mid)`,
      output: ['2 5'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'sorted input', right: 'Binary search’s one non-negotiable precondition' },
        { left: '(low + high) // 2', right: 'Middle index — // floors, so (0 + 9) // 2 is 4' },
        { left: 'O(log n)', right: 'A million items in about 20 comparisons' },
        { left: 'O(n)', right: 'Linear search’s bill — every element in the worst case' },
        { left: 'low > high', right: 'Window empty: the target is not here, return -1' },
        { left: 'bisect', right: 'Python’s built-in binary search for sorted lists, tuned in C' },
        { left: 'return mid', right: 'The index where the target was cornered' },
        { left: 'unsorted list', right: 'Linear search only — order is what licenses the halving' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Binary search trades one requirement — sorted order — for O(log n) speed.',
        'Every comparison halves the window: 10 items in 4 probes, a million in about 20.',
        '// floors the division: (0 + 9) // 2 is 4, never 4.5.',
        'low > high means the window is empty — return -1.',
        'Linear search works anywhere but pays O(n); fine for small or unsorted data.',
        'bisect.bisect_left finds insertion points in sorted lists — binary search without writing the loop.',
      ],
    },
  ],
};
