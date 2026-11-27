import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'searching-algorithms',
  title: 'Searching Algorithms',
  description:
    'Chase 49 through a sorted array as low, mid and high halve the window — then watch linear search crawl the long way.',
  sections: [
    {
      kind: 'intro',
      title: 'Two ways to hunt',
      lead: 'Finding one value inside a million is the most common job in computing — the trick is to stop looking at values you can already rule out.',
      points: [
        {
          heading: 'Two contestants',
          text: 'Linear search checks elements one by one, in any order. Binary search only works on sorted data — but it is dramatically faster.',
        },
        {
          heading: 'The sorted shortcut',
          text: 'If a[mid] is smaller than the target, everything left of mid is smaller too. One comparison eliminates half the array.',
        },
        {
          heading: 'Halving power',
          text: '1,024 elements take at most 10 comparisons; 1,000,000 elements take about 20. Every probe halves the window.',
        },
        {
          heading: 'Java ships one',
          text: 'Arrays.binarySearch(a, 49) does it for you — it returns the index, or -(insertionPoint) - 1 when the value is missing.',
        },
        {
          heading: 'Where you meet it',
          text: 'Dictionary pages, git bisect, database indexes and autocomplete all ride on binary search or its cousins.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Binary in motion',
      caption: 'Ten sorted scores, one target. Watch low, mid and high corner 49 in four comparisons.',
      preset: 'array',
      initial: {
        note: 'A sorted array of 10 scores — we are hunting for 49. The window starts as the whole array: low = 0, high = 9.',
        cells: [
          { value: '5', sub: '0' },
          { value: '11', sub: '1' },
          { value: '18', sub: '2' },
          { value: '26', sub: '3' },
          { value: '34', sub: '4' },
          { value: '41', sub: '5' },
          { value: '49', sub: '6' },
          { value: '57', sub: '7' },
          { value: '63', sub: '8' },
          { value: '70', sub: '9' },
        ],
        pointers: [
          { index: 0, label: 'low' },
          { index: 9, label: 'high' },
        ],
      },
      steps: [
        {
          note: 'mid = (0 + 9) / 2 = 4. a[4] is 34 — 34 < 49, so the target must live to the RIGHT of mid.',
          cells: [
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'compare', sub: '4' },
            { value: '41', sub: '5' },
            { value: '49', sub: '6' },
            { value: '57', sub: '7' },
            { value: '63', sub: '8' },
            { value: '70', sub: '9' },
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
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'dim', sub: '4' },
            { value: '41', sub: '5' },
            { value: '49', sub: '6' },
            { value: '57', sub: '7' },
            { value: '63', sub: '8' },
            { value: '70', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 9, label: 'high' },
          ],
        },
        {
          note: 'mid = (5 + 9) / 2 = 7. a[7] is 57 — 57 > 49, so the target must live to the LEFT of mid.',
          cells: [
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'dim', sub: '4' },
            { value: '41', sub: '5' },
            { value: '49', sub: '6' },
            { value: '57', state: 'compare', sub: '7' },
            { value: '63', sub: '8' },
            { value: '70', sub: '9' },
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
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'dim', sub: '4' },
            { value: '41', sub: '5' },
            { value: '49', sub: '6' },
            { value: '57', state: 'dim', sub: '7' },
            { value: '63', state: 'dim', sub: '8' },
            { value: '70', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'mid = (5 + 6) / 2 = 5. a[5] is 41 — 41 < 49, so look right again.',
          cells: [
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'dim', sub: '4' },
            { value: '41', state: 'compare', sub: '5' },
            { value: '49', sub: '6' },
            { value: '57', state: 'dim', sub: '7' },
            { value: '63', state: 'dim', sub: '8' },
            { value: '70', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 5, label: 'mid' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'Only index 6 survives. The window collapses to low = 6, high = 6 — one candidate.',
          cells: [
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'dim', sub: '4' },
            { value: '41', state: 'dim', sub: '5' },
            { value: '49', sub: '6' },
            { value: '57', state: 'dim', sub: '7' },
            { value: '63', state: 'dim', sub: '8' },
            { value: '70', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 6, label: 'low' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'mid = (6 + 6) / 2 = 6. a[6] is 49 — exact match with the target!',
          cells: [
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'dim', sub: '4' },
            { value: '41', state: 'dim', sub: '5' },
            { value: '49', state: 'compare', sub: '6' },
            { value: '57', state: 'dim', sub: '7' },
            { value: '63', state: 'dim', sub: '8' },
            { value: '70', state: 'dim', sub: '9' },
          ],
          pointers: [{ index: 6, label: 'mid' }],
        },
        {
          note: 'Found 49 at index 6 — four comparisons instead of seven linear steps. That is O(log n) earning its keep.',
          cells: [
            { value: '5', state: 'dim', sub: '0' },
            { value: '11', state: 'dim', sub: '1' },
            { value: '18', state: 'dim', sub: '2' },
            { value: '26', state: 'dim', sub: '3' },
            { value: '34', state: 'dim', sub: '4' },
            { value: '41', state: 'dim', sub: '5' },
            { value: '49', state: 'done', sub: '6' },
            { value: '57', state: 'dim', sub: '7' },
            { value: '63', state: 'dim', sub: '8' },
            { value: '70', state: 'dim', sub: '9' },
          ],
          pointers: [{ index: 6, label: 'found', tone: 'good' }],
          output: ['found 49 at index 6'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The flow',
      caption: 'One loop, one compare, one halve — the whole algorithm fits in a handful of boxes.',
      nodes: [
        { id: 'start', label: 'low = 0, high = a.length - 1', shape: 'round', x: 450, y: 40 },
        { id: 'cond', label: 'low <= high?', shape: 'diamond', x: 450, y: 140 },
        { id: 'miss', label: 'return -1', shape: 'rect', x: 780, y: 140 },
        { id: 'midn', label: 'mid = (low + high) / 2', shape: 'rect', x: 450, y: 240 },
        { id: 'eq', label: 'a[mid] == target?', shape: 'diamond', x: 450, y: 340 },
        { id: 'found', label: 'return mid', shape: 'rect', x: 780, y: 340 },
        { id: 'side', label: 'a[mid] < target?', shape: 'diamond', x: 450, y: 445 },
        { id: 'right', label: 'low = mid + 1', shape: 'rect', x: 760, y: 445 },
        { id: 'left', label: 'high = mid - 1', shape: 'rect', x: 140, y: 445 },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'miss', label: 'no' },
        { from: 'cond', to: 'midn', label: 'yes' },
        { from: 'midn', to: 'eq' },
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
      caption: 'The same hunt in real Java — binary search on an int[] first, then the linear scan for comparison.',
      programs: [
        {
          file: 'BinarySearch.java',
          code: `public class BinarySearch {
    public static void main(String[] args) {
        int[] a = {5, 11, 18, 26, 34, 41, 49, 57};
        int target = 49;
        int low = 0, high = a.length - 1;

        while (low <= high) {
            int mid = (low + high) / 2;
            if (a[mid] == target) {
                System.out.println("found at " + mid);
                return;
            }
            if (a[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        System.out.println("not found");
    }
}`,
          steps: [
            { line: 3, explain: 'a gets 8 sorted scores — binary search demands sorted input.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }] },
            { line: 4, explain: 'The target is 49.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }] },
            { line: 5, explain: 'low = 0 and high = a.length - 1 = 7 — the window is the entire array.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }] },
            { line: 7, explain: 'Loop check: 0 <= 7 is true — enter the loop.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }] },
            { line: 8, explain: 'mid = (0 + 7) / 2 = 3 — integer division drops the 0.5.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }, { name: 'mid', value: '3' }] },
            { line: 9, explain: 'a[3] is 26 — not 49, keep searching.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }, { name: 'mid', value: '3' }] },
            { line: 13, explain: '26 < 49, so the target lives right of mid: low = 3 + 1 = 4.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '3' }] },
            { line: 7, explain: '4 <= 7 — the window is still alive, loop again.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }] },
            { line: 8, explain: 'mid = (4 + 7) / 2 = 5.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '5' }] },
            { line: 9, explain: 'a[5] is 41 — still not 49.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '5' }] },
            { line: 13, explain: '41 < 49 — go right again: low = 5 + 1 = 6.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '6' }, { name: 'high', value: '7' }, { name: 'mid', value: '5' }] },
            { line: 7, explain: '6 <= 7 — one more round.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '6' }, { name: 'high', value: '7' }] },
            { line: 8, explain: 'mid = (6 + 7) / 2 = 6.', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '6' }, { name: 'high', value: '7' }, { name: 'mid', value: '6' }] },
            { line: 9, explain: 'a[6] is 49 — match!', scope: 'main', vars: [{ name: 'a', value: '{5, 11, 18, 26, 34, 41, 49, 57}' }, { name: 'target', value: '49' }, { name: 'low', value: '6' }, { name: 'high', value: '7' }, { name: 'mid', value: '6' }] },
            { line: 10, explain: 'Print the index where 49 was cornered.', scope: 'main', vars: [{ name: 'target', value: '49' }, { name: 'low', value: '6' }, { name: 'high', value: '7' }, { name: 'mid', value: '6' }], out: 'found at 6' },
            { line: 11, explain: 'return — the search is over after just three comparisons.', scope: 'main', vars: [{ name: 'target', value: '49' }, { name: 'low', value: '6' }, { name: 'high', value: '7' }, { name: 'mid', value: '6' }] },
          ],
        },
        {
          file: 'LinearSearch.java',
          code: `public class LinearSearch {
    public static void main(String[] args) {
        int[] a = {34, 5, 70, 12, 49, 63};
        int target = 49;

        for (int i = 0; i < a.length; i++) {
            if (a[i] == target) {
                System.out.println("found at " + i);
                return;
            }
        }
        System.out.println("not found");
    }
}`,
          steps: [
            { line: 3, explain: 'a gets 6 values — no sorted order needed for linear search.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }] },
            { line: 4, explain: 'target = 49.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }] },
            { line: 6, explain: 'i = 0 — start at the left edge.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '0' }] },
            { line: 7, explain: 'a[0] is 34 — no match, keep walking.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '0' }] },
            { line: 6, explain: 'i becomes 1.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '1' }] },
            { line: 7, explain: 'a[1] is 5 — no match.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '1' }] },
            { line: 6, explain: 'i becomes 2.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '2' }] },
            { line: 7, explain: 'a[2] is 70 — no match.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'i becomes 3.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '3' }] },
            { line: 7, explain: 'a[3] is 12 — no match.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '3' }] },
            { line: 6, explain: 'i becomes 4.', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '4' }] },
            { line: 7, explain: 'a[4] is 49 — found it!', scope: 'main', vars: [{ name: 'a', value: '{34, 5, 70, 12, 49, 63}' }, { name: 'target', value: '49' }, { name: 'i', value: '4' }] },
            { line: 8, explain: 'Print the index.', scope: 'main', vars: [{ name: 'target', value: '49' }, { name: 'i', value: '4' }], out: 'found at 4' },
            { line: 9, explain: 'return — five checks, versus binary search\u2019s three on the sorted twin.', scope: 'main', vars: [{ name: 'target', value: '49' }, { name: 'i', value: '4' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Linear in motion',
      caption: 'Same target, no sorted order — linear search must peek into every box until it stumbles on 49.',
      preset: 'array',
      initial: {
        note: 'An unsorted array — binary search is off the table. Linear search starts at index 0 and walks right.',
        cells: [
          { value: '34', sub: '0' },
          { value: '5', sub: '1' },
          { value: '70', sub: '2' },
          { value: '12', sub: '3' },
          { value: '49', sub: '4' },
          { value: '63', sub: '5' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'a[0] is 34 — not 49. One element eliminated the slow way.',
          cells: [
            { value: '34', state: 'dim', sub: '0' },
            { value: '5', sub: '1' },
            { value: '70', sub: '2' },
            { value: '12', sub: '3' },
            { value: '49', sub: '4' },
            { value: '63', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'a[1] is 5 — still no match.',
          cells: [
            { value: '34', state: 'dim', sub: '0' },
            { value: '5', state: 'dim', sub: '1' },
            { value: '70', sub: '2' },
            { value: '12', sub: '3' },
            { value: '49', sub: '4' },
            { value: '63', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'a[2] is 70 — no match.',
          cells: [
            { value: '34', state: 'dim', sub: '0' },
            { value: '5', state: 'dim', sub: '1' },
            { value: '70', state: 'dim', sub: '2' },
            { value: '12', sub: '3' },
            { value: '49', sub: '4' },
            { value: '63', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'a[3] is 12 — no match.',
          cells: [
            { value: '34', state: 'dim', sub: '0' },
            { value: '5', state: 'dim', sub: '1' },
            { value: '70', state: 'dim', sub: '2' },
            { value: '12', state: 'dim', sub: '3' },
            { value: '49', sub: '4' },
            { value: '63', sub: '5' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'a[4] is 49 — match! Five checks here; the sorted version needed four comparisons for a ten-element array.',
          cells: [
            { value: '34', state: 'dim', sub: '0' },
            { value: '5', state: 'dim', sub: '1' },
            { value: '70', state: 'dim', sub: '2' },
            { value: '12', state: 'dim', sub: '3' },
            { value: '49', state: 'done', sub: '4' },
            { value: '63', sub: '5' },
          ],
          pointers: [{ index: 4, label: 'found', tone: 'good' }],
          output: ['found 49 at index 4'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Trace low, mid and high by hand before you guess — integer division matters.',
      file: 'Predict.java',
      hint: 'mid = (low + high) / 2 always floors. Watch how the window closes in on 55.',
      code: `public class Predict {
    public static void main(String[] args) {
        int[] a = {6, 13, 20, 27, 34, 41, 48, 55, 62};
        int target = 55;
        int low = 0, high = 8;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (a[mid] == target) {
                System.out.println("hit " + mid);
                return;
            }
            if (a[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        System.out.println("miss");
    }
}`,
      output: ['hit 7'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'O(n)', right: 'Linear search — checks every element in the worst case' },
        { left: 'O(log n)', right: 'Binary search — the window halves with every comparison' },
        { left: 'low / high', right: 'The two ends of the current search window' },
        { left: 'mid', right: '(low + high) / 2 — integer division: (0 + 7) / 2 is 3' },
        { left: 'sorted', right: 'The one precondition binary search cannot survive without' },
        { left: 'return -1', right: 'The classic hand-rolled "not found" signal' },
        { left: 'Arrays.binarySearch', right: 'JDK helper — on a miss it returns -(insertionPoint) - 1' },
        { left: 'low > high', right: 'The window is empty — the target is not in the array' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Binary search demands a sorted array — that is the price of O(log n) speed.',
        'Every comparison halves the window: 1,000,000 elements take about 20 checks.',
        'mid = (low + high) / 2 uses integer division — (0 + 7) / 2 is 3, not 3.5.',
        'low > high means the window is empty: return -1.',
        'Linear search works on any data but pays up to n comparisons for it.',
        'Arrays.binarySearch is the JDK version — its negative miss value even encodes where the target would go.',
      ],
    },
  ],
};
