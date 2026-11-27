import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'efficient-sorting-algorithms',
  title: 'Efficient Sorting Algorithms',
  description:
    'Watch a pivot land in its final home and eight bars split, zip and merge into O(n log n) order.',
  sections: [
    {
      kind: 'intro',
      title: 'Divide and conquer',
      lead: 'When n hits a million, O(n²) sorting needs a trillion comparisons. Divide and conquer gets there in about twenty million — split, solve the halves, zip them back.',
      points: [
        {
          heading: 'n work × log n levels',
          text: 'Halving the problem log₂n times, with a linear pass at each level, gives O(n log n): 1,000,000 items take ~20 million steps instead of a trillion.',
        },
        {
          heading: 'Merge sort',
          text: 'Split down to singles, then zip sorted halves together. Guaranteed O(n log n) and stable — but it pays O(n) auxiliary memory for the merge.',
        },
        {
          heading: 'Quick sort',
          text: 'Pick a pivot, partition so everything ≤ pivot sits left and everything > pivot sits right, then recurse on both sides. In-place and cache-friendly.',
        },
        {
          heading: 'Lomuto partition',
          text: 'One pass: i guards the ≤-zone, j scans. Each a[j] ≤ pivot grows the zone with a swap; one final swap drops the pivot between the zones — its forever home.',
        },
        {
          heading: 'The catch',
          text: 'Quick sort degrades to O(n²) on sorted input with a last-element pivot; merge sort never degrades. std::sort is introsort: quicksort with a heapsort fallback.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Partition in motion',
      caption: 'Lomuto partition on six bars — pivot 5 slides into its final home in one linear pass.',
      preset: 'bars',
      initial: {
        note: 'Lomuto partition: pivot = last bar (5). i guards the ≤-zone — empty for now (i = -1) — while j scans left to right.',
        cells: [
          { value: '6', sub: '0' },
          { value: '3', sub: '1' },
          { value: '8', sub: '2' },
          { value: '2', sub: '3' },
          { value: '9', sub: '4' },
          { value: '5', state: 'active', sub: '5' },
        ],
        pointers: [{ index: 5, label: 'pivot' }],
      },
      steps: [
        {
          note: 'j=0: 6 > 5 → 6 belongs right of the pivot; the ≤-zone stays empty.',
          cells: [
            { value: '6', state: 'compare', sub: '0' }, { value: '3', sub: '1' },
            { value: '8', sub: '2' }, { value: '2', sub: '3' }, { value: '9', sub: '4' },
            { value: '5', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'j' }, { index: 5, label: 'pivot' }],
        },
        {
          note: 'j=1: 3 ≤ 5 → grow the zone: i moves to 0 and 3 will swap into slot 0.',
          cells: [
            { value: '6', sub: '0' }, { value: '3', state: 'compare', sub: '1' },
            { value: '8', sub: '2' }, { value: '2', sub: '3' }, { value: '9', sub: '4' },
            { value: '5', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'j' }, { index: 5, label: 'pivot' }],
        },
        {
          note: 'Swapped — zone = {3}. Everything green is guaranteed ≤ 5.',
          cells: [
            { value: '3', state: 'done', sub: '0' }, { value: '6', sub: '1' },
            { value: '8', sub: '2' }, { value: '2', sub: '3' }, { value: '9', sub: '4' },
            { value: '5', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'i' }, { index: 1, label: 'j' }, { index: 5, label: 'pivot' }],
        },
        {
          note: 'j=2: 8 > 5 → skip; i holds at 0.',
          cells: [
            { value: '3', state: 'done', sub: '0' }, { value: '6', sub: '1' },
            { value: '8', state: 'compare', sub: '2' }, { value: '2', sub: '3' },
            { value: '9', sub: '4' }, { value: '5', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'i' }, { index: 2, label: 'j' }, { index: 5, label: 'pivot' }],
        },
        {
          note: 'j=3: 2 ≤ 5 → i moves to 1; swap 2 with 6.',
          cells: [
            { value: '3', state: 'done', sub: '0' }, { value: '6', sub: '1' },
            { value: '8', sub: '2' }, { value: '2', state: 'compare', sub: '3' },
            { value: '9', sub: '4' }, { value: '5', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'i' }, { index: 3, label: 'j' }, { index: 5, label: 'pivot' }],
        },
        {
          note: 'Swapped — zone = {3, 2}. 8 and 6 wait on the > side.',
          cells: [
            { value: '3', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' },
            { value: '8', sub: '2' }, { value: '6', sub: '3' }, { value: '9', sub: '4' },
            { value: '5', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'i' }, { index: 3, label: 'j' }, { index: 5, label: 'pivot' }],
        },
        {
          note: 'j=4: 9 > 5 → skip. Scan over: i = 1, so the pivot belongs at index i+1 = 2.',
          cells: [
            { value: '3', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' },
            { value: '8', sub: '2' }, { value: '6', sub: '3' },
            { value: '9', state: 'compare', sub: '4' }, { value: '5', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'i' }, { index: 4, label: 'j' }, { index: 5, label: 'pivot' }],
        },
        {
          note: 'One last swap drops the pivot: a[2] ↔ a[5] → {3, 2, 5, 6, 9, 8}. 5 lands at index 2.',
          cells: [
            { value: '3', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' },
            { value: '5', state: 'done', sub: '2' }, { value: '6', sub: '3' },
            { value: '9', sub: '4' }, { value: '8', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'pivot' }],
        },
        {
          note: 'Partition done: everything left of index 2 is ≤ 5, everything right is > 5. Recursion now sorts {3, 2} and {6, 9, 8} separately.',
          cells: [
            { value: '3', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' },
            { value: '5', state: 'done', sub: '2' }, { value: '6', sub: '3' },
            { value: '9', sub: '4' }, { value: '8', sub: '5' },
          ],
          pointers: [],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The merge zip',
      caption: 'The merge is the whole trick — two sorted halves zip into one in a single linear pass.',
      stages: [
        {
          id: 'halves',
          label: 'Two sorted halves',
          sub: 'L {3, 7, 10} · R {1, 4, 7}',
          detail: 'Recursion has already sorted each half — merging only ever compares the two front values.',
        },
        {
          id: 's1',
          label: '1 < 3 → take 1',
          sub: 'R front wins',
          detail: 'R’s 1 leaves first and lands in the output; R advances to 4.',
        },
        {
          id: 's2',
          label: '3 < 4 → take 3',
          sub: 'L front wins',
          detail: '3 beats everything R can show — L’s front leaves; L advances to 7.',
        },
        {
          id: 's3',
          label: '4 < 7 → take 4',
          sub: 'R front wins',
          detail: '4 leaves R; R advances to 7.',
        },
        {
          id: 's4',
          label: '7 vs 7 → take L',
          sub: 'tie → left wins',
          detail: 'L[p] <= R[q] takes the LEFT 7 first — that tie rule is exactly what makes merge sort stable.',
        },
        {
          id: 's5',
          label: '7 < 10 → take R',
          sub: 'R front wins',
          detail: 'R’s last 7 leaves; R is now empty, so the compare loop stops.',
        },
        {
          id: 'drain',
          label: 'Drain L',
          sub: 'copy the 10',
          detail: 'One half spent → copy the leftovers in one pass. Forgetting this drain is the classic merge bug.',
        },
      ],
      finalLabel: '1 3 4 7 7 10',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Full Lomuto quicksort on {7, 2, 9, 4, 6}; then the merge pass that stitches two pre-sorted halves with a stable tie rule.',
      programs: [
        {
          file: 'quickSort.cpp',
          code: `#include <iostream>
using namespace std;

void quickSort(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] <= pivot) {
            i++;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t;
    quickSort(a, lo, i);
    quickSort(a, i + 2, hi);
}

int main() {
    int a[] = {7, 2, 9, 4, 6};
    quickSort(a, 0, 4);
    for (int k = 0; k < 5; k++) cout << a[k] << " ";
    return 0;
}`,
          steps: [
            { line: 18, explain: 'a = {7, 2, 9, 4, 6} — five values for Lomuto quicksort.', scope: 'main', vars: [{ name: 'a', value: '{7, 2, 9, 4, 6}' }] },
            { line: 19, explain: 'quickSort(a, 0, 4) — a frame opens for the whole array.', scope: 'quickSort(0, 4)', vars: [{ name: 'a', value: '{7, 2, 9, 4, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '4' }] },
            { line: 6, explain: 'pivot = a[4] = 6 (last element); i = lo - 1 = -1 — the ≤-zone starts empty.', scope: 'quickSort(0, 4)', vars: [{ name: 'a', value: '{7, 2, 9, 4, 6}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '4' }, { name: 'pivot', value: '6' }, { name: 'i', value: '-1' }] },
            { line: 8, explain: 'j=0: a[0] = 7 ≤ 6? No — 7 stays right of the future pivot.', scope: 'quickSort(0, 4)', vars: [{ name: 'a', value: '{7, 2, 9, 4, 6}' }, { name: 'pivot', value: '6' }, { name: 'i', value: '-1' }, { name: 'j', value: '0' }] },
            { line: 8, explain: 'j=1: a[1] = 2 ≤ 6 → the zone grows: i becomes 0 and 2 swaps into slot 0: {2, 7, 9, 4, 6}.', scope: 'quickSort(0, 4)', vars: [{ name: 'a', value: '{2, 7, 9, 4, 6}' }, { name: 'pivot', value: '6' }, { name: 'i', value: '0' }, { name: 'j', value: '1' }] },
            { line: 8, explain: 'j=2: 9 ≤ 6? No — skip.', scope: 'quickSort(0, 4)', vars: [{ name: 'a', value: '{2, 7, 9, 4, 6}' }, { name: 'pivot', value: '6' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }] },
            { line: 8, explain: 'j=3: a[3] = 4 ≤ 6 → zone grows again: i → 1, and 4 swaps with 7: {2, 4, 9, 7, 6}.', scope: 'quickSort(0, 4)', vars: [{ name: 'a', value: '{2, 4, 9, 7, 6}' }, { name: 'pivot', value: '6' }, { name: 'i', value: '1' }, { name: 'j', value: '3' }] },
            { line: 12, explain: 'Scan done — the pivot swap: a[2] ↔ a[4] → {2, 4, 6, 7, 9}. Pivot 6 lands at index i+1 = 2, its final home.', scope: 'quickSort(0, 4)', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '4' }, { name: 'pivot', value: '6' }, { name: 'i', value: '1' }] },
            { line: 13, explain: 'Recurse left: quickSort(a, 0, 1) sorts {2, 4}.', scope: 'quickSort(0, 1)', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '1' }] },
            { line: 6, explain: 'pivot = a[1] = 4; i = -1.', scope: 'quickSort(0, 1)', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '1' }, { name: 'pivot', value: '4' }, { name: 'i', value: '-1' }] },
            { line: 8, explain: 'j=0: 2 ≤ 4 → i = 0 — but i == j, so the swap is a self-swap: nothing moves. Pivot 4 was already home.', scope: 'quickSort(0, 1)', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'pivot', value: '4' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }] },
            { line: 13, explain: 'quickSort(a, 0, -1): lo ≥ hi at line 5 — dead call, returns instantly (base case).', scope: 'quickSort(0, 1)', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'lo', value: '0' }, { name: 'i', value: '0' }] },
            { line: 14, explain: 'quickSort(a, 2, 1): also lo ≥ hi → returns. {2, 4} is fully sorted.', scope: 'quickSort(0, 1)', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }] },
            { line: 14, explain: 'Back in the top frame: quickSort(a, 3, 4) sorts the right piece {7, 9} — pivot 9, 7 self-swaps into place, base cases return. Sorted.', scope: 'quickSort(3, 4)', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }, { name: 'lo', value: '3' }, { name: 'hi', value: '4' }, { name: 'pivot', value: '9' }, { name: 'i', value: '3' }, { name: 'j', value: '3' }] },
            { line: 20, explain: 'Print the sorted array.', scope: 'main', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }], out: '2 4 6 7 9' },
            { line: 21, explain: 'return 0 — every pivot landed in its final home and each side shrank fast.', scope: 'main', vars: [{ name: 'a', value: '{2, 4, 6, 7, 9}' }] },
          ],
        },
        {
          file: 'merge.cpp',
          code: `#include <iostream>
using namespace std;

void merge(int a[], int lo, int mid, int hi) {
    int n1 = mid - lo + 1, n2 = hi - mid;
    int L[10], R[10];
    for (int k = 0; k < n1; k++) L[k] = a[lo + k];
    for (int k = 0; k < n2; k++) R[k] = a[mid + 1 + k];
    int p = 0, q = 0, k = lo;
    while (p < n1 && q < n2)
        a[k++] = (L[p] <= R[q]) ? L[p++] : R[q++];
    while (p < n1) a[k++] = L[p++];
    while (q < n2) a[k++] = R[q++];
}

int main() {
    int a[] = {3, 7, 10, 1, 4, 7};
    merge(a, 0, 2, 5);
    for (int k = 0; k < 6; k++) cout << a[k] << " ";
    return 0;
}`,
          steps: [
            { line: 17, explain: 'a = {3, 7, 10, 1, 4, 7}: two sorted halves — a[0..2] = {3, 7, 10} and a[3..5] = {1, 4, 7}.', scope: 'main', vars: [{ name: 'a', value: '{3, 7, 10, 1, 4, 7}' }] },
            { line: 18, explain: 'merge(a, 0, 2, 5) — zip halves [0..2] and [3..5] back together. The recursion already sorted them.', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{3, 7, 10, 1, 4, 7}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }] },
            { line: 5, explain: 'n1 = 3 (left half) and n2 = 3 (right half).', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{3, 7, 10, 1, 4, 7}' }, { name: 'lo', value: '0' }, { name: 'mid', value: '2' }, { name: 'hi', value: '5' }, { name: 'n1', value: '3' }, { name: 'n2', value: '3' }] },
            { line: 7, explain: 'L = {3, 7, 10} — the left half is copied to scratch space.', scope: 'merge(0, 2, 5)', vars: [{ name: 'n1', value: '3' }, { name: 'n2', value: '3' }, { name: 'L', value: '{3, 7, 10}' }] },
            { line: 8, explain: 'R = {1, 4, 7} — right half copied too. From here a gets overwritten safely.', scope: 'merge(0, 2, 5)', vars: [{ name: 'L', value: '{3, 7, 10}' }, { name: 'R', value: '{1, 4, 7}' }] },
            { line: 9, explain: 'p = 0, q = 0, k = 0 — two racers at the fronts, one writer at k.', scope: 'merge(0, 2, 5)', vars: [{ name: 'L', value: '{3, 7, 10}' }, { name: 'R', value: '{1, 4, 7}' }, { name: 'p', value: '0' }, { name: 'q', value: '0' }, { name: 'k', value: '0' }] },
            { line: 11, explain: 'L[0]=3 vs R[0]=1: 3 ≤ 1 is false → R wins; a[0] = 1 and q advances.', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{1, 7, 10, 1, 4, 7}' }, { name: 'L', value: '{3, 7, 10}' }, { name: 'R', value: '{1, 4, 7}' }, { name: 'p', value: '0' }, { name: 'q', value: '1' }, { name: 'k', value: '1' }] },
            { line: 11, explain: '3 vs 4: 3 ≤ 4 → L wins; a[1] = 3, p advances. The <= makes LEFT win ties — that’s merge sort’s stability.', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{1, 3, 10, 1, 4, 7}' }, { name: 'p', value: '1' }, { name: 'q', value: '1' }, { name: 'k', value: '2' }] },
            { line: 11, explain: '7 vs 4: R wins; a[2] = 4, q advances.', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{1, 3, 4, 1, 4, 7}' }, { name: 'p', value: '1' }, { name: 'q', value: '2' }, { name: 'k', value: '3' }] },
            { line: 11, explain: '7 vs 7 — a tie: L[p] <= R[q] is true, so the LEFT 7 goes first, keeping equal keys in their original order.', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{1, 3, 4, 7, 4, 7}' }, { name: 'p', value: '2' }, { name: 'q', value: '2' }, { name: 'k', value: '4' }] },
            { line: 11, explain: '10 vs 7: R’s last 7 lands at a[4]; q hits n2 — R is spent, the compare loop stops.', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{1, 3, 4, 7, 7, 7}' }, { name: 'p', value: '2' }, { name: 'q', value: '3' }, { name: 'k', value: '5' }] },
            { line: 12, explain: 'Drain L’s leftover: a[5] = 10. Forgetting this loop is the classic merge bug — values would silently vanish.', scope: 'merge(0, 2, 5)', vars: [{ name: 'a', value: '{1, 3, 4, 7, 7, 10}' }, { name: 'p', value: '3' }, { name: 'q', value: '3' }, { name: 'k', value: '6' }] },
            { line: 19, explain: 'Back in main — print the merged array.', scope: 'main', vars: [{ name: 'a', value: '{1, 3, 4, 7, 7, 10}' }], out: '1 3 4 7 7 10' },
            { line: 20, explain: 'return 0 — one linear pass merged 3+3 values; no element was compared twice.', scope: 'main', vars: [{ name: 'a', value: '{1, 3, 4, 7, 7, 10}' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Merge recursion tree',
      caption: 'Eight values split down to singles, then zip back up — three merge levels, O(n log n).',
      preset: 'tree',
      initial: {
        note: 'Merge sort splits first and asks questions later. Eight unsorted values sit at the root; the plan is split to singles, then zip back up level by level.',
        nodes: [
          { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12 },
          { id: 'a1', label: '5 2 9 4', x: 27, y: 38 }, { id: 'a2', label: '7 1 8 3', x: 73, y: 38 },
          { id: 'b1', label: '5 2', x: 13, y: 62 }, { id: 'b2', label: '9 4', x: 38, y: 62 },
          { id: 'b3', label: '7 1', x: 62, y: 62 }, { id: 'b4', label: '8 3', x: 87, y: 62 },
          { id: 'l1', label: '5', x: 7, y: 82 }, { id: 'l2', label: '2', x: 19, y: 82 },
          { id: 'l3', label: '9', x: 31, y: 82 }, { id: 'l4', label: '4', x: 44, y: 82 },
          { id: 'l5', label: '7', x: 56, y: 82 }, { id: 'l6', label: '1', x: 68, y: 82 },
          { id: 'l7', label: '8', x: 81, y: 82 }, { id: 'l8', label: '3', x: 93, y: 82 },
        ],
        edges: [
          { from: 'r', to: 'a1' }, { from: 'r', to: 'a2' },
          { from: 'a1', to: 'b1' }, { from: 'a1', to: 'b2' },
          { from: 'a2', to: 'b3' }, { from: 'a2', to: 'b4' },
          { from: 'b1', to: 'l1' }, { from: 'b1', to: 'l2' }, { from: 'b2', to: 'l3' }, { from: 'b2', to: 'l4' },
          { from: 'b3', to: 'l5' }, { from: 'b3', to: 'l6' }, { from: 'b4', to: 'l7' }, { from: 'b4', to: 'l8' },
        ],
      },
      steps: [
        {
          note: 'Merge sort splits first, asks questions later: the root {5, 2, 9, 4, 7, 1, 8, 3} is about to be cut in half.',
          nodes: [
            { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12, state: 'active' },
            { id: 'a1', label: '5 2 9 4', x: 27, y: 38 }, { id: 'a2', label: '7 1 8 3', x: 73, y: 38 },
            { id: 'b1', label: '5 2', x: 13, y: 62 }, { id: 'b2', label: '9 4', x: 38, y: 62 },
            { id: 'b3', label: '7 1', x: 62, y: 62 }, { id: 'b4', label: '8 3', x: 87, y: 62 },
            { id: 'l1', label: '5', x: 7, y: 82 }, { id: 'l2', label: '2', x: 19, y: 82 },
            { id: 'l3', label: '9', x: 31, y: 82 }, { id: 'l4', label: '4', x: 44, y: 82 },
            { id: 'l5', label: '7', x: 56, y: 82 }, { id: 'l6', label: '1', x: 68, y: 82 },
            { id: 'l7', label: '8', x: 81, y: 82 }, { id: 'l8', label: '3', x: 93, y: 82 },
          ],
        },
        {
          note: 'Cut at the midpoint: {5, 2, 9, 4} left, {7, 1, 8, 3} right — splitting is pure index math, nothing is copied.',
          nodes: [
            { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12, state: 'dim' },
            { id: 'a1', label: '5 2 9 4', x: 27, y: 38, state: 'active' }, { id: 'a2', label: '7 1 8 3', x: 73, y: 38, state: 'active' },
            { id: 'b1', label: '5 2', x: 13, y: 62 }, { id: 'b2', label: '9 4', x: 38, y: 62 },
            { id: 'b3', label: '7 1', x: 62, y: 62 }, { id: 'b4', label: '8 3', x: 87, y: 62 },
            { id: 'l1', label: '5', x: 7, y: 82 }, { id: 'l2', label: '2', x: 19, y: 82 },
            { id: 'l3', label: '9', x: 31, y: 82 }, { id: 'l4', label: '4', x: 44, y: 82 },
            { id: 'l5', label: '7', x: 56, y: 82 }, { id: 'l6', label: '1', x: 68, y: 82 },
            { id: 'l7', label: '8', x: 81, y: 82 }, { id: 'l8', label: '3', x: 93, y: 82 },
          ],
          edges: [
            { from: 'r', to: 'a1', state: 'active' }, { from: 'r', to: 'a2', state: 'active' },
            { from: 'a1', to: 'b1' }, { from: 'a1', to: 'b2' },
            { from: 'a2', to: 'b3' }, { from: 'a2', to: 'b4' },
            { from: 'b1', to: 'l1' }, { from: 'b1', to: 'l2' }, { from: 'b2', to: 'l3' }, { from: 'b2', to: 'l4' },
            { from: 'b3', to: 'l5' }, { from: 'b3', to: 'l6' }, { from: 'b4', to: 'l7' }, { from: 'b4', to: 'l8' },
          ],
        },
        {
          note: 'Each half splits again into pairs: {5, 2}, {9, 4}, {7, 1}, {8, 3}.',
          nodes: [
            { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12, state: 'dim' },
            { id: 'a1', label: '5 2 9 4', x: 27, y: 38, state: 'dim' }, { id: 'a2', label: '7 1 8 3', x: 73, y: 38, state: 'dim' },
            { id: 'b1', label: '5 2', x: 13, y: 62, state: 'active' }, { id: 'b2', label: '9 4', x: 38, y: 62, state: 'active' },
            { id: 'b3', label: '7 1', x: 62, y: 62, state: 'active' }, { id: 'b4', label: '8 3', x: 87, y: 62, state: 'active' },
            { id: 'l1', label: '5', x: 7, y: 82 }, { id: 'l2', label: '2', x: 19, y: 82 },
            { id: 'l3', label: '9', x: 31, y: 82 }, { id: 'l4', label: '4', x: 44, y: 82 },
            { id: 'l5', label: '7', x: 56, y: 82 }, { id: 'l6', label: '1', x: 68, y: 82 },
            { id: 'l7', label: '8', x: 81, y: 82 }, { id: 'l8', label: '3', x: 93, y: 82 },
          ],
          edges: [
            { from: 'r', to: 'a1', state: 'done' }, { from: 'r', to: 'a2', state: 'done' },
            { from: 'a1', to: 'b1', state: 'active' }, { from: 'a1', to: 'b2', state: 'active' },
            { from: 'a2', to: 'b3', state: 'active' }, { from: 'a2', to: 'b4', state: 'active' },
            { from: 'b1', to: 'l1' }, { from: 'b1', to: 'l2' }, { from: 'b2', to: 'l3' }, { from: 'b2', to: 'l4' },
            { from: 'b3', to: 'l5' }, { from: 'b3', to: 'l6' }, { from: 'b4', to: 'l7' }, { from: 'b4', to: 'l8' },
          ],
        },
        {
          note: 'Singles are born sorted — the recursion hits its base case and starts merging back up.',
          nodes: [
            { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12, state: 'dim' },
            { id: 'a1', label: '5 2 9 4', x: 27, y: 38, state: 'dim' }, { id: 'a2', label: '7 1 8 3', x: 73, y: 38, state: 'dim' },
            { id: 'b1', label: '5 2', x: 13, y: 62, state: 'dim' }, { id: 'b2', label: '9 4', x: 38, y: 62, state: 'dim' },
            { id: 'b3', label: '7 1', x: 62, y: 62, state: 'dim' }, { id: 'b4', label: '8 3', x: 87, y: 62, state: 'dim' },
            { id: 'l1', label: '5', x: 7, y: 82, state: 'active' }, { id: 'l2', label: '2', x: 19, y: 82, state: 'active' },
            { id: 'l3', label: '9', x: 31, y: 82, state: 'active' }, { id: 'l4', label: '4', x: 44, y: 82, state: 'active' },
            { id: 'l5', label: '7', x: 56, y: 82, state: 'active' }, { id: 'l6', label: '1', x: 68, y: 82, state: 'active' },
            { id: 'l7', label: '8', x: 81, y: 82, state: 'active' }, { id: 'l8', label: '3', x: 93, y: 82, state: 'active' },
          ],
          edges: [
            { from: 'r', to: 'a1', state: 'done' }, { from: 'r', to: 'a2', state: 'done' },
            { from: 'a1', to: 'b1', state: 'done' }, { from: 'a1', to: 'b2', state: 'done' },
            { from: 'a2', to: 'b3', state: 'done' }, { from: 'a2', to: 'b4', state: 'done' },
            { from: 'b1', to: 'l1', state: 'active' }, { from: 'b1', to: 'l2', state: 'active' },
            { from: 'b2', to: 'l3', state: 'active' }, { from: 'b2', to: 'l4', state: 'active' },
            { from: 'b3', to: 'l5', state: 'active' }, { from: 'b3', to: 'l6', state: 'active' },
            { from: 'b4', to: 'l7', state: 'active' }, { from: 'b4', to: 'l8', state: 'active' },
          ],
        },
        {
          note: 'First zips: {5, 2} → {2, 5} and {9, 4} → {4, 9} — one linear pass each.',
          nodes: [
            { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12, state: 'dim' },
            { id: 'a1', label: '5 2 9 4', x: 27, y: 38, state: 'dim' }, { id: 'a2', label: '7 1 8 3', x: 73, y: 38, state: 'dim' },
            { id: 'b1', label: '2 5', x: 13, y: 62, state: 'done' }, { id: 'b2', label: '4 9', x: 38, y: 62, state: 'done' },
            { id: 'b3', label: '7 1', x: 62, y: 62, state: 'dim' }, { id: 'b4', label: '8 3', x: 87, y: 62, state: 'dim' },
            { id: 'l1', label: '5', x: 7, y: 82, state: 'dim' }, { id: 'l2', label: '2', x: 19, y: 82, state: 'dim' },
            { id: 'l3', label: '9', x: 31, y: 82, state: 'dim' }, { id: 'l4', label: '4', x: 44, y: 82, state: 'dim' },
            { id: 'l5', label: '7', x: 56, y: 82, state: 'dim' }, { id: 'l6', label: '1', x: 68, y: 82, state: 'dim' },
            { id: 'l7', label: '8', x: 81, y: 82, state: 'dim' }, { id: 'l8', label: '3', x: 93, y: 82, state: 'dim' },
          ],
        },
        {
          note: 'Same on the right: {7, 1} → {1, 7} and {8, 3} → {3, 8}.',
          nodes: [
            { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12, state: 'dim' },
            { id: 'a1', label: '5 2 9 4', x: 27, y: 38, state: 'dim' }, { id: 'a2', label: '7 1 8 3', x: 73, y: 38, state: 'dim' },
            { id: 'b1', label: '2 5', x: 13, y: 62, state: 'done' }, { id: 'b2', label: '4 9', x: 38, y: 62, state: 'done' },
            { id: 'b3', label: '1 7', x: 62, y: 62, state: 'done' }, { id: 'b4', label: '3 8', x: 87, y: 62, state: 'done' },
            { id: 'l1', label: '5', x: 7, y: 82, state: 'dim' }, { id: 'l2', label: '2', x: 19, y: 82, state: 'dim' },
            { id: 'l3', label: '9', x: 31, y: 82, state: 'dim' }, { id: 'l4', label: '4', x: 44, y: 82, state: 'dim' },
            { id: 'l5', label: '7', x: 56, y: 82, state: 'dim' }, { id: 'l6', label: '1', x: 68, y: 82, state: 'dim' },
            { id: 'l7', label: '8', x: 81, y: 82, state: 'dim' }, { id: 'l8', label: '3', x: 93, y: 82, state: 'dim' },
          ],
        },
        {
          note: 'Sorted quarters zip into sorted halves: {2, 4, 5, 9} and {1, 3, 7, 8}.',
          nodes: [
            { id: 'r', label: '5 2 9 4 7 1 8 3', x: 50, y: 12, state: 'dim' },
            { id: 'a1', label: '2 4 5 9', x: 27, y: 38, state: 'done' }, { id: 'a2', label: '1 3 7 8', x: 73, y: 38, state: 'done' },
            { id: 'b1', label: '2 5', x: 13, y: 62, state: 'dim' }, { id: 'b2', label: '4 9', x: 38, y: 62, state: 'dim' },
            { id: 'b3', label: '1 7', x: 62, y: 62, state: 'dim' }, { id: 'b4', label: '3 8', x: 87, y: 62, state: 'dim' },
            { id: 'l1', label: '5', x: 7, y: 82, state: 'dim' }, { id: 'l2', label: '2', x: 19, y: 82, state: 'dim' },
            { id: 'l3', label: '9', x: 31, y: 82, state: 'dim' }, { id: 'l4', label: '4', x: 44, y: 82, state: 'dim' },
            { id: 'l5', label: '7', x: 56, y: 82, state: 'dim' }, { id: 'l6', label: '1', x: 68, y: 82, state: 'dim' },
            { id: 'l7', label: '8', x: 81, y: 82, state: 'dim' }, { id: 'l8', label: '3', x: 93, y: 82, state: 'dim' },
          ],
        },
        {
          note: 'The last zip delivers {1, 2, 3, 4, 5, 7, 8, 9}: log₂8 = 3 merge levels × n work = O(n log n), stably.',
          nodes: [
            { id: 'r', label: '1 2 3 4 5 7 8 9', x: 50, y: 12, state: 'done' },
            { id: 'a1', label: '2 4 5 9', x: 27, y: 38, state: 'dim' }, { id: 'a2', label: '1 3 7 8', x: 73, y: 38, state: 'dim' },
            { id: 'b1', label: '2 5', x: 13, y: 62, state: 'dim' }, { id: 'b2', label: '4 9', x: 38, y: 62, state: 'dim' },
            { id: 'b3', label: '1 7', x: 62, y: 62, state: 'dim' }, { id: 'b4', label: '3 8', x: 87, y: 62, state: 'dim' },
            { id: 'l1', label: '5', x: 7, y: 82, state: 'dim' }, { id: 'l2', label: '2', x: 19, y: 82, state: 'dim' },
            { id: 'l3', label: '9', x: 31, y: 82, state: 'dim' }, { id: 'l4', label: '4', x: 44, y: 82, state: 'dim' },
            { id: 'l5', label: '7', x: 56, y: 82, state: 'dim' }, { id: 'l6', label: '1', x: 68, y: 82, state: 'dim' },
            { id: 'l7', label: '8', x: 81, y: 82, state: 'dim' }, { id: 'l8', label: '3', x: 93, y: 82, state: 'dim' },
          ],
          edges: [
            { from: 'r', to: 'a1', state: 'done' }, { from: 'r', to: 'a2', state: 'done' },
            { from: 'a1', to: 'b1', state: 'done' }, { from: 'a1', to: 'b2', state: 'done' },
            { from: 'a2', to: 'b3', state: 'done' }, { from: 'a2', to: 'b4', state: 'done' },
            { from: 'b1', to: 'l1', state: 'done' }, { from: 'b1', to: 'l2', state: 'done' },
            { from: 'b2', to: 'l3', state: 'done' }, { from: 'b2', to: 'l4', state: 'done' },
            { from: 'b3', to: 'l5', state: 'done' }, { from: 'b3', to: 'l6', state: 'done' },
            { from: 'b4', to: 'l7', state: 'done' }, { from: 'b4', to: 'l8', state: 'done' },
          ],
          output: ['1 2 3 4 5 7 8 9'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Trace a Lomuto partition by hand — the pivot 4 wants to know its index.',
      file: 'predict.cpp',
      hint: 'i counts values ≤ the pivot 4. The 3 and the 1 grow the zone with swaps; 9, 8 and 6 are skipped. The final swap drops 4 between the zones.',
      code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {9, 3, 8, 1, 6, 4};
    int n = 6, pivot = a[5];
    int i = -1;
    for (int j = 0; j < n - 1; j++)
        if (a[j] <= pivot) {
            i++;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    int t = a[i + 1]; a[i + 1] = a[5]; a[5] = t;
    cout << "pivot at index " << i + 1 << endl;
    for (int k = 0; k < n; k++) cout << a[k] << " ";
    return 0;
}`,
      output: ['pivot at index 2', '3 1 4 9 6 8'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'O(n log n)', right: 'n work per level × log n levels — 1,000,000 items ≈ 20 million steps' },
        { left: 'pivot', right: 'Quick sort’s chosen value — ≤ it goes left, > it goes right' },
        { left: 'partition', right: 'One linear pass that lands the pivot in its final home' },
        { left: 'stable', right: 'Merge sort keeps equal keys in order (left wins ties); quick sort does not' },
        { left: 'O(n) extra', right: 'Merge sort’s auxiliary L/R arrays — quick sort partitions in place' },
        { left: 'O(n²) worst', right: 'Quick sort on sorted input with a last-element pivot' },
        { left: 'base case', right: 'lo ≥ hi: a 0- or 1-element range is born sorted — recursion stops' },
        { left: 'drain', right: 'Copy the leftover half after the compare loop — skip it and values vanish' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Merge sort: split to singles, zip sorted halves — guaranteed O(n log n) and stable.',
        'Merging is one linear pass; the whole cost is log n levels of n work.',
        'Merge sort pays O(n) auxiliary memory; quick sort partitions in place with O(log n) stack.',
        'Lomuto partition: i guards the ≤-zone, j scans; each a[j] ≤ pivot grows the zone with one swap, then the pivot drops between the zones.',
        'Quick sort averages O(n log n) but hits O(n²) on adversarial pivots — randomize the pivot or use median-of-three.',
        'std::sort is introsort (quicksort + heapsort fallback + insertion for tiny runs); std::stable_sort is merge sort.',
      ],
    },
  ],
};
