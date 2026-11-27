import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'sorting-algorithms-basics',
  title: 'Sorting Algorithms – Basics',
  description:
    'Bars bubble, select and insert their way into order — every compare and swap of the three basic sorts, live on screen.',
  sections: [
    {
      kind: 'intro',
      title: 'Three first sorts',
      lead: 'Bubble, selection and insertion are the O(n²) classics — simple enough to trace on paper and honest enough to show what sorting really costs.',
      points: [
        {
          heading: 'Bubble',
          text: 'Compare neighbours, swap if out of order. Each pass locks the biggest remaining value into place at the end.',
        },
        {
          heading: 'Selection',
          text: 'Scan for the smallest value, swap it to the front. Always exactly n − 1 swaps, no matter the input.',
        },
        {
          heading: 'Insertion',
          text: 'Grow a sorted zone on the left, shift each new value into its slot. Nearly-sorted input makes it fly.',
        },
        {
          heading: 'Best vs worst',
          text: 'Insertion on sorted input: zero shifts, O(n). All three on a reversed list: O(n²) — n(n−1)/2 comparisons.',
        },
        {
          heading: 'The exit flag',
          text: 'A bubble pass with zero swaps proves the list is sorted — the early-exit trick turns 5 passes into 4.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Bubble in motion',
      caption: '[6, 3, 8, 2, 5] — watch the biggest value bubble to the end, pass by pass.',
      preset: 'bars',
      initial: {
        note: 'nums = [6, 3, 8, 2, 5]. Bubble sort pushes the largest value to the end, one pass at a time.',
        cells: [
          { value: '6', sub: '0' },
          { value: '3', sub: '1' },
          { value: '8', sub: '2' },
          { value: '2', sub: '3' },
          { value: '5', sub: '4' },
        ],
      },
      steps: [
        {
          note: 'Pass 1, j = 0: compare 6 and 3 — out of order.',
          cells: [
            { value: '6', state: 'compare', sub: '0' },
            { value: '3', state: 'compare', sub: '1' },
            { value: '8', sub: '2' },
            { value: '2', sub: '3' },
            { value: '5', sub: '4' },
          ],
        },
        {
          note: '6 > 3 → swap. 6 keeps bubbling right.',
          cells: [
            { value: '3', sub: '0' },
            { value: '6', state: 'active', sub: '1' },
            { value: '8', sub: '2' },
            { value: '2', sub: '3' },
            { value: '5', sub: '4' },
          ],
        },
        {
          note: 'j = 1: 6 < 8 — already ordered, no swap.',
          cells: [
            { value: '6', state: 'compare', sub: '1' },
            { value: '8', state: 'compare', sub: '2' },
            { value: '3', sub: '0' },
            { value: '2', sub: '3' },
            { value: '5', sub: '4' },
          ],
        },
        {
          note: 'j = 2: 8 > 2 → swap. The 8 moves on.',
          cells: [
            { value: '3', sub: '0' },
            { value: '6', sub: '1' },
            { value: '2', sub: '2' },
            { value: '8', state: 'active', sub: '3' },
            { value: '5', sub: '4' },
          ],
        },
        {
          note: 'j = 3: 8 > 5 → swap. Pass 1 ends — 8 is locked at index 4.',
          cells: [
            { value: '3', sub: '0' },
            { value: '6', sub: '1' },
            { value: '2', sub: '2' },
            { value: '5', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'Pass 2, j = 0: 3 < 6 — ordered, move on.',
          cells: [
            { value: '3', state: 'compare', sub: '0' },
            { value: '6', state: 'compare', sub: '1' },
            { value: '2', sub: '2' },
            { value: '5', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'j = 1: 6 > 2 → swap.',
          cells: [
            { value: '3', sub: '0' },
            { value: '2', sub: '1' },
            { value: '6', state: 'active', sub: '2' },
            { value: '5', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'j = 2: 6 > 5 → swap. 6 is home — the sorted tail grows to two.',
          cells: [
            { value: '3', sub: '0' },
            { value: '2', sub: '1' },
            { value: '5', sub: '2' },
            { value: '6', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'Pass 3, j = 0: 3 > 2 → swap. Nearly there.',
          cells: [
            { value: '2', sub: '0' },
            { value: '3', state: 'active', sub: '1' },
            { value: '5', state: 'done', sub: '2' },
            { value: '6', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'j = 1: 3 < 5 — ordered. After pass 3 the list reads [2, 3, 5, 6, 8].',
          cells: [
            { value: '2', sub: '0' },
            { value: '3', state: 'compare', sub: '1' },
            { value: '5', state: 'compare', sub: '2' },
            { value: '6', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'Pass 4: one clean compare, zero swaps — the swapped flag stays False.',
          cells: [
            { value: '2', state: 'compare', sub: '0' },
            { value: '3', state: 'compare', sub: '1' },
            { value: '5', state: 'done', sub: '2' },
            { value: '6', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
        {
          note: 'Early exit. Sorted in 4 passes: 10 comparisons, 6 swaps — the O(n²) signature on 5 items.',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '3', state: 'done', sub: '1' },
            { value: '5', state: 'done', sub: '2' },
            { value: '6', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Bubble control flow',
      caption: 'Two nested loops and one flag — the early exit lives in the swapped check.',
      nodes: [
        { id: 'start', label: 'new pass: swapped = False', shape: 'round', x: 450, y: 40 },
        { id: 'more', label: 'j < n-1-i?', shape: 'diamond', x: 450, y: 145 },
        { id: 'fin', label: 'sorted — stop early', shape: 'round', x: 780, y: 145 },
        { id: 'cmp', label: 'nums[j] > nums[j+1]?', shape: 'diamond', x: 450, y: 255 },
        { id: 'swap', label: 'swap the pair; swapped = True', shape: 'rect', x: 770, y: 255 },
        { id: 'adv', label: 'j += 1', shape: 'rect', x: 130, y: 255 },
        { id: 'chk', label: 'swapped?', shape: 'diamond', x: 450, y: 370 },
        { id: 'inc', label: 'i += 1', shape: 'rect', x: 130, y: 370 },
      ],
      edges: [
        { from: 'start', to: 'more' },
        { from: 'more', to: 'cmp', label: 'yes' },
        { from: 'cmp', to: 'swap', label: 'yes' },
        { from: 'swap', to: 'adv' },
        { from: 'cmp', to: 'adv', label: 'no' },
        { from: 'adv', to: 'more' },
        { from: 'more', to: 'chk', label: 'no' },
        { from: 'chk', to: 'inc', label: 'yes' },
        { from: 'chk', to: 'fin', label: 'no' },
        { from: 'inc', to: 'start' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Full bubble sort with the early-exit flag, then selection sort’s four guaranteed swaps.',
      programs: [
        {
          file: 'bubble_sort.py',
          code: `nums = [6, 3, 8, 2, 5]
n = len(nums)
for i in range(n - 1):
    swapped = False
    for j in range(n - 1 - i):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
            swapped = True
    if not swapped:
        break
print(nums)`,
          steps: [
            { line: 1, explain: 'The unsorted starter list.', scope: 'module', vars: [{ name: 'nums', value: '[6, 3, 8, 2, 5]' }] },
            { line: 3, explain: 'n = 5, so pass counter i runs 0..3.', scope: 'module', vars: [{ name: 'nums', value: '[6, 3, 8, 2, 5]' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }] },
            { line: 4, explain: 'swapped = False — set fresh at the top of every pass.', scope: 'module', vars: [{ name: 'nums', value: '[6, 3, 8, 2, 5]' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'swapped', value: 'False' }] },
            { line: 6, explain: 'j = 0: 6 > 3 → out of order.', scope: 'module', vars: [{ name: 'nums', value: '[6, 3, 8, 2, 5]' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }, { name: 'swapped', value: 'False' }] },
            { line: 7, explain: 'The tuple swap trades the pair: [3, 6, 8, 2, 5] — no temp variable needed.', scope: 'module', vars: [{ name: 'nums', value: '[3, 6, 8, 2, 5]' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }] },
            { line: 8, explain: 'swapped = True.', scope: 'module', vars: [{ name: 'nums', value: '[3, 6, 8, 2, 5]' }, { name: 'i', value: '0' }, { name: 'swapped', value: 'True' }] },
            { line: 7, explain: 'j = 2 and j = 3 compress here: 8 > 2 and 8 > 5 both swap → [3, 6, 2, 5, 8].', scope: 'module', vars: [{ name: 'nums', value: '[3, 6, 2, 5, 8]' }, { name: 'i', value: '0' }, { name: 'swapped', value: 'True' }] },
            { line: 9, explain: 'swapped is True — no break; pass 2 begins with i = 1.', scope: 'module', vars: [{ name: 'nums', value: '[3, 6, 2, 5, 8]' }, { name: 'i', value: '1' }, { name: 'swapped', value: 'True' }] },
            { line: 7, explain: 'Pass 2: 6 > 2 swaps → [3, 2, 6, 5, 8].', scope: 'module', vars: [{ name: 'nums', value: '[3, 2, 6, 5, 8]' }, { name: 'i', value: '1' }, { name: 'j', value: '1' }] },
            { line: 7, explain: 'Then 6 > 5 swaps → [3, 2, 5, 6, 8] — 6 locked at index 3.', scope: 'module', vars: [{ name: 'nums', value: '[3, 2, 5, 6, 8]' }, { name: 'i', value: '1' }, { name: 'j', value: '2' }] },
            { line: 7, explain: 'Pass 3: 3 > 2 swaps → [2, 3, 5, 6, 8]. Every value is in place.', scope: 'module', vars: [{ name: 'nums', value: '[2, 3, 5, 6, 8]' }, { name: 'i', value: '2' }, { name: 'j', value: '0' }] },
            { line: 9, explain: 'Pass 4 makes no swaps — not swapped is True.', scope: 'module', vars: [{ name: 'nums', value: '[2, 3, 5, 6, 8]' }, { name: 'i', value: '3' }, { name: 'swapped', value: 'False' }] },
            { line: 10, explain: 'break — one clean pass proves the list is sorted.', scope: 'module', vars: [{ name: 'nums', value: '[2, 3, 5, 6, 8]' }, { name: 'i', value: '3' }] },
            { line: 11, explain: '10 comparisons, 6 swaps. Worst case on a reversed list: n(n-1)/2 = 10 compares too.', scope: 'module', vars: [{ name: 'nums', value: '[2, 3, 5, 6, 8]' }], out: '[2, 3, 5, 6, 8]' },
          ],
        },
        {
          file: 'selection_sort.py',
          code: `nums = [29, 10, 14, 37, 21]
for i in range(4):
    m = i
    for j in range(i + 1, 5):
        if nums[j] < nums[m]:
            m = j
    nums[i], nums[m] = nums[m], nums[i]
print(nums)`,
          steps: [
            { line: 1, explain: 'Five prices to sort ascending.', scope: 'module', vars: [{ name: 'nums', value: '[29, 10, 14, 37, 21]' }] },
            { line: 2, explain: 'i = 0, m = 0 — assume the first slot holds the minimum.', scope: 'module', vars: [{ name: 'nums', value: '[29, 10, 14, 37, 21]' }, { name: 'i', value: '0' }, { name: 'm', value: '0' }] },
            { line: 5, explain: 'j = 1: 10 < 29 → m = 1. j = 2..4 find nothing smaller (14, 37, 21 all beat 10? no — 14 > 10, 37 > 10, 21 > 10).', scope: 'module', vars: [{ name: 'nums', value: '[29, 10, 14, 37, 21]' }, { name: 'i', value: '0' }, { name: 'm', value: '1' }] },
            { line: 7, explain: 'Swap slot 0 with slot 1: [10, 29, 14, 37, 21]. One swap locks the minimum.', scope: 'module', vars: [{ name: 'nums', value: '[10, 29, 14, 37, 21]' }, { name: 'i', value: '0' }, { name: 'm', value: '1' }] },
            { line: 3, explain: 'i = 1, m = 1 — 29 is the current candidate.', scope: 'module', vars: [{ name: 'nums', value: '[10, 29, 14, 37, 21]' }, { name: 'i', value: '1' }, { name: 'm', value: '1' }] },
            { line: 5, explain: 'j = 2: 14 < 29 → m = 2. j = 3, j = 4: 37 and 21 are not smaller than 14.', scope: 'module', vars: [{ name: 'nums', value: '[10, 29, 14, 37, 21]' }, { name: 'i', value: '1' }, { name: 'm', value: '2' }] },
            { line: 7, explain: 'Swap → [10, 14, 29, 37, 21].', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 29, 37, 21]' }, { name: 'i', value: '1' }, { name: 'm', value: '2' }] },
            { line: 3, explain: 'i = 2, m = 2 — candidate 29.', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 29, 37, 21]' }, { name: 'i', value: '2' }, { name: 'm', value: '2' }] },
            { line: 5, explain: 'j = 3: 37 is not smaller. j = 4: 21 < 29 → m = 4.', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 29, 37, 21]' }, { name: 'i', value: '2' }, { name: 'm', value: '4' }] },
            { line: 7, explain: 'Swap → [10, 14, 21, 37, 29].', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 21, 37, 29]' }, { name: 'i', value: '2' }, { name: 'm', value: '4' }] },
            { line: 3, explain: 'i = 3, m = 3 — candidate 37.', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 21, 37, 29]' }, { name: 'i', value: '3' }, { name: 'm', value: '3' }] },
            { line: 5, explain: 'j = 4: 29 < 37 → m = 4.', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 21, 37, 29]' }, { name: 'i', value: '3' }, { name: 'm', value: '4' }] },
            { line: 7, explain: 'Final swap → [10, 14, 21, 29, 37]. The last slot needed no pass.', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 21, 29, 37]' }, { name: 'i', value: '3' }, { name: 'm', value: '4' }] },
            { line: 8, explain: 'Exactly 4 swaps for 5 elements — always n − 1, but 10 comparisons regardless of order.', scope: 'module', vars: [{ name: 'nums', value: '[10, 14, 21, 29, 37]' }], out: '[10, 14, 21, 29, 37]' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Insertion in motion',
      caption: '[12, 4, 9, 15, 6] — grow the sorted zone from the left, shifting newcomers into place.',
      preset: 'bars',
      initial: {
        note: 'Insertion sort grows a sorted zone from the left. A single bar — 12 — is trivially sorted.',
        cells: [
          { value: '12', state: 'done', sub: '0' },
          { value: '4', sub: '1' },
          { value: '9', sub: '2' },
          { value: '15', sub: '3' },
          { value: '6', sub: '4' },
        ],
      },
      steps: [
        {
          note: 'Take 4: compare with 12 — 12 > 4, so 12 shifts right and 4 slots in front.',
          cells: [
            { value: '4', state: 'active', sub: '0' },
            { value: '12', state: 'active', sub: '1' },
            { value: '9', sub: '2' },
            { value: '15', sub: '3' },
            { value: '6', sub: '4' },
          ],
        },
        {
          note: '[4, 12] is the sorted zone. One shift used.',
          cells: [
            { value: '4', state: 'done', sub: '0' },
            { value: '12', state: 'done', sub: '1' },
            { value: '9', sub: '2' },
            { value: '15', sub: '3' },
            { value: '6', sub: '4' },
          ],
        },
        {
          note: 'Take 9: 12 > 9 → shift 12; 4 < 9 → stop. One shift.',
          cells: [
            { value: '4', state: 'done', sub: '0' },
            { value: '9', state: 'active', sub: '1' },
            { value: '12', state: 'active', sub: '2' },
            { value: '15', sub: '3' },
            { value: '6', sub: '4' },
          ],
        },
        {
          note: 'Take 15: 12 < 15 — zero shifts. An already-ordered run costs nothing: that is the O(n) best case.',
          cells: [
            { value: '4', state: 'done', sub: '0' },
            { value: '9', state: 'done', sub: '1' },
            { value: '12', state: 'done', sub: '2' },
            { value: '15', state: 'active', sub: '3' },
            { value: '6', sub: '4' },
          ],
        },
        {
          note: 'Take 6: 15, 12, 9 all shift right; 4 < 6 → stop. Three shifts for one latecomer.',
          cells: [
            { value: '4', state: 'done', sub: '0' },
            { value: '9', state: 'active', sub: '1' },
            { value: '12', state: 'active', sub: '2' },
            { value: '15', state: 'active', sub: '3' },
            { value: '6', state: 'active', sub: '4' },
          ],
        },
        {
          note: 'Insert 6 at index 1 → [4, 6, 9, 12, 15]. Total shifts: 1 + 1 + 0 + 3 = 5.',
          cells: [
            { value: '4', state: 'done', sub: '0' },
            { value: '6', state: 'done', sub: '1' },
            { value: '9', state: 'done', sub: '2' },
            { value: '12', state: 'done', sub: '3' },
            { value: '15', state: 'done', sub: '4' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Exactly one bubble pass — where does the big value land?',
      file: 'predict.py',
      hint: 'Each compare touches neighbours: 7 > 2 swaps, 7 < 9 does not, 9 > 4 swaps. One pass can only push the largest value one slot short of the end.',
      code: `nums = [7, 2, 9, 4]
for j in range(len(nums) - 1):
    if nums[j] > nums[j + 1]:
        nums[j], nums[j + 1] = nums[j + 1], nums[j]
print(nums)`,
      output: ['[2, 7, 4, 9]'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'bubble pass', right: 'One sweep of adjacent compares — the biggest value lands at the end' },
        { left: 'swapped flag', right: 'A pass with zero swaps proves sorted — exit early' },
        { left: 'selection sort', right: 'Find the smallest, swap it to the front — exactly n − 1 swaps' },
        { left: 'insertion sort', right: 'Grow a sorted zone, shift each newcomer into its slot' },
        { left: 'O(n²) worst', right: 'All three basic sorts on a reversed list' },
        { left: 'O(n) best', right: 'Insertion sort on an already-sorted list — zero shifts' },
        { left: 'a, b = b, a', right: 'Python’s one-line tuple swap — no temp variable' },
        { left: 'stable', right: 'Equal values keep their original order — insertion sort is, selection sort is not' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Bubble sort: compare neighbours, swap if out of order — the biggest value bubbles to the end each pass.',
        'The swapped flag turns bubble into an early-exit sort: one clean pass is proof of sorted.',
        'Selection sort always makes n − 1 swaps — cheap writes, but O(n²) comparisons no matter the input.',
        'Insertion sort shines on nearly-sorted data: best case O(n), worst case O(n²).',
        'All three are perfect for small lists; big lists wait for merge and quick sort.',
        'a, b = b, a swaps without a temporary — idiomatic Python.',
      ],
    },
  ],
};
