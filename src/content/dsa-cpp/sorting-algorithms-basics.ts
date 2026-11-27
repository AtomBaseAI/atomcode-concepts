import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'sorting-algorithms-basics',
  title: 'Sorting Algorithms – Basics',
  description:
    'Watch the biggest bar bubble home, a key slide into a sorted hand, and every pass shrink the unsorted rest.',
  sections: [
    {
      kind: 'intro',
      title: 'Three ways to sort',
      lead: 'Bubble, selection and insertion are the O(n²) trio — simple, in-place, and still the right tool for small or nearly-sorted data.',
      points: [
        {
          heading: 'The O(n²) trio',
          text: 'All three use nested compare loops: roughly n²/2 comparisons for n items. Fine for 50 exam scores, painful for a million rows.',
        },
        {
          heading: 'Bubble',
          text: 'Compare neighbours, swap when the left one is bigger. The largest value bubbles to the end each pass, and a swapped flag exits early once a pass changes nothing.',
        },
        {
          heading: 'Selection',
          text: 'Scan the unsorted rest for the minimum, swap it to the front. Exactly n-1 swaps on every input — the fewest writes of the trio.',
        },
        {
          heading: 'Insertion',
          text: 'Sorts like a hand of cards: lift the next key, shift bigger cards one slot right, drop the key into the gap. O(n) on nearly-sorted data.',
        },
        {
          heading: 'Stability',
          text: 'Bubble and insertion keep equal keys in their original order; selection can reverse them. That matters when sorting by one column of many.',
        },
        {
          heading: 'Still everywhere',
          text: 'std::sort hands tiny runs to insertion sort, and interviewers warm up with these three — master them before the O(n log n) big leagues.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Bubble sort live',
      caption: 'Five bars, three real passes. Amber = the pair being compared, violet = a fresh swap, green = locked forever.',
      preset: 'bars',
      initial: {
        note: 'Bubble sort, pass 1: walk left to right comparing neighbours, swapping any out-of-order pair. The biggest value will bubble to the end.',
        cells: [
          { value: '5', sub: '0' },
          { value: '8', sub: '1' },
          { value: '1', sub: '2' },
          { value: '4', sub: '3' },
          { value: '2', sub: '4' },
        ],
      },
      steps: [
        {
          note: '5 vs 8 — 5 < 8, already in order. No swap; j moves on.',
          cells: [
            { value: '5', state: 'compare', sub: '0' }, { value: '8', state: 'compare', sub: '1' },
            { value: '1', sub: '2' }, { value: '4', sub: '3' }, { value: '2', sub: '4' },
          ],
          pointers: [{ index: 0, label: 'j' }],
        },
        {
          note: '8 vs 1 — 8 > 1: out of order. Swap them.',
          cells: [
            { value: '5', sub: '0' }, { value: '8', state: 'compare', sub: '1' },
            { value: '1', state: 'compare', sub: '2' }, { value: '4', sub: '3' }, { value: '2', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'j' }],
        },
        {
          note: 'Swapped — 8 drifts one slot right: {5, 1, 8, 4, 2}.',
          cells: [
            { value: '5', sub: '0' }, { value: '1', state: 'active', sub: '1' },
            { value: '8', state: 'active', sub: '2' }, { value: '4', sub: '3' }, { value: '2', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'j' }],
        },
        {
          note: '8 vs 4 — bigger again: swap.',
          cells: [
            { value: '5', sub: '0' }, { value: '1', sub: '1' }, { value: '8', state: 'compare', sub: '2' },
            { value: '4', state: 'compare', sub: '3' }, { value: '2', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'j' }],
        },
        {
          note: '8 keeps bubbling right: {5, 1, 4, 8, 2}.',
          cells: [
            { value: '5', sub: '0' }, { value: '1', sub: '1' }, { value: '4', state: 'active', sub: '2' },
            { value: '8', state: 'active', sub: '3' }, { value: '2', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'j' }],
        },
        {
          note: '8 vs 2 — last pair of pass 1: swap.',
          cells: [
            { value: '5', sub: '0' }, { value: '1', sub: '1' }, { value: '4', sub: '2' },
            { value: '8', state: 'compare', sub: '3' }, { value: '2', state: 'compare', sub: '4' },
          ],
          pointers: [{ index: 3, label: 'j' }],
        },
        {
          note: 'Pass 1 ends — 8 is locked in as the largest value. The green sorted suffix starts growing from the right.',
          cells: [
            { value: '5', sub: '0' }, { value: '1', sub: '1' }, { value: '4', sub: '2' },
            { value: '2', sub: '3' }, { value: '8', state: 'done', sub: '4' },
          ],
          pointers: [],
        },
        {
          note: 'Pass 2 makes three swaps and carries 5 home: {1, 4, 2, 5, 8}. Two values locked.',
          cells: [
            { value: '1', sub: '0' }, { value: '4', sub: '1' }, { value: '2', sub: '2' },
            { value: '5', state: 'done', sub: '3' }, { value: '8', state: 'done', sub: '4' },
          ],
          pointers: [],
        },
        {
          note: 'Pass 3: 1 vs 4 is fine; 4 vs 2 — one more swap.',
          cells: [
            { value: '1', sub: '0' }, { value: '4', state: 'compare', sub: '1' },
            { value: '2', state: 'compare', sub: '2' }, { value: '5', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'j' }],
        },
        {
          note: 'After pass 3: {1, 2, 4, 5, 8} — three values locked in place.',
          cells: [
            { value: '1', sub: '0' }, { value: '2', sub: '1' }, { value: '4', state: 'done', sub: '2' },
            { value: '5', state: 'done', sub: '3' }, { value: '8', state: 'done', sub: '4' },
          ],
          pointers: [],
        },
        {
          note: 'Pass 4 makes zero swaps — the swapped flag stays false, so bubble sort exits early. Sorted in 3 real passes.',
          cells: [
            { value: '1', state: 'done', sub: '0' }, { value: '2', state: 'done', sub: '1' },
            { value: '4', state: 'done', sub: '2' }, { value: '5', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
          pointers: [],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Bubble’s loop',
      caption: 'Two loops and one flag: the inner pass bubbles the biggest value home, the flag decides whether another pass is worth it.',
      nodes: [
        { id: 'start', label: 'start next pass', sub: 'i++ (first: i = 0)', shape: 'round', x: 450, y: 40 },
        { id: 'init', label: 'swapped = false, j = 0', shape: 'rect', x: 450, y: 120 },
        { id: 'jcond', label: 'j < n-1-i ?', shape: 'diamond', x: 450, y: 215 },
        { id: 'cmp', label: 'a[j] > a[j+1] ?', shape: 'diamond', x: 450, y: 315 },
        { id: 'swap', label: 'swap pair', sub: 'swapped = true', shape: 'rect', x: 160, y: 315 },
        { id: 'inc', label: 'j++', shape: 'rect', x: 450, y: 395 },
        { id: 'flag', label: 'swapped ?', shape: 'diamond', x: 450, y: 470 },
        { id: 'done', label: 'sorted — stop early', shape: 'round', x: 770, y: 470 },
      ],
      edges: [
        { from: 'start', to: 'init' },
        { from: 'init', to: 'jcond' },
        { from: 'jcond', to: 'cmp', label: 'yes' },
        { from: 'jcond', to: 'flag', label: 'pass over' },
        { from: 'cmp', to: 'swap', label: 'yes' },
        { from: 'cmp', to: 'inc', label: 'no' },
        { from: 'swap', to: 'inc' },
        { from: 'inc', to: 'jcond' },
        { from: 'flag', to: 'init', label: 'yes — another pass' },
        { from: 'flag', to: 'done', label: 'no — zero swaps' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Selection sort hunts the minimum and swaps once per pass; insertion sort deals the array like a hand of cards.',
      programs: [
        {
          file: 'selectionSort.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {64, 25, 12, 22, 11};
    int n = 5;

    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        int tmp = a[i];
        a[i] = a[minIdx];
        a[minIdx] = tmp;
    }

    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'a gets 5 unsorted scores — selection sort will grow a sorted prefix on the left.', scope: 'main', vars: [{ name: 'a', value: '{64, 25, 12, 22, 11}' }] },
            { line: 6, explain: 'n = 5 — four passes to run (i goes 0..3).', scope: 'main', vars: [{ name: 'a', value: '{64, 25, 12, 22, 11}' }, { name: 'n', value: '5' }] },
            { line: 9, explain: 'Pass 1: assume a[0] = 64 is the minimum; minIdx = 0. j is about to challenge it.', scope: 'main', vars: [{ name: 'a', value: '{64, 25, 12, 22, 11}' }, { name: 'n', value: '5' }, { name: 'i', value: '0' }, { name: 'minIdx', value: '0' }] },
            { line: 11, explain: 'j=1: 25 < 64 → minIdx = 1. j=2: 12 < 25 → minIdx = 2 — the minimum keeps improving.', scope: 'main', vars: [{ name: 'a', value: '{64, 25, 12, 22, 11}' }, { name: 'i', value: '0' }, { name: 'minIdx', value: '2' }, { name: 'j', value: '2' }] },
            { line: 11, explain: 'j=3: 22 doesn’t beat 12. j=4: 11 < 12 → minIdx = 4. Hunt over — 11 lives at index 4.', scope: 'main', vars: [{ name: 'a', value: '{64, 25, 12, 22, 11}' }, { name: 'i', value: '0' }, { name: 'minIdx', value: '4' }, { name: 'j', value: '4' }] },
            { line: 13, explain: 'One swap parks the minimum: tmp holds 64, 11 takes slot 0, 64 goes to the back: {11, 25, 12, 22, 64}.', scope: 'main', vars: [{ name: 'a', value: '{11, 25, 12, 22, 64}' }, { name: 'i', value: '0' }, { name: 'minIdx', value: '4' }, { name: 'tmp', value: '64' }] },
            { line: 9, explain: 'Pass 2 scans indexes 1..4: assume a[1] = 25 is the minimum.', scope: 'main', vars: [{ name: 'a', value: '{11, 25, 12, 22, 64}' }, { name: 'i', value: '1' }, { name: 'minIdx', value: '1' }] },
            { line: 11, explain: 'j=2: 12 < 25 → minIdx = 2; j=3 and j=4 don’t beat 12.', scope: 'main', vars: [{ name: 'a', value: '{11, 25, 12, 22, 64}' }, { name: 'i', value: '1' }, { name: 'minIdx', value: '2' }, { name: 'j', value: '4' }] },
            { line: 15, explain: 'Swap a[1] ↔ a[2] — one swap lands 12: {11, 12, 25, 22, 64}.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 25, 22, 64}' }, { name: 'i', value: '1' }, { name: 'minIdx', value: '2' }] },
            { line: 9, explain: 'Pass 3: assume a[2] = 25; the hunt runs over indexes 2..4.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 25, 22, 64}' }, { name: 'i', value: '2' }, { name: 'minIdx', value: '2' }] },
            { line: 11, explain: 'j=3: 22 < 25 → minIdx = 3; j=4: 64 doesn’t.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 25, 22, 64}' }, { name: 'i', value: '2' }, { name: 'minIdx', value: '3' }, { name: 'j', value: '4' }] },
            { line: 15, explain: 'Swap a[2] ↔ a[3] → {11, 12, 22, 25, 64}.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 22, 25, 64}' }, { name: 'i', value: '2' }, { name: 'minIdx', value: '3' }] },
            { line: 9, explain: 'Pass 4: assume a[3] = 25; only j=4 remains to challenge it.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 22, 25, 64}' }, { name: 'i', value: '3' }, { name: 'minIdx', value: '3' }] },
            { line: 15, explain: '64 < 25? No challenger — so a[3] swaps with itself and nothing moves. Selection sort still pays one swap per pass: n-1 = 4 total, on every input.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 22, 25, 64}' }, { name: 'i', value: '3' }, { name: 'minIdx', value: '3' }] },
            { line: 18, explain: 'Print the sorted array — four passes, four swaps, done.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 22, 25, 64}' }], out: '11 12 22 25 64' },
            { line: 20, explain: 'return 0 — comparisons are O(n²), but the write count (n-1 swaps) is the cheapest of the trio.', scope: 'main', vars: [{ name: 'a', value: '{11, 12, 22, 25, 64}' }] },
          ],
        },
        {
          file: 'insertionSort.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {7, 3, 9, 5, 2};
    int n = 5;

    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }

    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'a gets 5 unsorted values — think of the left part as a hand of cards being sorted.', scope: 'main', vars: [{ name: 'a', value: '{7, 3, 9, 5, 2}' }] },
            { line: 6, explain: 'n = 5 — four inserts to perform (i runs 1..4).', scope: 'main', vars: [{ name: 'a', value: '{7, 3, 9, 5, 2}' }, { name: 'n', value: '5' }] },
            { line: 9, explain: 'i=1: key = a[1] = 3 is lifted out; j = 0 points at the hand’s last card, 7.', scope: 'main', vars: [{ name: 'a', value: '{7, 3, 9, 5, 2}' }, { name: 'i', value: '1' }, { name: 'key', value: '3' }, { name: 'j', value: '0' }] },
            { line: 12, explain: 'a[0] = 7 > 3 → shift it right: a[1] = 7. The gap opens at index 0: {7, 7, 9, 5, 2}.', scope: 'main', vars: [{ name: 'a', value: '{7, 7, 9, 5, 2}' }, { name: 'i', value: '1' }, { name: 'key', value: '3' }, { name: 'j', value: '0' }] },
            { line: 13, explain: 'j-- → -1: j walked off the left end — no more cards to compare.', scope: 'main', vars: [{ name: 'i', value: '1' }, { name: 'key', value: '3' }, { name: 'j', value: '-1' }] },
            { line: 15, explain: 'a[j+1] = a[0] = 3 — the key drops into the gap. Hand = {3, 7}.', scope: 'main', vars: [{ name: 'a', value: '{3, 7, 9, 5, 2}' }, { name: 'i', value: '1' }, { name: 'key', value: '3' }] },
            { line: 9, explain: 'i=2: key = 9 lifted; j = 1. a[1] = 7 is smaller — the while loop won’t even run.', scope: 'main', vars: [{ name: 'a', value: '{3, 7, 9, 5, 2}' }, { name: 'i', value: '2' }, { name: 'key', value: '9' }, { name: 'j', value: '1' }] },
            { line: 15, explain: 'a[2] = 9 — 9 lands right back where it was. Zero shifts: insertion sort’s best case.', scope: 'main', vars: [{ name: 'a', value: '{3, 7, 9, 5, 2}' }, { name: 'i', value: '2' }, { name: 'key', value: '9' }] },
            { line: 9, explain: 'i=3: key = 5 lifted; j = 2. a[2] = 9 > 5 — shifting begins.', scope: 'main', vars: [{ name: 'a', value: '{3, 7, 9, 5, 2}' }, { name: 'i', value: '3' }, { name: 'key', value: '5' }, { name: 'j', value: '2' }] },
            { line: 12, explain: '9 shifts right, then 7 shifts right — two cards slide one slot each; j lands on 0: {3, 7, 7, 9, 2}.', scope: 'main', vars: [{ name: 'a', value: '{3, 7, 7, 9, 2}' }, { name: 'i', value: '3' }, { name: 'key', value: '5' }, { name: 'j', value: '0' }] },
            { line: 15, explain: 'a[0] = 3 is smaller — stop. 5 fills the gap at index 1. Hand = {3, 5, 7, 9}.', scope: 'main', vars: [{ name: 'a', value: '{3, 5, 7, 9, 2}' }, { name: 'i', value: '3' }, { name: 'key', value: '5' }] },
            { line: 9, explain: 'i=4: key = 2 lifted; j = 3. The whole hand (3, 5, 7, 9) is bigger — worst case for one insert.', scope: 'main', vars: [{ name: 'a', value: '{3, 5, 7, 9, 2}' }, { name: 'i', value: '4' }, { name: 'key', value: '2' }, { name: 'j', value: '3' }] },
            { line: 12, explain: '9, 7, 5, 3 all slide one slot right — four moves for one insert; j walks off the left end (-1): {3, 3, 5, 7, 9}.', scope: 'main', vars: [{ name: 'a', value: '{3, 3, 5, 7, 9}' }, { name: 'i', value: '4' }, { name: 'key', value: '2' }, { name: 'j', value: '-1' }] },
            { line: 15, explain: 'a[0] = 2 — the key fills the gap and the array is sorted.', scope: 'main', vars: [{ name: 'a', value: '{2, 3, 5, 7, 9}' }, { name: 'i', value: '4' }, { name: 'key', value: '2' }] },
            { line: 18, explain: 'Print the sorted array.', scope: 'main', vars: [{ name: 'a', value: '{2, 3, 5, 7, 9}' }], out: '2 3 5 7 9' },
            { line: 20, explain: 'return 0 — total shifts: 1 + 0 + 2 + 4 = 7, exactly the array’s inversion count.', scope: 'main', vars: [{ name: 'a', value: '{2, 3, 5, 7, 9}' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Insertion in motion',
      caption: 'A nearly-sorted hand: three inserts need zero shifts, only the 5 does real work.',
      preset: 'bars',
      initial: {
        note: 'Insertion sort grows a sorted prefix on the LEFT (green). Index 0 alone is trivially sorted; the right side is the unsorted rest.',
        cells: [
          { value: '2', state: 'done', sub: '0' },
          { value: '4', sub: '1' },
          { value: '6', sub: '2' },
          { value: '8', sub: '3' },
          { value: '5', sub: '4' },
        ],
      },
      steps: [
        {
          note: 'i=1: key = 4. a[0] = 2 is smaller → 4 is already home. Zero shifts.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'active', sub: '1' },
            { value: '6', sub: '2' }, { value: '8', sub: '3' }, { value: '5', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'key' }],
        },
        {
          note: 'Prefix = {2, 4} — two bars locked without moving anything.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '6', sub: '2' }, { value: '8', sub: '3' }, { value: '5', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'i=2: key = 6 — bigger than 4, stays put again. Nearly-sorted input is insertion’s dream.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '6', state: 'active', sub: '2' }, { value: '8', sub: '3' }, { value: '5', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'key' }],
        },
        {
          note: 'Prefix = {2, 4, 6}. Three inserts, zero shifts so far.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '6', state: 'done', sub: '2' }, { value: '8', sub: '3' }, { value: '5', sub: '4' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'i=3: key = 8 — bigger than everything sorted. Straight in, zero shifts.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '6', state: 'done', sub: '2' }, { value: '8', state: 'active', sub: '3' },
            { value: '5', sub: '4' },
          ],
          pointers: [{ index: 3, label: 'key' }],
        },
        {
          note: 'Prefix = {2, 4, 6, 8}. Only 5 left — now comes real work.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '6', state: 'done', sub: '2' }, { value: '8', state: 'done', sub: '3' },
            { value: '5', sub: '4' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'i=4: key = 5. a[3] = 8 > 5 → shift 8 right.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '6', state: 'done', sub: '2' }, { value: '8', state: 'compare', sub: '3' },
            { value: '5', state: 'active', sub: '4' },
          ],
          pointers: [{ index: 4, label: 'key' }],
        },
        {
          note: '8 lands in the gap; j walks left to 6. 6 > 5 → shift it too.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '6', state: 'compare', sub: '2' }, { value: '8', sub: '3' },
            { value: '8', state: 'active', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'j' }],
        },
        {
          note: '6 slides right; the gap reaches index 2. a[1] = 4 < 5 → shifting stops.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'compare', sub: '1' },
            { value: '6', sub: '2' }, { value: '6', state: 'active', sub: '3' },
            { value: '8', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'j' }],
        },
        {
          note: '5 drops into the gap at index 2: {2, 4, 5, 6, 8}. One insert cost two shifts — the other three were free.',
          cells: [
            { value: '2', state: 'done', sub: '0' }, { value: '4', state: 'done', sub: '1' },
            { value: '5', state: 'done', sub: '2' }, { value: '6', state: 'done', sub: '3' },
            { value: '8', state: 'done', sub: '4' },
          ],
          pointers: [],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A bubble-sort flight recorder: count every swap across every pass.',
      file: 'predict.cpp',
      hint: 'Pass i only scans pairs j < n-1-i. {9, 4, 7, 2} holds 5 out-of-order pairs (inversions) — and bubble sort performs exactly that many swaps.',
      code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {9, 4, 7, 2};
    int n = 4, swaps = 0;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swaps++;
            }
    cout << swaps << " swaps" << endl;
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    return 0;
}`,
      output: ['5 swaps', '2 4 7 9'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'O(n²)', right: 'All three sorts today — nested loops make roughly n²/2 comparisons' },
        { left: 'n-1 swaps', right: 'Selection sort’s exact swap count, on every input' },
        { left: 'inversions', right: 'Out-of-order pairs — bubble sort performs exactly that many swaps' },
        { left: 'swapped flag', right: 'Bubble’s early exit: a pass with zero swaps means done' },
        { left: 'key', right: 'The element insertion sort lifts out to slot into a sorted prefix' },
        { left: 'shift', right: 'a[j+1] = a[j] — slide one card right, one slot at a time' },
        { left: 'stable', right: 'Equal keys keep their order: bubble and insertion yes, selection no' },
        { left: 'O(n) best case', right: 'Insertion sort on already-sorted input — every insert needs zero shifts' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Bubble: the biggest remaining value bubbles to the end each pass — the sorted suffix grows from the right.',
        'A swapped flag makes bubble adaptive: zero swaps in a pass means stop — O(n) on sorted input.',
        'Selection hunts the minimum and swaps once per pass: exactly n-1 swaps, the fewest writes of the trio.',
        'Insertion grows a sorted prefix by shifting bigger cards right — nearly-sorted input makes it O(n).',
        'All three are O(n²) worst case, but insertion usually wins in practice — real sorts use it for tiny runs.',
        'Stability: bubble and insertion keep equal keys in order; selection does not.',
      ],
    },
  ],
};
