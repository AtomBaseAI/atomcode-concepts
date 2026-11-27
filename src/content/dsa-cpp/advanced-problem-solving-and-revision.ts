import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'advanced-problem-solving-and-revision',
  title: 'Advanced Problem Solving and Revision',
  description:
    'Race two pointers to a pair summing to 20, slide a window under budget 9, then pocket the course complexity cheat-sheet.',
  sections: [
    {
      kind: 'intro',
      title: 'Course recap radar',
      lead: 'The final sweep: two pointers converge, sliding windows glide, Kadane scans — the patterns that turn O(n²) hunts into single passes.',
      points: [
        {
          heading: 'Two pointers',
          text: 'Start at both ends of sorted data; every comparison retires one pointer — 6 + 14 = 20 falls out in three moves.',
        },
        {
          heading: 'Sliding window',
          text: 'Grow right each step, shrink left while the window breaks its rule — each index enters and leaves once.',
        },
        {
          heading: 'Kadane in one pass',
          text: 'Best subarray sum: extend the running total or restart at a[i] — no nested loops anywhere.',
        },
        {
          heading: 'The trick pool',
          text: 'Prefix sums make range queries O(1); running max and XOR singles round out the revision kit.',
        },
        {
          heading: 'Pattern radar',
          text: 'Sorted pair hunt → two pointers; contiguous + constraint → window; best subarray → Kadane.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Two pointers converge',
      caption: 'Sorted array, target 20. Sum the two ends, then retire one end per comparison.',
      preset: 'array',
      initial: {
        note: 'Sorted array, target 20. left = 0, right = 6 — sum the two ends and decide which one to move.',
        cells: [ { value: '2', sub: '0' }, { value: '6', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', sub: '4' }, { value: '17', sub: '5' }, { value: '23', sub: '6' }, ],
        pointers: [ { index: 0, label: 'left' }, { index: 6, label: 'right' }, ],
      },
      steps: [
        {
          note: 'a[0] + a[6] = 2 + 23 = 25 — too big. The answer pair must sit further left.',
          cells: [ { value: '2', state: 'active', sub: '0' }, { value: '6', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', sub: '4' }, { value: '17', sub: '5' }, { value: '23', state: 'compare', sub: '6' }, ],
        },
        {
          note: '25 > 20 → right--. The big end is too big; retire 23.',
          cells: [ { value: '2', state: 'active', sub: '0' }, { value: '6', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', sub: '4' }, { value: '17', sub: '5' }, { value: '23', state: 'dim', sub: '6' }, ],
          pointers: [ { index: 0, label: 'left' }, { index: 5, label: 'right' }, ],
        },
        {
          note: 'a[0] + a[5] = 2 + 17 = 19 — too small this time.',
          cells: [ { value: '2', state: 'active', sub: '0' }, { value: '6', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', sub: '4' }, { value: '17', state: 'compare', sub: '5' }, { value: '23', state: 'dim', sub: '6' }, ],
        },
        {
          note: '19 < 20 → left++. The small end is too small; advance to 6.',
          cells: [ { value: '2', state: 'dim', sub: '0' }, { value: '6', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', sub: '4' }, { value: '17', state: 'compare', sub: '5' }, { value: '23', state: 'dim', sub: '6' }, ],
          pointers: [ { index: 1, label: 'left' }, { index: 5, label: 'right' }, ],
        },
        {
          note: 'a[1] + a[5] = 6 + 17 = 23 — too big again.',
          cells: [ { value: '2', state: 'dim', sub: '0' }, { value: '6', state: 'active', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', sub: '4' }, { value: '17', state: 'compare', sub: '5' }, { value: '23', state: 'dim', sub: '6' }, ],
        },
        {
          note: '23 > 20 → right-- → 14. Three values retired, zero revisited.',
          cells: [ { value: '2', state: 'dim', sub: '0' }, { value: '6', state: 'active', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', sub: '4' }, { value: '17', state: 'dim', sub: '5' }, { value: '23', state: 'dim', sub: '6' }, ],
          pointers: [ { index: 1, label: 'left' }, { index: 4, label: 'right' }, ],
        },
        {
          note: 'a[1] + a[4] = 6 + 14 = 20 — exact hit!',
          cells: [ { value: '2', state: 'dim', sub: '0' }, { value: '6', state: 'active', sub: '1' }, { value: '8', sub: '2' }, { value: '11', sub: '3' }, { value: '14', state: 'compare', sub: '4' }, { value: '17', state: 'dim', sub: '5' }, { value: '23', state: 'dim', sub: '6' }, ],
        },
        {
          note: 'Found 6 + 14 = 20 in three moves — a nested loop would have checked up to 21 pairs.',
          cells: [ { value: '2', state: 'dim', sub: '0' }, { value: '6', state: 'done', sub: '1' }, { value: '8', state: 'dim', sub: '2' }, { value: '11', state: 'dim', sub: '3' }, { value: '14', state: 'done', sub: '4' }, { value: '17', state: 'dim', sub: '5' }, { value: '23', state: 'dim', sub: '6' }, ],
          pointers: [{ index: 1, label: 'found', tone: 'good' }],
          output: ['6 + 14 = 20', 'indexes 1 and 4'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Window flow',
      caption: 'Grow on the right, shrink on the left — the window stays valid or gets smaller.',
      nodes: [
        { id: 'init', label: 'left = 0, sum = 0, best = 0', shape: 'round', x: 450, y: 40 },
        { id: 'cond', label: 'right < n?', shape: 'diamond', x: 450, y: 135 },
        { id: 'done', label: 'report best window', shape: 'rect', x: 790, y: 135 },
        { id: 'grow', label: 'sum += a[right]', shape: 'rect', x: 450, y: 240 },
        { id: 'inval', label: 'sum > budget?', shape: 'diamond', x: 450, y: 340 },
        { id: 'shrink', label: 'sum -= a[left++]', shape: 'rect', x: 150, y: 340 },
        { id: 'record', label: 'best = max(best, length)', shape: 'rect', x: 450, y: 450 },
      ],
      edges: [
        { from: 'init', to: 'cond' },
        { from: 'cond', to: 'done', label: 'no' },
        { from: 'cond', to: 'grow', label: 'yes' },
        { from: 'grow', to: 'inval' },
        { from: 'inval', to: 'shrink', label: 'yes' },
        { from: 'shrink', to: 'inval' },
        { from: 'inval', to: 'record', label: 'no' },
        { from: 'record', to: 'cond', label: 'right++' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The converging pair hunt, then the budget window — both single-pass, both in real C++.',
      programs: [
        {
          file: 'pairSum.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {2, 6, 8, 11, 14, 17, 23};
    int n = 7, target = 20;
    int left = 0, right = n - 1;

    while (left < right) {
        int sum = a[left] + a[right];
        if (sum == target) {
            cout << a[left] << " + " << a[right] << endl;
            return 0;
        }
        if (sum < target) left++; else right--;
    }
    cout << "none" << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'Seven sorted values — sorted data is the two-pointer entry ticket.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }] },
            { line: 6, explain: 'n = 7, target = 20.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'n', value: '7' }, { name: 'target', value: '20' }] },
            { line: 7, explain: 'left = 0, right = 6 — pointers at the two ends.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '0' }, { name: 'right', value: '6' }] },
            { line: 9, explain: '0 < 6 → enter the loop.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '0' }, { name: 'right', value: '6' }] },
            { line: 10, explain: 'sum = a[0] + a[6] = 2 + 23 = 25.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '0' }, { name: 'right', value: '6' }, { name: 'sum', value: '25' }] },
            { line: 11, explain: '25 == 20? No — keep hunting.', scope: 'main', vars: [{ name: 'target', value: '20' }, { name: 'left', value: '0' }, { name: 'right', value: '6' }, { name: 'sum', value: '25' }] },
            { line: 15, explain: '25 < 20 is false → right-- → 5. Too big: retire the big end.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '0' }, { name: 'right', value: '5' }, { name: 'sum', value: '25' }] },
            { line: 10, explain: 'sum = a[0] + a[5] = 2 + 17 = 19.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '0' }, { name: 'right', value: '5' }, { name: 'sum', value: '19' }] },
            { line: 11, explain: '19 == 20? No.', scope: 'main', vars: [{ name: 'target', value: '20' }, { name: 'left', value: '0' }, { name: 'right', value: '5' }, { name: 'sum', value: '19' }] },
            { line: 15, explain: '19 < 20 → left++ → 1. Too small: grow the small end.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '1' }, { name: 'right', value: '5' }, { name: 'sum', value: '19' }] },
            { line: 10, explain: 'sum = a[1] + a[5] = 6 + 17 = 23.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '1' }, { name: 'right', value: '5' }, { name: 'sum', value: '23' }] },
            { line: 15, explain: '23 < 20 false → right-- → 4.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '1' }, { name: 'right', value: '4' }, { name: 'sum', value: '23' }] },
            { line: 10, explain: 'sum = a[1] + a[4] = 6 + 14 = 20.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 8, 11, 14, 17, 23}' }, { name: 'target', value: '20' }, { name: 'left', value: '1' }, { name: 'right', value: '4' }, { name: 'sum', value: '20' }] },
            { line: 11, explain: '20 == 20 → hit!', scope: 'main', vars: [{ name: 'target', value: '20' }, { name: 'left', value: '1' }, { name: 'right', value: '4' }, { name: 'sum', value: '20' }] },
            { line: 12, explain: 'Print the pair — three pointer moves total.', scope: 'main', vars: [{ name: 'left', value: '1' }, { name: 'right', value: '4' }, { name: 'sum', value: '20' }], out: '6 + 14' },
            { line: 13, explain: 'return 0 — no nested loop was ever needed.', scope: 'main', vars: [{ name: 'left', value: '1' }, { name: 'right', value: '4' }, { name: 'sum', value: '20' }] },
          ],
        },
        {
          file: 'window.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {3, 1, 2, 6, 2, 1};
    int n = 6, budget = 9;
    int left = 0, sum = 0, best = 0;

    for (int right = 0; right < n; right++) {
        sum += a[right];
        while (sum > budget) sum -= a[left++];
        if (right - left + 1 > best) best = right - left + 1;
    }
    cout << best << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'Six loads on one belt — the window will slide across them.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }] },
            { line: 6, explain: 'n = 6, budget = 9 — the window sum may never exceed 9.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'n', value: '6' }, { name: 'budget', value: '9' }] },
            { line: 7, explain: 'left = 0, sum = 0, best = 0 — an empty window.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '0' }, { name: 'best', value: '0' }] },
            { line: 10, explain: 'right = 0: sum = 3 — window [3] is aboard.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '3' }, { name: 'best', value: '0' }, { name: 'right', value: '0' }] },
            { line: 12, explain: '3 ≤ 9 valid — length 1 sets best = 1.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '3' }, { name: 'best', value: '1' }, { name: 'right', value: '0' }] },
            { line: 10, explain: 'right = 1: sum = 4 — [3,1] fits.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '4' }, { name: 'best', value: '1' }, { name: 'right', value: '1' }] },
            { line: 12, explain: 'length 2 → best = 2.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '4' }, { name: 'best', value: '2' }, { name: 'right', value: '1' }] },
            { line: 10, explain: 'right = 2: sum = 6 — [3,1,2] fits.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '6' }, { name: 'best', value: '2' }, { name: 'right', value: '2' }] },
            { line: 12, explain: 'length 3 → best = 3.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '6' }, { name: 'best', value: '3' }, { name: 'right', value: '2' }] },
            { line: 10, explain: 'right = 3: sum = 12 — the 6-load breaks the budget.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '0' }, { name: 'sum', value: '12' }, { name: 'best', value: '3' }, { name: 'right', value: '3' }] },
            { line: 11, explain: '12 > 9 → drop a[0] = 3 → sum 9, left = 1.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '1' }, { name: 'sum', value: '9' }, { name: 'best', value: '3' }, { name: 'right', value: '3' }] },
            { line: 11, explain: '9 > 9 is false — shrink stops; window [1,2,6] keeps length 3, best stays 3.', scope: 'main', vars: [{ name: 'budget', value: '9' }, { name: 'left', value: '1' }, { name: 'sum', value: '9' }, { name: 'best', value: '3' }, { name: 'right', value: '3' }] },
            { line: 10, explain: 'right = 4: sum = 11 — over the budget again.', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '1' }, { name: 'sum', value: '11' }, { name: 'best', value: '3' }, { name: 'right', value: '4' }] },
            { line: 11, explain: 'drop a[1] = 1 → 10, still over → drop a[2] = 2 → 8; left = 3, window [6,2].', scope: 'main', vars: [{ name: 'a', value: '{3, 1, 2, 6, 2, 1}' }, { name: 'budget', value: '9' }, { name: 'left', value: '3' }, { name: 'sum', value: '8' }, { name: 'best', value: '3' }, { name: 'right', value: '4' }] },
            { line: 12, explain: 'length 2 — no new record; best stays 3.', scope: 'main', vars: [{ name: 'budget', value: '9' }, { name: 'left', value: '3' }, { name: 'sum', value: '8' }, { name: 'best', value: '3' }, { name: 'right', value: '4' }] },
            { line: 14, explain: 'right = 5 adds the last 1 — sum 9, window [6,2,1], length 3. Nothing beats 3: print it.', scope: 'main', vars: [{ name: 'budget', value: '9' }, { name: 'left', value: '3' }, { name: 'sum', value: '9' }, { name: 'best', value: '3' }], out: '3' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Slide the window',
      caption: 'Six loads, budget 9. The window grows right and shrinks left — nothing is ever re-summed.',
      preset: 'array',
      initial: {
        note: 'Six loads, budget 9. The window [left..right] must always hold sum ≤ 9; the longest such window wins.',
        cells: [ { value: '3', sub: '0' }, { value: '1', sub: '1' }, { value: '2', sub: '2' }, { value: '6', sub: '3' }, { value: '2', sub: '4' }, { value: '1', sub: '5' }, ],
        pointers: [{ index: 0, label: 'left' }],
      },
      steps: [
        {
          note: 'right = 0: sum = 3 — window [3] fits, length 1.',
          cells: [ { value: '3', state: 'active', sub: '0' }, { value: '1', sub: '1' }, { value: '2', sub: '2' }, { value: '6', sub: '3' }, { value: '2', sub: '4' }, { value: '1', sub: '5' }, ],
          pointers: [ { index: 0, label: 'left' }, { index: 0, label: 'right' }, ],
        },
        {
          note: 'right = 1: sum = 3 + 1 = 4 — [3,1] fits, length 2.',
          cells: [ { value: '3', state: 'active', sub: '0' }, { value: '1', state: 'active', sub: '1' }, { value: '2', sub: '2' }, { value: '6', sub: '3' }, { value: '2', sub: '4' }, { value: '1', sub: '5' }, ],
          pointers: [ { index: 0, label: 'left' }, { index: 1, label: 'right' }, ],
        },
        {
          note: 'right = 2: sum = 6 — [3,1,2] fits, length 3 — best so far.',
          cells: [ { value: '3', state: 'active', sub: '0' }, { value: '1', state: 'active', sub: '1' }, { value: '2', state: 'active', sub: '2' }, { value: '6', sub: '3' }, { value: '2', sub: '4' }, { value: '1', sub: '5' }, ],
          pointers: [ { index: 0, label: 'left' }, { index: 2, label: 'right' }, ],
        },
        {
          note: 'right = 3: sum = 12 — the 6-load breaks budget 9!',
          cells: [ { value: '3', state: 'active', sub: '0' }, { value: '1', state: 'active', sub: '1' }, { value: '2', state: 'active', sub: '2' }, { value: '6', state: 'compare', sub: '3' }, { value: '2', sub: '4' }, { value: '1', sub: '5' }, ],
          pointers: [ { index: 0, label: 'left' }, { index: 3, label: 'right' }, ],
        },
        {
          note: 'Shrink: drop a[0] = 3 → sum 9. left = 1 — [1,2,6] fits again, still length 3.',
          cells: [ { value: '3', state: 'dim', sub: '0' }, { value: '1', state: 'active', sub: '1' }, { value: '2', state: 'active', sub: '2' }, { value: '6', state: 'active', sub: '3' }, { value: '2', sub: '4' }, { value: '1', sub: '5' }, ],
          pointers: [ { index: 1, label: 'left' }, { index: 3, label: 'right' }, ],
        },
        {
          note: 'right = 4: sum = 9 + 2 = 11 — over again.',
          cells: [ { value: '3', state: 'dim', sub: '0' }, { value: '1', state: 'active', sub: '1' }, { value: '2', state: 'active', sub: '2' }, { value: '6', state: 'active', sub: '3' }, { value: '2', state: 'compare', sub: '4' }, { value: '1', sub: '5' }, ],
          pointers: [ { index: 1, label: 'left' }, { index: 4, label: 'right' }, ],
        },
        {
          note: 'Drop a[1] = 1 → 10, still over; drop a[2] = 2 → 8. left = 3 — window [6,2], length 2.',
          cells: [ { value: '3', state: 'dim', sub: '0' }, { value: '1', state: 'dim', sub: '1' }, { value: '2', state: 'dim', sub: '2' }, { value: '6', state: 'active', sub: '3' }, { value: '2', state: 'active', sub: '4' }, { value: '1', sub: '5' }, ],
          pointers: [ { index: 3, label: 'left' }, { index: 4, label: 'right' }, ],
        },
        {
          note: 'right = 5: sum = 8 + 1 = 9 — [6,2,1] fits, length 3, never better.',
          cells: [ { value: '3', state: 'dim', sub: '0' }, { value: '1', state: 'dim', sub: '1' }, { value: '2', state: 'dim', sub: '2' }, { value: '6', state: 'active', sub: '3' }, { value: '2', state: 'active', sub: '4' }, { value: '1', state: 'active', sub: '5' }, ],
          pointers: [ { index: 3, label: 'left' }, { index: 5, label: 'right' }, ],
        },
        {
          note: 'Best window: [3,1,2] with sum 6, length 3. Each pointer crossed the array once — O(n).',
          cells: [ { value: '3', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'done', sub: '2' }, { value: '6', state: 'dim', sub: '3' }, { value: '2', state: 'dim', sub: '4' }, { value: '1', state: 'dim', sub: '5' }, ],
          pointers: [{ index: 0, label: 'best', tone: 'good' }],
          output: ['best length = 3', 'window [3,1,2], sum 6'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Kadane in six numbers — one pass, one running sum, one peak.',
      file: 'predict.cpp',
      hint: 'cur extends while it stays positive: 4 → 1 → 6 → 4 → 12 → 6. best tracks the peak: 4 − 3 + 5 − 2 + 8 = 12.',
      code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {4, -3, 5, -2, 8, -6};
    int n = 6;
    int best = a[0], cur = a[0];

    for (int i = 1; i < n; i++) {
        cur = (cur > 0) ? cur + a[i] : a[i];
        if (cur > best) best = cur;
    }
    cout << best << endl;
    return 0;
}`,
      output: ['12'],
    },
    {
      kind: 'match',
      title: 'Complexity cheat-sheet',
      caption: 'Click a technique, then click its cost to lock the pair.',
      pairs: [
        { left: 'binary search', right: 'O(log n) — halves a sorted window every comparison' },
        { left: 'two-pointer sum', right: 'O(n) after an O(n log n) sort — pointers cross once' },
        { left: 'sliding window', right: 'O(n) — left and right each advance at most n times' },
        { left: 'Kadane', right: 'O(n) — one pass; restart when the running sum dips negative' },
        { left: '0/1 knapsack DP', right: 'O(n × cap) — 3 items × cap 5 filled just 24 cells' },
        { left: 'greedy activity pick', right: 'O(n log n) — sort by finish time, one greedy pass' },
        { left: 'brute-force pairs', right: 'O(n²) — checks all n(n-1)/2 pairs; what the tricks replace' },
        { left: 'prefix sums', right: 'O(n) to build, O(1) per query: sum(l..r) = P[r+1] − P[l]' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Two pointers: sum too big → right--, too small → left++ — sorted input required.',
        'Sliding window: grow right every step, shrink left only while the window is invalid.',
        'Each pointer crosses the array once — that single pass is why the window is O(n).',
        'Kadane: extend the running sum, or restart at a[i] when it goes negative.',
        'Pair 6 + 14 = 20 fell out in three moves — no nested loop in sight.',
        'Match the pattern first: sorted pair hunt → two pointers; contiguous constraint → window.',
      ],
    },
  ],
};
