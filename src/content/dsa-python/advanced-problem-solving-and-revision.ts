import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'advanced-problem-solving-and-revision',
  title: 'Advanced Problem Solving and Revision',
  description:
    'Converge two pointers onto 11 + 21, slide a window with one add and one drop, and pocket the complexity cheat-sheet.',
  sections: [
    {
      kind: 'intro',
      title: 'The revision toolkit',
      lead: 'The final lap: five pointer patterns that turn brute force into linear time, each with a complexity price tag you can recite.',
      points: [
        {
          heading: 'Meet in the middle',
          text: 'Two pointers start at the ends: 2 + 26 = 28 is short of 32, so left moves; 8 + 26 = 34 overshoots, so right retreats. Four moves, one hit.',
        },
        {
          heading: 'The sliding window',
          text: 'A fixed window never re-sums: 7 \u2212 4 + 6 = 9. Every element enters once and leaves once \u2014 O(n) instead of O(n\u00b7k).',
        },
        {
          heading: 'Kadane\u2019s streak',
          text: 'current = max(x, current + x): on [\u22122, 3, \u22121, 4, \u22125] the streak rides the dip and cashes out 3 \u2212 1 + 4 = 6.',
        },
        {
          heading: 'Write in place',
          text: 'slow marks where the next unique belongs; fast scans. [1, 1, 2, 3, 3, 4] becomes [1, 2, 3, 4] with no second list.',
        },
        {
          heading: 'Bit-level shortcuts',
          text: 'x ^ x = 0 erases duplicates; n & (n \u2212 1) == 0 singles out powers of two \u2014 8 & 7 is 0, 13 & 12 is 12.',
        },
        {
          heading: 'Revision = pattern naming',
          text: 'Five shapes cover most problems: converge, slide, scan, rewrite, cancel. Name the shape and the complexity comes free.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Pointers converge',
      caption: 'Sorted data, one target: 32. left and right squeeze inward, retiring one end per comparison.',
      preset: 'array',
      initial: {
        note: 'A sorted array and a target of 32. left sits on 2, right on 26 \u2014 we test the two ends and squeeze inward.',
        cells: [
          { value: '2', sub: '0' }, { value: '5', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' },
          { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', sub: '7' },
        ],
        pointers: [
          { index: 0, label: 'left' },
          { index: 7, label: 'right' },
        ],
      },
      steps: [
        {
          note: 'left + right = 2 + 26 = 28 \u2014 short of 32. The left end is too small; only moving left can raise the sum.',
          cells: [
            { value: '2', state: 'compare', sub: '0' }, { value: '5', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', state: 'compare', sub: '7' },
          ],
          pointers: [
            { index: 0, label: 'left' },
            { index: 7, label: 'right' },
          ],
        },
        {
          note: 'left \u2192 index 1 (value 5). Index 0 is retired for good \u2014 no partner can lift 2 up to 32.',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', sub: '7' },
          ],
          pointers: [
            { index: 1, label: 'left' },
            { index: 7, label: 'right' },
          ],
        },
        {
          note: '5 + 26 = 31 \u2014 still one short. Left again.',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'compare', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', state: 'compare', sub: '7' },
          ],
          pointers: [
            { index: 1, label: 'left' },
            { index: 7, label: 'right' },
          ],
        },
        {
          note: 'left \u2192 index 2 (value 8). Two candidates already gone in two moves.',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'dim', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', sub: '7' },
          ],
          pointers: [
            { index: 2, label: 'left' },
            { index: 7, label: 'right' },
          ],
        },
        {
          note: '8 + 26 = 34 \u2014 overshot. The right end is too big; shrink from the right.',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'dim', sub: '1' }, { value: '8', state: 'compare', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', state: 'compare', sub: '7' },
          ],
          pointers: [
            { index: 2, label: 'left' },
            { index: 7, label: 'right' },
          ],
        },
        {
          note: 'right \u2192 index 6 (value 21). 26 is out \u2014 even the smallest survivor overshoots it.',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'dim', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 2, label: 'left' },
            { index: 6, label: 'right' },
          ],
        },
        {
          note: '8 + 21 = 29 \u2014 short again. Left moves.',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'dim', sub: '1' }, { value: '8', state: 'compare', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', state: 'compare', sub: '6' }, { value: '26', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 2, label: 'left' },
            { index: 6, label: 'right' },
          ],
        },
        {
          note: 'left \u2192 index 3 (value 11). Four values remain in play.',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'dim', sub: '1' }, { value: '8', state: 'dim', sub: '2' }, { value: '11', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', sub: '6' }, { value: '26', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 3, label: 'left' },
            { index: 6, label: 'right' },
          ],
        },
        {
          note: '11 + 21 = 32 \u2014 exact hit!',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'dim', sub: '1' }, { value: '8', state: 'dim', sub: '2' }, { value: '11', state: 'compare', sub: '3' },
            { value: '14', sub: '4' }, { value: '18', sub: '5' }, { value: '21', state: 'compare', sub: '6' }, { value: '26', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 3, label: 'left' },
            { index: 6, label: 'right' },
          ],
        },
        {
          note: 'Found in 4 pointer moves \u2014 brute force could check up to 28 pairs. Sorted input + two pointers = O(n).',
          cells: [
            { value: '2', state: 'dim', sub: '0' }, { value: '5', state: 'dim', sub: '1' }, { value: '8', state: 'dim', sub: '2' }, { value: '11', state: 'done', sub: '3' },
            { value: '14', state: 'dim', sub: '4' }, { value: '18', state: 'dim', sub: '5' }, { value: '21', state: 'done', sub: '6' }, { value: '26', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 3, label: 'left', tone: 'good' },
            { index: 6, label: 'right', tone: 'good' },
          ],
          output: ['11 + 21 = 32 at indexes 3 and 6'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How a window slides',
      caption: 'One 3-hour window over five hours of downloads \u2014 two arithmetic ops per slide, never a re-sum.',
      stages: [
        { id: 'seed', label: 'Seed the window', sub: '4 + 2 + 1 = 7', detail: 'The first window is summed once \u2014 the only time k elements are added from scratch.' },
        { id: 'drop', label: 'Drop the veteran', sub: '7 \u2212 4 = 3', detail: 'Sliding right, the oldest hour leaves. One subtraction replaces re-summing the whole window.' },
        { id: 'add', label: 'Add the newcomer', sub: '3 + 6 = 9', detail: 'The next hour enters. One subtraction plus one addition per slide \u2014 that is the whole update.' },
        { id: 'record', label: 'Record the best', sub: '9 > 7', detail: 'Each slide ends with a single comparison against the running maximum.' },
        { id: 'repeat', label: 'Slide and repeat', sub: '9 \u2212 2 + 5 = 12', detail: 'Every element enters once and leaves once: O(n) total instead of O(n\u00b7k) re-summing.' },
      ],
      finalLabel: '12',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The fixed-window slide and Kadane\u2019s streak \u2014 the two linear scans every revision list starts with.',
      programs: [
        {
          file: 'window_max.py',
          code: `downloads = [4, 2, 1, 6, 5]
k = 3

window = sum(downloads[:k])
best = window

for i in range(k, len(downloads)):
    window += downloads[i] - downloads[i - k]
    best = max(best, window)

print("best 3-hour total:", best)`,
          steps: [
            { line: 1, explain: 'Five hourly download totals in GB.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }] },
            { line: 2, explain: 'k = 3 \u2014 the window always covers three consecutive hours.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }] },
            { line: 4, explain: 'window = 4 + 2 + 1 = 7 \u2014 the first window, summed once and only once.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '7' }] },
            { line: 5, explain: 'best starts at 7.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '7' }, { name: 'best', value: '7' }] },
            { line: 7, explain: 'i = 3 \u2014 the slide begins: hour 3 enters, hour 0 leaves.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '7' }, { name: 'best', value: '7' }, { name: 'i', value: '3' }] },
            { line: 8, explain: 'window += downloads[3] \u2212 downloads[0] = 7 + 6 \u2212 4 = 9 \u2014 one in, one out.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '9' }, { name: 'best', value: '7' }, { name: 'i', value: '3' }] },
            { line: 9, explain: '9 > 7 \u2192 best = 9.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '9' }, { name: 'best', value: '9' }, { name: 'i', value: '3' }] },
            { line: 7, explain: 'i = 4 \u2014 the final slide.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '9' }, { name: 'best', value: '9' }, { name: 'i', value: '4' }] },
            { line: 8, explain: 'window += downloads[4] \u2212 downloads[1] = 9 + 5 \u2212 2 = 12.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '12' }, { name: 'best', value: '9' }, { name: 'i', value: '4' }] },
            { line: 9, explain: 'best = 12 \u2014 the 1-6-5 window wins.', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '12' }, { name: 'best', value: '12' }, { name: 'i', value: '4' }] },
            { line: 11, explain: 'Two touches per slide, five touches total \u2014 O(n), not O(n\u00b7k).', scope: 'module', vars: [{ name: 'downloads', value: '[4, 2, 1, 6, 5]' }, { name: 'k', value: '3' }, { name: 'window', value: '12' }, { name: 'best', value: '12' }], out: 'best 3-hour total: 12' },
          ],
        },
        {
          file: 'kadane.py',
          code: `nums = [-2, 3, -1, 4, -5]

best = nums[0]
current = nums[0]

for x in nums[1:]:
    current = max(x, current + x)
    best = max(best, current)

print("max streak:", best)`,
          steps: [
            { line: 1, explain: 'Five readings, some negative. Kadane scans once, deciding per value: extend the streak or start fresh?', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }] },
            { line: 3, explain: 'best = \u22122 \u2014 start honest: if every value were negative, the answer would be negative too.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '-2' }] },
            { line: 4, explain: 'current = \u22122 \u2014 the best streak ending exactly at index 0.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '-2' }, { name: 'current', value: '-2' }] },
            { line: 6, explain: 'x = 3 \u2014 the scan walks the rest of the list.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '-2' }, { name: 'current', value: '-2' }, { name: 'x', value: '3' }] },
            { line: 7, explain: 'current = max(3, \u22122 + 3) = 3 \u2014 a fresh start beats extending a losing streak.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '-2' }, { name: 'current', value: '3' }, { name: 'x', value: '3' }] },
            { line: 8, explain: 'best = 3.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '3' }, { name: 'current', value: '3' }, { name: 'x', value: '3' }] },
            { line: 6, explain: 'x = \u22121.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '3' }, { name: 'current', value: '3' }, { name: 'x', value: '-1' }] },
            { line: 7, explain: 'current = max(\u22121, 3 \u2212 1) = 2 \u2014 the streak survives a dip.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '3' }, { name: 'current', value: '2' }, { name: 'x', value: '-1' }] },
            { line: 8, explain: 'best stays 3 \u2014 2 is smaller.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '3' }, { name: 'current', value: '2' }, { name: 'x', value: '-1' }] },
            { line: 6, explain: 'x = 4.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '3' }, { name: 'current', value: '2' }, { name: 'x', value: '4' }] },
            { line: 7, explain: 'current = max(4, 2 + 4) = 6 \u2014 the dip was worth riding through.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '3' }, { name: 'current', value: '6' }, { name: 'x', value: '4' }] },
            { line: 8, explain: 'best = 6 \u2014 the champion so far is [3, \u22121, 4].', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '6' }, { name: 'current', value: '6' }, { name: 'x', value: '4' }] },
            { line: 6, explain: 'x = \u22125 \u2014 the last value.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '6' }, { name: 'current', value: '6' }, { name: 'x', value: '-5' }] },
            { line: 7, explain: 'current = max(\u22125, 6 \u2212 5) = 1 \u2014 the streak ends here.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '6' }, { name: 'current', value: '1' }, { name: 'x', value: '-5' }] },
            { line: 8, explain: 'best stays 6 \u2014 nothing after the peak beat it.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '6' }, { name: 'current', value: '1' }, { name: 'x', value: '-5' }] },
            { line: 10, explain: 'Kadane found the best streak in one pass \u2014 O(n), no nested loops.', scope: 'module', vars: [{ name: 'nums', value: '[-2, 3, -1, 4, -5]' }, { name: 'best', value: '6' }, { name: 'current', value: '1' }], out: 'max streak: 6' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Write in place',
      caption: 'The second two-pointer shape: slow writes, fast scans \u2014 duplicates overwritten, no extra list.',
      preset: 'array',
      initial: {
        note: 'A sorted list with duplicates. slow guards the last unique slot \u2014 a[0] = 1 is unique by definition \u2014 while fast hunts the next new value.',
        cells: [
          { value: '1', state: 'done', sub: '0' }, { value: '1', sub: '1' }, { value: '2', sub: '2' },
          { value: '3', sub: '3' }, { value: '3', sub: '4' }, { value: '4', sub: '5' },
        ],
        pointers: [
          { index: 0, label: 'slow' },
          { index: 1, label: 'fast' },
        ],
      },
      steps: [
        {
          note: 'fast reads a[1] = 1 \u2014 same as the last unique value. Duplicate: skip, nothing to write.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'dim', sub: '1' }, { value: '2', sub: '2' },
            { value: '3', sub: '3' }, { value: '3', sub: '4' }, { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'slow' },
            { index: 2, label: 'fast' },
          ],
        },
        {
          note: 'fast reads a[2] = 2 \u2014 different from the unique tail\u2019s last value, 1. A new unique value is found.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'dim', sub: '1' }, { value: '2', state: 'active', sub: '2' },
            { value: '3', sub: '3' }, { value: '3', sub: '4' }, { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'slow' },
            { index: 2, label: 'fast' },
          ],
        },
        {
          note: 'slow steps to 1 and copies the 2 in. The unique zone is now [1, 2].',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' }, { value: '2', sub: '2' },
            { value: '3', sub: '3' }, { value: '3', sub: '4' }, { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'slow' },
            { index: 3, label: 'fast' },
          ],
        },
        {
          note: 'fast reads a[3] = 3 \u2014 different from a[1] = 2: new again.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' }, { value: '2', sub: '2' },
            { value: '3', state: 'active', sub: '3' }, { value: '3', sub: '4' }, { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'slow' },
            { index: 3, label: 'fast' },
          ],
        },
        {
          note: 'slow = 2, a[2] = 3. Three uniques so far.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' }, { value: '3', state: 'done', sub: '2' },
            { value: '3', sub: '3' }, { value: '3', sub: '4' }, { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 2, label: 'slow' },
            { index: 4, label: 'fast' },
          ],
        },
        {
          note: 'fast reads a[4] = 3 \u2014 equal to the freshly written a[2]: duplicate, skip.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' }, { value: '3', state: 'done', sub: '2' },
            { value: '3', sub: '3' }, { value: '3', state: 'dim', sub: '4' }, { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 2, label: 'slow' },
            { index: 4, label: 'fast' },
          ],
        },
        {
          note: 'fast reads a[5] = 4 \u2014 new.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' }, { value: '3', state: 'done', sub: '2' },
            { value: '3', sub: '3' }, { value: '3', state: 'dim', sub: '4' }, { value: '4', state: 'active', sub: '5' },
          ],
          pointers: [
            { index: 2, label: 'slow' },
            { index: 5, label: 'fast' },
          ],
        },
        {
          note: 'slow = 3, a[3] = 4. The write head never falls behind the scan.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' }, { value: '3', state: 'done', sub: '2' },
            { value: '4', state: 'done', sub: '3' }, { value: '3', state: 'dim', sub: '4' }, { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 3, label: 'slow' },
            { index: 5, label: 'fast' },
          ],
        },
        {
          note: 'Scan complete: cells 0..3 hold [1, 2, 3, 4] \u2014 slow + 1 = 4 unique values, in place, O(n) time, O(1) space.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' }, { value: '3', state: 'done', sub: '2' },
            { value: '4', state: 'done', sub: '3' }, { value: '3', state: 'dim', sub: '4' }, { value: '4', state: 'dim', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'slow', tone: 'good' }],
          output: ['unique count: 4'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The ledger should hold rolls 1-5 \u2014 one went missing. XOR will name it.',
      file: 'predict.py',
      hint: 'x ^ x = 0 and XOR never cares about order \u2014 every value present in both passes cancels itself, leaving only the missing roll.',
      code: `rolls = [1, 2, 4, 5]
x = 0

for v in rolls:
    x ^= v

for v in range(1, 6):
    x ^= v

print(x)`,
      output: ['3'],
    },
    {
      kind: 'match',
      title: 'Complexity cheat-sheet',
      caption: 'Click a pattern, then click its price tag to lock the pair.',
      pairs: [
        { left: 'Two pointers converge', right: 'O(n) \u2014 each comparison retires one end; pair-sum needs sorted input' },
        { left: 'Fixed sliding window', right: 'O(n) \u2014 one drop + one add per slide: 7 \u2212 4 + 6 = 9' },
        { left: 'Kadane scan', right: 'O(n) \u2014 current = max(x, current + x), best = max(best, current)' },
        { left: 'Brute-force pairs', right: 'O(n\u00b2) \u2014 two nested loops: 8 items mean up to 28 pair checks' },
        { left: 'Sort first, then scan', right: 'O(n log n) \u2014 pay it when sortedness unlocks a linear pass' },
        { left: 'Slow/fast rewrite', right: 'O(n) time, O(1) space \u2014 duplicates overwritten in place' },
        { left: 'XOR for missing', right: 'x ^ x = 0 \u2014 every repeated value cancels, the stranger survives' },
        { left: 'n & (n \u2212 1)', right: 'equals 0 only for powers of two: 8 & 7 is 0, 13 & 12 is 12' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Converging pointers retire one end per comparison \u2014 sorted input turns O(n\u00b2) pair hunting into O(n).',
        'A fixed window slides with one subtraction and one addition \u2014 never re-sum; that is the O(n) trick.',
        'Kadane: current = max(x, current + x). A streak that dips below a fresh start is dropped on the spot.',
        'slow/fast rewrites deduplicate in place \u2014 O(n) time, O(1) extra space.',
        'Two bit tricks to remember: x ^ x = 0, and n & (n \u2212 1) == 0 exactly for powers of two.',
        'In the exam: name the pattern first \u2014 converge, slide, scan, rewrite, cancel \u2014 then the complexity follows.',
      ],
    },
  ],
};
