import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'efficient-sorting-algorithms',
  title: 'Efficient Sorting Algorithms',
  description:
    'Split [9,4,7,1,8,5] down to atoms, merge it back sorted — and watch a pivot re-partition the array around itself.',
  sections: [
    {
      kind: 'intro',
      title: 'Divide and conquer',
      lead: 'The O(n²) basics grow a sorted region one element at a time. The fast sorts split the whole problem in half — and halving is what turns quadratic into n log n.',
      points: [
        {
          heading: 'Merge sort: guaranteed',
          text: 'Split to single elements, merge sorted halves upward. O(n log n) on every input, stable — but it needs an O(n) auxiliary array.',
        },
        {
          heading: 'Quicksort: pivot rule',
          text: 'Partition around a pivot, park it, recurse on both sides. Average O(n log n) in-place with tiny constants; worst case O(n²).',
        },
        {
          heading: 'Lomuto partition',
          text: 'Pivot = last element. i banks everything ≤ pivot on the left; the pivot finally lands at p = i + 1, done forever.',
        },
        {
          heading: 'Java ships both ideas',
          text: 'Arrays.sort(int[]) runs dual-pivot quicksort on primitives; object arrays get TimSort — a stable merge-sort hybrid.',
        },
        {
          heading: 'The halving math',
          text: 'log₂(1,000,000) ≈ 20 levels. A million elements sort in about 20 rounds of linear work, not a million sweeps.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Partition in motion',
      caption: 'One Lomuto partition on [7, 2, 8, 5, 3, 6] — the pivot 6 ends up exactly where it belongs.',
      preset: 'bars',
      initial: {
        note: 'Partition around the last element: pivot = 6. i banks everything ≤ 6 on the left; j does the scanning.',
        cells: [
          { value: '7', sub: '0' },
          { value: '2', sub: '1' },
          { value: '8', sub: '2' },
          { value: '5', sub: '3' },
          { value: '3', sub: '4' },
          { value: '6', sub: '5' },
        ],
        pointers: [
          { index: 0, label: 'j' },
          { index: 5, label: 'pivot' },
        ],
      },
      steps: [
        {
          note: 'j = 0: 7 > 6 — 7 belongs on the big side. Skip it; i stays at -1.',
          cells: [
            { value: '7', state: 'compare', sub: '0' },
            { value: '2', sub: '1' },
            { value: '8', sub: '2' },
            { value: '5', sub: '3' },
            { value: '3', sub: '4' },
            { value: '6', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'j' },
            { index: 5, label: 'pivot' },
          ],
        },
        {
          note: 'j = 1: 2 ≤ 6 — grow the small zone: i = 0, swap a[0] and a[1]. Now 2 is banked on the left.',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '7', state: 'active', sub: '1' },
            { value: '8', sub: '2' },
            { value: '5', sub: '3' },
            { value: '3', sub: '4' },
            { value: '6', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'i' },
            { index: 1, label: 'j' },
            { index: 5, label: 'pivot' },
          ],
        },
        {
          note: 'j = 2: 8 > 6 — straight to the big side, no swap.',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '7', sub: '1' },
            { value: '8', state: 'compare', sub: '2' },
            { value: '5', sub: '3' },
            { value: '3', sub: '4' },
            { value: '6', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'i' },
            { index: 2, label: 'j' },
            { index: 5, label: 'pivot' },
          ],
        },
        {
          note: 'j = 3: 5 ≤ 6 — i = 1, swap 7 and 5. The small zone is [2, 5].',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '5', state: 'done', sub: '1' },
            { value: '8', state: 'active', sub: '2' },
            { value: '7', state: 'active', sub: '3' },
            { value: '3', sub: '4' },
            { value: '6', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'i' },
            { index: 3, label: 'j' },
            { index: 5, label: 'pivot' },
          ],
        },
        {
          note: 'j = 4: 3 ≤ 6 — i = 2, swap 8 and 3. Small zone is [2, 5, 3], and the scan is over.',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '5', state: 'done', sub: '1' },
            { value: '3', state: 'done', sub: '2' },
            { value: '7', sub: '3' },
            { value: '8', state: 'active', sub: '4' },
            { value: '6', sub: '5' },
          ],
          pointers: [
            { index: 2, label: 'i' },
            { index: 4, label: 'j' },
            { index: 5, label: 'pivot' },
          ],
        },
        {
          note: 'Swap the pivot with the first big value: 6 lands at index 3 — its final home in this slice.',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '5', state: 'done', sub: '1' },
            { value: '3', state: 'done', sub: '2' },
            { value: '6', state: 'compare', sub: '3' },
            { value: '8', sub: '4' },
            { value: '7', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'pivot' }],
        },
        {
          note: 'Everything left of p is ≤ 6, everything right is bigger — quicksort now recurses on [2, 5, 3] and [8, 7].',
          cells: [
            { value: '2', state: 'done', sub: '0' },
            { value: '5', state: 'done', sub: '1' },
            { value: '3', state: 'done', sub: '2' },
            { value: '6', state: 'done', sub: '3' },
            { value: '8', state: 'compare', sub: '4' },
            { value: '7', state: 'compare', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'p', tone: 'good' }],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Quicksort flow',
      caption: 'Each call partitions its slice, parks one pivot forever, then recurses on both sides.',
      nodes: [
        { id: 'start', label: 'quicksort(a, lo, hi)', shape: 'round', x: 450, y: 45 },
        { id: 'cond', label: 'lo < hi?', shape: 'diamond', x: 450, y: 150 },
        { id: 'base', label: 'return — 0 or 1 element', shape: 'rect', x: 780, y: 150 },
        { id: 'part', label: 'p = partition(a, lo, hi)', shape: 'rect', x: 450, y: 255 },
        { id: 'left', label: 'quicksort(a, lo, p - 1)', shape: 'rect', x: 210, y: 365 },
        { id: 'right', label: 'quicksort(a, p + 1, hi)', shape: 'rect', x: 690, y: 365 },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'base', label: 'no' },
        { from: 'cond', to: 'part', label: 'yes' },
        { from: 'part', to: 'left' },
        { from: 'part', to: 'right' },
        { from: 'left', to: 'start' },
        { from: 'right', to: 'start' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Quicksort partitioning first, then merge sort zipping two sorted halves — both print via Arrays.toString.',
      programs: [
        {
          file: 'QuickSort.java',
          code: `import java.util.Arrays;

public class QuickSort {
    static int partition(int[] a, int lo, int hi) {
        int pivot = a[hi];
        int i = lo - 1;
        for (int j = lo; j < hi; j++) {
            if (a[j] <= pivot) {
                int t = a[++i]; a[i] = a[j]; a[j] = t;
            }
        }
        int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t;
        return i + 1;
    }
    static void quickSort(int[] a, int lo, int hi) {
        if (lo >= hi) return;
        int p = partition(a, lo, hi);
        quickSort(a, lo, p - 1);
        quickSort(a, p + 1, hi);
    }
    public static void main(String[] args) {
        int[] a = {7, 2, 8, 5, 3, 6};
        quickSort(a, 0, 5);
        System.out.println(Arrays.toString(a));
    }
}`,
          steps: [
            { line: 22, explain: 'a gets 6 unsorted values.', scope: 'main', vars: [{ name: 'a', value: '{7, 2, 8, 5, 3, 6}' }] },
            { line: 23, explain: 'quickSort(a, 0, 5) — the whole array is the first slice.', scope: 'quickSort', vars: [{ name: 'a', value: '{7, 2, 8, 5, 3, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }] },
            { line: 16, explain: 'lo = 0 < hi = 5 — not the base case, so partition this slice.', scope: 'quickSort', vars: [{ name: 'a', value: '{7, 2, 8, 5, 3, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }] },
            { line: 17, explain: 'Call partition(a, 0, 5): pivot = a[5] = 6, and i starts at lo - 1 = -1.', scope: 'partition', vars: [{ name: 'a', value: '{7, 2, 8, 5, 3, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'pivot', value: '6' }, { name: 'i', value: '-1' }] },
            { line: 8, explain: 'j = 0: is a[0] = 7 <= 6? False — 7 stays on the big side.', scope: 'partition', vars: [{ name: 'a', value: '{7, 2, 8, 5, 3, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'pivot', value: '6' }, { name: 'i', value: '-1' }, { name: 'j', value: '0' }] },
            { line: 9, explain: 'j = 1: 2 <= 6 — ++i makes i = 0, then t swings a[0] and a[1]: the 2 is banked left.', scope: 'partition', vars: [{ name: 'a', value: '{2, 7, 8, 5, 3, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'pivot', value: '6' }, { name: 'i', value: '0' }, { name: 'j', value: '1' }, { name: 't', value: '7' }] },
            { line: 8, explain: 'j = 2: is 8 <= 6? False — skip.', scope: 'partition', vars: [{ name: 'a', value: '{2, 7, 8, 5, 3, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'pivot', value: '6' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }] },
            { line: 9, explain: 'j = 3: 5 <= 6 — i = 1, swap a[1] and a[3]. The small zone is [2, 5].', scope: 'partition', vars: [{ name: 'a', value: '{2, 5, 8, 7, 3, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'pivot', value: '6' }, { name: 'i', value: '1' }, { name: 'j', value: '3' }, { name: 't', value: '7' }] },
            { line: 9, explain: 'j = 4: 3 <= 6 — i = 2, swap a[2] and a[4]. The small zone is [2, 5, 3].', scope: 'partition', vars: [{ name: 'a', value: '{2, 5, 3, 7, 8, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'pivot', value: '6' }, { name: 'i', value: '2' }, { name: 'j', value: '4' }, { name: 't', value: '8' }] },
            { line: 12, explain: 'Scan done — swap a[i + 1] with the pivot: 6 lands at index 3, its final position.', scope: 'partition', vars: [{ name: 'a', value: '{2, 5, 3, 6, 8, 7}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'pivot', value: '6' }, { name: 'i', value: '2' }, { name: 't', value: '7' }] },
            { line: 13, explain: 'return i + 1 = 3 — p = 3. Back in quickSort with a parked pivot.', scope: 'quickSort', vars: [{ name: 'a', value: '{2, 5, 3, 6, 8, 7}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'p', value: '3' }] },
            { line: 18, explain: 'quickSort(a, 0, 2) recurses left: pivot 3 parks at index 1, leaving [2, 3, 5] sorted.', scope: 'quickSort', vars: [{ name: 'a', value: '{2, 3, 5, 6, 8, 7}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'p', value: '3' }] },
            { line: 19, explain: 'quickSort(a, 4, 5) recurses right: pivot 7 parks at index 4, and every element is final.', scope: 'quickSort', vars: [{ name: 'a', value: '{2, 3, 5, 6, 7, 8}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'p', value: '3' }] },
            { line: 24, explain: 'Print the sorted array — one partition pass, two small recursions, done.', scope: 'main', vars: [{ name: 'a', value: '{2, 3, 5, 6, 7, 8}' }], out: '[2, 3, 5, 6, 7, 8]' },
          ],
        },
        {
          file: 'MergeSort.java',
          code: `import java.util.Arrays;

public class MergeSort {
    static void merge(int[] a, int lo, int mid, int hi) {
        int[] left = Arrays.copyOfRange(a, lo, mid + 1);
        int[] right = Arrays.copyOfRange(a, mid + 1, hi + 1);
        int i = 0, j = 0, k = lo;
        while (i < left.length && j < right.length)
            a[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        while (i < left.length) a[k++] = left[i++];
        while (j < right.length) a[k++] = right[j++];
    }
    static void mergeSort(int[] a, int lo, int hi) {
        if (lo >= hi) return;
        int mid = (lo + hi) / 2;
        mergeSort(a, lo, mid);
        mergeSort(a, mid + 1, hi);
        merge(a, lo, mid, hi);
    }
    public static void main(String[] args) {
        int[] a = {9, 4, 7, 1, 8, 5};
        mergeSort(a, 0, 5);
        System.out.println(Arrays.toString(a));
    }
}`,
          steps: [
            { line: 21, explain: 'a gets 6 unsorted values.', scope: 'main', vars: [{ name: 'a', value: '{9, 4, 7, 1, 8, 5}' }] },
            { line: 22, explain: 'mergeSort(a, 0, 5) — the top call owns the whole array.', scope: 'mergeSort', vars: [{ name: 'a', value: '{9, 4, 7, 1, 8, 5}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }] },
            { line: 15, explain: 'mid = (0 + 5) / 2 = 2 — the split point (floored).', scope: 'mergeSort', vars: [{ name: 'a', value: '{9, 4, 7, 1, 8, 5}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'mid', value: '2' }] },
            { line: 16, explain: 'mergeSort(a, 0, 2) recurses on the left half {9, 4, 7} — it splits to singles and merges back as [4, 7, 9].', scope: 'mergeSort', vars: [{ name: 'a', value: '{4, 7, 9, 1, 8, 5}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'mid', value: '2' }] },
            { line: 17, explain: 'mergeSort(a, 3, 5) recurses on the right half {1, 8, 5} — it merges back as [1, 5, 8].', scope: 'mergeSort', vars: [{ name: 'a', value: '{4, 7, 9, 1, 5, 8}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '5' }, { name: 'mid', value: '2' }] },
            { line: 18, explain: 'Both halves are sorted — now merge(a, 0, 2, 5) stitches them together.', scope: 'merge', vars: [{ name: 'a', value: '{4, 7, 9, 1, 5, 8}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }] },
            { line: 5, explain: 'Copy the halves out: left = [4, 7, 9], right = [1, 5, 8]. The O(n) auxiliary arrays are the price of merging.', scope: 'merge', vars: [{ name: 'a', value: '{4, 7, 9, 1, 5, 8}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'left', value: '[4, 7, 9]' }, { name: 'right', value: '[1, 5, 8]' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }, { name: 'k', value: '0' }] },
            { line: 9, explain: 'left[0] = 4 vs right[0] = 1 — 1 is smaller, so a[0] = 1 and j steps on.', scope: 'merge', vars: [{ name: 'a', value: '{1, 7, 9, 1, 5, 8}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'left', value: '[4, 7, 9]' }, { name: 'right', value: '[1, 5, 8]' }, { name: 'i', value: '0' }, { name: 'j', value: '1' }, { name: 'k', value: '1' }] },
            { line: 9, explain: '4 vs 5 — 4 wins: a[1] = 4 and i steps on.', scope: 'merge', vars: [{ name: 'a', value: '{1, 4, 9, 1, 5, 8}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'left', value: '[4, 7, 9]' }, { name: 'right', value: '[1, 5, 8]' }, { name: 'i', value: '1' }, { name: 'j', value: '1' }, { name: 'k', value: '2' }] },
            { line: 9, explain: '7 vs 5 — 5 wins: a[2] = 5 and j steps on.', scope: 'merge', vars: [{ name: 'a', value: '{1, 4, 5, 1, 5, 8}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'left', value: '[4, 7, 9]' }, { name: 'right', value: '[1, 5, 8]' }, { name: 'i', value: '1' }, { name: 'j', value: '2' }, { name: 'k', value: '3' }] },
            { line: 9, explain: '7 vs 8 — 7 wins: a[3] = 7 and i steps on.', scope: 'merge', vars: [{ name: 'a', value: '{1, 4, 5, 7, 5, 8}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'left', value: '[4, 7, 9]' }, { name: 'right', value: '[1, 5, 8]' }, { name: 'i', value: '2' }, { name: 'j', value: '2' }, { name: 'k', value: '4' }] },
            { line: 9, explain: '9 vs 8 — 8 wins: a[4] = 8, j hits right.length — the right half is exhausted.', scope: 'merge', vars: [{ name: 'a', value: '{1, 4, 5, 7, 8, 8}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'left', value: '[4, 7, 9]' }, { name: 'right', value: '[1, 5, 8]' }, { name: 'i', value: '2' }, { name: 'j', value: '3' }, { name: 'k', value: '5' }] },
            { line: 10, explain: 'Only 9 is left in the left half — copy it straight into a[5]. Merge complete.', scope: 'merge', vars: [{ name: 'a', value: '{1, 4, 5, 7, 8, 9}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'left', value: '[4, 7, 9]' }, { name: 'right', value: '[1, 5, 8]' }, { name: 'i', value: '3' }, { name: 'j', value: '3' }, { name: 'k', value: '6' }] },
            { line: 23, explain: 'Print the sorted array — five comparisons in the final merge, O(n log n) overall.', scope: 'main', vars: [{ name: 'a', value: '{1, 4, 5, 7, 8, 9}' }], out: '[1, 4, 5, 7, 8, 9]' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Merge tree',
      caption: 'The full recursion of [9, 4, 7, 1, 8, 5] — splits dive down, merges climb back up.',
      preset: 'tree',
      initial: {
        note: 'Six elements walk in: [9, 4, 7, 1, 8, 5]. Merge sort splits first and sorts later.',
        nodes: [
          { id: 'root', label: '9,4,7,1,8,5', x: 50, y: 12 },
        ],
        edges: [],
      },
      steps: [
        {
          note: 'mid = 2 — left half [9, 4, 7], right half [1, 8, 5]. Recursion always dives left first.',
          nodes: [
            { id: 'root', label: '9,4,7,1,8,5', x: 50, y: 12, state: 'active' },
            { id: 'a', label: '9,4,7', x: 25, y: 42 },
            { id: 'b', label: '1,8,5', x: 75, y: 42 },
          ],
          edges: [
            { from: 'root', to: 'a', state: 'active' },
            { from: 'root', to: 'b', state: 'active' },
          ],
        },
        {
          note: 'Every half splits again — mid = (lo + hi) / 2, always floored.',
          nodes: [
            { id: 'root', label: '9,4,7,1,8,5', x: 50, y: 12, state: 'active' },
            { id: 'a', label: '9,4,7', x: 25, y: 42, state: 'active' },
            { id: 'b', label: '1,8,5', x: 75, y: 42, state: 'active' },
            { id: 'a1', label: '9,4', x: 13, y: 70 },
            { id: 'a2', label: '7', x: 37, y: 70 },
            { id: 'b1', label: '1,8', x: 62, y: 70 },
            { id: 'b2', label: '5', x: 87, y: 70 },
          ],
          edges: [
            { from: 'root', to: 'a', state: 'active' },
            { from: 'root', to: 'b', state: 'active' },
            { from: 'a', to: 'a1', state: 'active' },
            { from: 'a', to: 'a2', state: 'active' },
            { from: 'b', to: 'b1', state: 'active' },
            { from: 'b', to: 'b2', state: 'active' },
          ],
        },
        {
          note: 'Splits stop at single elements — a one-element array is already sorted, so the leaves are done.',
          nodes: [
            { id: 'root', label: '9,4,7,1,8,5', x: 50, y: 12, state: 'active' },
            { id: 'a', label: '9,4,7', x: 25, y: 42, state: 'active' },
            { id: 'b', label: '1,8,5', x: 75, y: 42, state: 'active' },
            { id: 'a1', label: '9,4', x: 13, y: 70, state: 'active' },
            { id: 'a2', label: '7', x: 37, y: 70, state: 'done' },
            { id: 'b1', label: '1,8', x: 62, y: 70, state: 'active' },
            { id: 'b2', label: '5', x: 87, y: 70, state: 'done' },
            { id: 'a1a', label: '9', x: 6, y: 90, state: 'done' },
            { id: 'a1b', label: '4', x: 20, y: 90, state: 'done' },
            { id: 'b1a', label: '1', x: 55, y: 90, state: 'done' },
            { id: 'b1b', label: '8', x: 69, y: 90, state: 'done' },
          ],
          edges: [
            { from: 'root', to: 'a', state: 'active' },
            { from: 'root', to: 'b', state: 'active' },
            { from: 'a', to: 'a1', state: 'active' },
            { from: 'a', to: 'a2', state: 'active' },
            { from: 'b', to: 'b1', state: 'active' },
            { from: 'b', to: 'b2', state: 'active' },
            { from: 'a1', to: 'a1a', state: 'active' },
            { from: 'a1', to: 'a1b', state: 'active' },
            { from: 'b1', to: 'b1a', state: 'active' },
            { from: 'b1', to: 'b1b', state: 'active' },
          ],
        },
        {
          note: 'First merges, bottom-up: 4 < 9 → [4, 9]; 1 < 8 → [1, 8].',
          nodes: [
            { id: 'root', label: '9,4,7,1,8,5', x: 50, y: 12, state: 'active' },
            { id: 'a', label: '9,4,7', x: 25, y: 42, state: 'active' },
            { id: 'b', label: '1,8,5', x: 75, y: 42, state: 'active' },
            { id: 'a1', label: '4,9', x: 13, y: 70, state: 'active' },
            { id: 'a2', label: '7', x: 37, y: 70, state: 'done' },
            { id: 'b1', label: '1,8', x: 62, y: 70, state: 'active' },
            { id: 'b2', label: '5', x: 87, y: 70, state: 'done' },
            { id: 'a1a', label: '9', x: 6, y: 90, state: 'dim' },
            { id: 'a1b', label: '4', x: 20, y: 90, state: 'dim' },
            { id: 'b1a', label: '1', x: 55, y: 90, state: 'dim' },
            { id: 'b1b', label: '8', x: 69, y: 90, state: 'dim' },
          ],
          edges: [
            { from: 'root', to: 'a', state: 'active' },
            { from: 'root', to: 'b', state: 'active' },
            { from: 'a', to: 'a1', state: 'active' },
            { from: 'a', to: 'a2', state: 'active' },
            { from: 'b', to: 'b1', state: 'active' },
            { from: 'b', to: 'b2', state: 'active' },
            { from: 'a1', to: 'a1a', state: 'done' },
            { from: 'a1', to: 'a1b', state: 'done' },
            { from: 'b1', to: 'b1a', state: 'done' },
            { from: 'b1', to: 'b1b', state: 'done' },
          ],
        },
        {
          note: 'Merge [4, 9] with [7] → [4, 7, 9]; merge [1, 8] with [5] → [1, 5, 8].',
          nodes: [
            { id: 'root', label: '9,4,7,1,8,5', x: 50, y: 12, state: 'active' },
            { id: 'a', label: '4,7,9', x: 25, y: 42, state: 'active' },
            { id: 'b', label: '1,5,8', x: 75, y: 42, state: 'active' },
            { id: 'a1', label: '4,9', x: 13, y: 70, state: 'done' },
            { id: 'a2', label: '7', x: 37, y: 70, state: 'dim' },
            { id: 'b1', label: '1,8', x: 62, y: 70, state: 'done' },
            { id: 'b2', label: '5', x: 87, y: 70, state: 'dim' },
            { id: 'a1a', label: '9', x: 6, y: 90, state: 'dim' },
            { id: 'a1b', label: '4', x: 20, y: 90, state: 'dim' },
            { id: 'b1a', label: '1', x: 55, y: 90, state: 'dim' },
            { id: 'b1b', label: '8', x: 69, y: 90, state: 'dim' },
          ],
          edges: [
            { from: 'root', to: 'a', state: 'active' },
            { from: 'root', to: 'b', state: 'active' },
            { from: 'a', to: 'a1', state: 'done' },
            { from: 'a', to: 'a2', state: 'done' },
            { from: 'b', to: 'b1', state: 'done' },
            { from: 'b', to: 'b2', state: 'done' },
            { from: 'a1', to: 'a1a', state: 'done' },
            { from: 'a1', to: 'a1b', state: 'done' },
            { from: 'b1', to: 'b1a', state: 'done' },
            { from: 'b1', to: 'b1b', state: 'done' },
          ],
        },
        {
          note: 'Final merge stitches both sorted halves — five comparisons and it is sorted. About 3 levels of splitting with linear merging per level: O(n log n) on every input, guaranteed.',
          nodes: [
            { id: 'root', label: '1,4,5,7,8,9', x: 50, y: 12, state: 'done' },
            { id: 'a', label: '4,7,9', x: 25, y: 42, state: 'done' },
            { id: 'b', label: '1,5,8', x: 75, y: 42, state: 'done' },
            { id: 'a1', label: '4,9', x: 13, y: 70, state: 'done' },
            { id: 'a2', label: '7', x: 37, y: 70, state: 'done' },
            { id: 'b1', label: '1,8', x: 62, y: 70, state: 'done' },
            { id: 'b2', label: '5', x: 87, y: 70, state: 'done' },
            { id: 'a1a', label: '9', x: 6, y: 90, state: 'done' },
            { id: 'a1b', label: '4', x: 20, y: 90, state: 'done' },
            { id: 'b1a', label: '1', x: 55, y: 90, state: 'done' },
            { id: 'b1b', label: '8', x: 69, y: 90, state: 'done' },
          ],
          edges: [
            { from: 'root', to: 'a', state: 'done' },
            { from: 'root', to: 'b', state: 'done' },
            { from: 'a', to: 'a1', state: 'done' },
            { from: 'a', to: 'a2', state: 'done' },
            { from: 'b', to: 'b1', state: 'done' },
            { from: 'b', to: 'b2', state: 'done' },
            { from: 'a1', to: 'a1a', state: 'done' },
            { from: 'a1', to: 'a1b', state: 'done' },
            { from: 'b1', to: 'b1a', state: 'done' },
            { from: 'b1', to: 'b1b', state: 'done' },
          ],
          output: ['[1, 4, 5, 7, 8, 9]'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Run one Lomuto partition by hand — track i, then compute where the pivot parks.',
      file: 'Predict.java',
      hint: 'i counts the values ≤ 5 banked on the left; p = i + 1 is where the pivot lands. Watch the swaps shuffle 9 and 1 around.',
      code: `public class Predict {
    public static void main(String[] args) {
        int[] a = {4, 9, 2, 7, 1, 5};
        int pivot = a[5], i = -1;
        for (int j = 0; j < 5; j++) {
            if (a[j] <= pivot) {
                int t = a[++i]; a[i] = a[j]; a[j] = t;
            }
        }
        int t = a[i + 1]; a[i + 1] = a[5]; a[5] = t;
        System.out.println("p = " + (i + 1));
        System.out.println(java.util.Arrays.toString(a));
    }
}`,
      output: ['p = 3', '[4, 2, 1, 5, 9, 7]'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'divide & conquer', right: 'Split the problem, solve the halves, stitch them back together' },
        { left: 'pivot', right: 'The value Lomuto partition whirls the array around — always a[hi] here' },
        { left: 'O(n log n)', right: 'Merge sort\u2019s bill on every input — no bad days, no exceptions' },
        { left: 'stable', right: 'Equal values keep their original order — merge sort\u2019s superpower' },
        { left: 'aux array', right: 'Merge sort copies halves out before zipping — O(n) extra memory' },
        { left: 'p = i + 1', right: 'The pivot\u2019s final index after partition banks i values ≤ pivot' },
        { left: 'Arrays.sort', right: 'Dual-pivot quicksort for int[] — TimSort, a stable merge hybrid, for objects' },
        { left: 'O(n²) worst', right: 'Quicksort fed a sorted array with the last-element pivot rule' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Merge sort is O(n log n) on every input and stable — the price is an O(n) auxiliary array.',
        'Quicksort partitions around a pivot: everything ≤ pivot goes left, the pivot parks at p = i + 1.',
        'Lomuto partition: pivot = last element, i banks the small values, one final swap seats the pivot.',
        'Quicksort averages O(n log n) in-place — but a lazy pivot on sorted input degrades it to O(n²).',
        'Arrays.sort(int[]) runs dual-pivot quicksort; object arrays get TimSort, a stable merge-sort hybrid.',
        'Halving the range gives about log₂n recursion levels — 1,000,000 elements need roughly 20.',
      ],
    },
  ],
};
