import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'sorting-algorithms-basics',
  title: 'Sorting Algorithms – Basics',
  description:
    'Watch 9 bubble to the end, the minimum snap into place and keys slide home — three O(n²) sorts, bar by bar.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the basics',
      lead: 'Three classic sorts share one idea — grow a sorted region one element at a time — but they disagree wildly on how much work each step costs.',
      points: [
        {
          heading: 'Bubble: neighbour swaps',
          text: 'Each pass walks the array swapping out-of-order neighbours; the biggest value bubbles to the end. [6, 2, 9, 4, 7] is done in 3 passes.',
        },
        {
          heading: 'The early exit',
          text: 'A swapped flag lets bubble sort quit after a pass with zero swaps — already-sorted input finishes in one clean O(n) sweep.',
        },
        {
          heading: 'Selection: fewest swaps',
          text: 'Hunt the minimum, swap it into place. At most n - 1 swaps ever — but always about n²/2 comparisons, good input or bad.',
        },
        {
          heading: 'Insertion: shift and place',
          text: 'Take the next key and shift bigger values right to slot it in. Nearly-sorted data is nearly free: best case O(n).',
        },
        {
          heading: 'All in-place, all O(n²)',
          text: 'All three sort inside the original array with O(1) extra memory, and all hit quadratic time on hostile input.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Bubble in motion',
      caption: 'Five bars, one bubble pass at a time — the biggest value drifts right until everything locks.',
      preset: 'bars',
      initial: {
        note: 'Five unsorted bars: [6, 2, 9, 4, 7]. Pass 1 scans j = 0..3, bubbling the biggest value to the right edge.',
        cells: [
          { value: '6', sub: '0' },
          { value: '2', sub: '1' },
          { value: '9', sub: '2' },
          { value: '4', sub: '3' },
          { value: '7', sub: '4' },
        ],
        pointers: [{ index: 0, label: 'j' }],
      },
      steps: [
        {
          note: 'j = 0: 6 > 2 — out of order, swap them.',
          cells: [
            { value: '6', state: 'compare', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '9', sub: '2' },
            { value: '4', sub: '3' },
            { value: '7', sub: '4' },
          ],
          pointers: [{ index: 0, label: 'j' }],
        },
        {
          note: 'Swapped — 2 and 6 changed places. j moves on to the next pair.',
          cells: [
            { value: '2', state: 'active', sub: '0' },
            { value: '6', state: 'active', sub: '1' },
            { value: '9', sub: '2' },
            { value: '4', sub: '3' },
            { value: '7', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'j' }],
        },
        {
          note: 'j = 1: 6 < 9 — already in order, no swap. Advance.',
          cells: [
            { value: '2', sub: '0' },
            { value: '6', state: 'compare', sub: '1' },
            { value: '9', state: 'compare', sub: '2' },
            { value: '4', sub: '3' },
            { value: '7', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'j' }],
        },
        {
          note: 'j = 2: 9 > 4 — swap. The tall 9 starts marching right.',
          cells: [
            { value: '2', sub: '0' },
            { value: '6', sub: '1' },
            { value: '9', state: 'compare', sub: '2' },
            { value: '4', state: 'compare', sub: '3' },
            { value: '7', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'j' }],
        },
        {
          note: 'After the swap: [2, 6, 4, 9, 7]. One comparison left in pass 1.',
          cells: [
            { value: '2', sub: '0' },
            { value: '6', sub: '1' },
            { value: '4', sub: '2' },
            { value: '9', state: 'active', sub: '3' },
            { value: '7', sub: '4' },
          ],
          pointers: [{ index: 3, label: 'j' }],
        },
        {
          note: 'j = 3: 9 > 7 — swap again. Pass 1 is done and 9 is locked at index 4.',
          cells: [
            { value: '2', sub: '0' },
            { value: '6', sub: '1' },
            { value: '4', sub: '2' },
            { value: '9', state: 'compare', sub: '3' },
            { value: '7', state: 'compare', sub: '4' },
          ],
          pointers: [{ index: 3, label: 'j' }],
        },
        {
          note: 'Pass 2 scans j = 0..2: 2 < 6 — leave them alone.',
          cells: [
            { value: '2', state: 'compare', sub: '0' },
            { value: '6', state: 'compare', sub: '1' },
            { value: '4', sub: '2' },
            { value: '9', state: 'done', sub: '3' },
            { value: '7', state: 'done', sub: '4' },
          ],
          pointers: [{ index: 0, label: 'j' }],
        },
        {
          note: 'j = 1: 6 > 4 — swap. The 6 settles toward its final spot.',
          cells: [
            { value: '2', sub: '0' },
            { value: '6', state: 'compare', sub: '1' },
            { value: '4', state: 'compare', sub: '2' },
            { value: '9', state: 'done', sub: '3' },
            { value: '7', state: 'done', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'j' }],
        },
        {
          note: 'j = 2: 6 < 7 — pass 2 ends. Array is [2, 4, 6, 7, 9]; the last two bars are final.',
          cells: [
            { value: '2', sub: '0' },
            { value: '4', sub: '1' },
            { value: '6', sub: '2' },
            { value: '7', state: 'done', sub: '3' },
            { value: '9', state: 'done', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'j' }],
        },
        {
          note: 'Pass 3 scans 0..1: 2 < 4 and 4 < 6 — nothing to swap, the flag stays false and bubble sort quits early. Sorted in 2 real passes plus 1 confirmation sweep: the O(n) best case.',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '4', state: 'done', sub: '1' },
            { value: '6', state: 'done', sub: '2' },
            { value: '7', state: 'done', sub: '3' },
            { value: '9', state: 'done', sub: '4' },
          ],
          output: ['[2, 4, 6, 7, 9]'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Anatomy of a pass',
      caption: 'One bubble pass, stage by stage — the biggest value drifts right until it parks at the edge.',
      stages: [
        {
          id: 'pair',
          label: 'Pick a pair',
          sub: 'a[j] vs a[j + 1]',
          detail: 'Each pass starts at the left edge and compares every element with its right-hand neighbour.',
        },
        {
          id: 'cmp',
          label: 'Compare',
          sub: 'left > right?',
          detail: 'One comparison decides the move: a bigger value sitting left of a smaller one is out of order.',
        },
        {
          id: 'swap',
          label: 'Swap',
          sub: 'via temp',
          detail: 'Three assignments through a temp variable flip the pair — the bigger value drifts one slot right.',
        },
        {
          id: 'adv',
          label: 'Advance',
          sub: 'j++',
          detail: 'Swapped or not, j steps right. A pass never walks backwards.',
        },
        {
          id: 'lock',
          label: 'Edge locked',
          sub: 'n - 1 comparisons',
          detail: 'After the sweep, the largest remaining value rests at the right edge and never moves again.',
        },
      ],
      finalLabel: '[2, 6, 4, 7, 9]',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Bubble sort with its early exit, then insertion sort shifting keys home — both print via Arrays.toString.',
      programs: [
        {
          file: 'BubbleSort.java',
          code: `import java.util.Arrays;

public class BubbleSort {
    public static void main(String[] args) {
        int[] a = {6, 2, 9, 4, 7};
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int temp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
        System.out.println(Arrays.toString(a));
    }
}`,
          steps: [
            { line: 5, explain: 'a gets 5 unsorted values.', scope: 'main', vars: [{ name: 'a', value: '{6, 2, 9, 4, 7}' }] },
            { line: 6, explain: 'n = 5 — the outer loop will run at most n - 1 = 4 passes.', scope: 'main', vars: [{ name: 'a', value: '{6, 2, 9, 4, 7}' }, { name: 'n', value: '5' }] },
            { line: 7, explain: 'i = 0 — pass 1 begins. The inner loop will scan j = 0..3.', scope: 'main', vars: [{ name: 'a', value: '{6, 2, 9, 4, 7}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }] },
            { line: 8, explain: 'swapped = false — reset the flag for this pass.', scope: 'main', vars: [{ name: 'a', value: '{6, 2, 9, 4, 7}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'swapped', value: 'false' }] },
            { line: 10, explain: 'j = 0: is 6 > 2? Yes — enter the swap block.', scope: 'main', vars: [{ name: 'a', value: '{6, 2, 9, 4, 7}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }, { name: 'swapped', value: 'false' }] },
            { line: 11, explain: 'temp grabs 6, then a[0] becomes 2 and a[1] becomes 6 — the pair flips and swapped turns true.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 9, 4, 7}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }, { name: 'temp', value: '6' }, { name: 'swapped', value: 'true' }] },
            { line: 10, explain: 'j = 1: is 6 > 9? No — skip the swap.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 9, 4, 7}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'j', value: '1' }, { name: 'swapped', value: 'true' }] },
            { line: 11, explain: 'j = 2: 9 > 4, so 9 and 4 trade places.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 4, 9, 7}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }, { name: 'temp', value: '9' }, { name: 'swapped', value: 'true' }] },
            { line: 11, explain: 'j = 3: 9 > 7 — swap. Pass 1 ends with 9 parked at the last index.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 4, 7, 9}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'j', value: '3' }, { name: 'temp', value: '9' }, { name: 'swapped', value: 'true' }] },
            { line: 17, explain: '!swapped is false — something moved, so no early exit. On to pass 2.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 4, 7, 9}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'swapped', value: 'true' }] },
            { line: 7, explain: 'i = 1 — pass 2 scans j = 0..2; the last bar is already final.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 4, 7, 9}' }, { name: 'n', value: '5' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'j = 0: is 2 > 6? No.', scope: 'main', vars: [{ name: 'a', value: '{2, 6, 4, 7, 9}' }, { name: 'n', value: '5' }, { name: 'i', value: '1' }, { name: 'j', value: '0' }, { name: 'swapped', value: 'false' }] },
            { line: 11, explain: 'j = 1: 6 > 4 — swap them.', scope: 'main', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'n', value: '5' }, { name: 'i', value: '1' }, { name: 'j', value: '1' }, { name: 'temp', value: '6' }, { name: 'swapped', value: 'true' }] },
            { line: 10, explain: 'j = 2: is 6 > 7? No — pass 2 ends.', scope: 'main', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'n', value: '5' }, { name: 'i', value: '1' }, { name: 'j', value: '2' }, { name: 'swapped', value: 'true' }] },
            { line: 17, explain: 'Pass 3 (i = 2) compares 2 < 4 and 4 < 6 — zero swaps, so swapped stays false and the break fires early.', scope: 'main', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'n', value: '5' }, { name: 'i', value: '2' }, { name: 'swapped', value: 'false' }] },
            { line: 19, explain: 'Print the sorted array.', scope: 'main', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'n', value: '5' }], out: '[2, 4, 6, 7, 9]' },
          ],
        },
        {
          file: 'InsertionSort.java',
          code: `import java.util.Arrays;

public class InsertionSort {
    public static void main(String[] args) {
        int[] a = {8, 3, 6, 1};
        for (int i = 1; i < a.length; i++) {
            int key = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > key) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = key;
        }
        System.out.println(Arrays.toString(a));
    }
}`,
          steps: [
            { line: 5, explain: 'a gets 4 values. Index 0 is trivially a sorted prefix of one element.', scope: 'main', vars: [{ name: 'a', value: '{8, 3, 6, 1}' }] },
            { line: 7, explain: 'i = 1: key = a[1] = 3 — the next card to place into the sorted prefix.', scope: 'main', vars: [{ name: 'a', value: '{8, 3, 6, 1}' }, { name: 'i', value: '1' }, { name: 'key', value: '3' }] },
            { line: 9, explain: 'j = 0: a[0] = 8 > key = 3 — the while loop shifts values right.', scope: 'main', vars: [{ name: 'a', value: '{8, 3, 6, 1}' }, { name: 'i', value: '1' }, { name: 'j', value: '0' }, { name: 'key', value: '3' }] },
            { line: 10, explain: 'a[1] = a[0] = 8 — the 8 slides right, j drops to -1. The key\u2019s slot is now open.', scope: 'main', vars: [{ name: 'a', value: '{8, 8, 6, 1}' }, { name: 'i', value: '1' }, { name: 'j', value: '-1' }, { name: 'key', value: '3' }] },
            { line: 13, explain: 'j = -1, so the key lands at a[j + 1] = a[0] = 3 — prefix is [3, 8].', scope: 'main', vars: [{ name: 'a', value: '{3, 8, 6, 1}' }, { name: 'i', value: '1' }, { name: 'j', value: '-1' }, { name: 'key', value: '3' }] },
            { line: 7, explain: 'i = 2: key = a[2] = 6.', scope: 'main', vars: [{ name: 'a', value: '{3, 8, 6, 1}' }, { name: 'i', value: '2' }, { name: 'key', value: '6' }] },
            { line: 9, explain: 'j = 1: a[1] = 8 > 6 — shift again.', scope: 'main', vars: [{ name: 'a', value: '{3, 8, 6, 1}' }, { name: 'i', value: '2' }, { name: 'j', value: '1' }, { name: 'key', value: '6' }] },
            { line: 10, explain: 'a[2] = a[1] = 8, and j falls to 0.', scope: 'main', vars: [{ name: 'a', value: '{3, 8, 8, 1}' }, { name: 'i', value: '2' }, { name: 'j', value: '0' }, { name: 'key', value: '6' }] },
            { line: 9, explain: 'j = 0: a[0] = 3 > 6? False — the while loop exits, 6 belongs after the 3.', scope: 'main', vars: [{ name: 'a', value: '{3, 8, 8, 1}' }, { name: 'i', value: '2' }, { name: 'j', value: '0' }, { name: 'key', value: '6' }] },
            { line: 13, explain: 'a[j + 1] = a[1] = 6 — prefix is [3, 6, 8].', scope: 'main', vars: [{ name: 'a', value: '{3, 6, 8, 1}' }, { name: 'i', value: '2' }, { name: 'j', value: '0' }, { name: 'key', value: '6' }] },
            { line: 7, explain: 'i = 3: key = a[3] = 1 — the worst kind of key, smaller than everything.', scope: 'main', vars: [{ name: 'a', value: '{3, 6, 8, 1}' }, { name: 'i', value: '3' }, { name: 'key', value: '1' }] },
            { line: 10, explain: 'a[3] = a[2] = 8 shifts right, j drops to 1.', scope: 'main', vars: [{ name: 'a', value: '{3, 6, 8, 8}' }, { name: 'i', value: '3' }, { name: 'j', value: '1' }, { name: 'key', value: '1' }] },
            { line: 10, explain: 'a[2] = a[1] = 6 shifts right too, j drops to 0.', scope: 'main', vars: [{ name: 'a', value: '{3, 6, 6, 8}' }, { name: 'i', value: '3' }, { name: 'j', value: '0' }, { name: 'key', value: '1' }] },
            { line: 10, explain: 'a[1] = a[0] = 3 shifts right, j hits -1 — every prefix element was bigger than the key.', scope: 'main', vars: [{ name: 'a', value: '{3, 3, 6, 8}' }, { name: 'i', value: '3' }, { name: 'j', value: '-1' }, { name: 'key', value: '1' }] },
            { line: 13, explain: 'a[0] = 1 — the key lands at the front, and the array is sorted.', scope: 'main', vars: [{ name: 'a', value: '{1, 3, 6, 8}' }, { name: 'i', value: '3' }, { name: 'j', value: '-1' }, { name: 'key', value: '1' }] },
            { line: 15, explain: 'Print the result — three shifts for one key is exactly the reversed-input worst case.', scope: 'main', vars: [{ name: 'a', value: '{1, 3, 6, 8}' }], out: '[1, 3, 6, 8]' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Selection in motion',
      caption: 'Scan for the minimum, one swap per pass — the sorted prefix grows from the left.',
      preset: 'bars',
      initial: {
        note: 'Six bars: [5, 8, 2, 9, 1, 4]. Pass 1 scans all of them hunting the smallest value.',
        cells: [
          { value: '5', sub: '0' },
          { value: '8', sub: '1' },
          { value: '2', sub: '2' },
          { value: '9', sub: '3' },
          { value: '1', sub: '4' },
          { value: '4', sub: '5' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'Scanning all six bars: the smallest is 1 at index 4.',
          cells: [
            { value: '5', sub: '0' },
            { value: '8', sub: '1' },
            { value: '2', sub: '2' },
            { value: '9', sub: '3' },
            { value: '1', state: 'compare', sub: '4' },
            { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'i' },
            { index: 4, label: 'min' },
          ],
        },
        {
          note: 'Swap 5 and 1 — index 0 is final after exactly ONE swap.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '8', sub: '1' },
            { value: '2', sub: '2' },
            { value: '9', sub: '3' },
            { value: '5', state: 'active', sub: '4' },
            { value: '4', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'Pass 2 scans indexes 1..5: the smallest is 2 at index 2.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '8', sub: '1' },
            { value: '2', state: 'compare', sub: '2' },
            { value: '9', sub: '3' },
            { value: '5', sub: '4' },
            { value: '4', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'i' },
            { index: 2, label: 'min' },
          ],
        },
        {
          note: 'Swap 8 and 2 — two slots locked.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '2', state: 'done', sub: '1' },
            { value: '8', state: 'active', sub: '2' },
            { value: '9', sub: '3' },
            { value: '5', sub: '4' },
            { value: '4', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'Pass 3 scans indexes 2..5: the smallest is 4 at index 5.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '2', state: 'done', sub: '1' },
            { value: '8', sub: '2' },
            { value: '9', sub: '3' },
            { value: '5', sub: '4' },
            { value: '4', state: 'compare', sub: '5' },
          ],
          pointers: [
            { index: 2, label: 'i' },
            { index: 5, label: 'min' },
          ],
        },
        {
          note: 'Swap 8 and 4 — notice the 8 jumped right: selection sort is NOT stable.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '2', state: 'done', sub: '1' },
            { value: '4', state: 'done', sub: '2' },
            { value: '9', sub: '3' },
            { value: '5', sub: '4' },
            { value: '8', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'Pass 4 scans indexes 3..5: the smallest is 5 at index 4.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '2', state: 'done', sub: '1' },
            { value: '4', state: 'done', sub: '2' },
            { value: '9', sub: '3' },
            { value: '5', state: 'compare', sub: '4' },
            { value: '8', sub: '5' },
          ],
          pointers: [
            { index: 3, label: 'i' },
            { index: 4, label: 'min' },
          ],
        },
        {
          note: 'Swap 9 and 5 — four slots locked, two bars left.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '2', state: 'done', sub: '1' },
            { value: '4', state: 'done', sub: '2' },
            { value: '5', state: 'done', sub: '3' },
            { value: '9', state: 'active', sub: '4' },
            { value: '8', sub: '5' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'Last pass: the smaller of 9 and 8 is 8 — swap them and every slot is final. Exactly 5 swaps, one per pass, but about 15 comparisons: few swaps, many compares.',
          cells: [
            { value: '1', state: 'done', sub: '0' },
            { value: '2', state: 'done', sub: '1' },
            { value: '4', state: 'done', sub: '2' },
            { value: '5', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
            { value: '9', state: 'done', sub: '5' },
          ],
          pointers: [{ index: 5, label: 'min' }],
          output: ['[1, 2, 4, 5, 8, 9]'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Count the swaps bubble sort makes — inversions are the whole story.',
      file: 'Predict.java',
      hint: 'Bubble swap count = the number of out-of-order pairs. Count the inversions in {3, 7, 1, 5} — the array ends fully sorted.',
      code: `public class Predict {
    public static void main(String[] args) {
        int[] a = {3, 7, 1, 5};
        int swaps = 0;
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                    swaps++;
                }
            }
        }
        System.out.println("swaps: " + swaps);
        System.out.println(java.util.Arrays.toString(a));
    }
}`,
      output: ['swaps: 3', '[1, 3, 5, 7]'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'bubble', right: 'Swap neighbours until the biggest value bubbles to the end' },
        { left: 'selection', right: 'Hunt the minimum, swap it into place — one swap per pass' },
        { left: 'insertion', right: 'Take the next key and shift bigger values right to slot it in' },
        { left: 'swapped flag', right: 'Bubble\u2019s early exit — a clean pass means done, O(n) best case' },
        { left: 'in-place', right: 'Sorts inside the original array — O(1) extra memory' },
        { left: 'n - 1 swaps', right: 'Selection sort\u2019s maximum, no matter how scrambled the input' },
        { left: 'reversed input', right: 'Worst case for insertion sort — every key shifts past everything' },
        { left: 'O(n²)', right: 'All three basics in the worst case — fine for small arrays' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Bubble sort swaps neighbours; each pass locks the biggest remaining value at the right edge.',
        'The swapped flag turns an already-sorted array into one clean O(n) pass.',
        'Selection sort makes at most n - 1 swaps — best when writes are expensive — but always compares about n²/2 times.',
        'Insertion sort is the card-player\u2019s sort: shift bigger values right, drop the key in.',
        'Nearly-sorted input → insertion sort shines; reversed input → all three hit O(n²).',
        'All three are in-place with O(1) extra memory — and all three are the wrong tool beyond a few thousand elements.',
      ],
    },
  ],
};
