import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'searching-algorithms',
  title: 'Searching Algorithms',
  description:
    'Hunt for 55 in a sorted array and watch binary search shrink the window in half at every comparison.',
  sections: [
    {
      kind: 'intro',
      title: 'Why search fast',
      lead: 'Finding one value inside a million is the most common job in computing — the trick is to stop looking at values you can already rule out.',
      points: [
        {
          heading: 'Two contestants',
          text: 'Linear search checks every element one by one. Binary search only works on sorted data — but it is dramatically faster.',
        },
        {
          heading: 'The sorted shortcut',
          text: 'If a[mid] is smaller than the target, everything left of mid is smaller too. Half the array is eliminated in one look.',
        },
        {
          heading: 'Halving power',
          text: '1,024 elements take at most 10 comparisons; 1,000,000 elements take about 20. Each comparison halves the window.',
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
      caption: 'Ten sorted scores, one target. Watch low, mid and high corner it in three comparisons.',
      preset: 'array',
      initial: {
        note: 'A sorted array of 10 scores — we are hunting for 55. The window starts as the whole array: low = 0, high = 9.',
        cells: [
          { value: '12', sub: '0' },
          { value: '23', sub: '1' },
          { value: '31', sub: '2' },
          { value: '40', sub: '3' },
          { value: '47', sub: '4' },
          { value: '55', sub: '5' },
          { value: '68', sub: '6' },
          { value: '79', sub: '7' },
          { value: '84', sub: '8' },
          { value: '90', sub: '9' },
        ],
        pointers: [
          { index: 0, label: 'low' },
          { index: 9, label: 'high' },
        ],
      },
      steps: [
        {
          note: 'mid = (0 + 9) / 2 = 4. a[4] is 47 — 47 < 55, so the target must be to the RIGHT of mid.',
          cells: [
            { value: '12', state: 'dim', sub: '0' },
            { value: '23', state: 'dim', sub: '1' },
            { value: '31', state: 'dim', sub: '2' },
            { value: '40', state: 'dim', sub: '3' },
            { value: '47', state: 'compare', sub: '4' },
            { value: '55', sub: '5' },
            { value: '68', sub: '6' },
            { value: '79', sub: '7' },
            { value: '84', sub: '8' },
            { value: '90', sub: '9' },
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
            { value: '12', state: 'dim', sub: '0' },
            { value: '23', state: 'dim', sub: '1' },
            { value: '31', state: 'dim', sub: '2' },
            { value: '40', state: 'dim', sub: '3' },
            { value: '47', state: 'dim', sub: '4' },
            { value: '55', sub: '5' },
            { value: '68', sub: '6' },
            { value: '79', sub: '7' },
            { value: '84', sub: '8' },
            { value: '90', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 9, label: 'high' },
          ],
        },
        {
          note: 'mid = (5 + 9) / 2 = 7. a[7] is 79 — 79 > 55, so the target must be to the LEFT of mid.',
          cells: [
            { value: '12', state: 'dim', sub: '0' },
            { value: '23', state: 'dim', sub: '1' },
            { value: '31', state: 'dim', sub: '2' },
            { value: '40', state: 'dim', sub: '3' },
            { value: '47', state: 'dim', sub: '4' },
            { value: '55', sub: '5' },
            { value: '68', sub: '6' },
            { value: '79', state: 'compare', sub: '7' },
            { value: '84', sub: '8' },
            { value: '90', sub: '9' },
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
            { value: '12', state: 'dim', sub: '0' },
            { value: '23', state: 'dim', sub: '1' },
            { value: '31', state: 'dim', sub: '2' },
            { value: '40', state: 'dim', sub: '3' },
            { value: '47', state: 'dim', sub: '4' },
            { value: '55', sub: '5' },
            { value: '68', sub: '6' },
            { value: '79', state: 'dim', sub: '7' },
            { value: '84', state: 'dim', sub: '8' },
            { value: '90', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'mid = (5 + 6) / 2 = 5. a[5] is 55 — exact match with the target!',
          cells: [
            { value: '12', state: 'dim', sub: '0' },
            { value: '23', state: 'dim', sub: '1' },
            { value: '31', state: 'dim', sub: '2' },
            { value: '40', state: 'dim', sub: '3' },
            { value: '47', state: 'dim', sub: '4' },
            { value: '55', state: 'compare', sub: '5' },
            { value: '68', sub: '6' },
            { value: '79', state: 'dim', sub: '7' },
            { value: '84', state: 'dim', sub: '8' },
            { value: '90', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'low' },
            { index: 5, label: 'mid' },
            { index: 6, label: 'high' },
          ],
        },
        {
          note: 'Found 55 at index 5 — three comparisons instead of six linear steps. That is O(log n) earning its keep.',
          cells: [
            { value: '12', state: 'dim', sub: '0' },
            { value: '23', state: 'dim', sub: '1' },
            { value: '31', state: 'dim', sub: '2' },
            { value: '40', state: 'dim', sub: '3' },
            { value: '47', state: 'dim', sub: '4' },
            { value: '55', state: 'done', sub: '5' },
            { value: '68', sub: '6' },
            { value: '79', state: 'dim', sub: '7' },
            { value: '84', state: 'dim', sub: '8' },
            { value: '90', state: 'dim', sub: '9' },
          ],
          pointers: [{ index: 5, label: 'found', tone: 'good' }],
          output: ['found 55 at index 5'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The flow',
      caption: 'One loop, one compare, one halve — the whole algorithm fits in a handful of boxes.',
      nodes: [
        { id: 'start', label: 'low = 0, high = n-1', shape: 'round', x: 450, y: 40 },
        { id: 'cond', label: 'low <= high?', shape: 'diamond', x: 450, y: 140 },
        { id: 'miss', label: 'return -1', shape: 'rect', x: 780, y: 140 },
        { id: 'mid', label: 'mid = (low + high) / 2', shape: 'rect', x: 450, y: 240 },
        { id: 'eq', label: 'a[mid] == target?', shape: 'diamond', x: 450, y: 340 },
        { id: 'found', label: 'return mid', shape: 'rect', x: 780, y: 340 },
        { id: 'side', label: 'a[mid] < target?', shape: 'diamond', x: 450, y: 445 },
        { id: 'right', label: 'low = mid + 1', shape: 'rect', x: 760, y: 445 },
        { id: 'left', label: 'high = mid - 1', shape: 'rect', x: 140, y: 445 },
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
      caption: 'The same hunt in real C++ — binary search first, then the linear scan for comparison.',
      programs: [
        {
          file: 'binarySearch.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {12, 23, 31, 40, 47, 55, 68, 79};
    int n = 8, target = 55;
    int low = 0, high = n - 1;

    while (low <= high) {
        int mid = (low + high) / 2;
        if (a[mid] == target) {
            cout << "found at " << mid << endl;
            return 0;
        }
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    cout << "not found" << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'a gets 8 sorted scores — binary search demands sorted input.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }] },
            { line: 6, explain: 'n = 8 elements; the target is 55.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'n', value: '8' }, { name: 'target', value: '55' }] },
            { line: 7, explain: 'low = 0 and high = 7 — the search window is the entire array.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'n', value: '8' }, { name: 'target', value: '55' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }] },
            { line: 9, explain: 'Loop check: 0 <= 7 is true — enter the loop.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'target', value: '55' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }] },
            { line: 11, explain: 'mid = (0 + 7) / 2 = 3 — integer division drops the 0.5.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'target', value: '55' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }, { name: 'mid', value: '3' }] },
            { line: 12, explain: 'a[3] is 40 — not 55, keep searching.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'target', value: '55' }, { name: 'low', value: '0' }, { name: 'high', value: '7' }, { name: 'mid', value: '3' }] },
            { line: 15, explain: '40 < 55, so the target lives right of mid: low = 3 + 1 = 4.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'target', value: '55' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '3' }] },
            { line: 9, explain: '4 <= 7 — the window is still alive, loop again.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'target', value: '55' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }] },
            { line: 11, explain: 'mid = (4 + 7) / 2 = 5.', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'target', value: '55' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '5' }] },
            { line: 12, explain: 'a[5] is 55 — match!', scope: 'main', vars: [{ name: 'a', value: '{12, 23, 31, 40, 47, 55, 68, 79}' }, { name: 'target', value: '55' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '5' }] },
            { line: 13, explain: 'Print the index where 55 was cornered.', scope: 'main', vars: [{ name: 'target', value: '55' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '5' }], out: 'found at 5' },
            { line: 14, explain: 'return 0 — the search is over after just two comparisons.', scope: 'main', vars: [{ name: 'target', value: '55' }, { name: 'low', value: '4' }, { name: 'high', value: '7' }, { name: 'mid', value: '5' }] },
          ],
        },
        {
          file: 'linearSearch.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {47, 12, 84, 55, 23, 90};
    int n = 6, target = 55;

    for (int i = 0; i < n; i++) {
        if (a[i] == target) {
            cout << "found at " << i << endl;
            return 0;
        }
    }
    cout << "not found" << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'a gets 6 values — no sorted order needed for linear search.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }] },
            { line: 6, explain: 'n = 6, target = 55.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'n', value: '6' }, { name: 'target', value: '55' }] },
            { line: 8, explain: 'i = 0 — start at the left edge.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '0' }] },
            { line: 9, explain: 'a[0] is 47 — no match, keep walking.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '0' }] },
            { line: 8, explain: 'i becomes 1.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '1' }] },
            { line: 9, explain: 'a[1] is 12 — no match.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '1' }] },
            { line: 8, explain: 'i becomes 2.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '2' }] },
            { line: 9, explain: 'a[2] is 84 — no match.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '2' }] },
            { line: 8, explain: 'i becomes 3.', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '3' }] },
            { line: 9, explain: 'a[3] is 55 — found it!', scope: 'main', vars: [{ name: 'a', value: '{47, 12, 84, 55, 23, 90}' }, { name: 'target', value: '55' }, { name: 'i', value: '3' }] },
            { line: 10, explain: 'Print the index.', scope: 'main', vars: [{ name: 'target', value: '55' }, { name: 'i', value: '3' }], out: 'found at 3' },
            { line: 11, explain: 'return 0 — four checks versus binary search\u2019s two.', scope: 'main', vars: [{ name: 'target', value: '55' }, { name: 'i', value: '3' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Linear in motion',
      caption: 'Same array, no sorted order — linear search must peek into every box until it stumbles on 55.',
      preset: 'array',
      initial: {
        note: 'An unsorted array — binary search is off the table. Linear search starts at index 0 and walks right.',
        cells: [
          { value: '47', sub: '0' },
          { value: '12', sub: '1' },
          { value: '84', sub: '2' },
          { value: '55', sub: '3' },
          { value: '23', sub: '4' },
          { value: '90', sub: '5' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'a[0] is 47 — not 55. One element eliminated the slow way.',
          cells: [
            { value: '47', state: 'dim', sub: '0' },
            { value: '12', sub: '1' },
            { value: '84', sub: '2' },
            { value: '55', sub: '3' },
            { value: '23', sub: '4' },
            { value: '90', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'a[1] is 12 — still no match.',
          cells: [
            { value: '47', state: 'dim', sub: '0' },
            { value: '12', state: 'dim', sub: '1' },
            { value: '84', sub: '2' },
            { value: '55', sub: '3' },
            { value: '23', sub: '4' },
            { value: '90', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'a[2] is 84 — no match.',
          cells: [
            { value: '47', state: 'dim', sub: '0' },
            { value: '12', state: 'dim', sub: '1' },
            { value: '84', state: 'dim', sub: '2' },
            { value: '55', sub: '3' },
            { value: '23', sub: '4' },
            { value: '90', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'a[3] is 55 — match! Linear search needed four checks; binary search needed three on a ten-element array.',
          cells: [
            { value: '47', state: 'dim', sub: '0' },
            { value: '12', state: 'dim', sub: '1' },
            { value: '84', state: 'dim', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '23', sub: '4' },
            { value: '90', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'found', tone: 'good' }],
          output: ['found 55 at index 3'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Trace low, mid and high by hand before you guess — integer division matters.',
      file: 'predict.cpp',
      hint: 'mid = (low + high) / 2 always floors. Watch how the window closes in on 42.',
      code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {8, 15, 23, 42, 56};
    int target = 42;
    int low = 0, high = 4;

    while (low <= high) {
        int mid = (low + high) / 2;
        if (a[mid] == target) { cout << "hit " << mid; return 0; }
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    cout << "miss";
    return 0;
}`,
      output: ['hit 3'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'O(n)', right: 'Linear search — checks every element in the worst case' },
        { left: 'O(log n)', right: 'Binary search — halves the window every comparison' },
        { left: 'low / high', right: 'The two ends of the current search window' },
        { left: 'mid', right: '(low + high) / 2 — the element compared against the target' },
        { left: 'sorted', right: 'The one precondition binary search cannot live without' },
        { left: 'return -1', right: 'The classic "not found" answer' },
        { left: 'low > high', right: 'The window is empty — the target is not in the array' },
        { left: '10 checks', right: 'What binary search needs to search 1,024 elements' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Binary search needs a sorted array — that is the price of O(log n) speed.',
        'Every comparison halves the window: 1,000,000 elements take about 20 checks.',
        'mid = (low + high) / 2 uses integer division — (0 + 7) / 2 is 3, not 3.5.',
        'low > high means the window is empty: return -1.',
        'Linear search works on unsorted data but pays O(n) for it.',
        'Database indexes, git bisect and dictionary lookups are binary search in disguise.',
      ],
    },
  ],
};
