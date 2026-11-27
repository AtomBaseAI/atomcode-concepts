import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'arrays-and-vectors',
  title: 'Arrays and Vectors',
  description:
    'Watch a vector erase shift seven boxes left, then fill an int array in 3D memory one write at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'Arrays and vectors are the workhorses of DSA: a fixed block you index instantly, and its growable cousin.',
      points: [
        {
          heading: 'Contiguous memory',
          text: 'Elements sit side by side, so a[i] is one address calculation: start + i * sizeof(int). That is why indexing is O(1).',
        },
        {
          heading: 'Array vs vector',
          text: 'int a[5] is fixed at compile time. vector<int> v grows at runtime by doubling its capacity — amortized O(1) per push_back.',
        },
        {
          heading: 'Middle ops cost O(n)',
          text: 'Insert or erase anywhere except the end and every later element slides one slot — the animation below shows the shift.',
        },
        {
          heading: 'Iterator invalidation',
          text: 'When push_back reallocates, the block moves — old iterators and pointers point at freed memory.',
        },
        {
          heading: 'Range-for',
          text: 'for (int x : v) visits every element without index math — the safest way to read a vector.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Erase a slot',
      caption: 'v.erase(v.begin() + 2) — four copies, one pop_back, order preserved.',
      preset: 'array',
      initial: {
        note: 'A full vector of seven IDs. We erase index 2 (the value 33) — everything after it must slide left.',
        cells: [
          { value: '11', sub: '0' },
          { value: '22', sub: '1' },
          { value: '33', sub: '2' },
          { value: '44', sub: '3' },
          { value: '55', sub: '4' },
          { value: '66', sub: '5' },
          { value: '77', sub: '6' },
        ],
        pointers: [{ index: 2, label: 'erase' }],
      },
      steps: [
        {
          note: 'Target locked: a[2] = 33 leaves the vector. The four values after it must move one slot left.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '33', state: 'active', sub: '2' },
            { value: '44', sub: '3' },
            { value: '55', sub: '4' },
            { value: '66', sub: '5' },
            { value: '77', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: 'a[3] = 44 is first in line to move.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '33', state: 'active', sub: '2' },
            { value: '44', state: 'compare', sub: '3' },
            { value: '55', sub: '4' },
            { value: '66', sub: '5' },
            { value: '77', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: 'Copy a[3] into a[2]: 44 lands in slot 2. Slot 3 still shows its old copy until it moves too.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '44', state: 'compare', sub: '3' },
            { value: '55', sub: '4' },
            { value: '66', sub: '5' },
            { value: '77', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: 'Next: a[4] = 55 peeks over.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '44', state: 'compare', sub: '3' },
            { value: '55', state: 'compare', sub: '4' },
            { value: '66', sub: '5' },
            { value: '77', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: '55 slides into slot 3. Slot 4 still holds 55 for one more beat.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '55', state: 'compare', sub: '4' },
            { value: '66', sub: '5' },
            { value: '77', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: 'a[5] = 66 is up next.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '55', state: 'done', sub: '4' },
            { value: '66', state: 'compare', sub: '5' },
            { value: '77', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: '66 slides into slot 4.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '66', state: 'done', sub: '4' },
            { value: '66', state: 'compare', sub: '5' },
            { value: '77', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: 'Finally a[6] = 77.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '66', state: 'done', sub: '4' },
            { value: '66', state: 'done', sub: '5' },
            { value: '77', state: 'compare', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: '77 slides into slot 5 — every survivor has moved exactly once.',
          cells: [
            { value: '11', sub: '0' },
            { value: '22', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '66', state: 'done', sub: '4' },
            { value: '77', state: 'done', sub: '5' },
            { value: '77', state: 'compare', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'erase' }],
        },
        {
          note: 'pop_back drops the stale duplicate at the end — size shrinks from 7 to 6.',
          cells: [
            { value: '11', state: 'done', sub: '0' },
            { value: '22', state: 'done', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '66', state: 'done', sub: '4' },
            { value: '77', state: 'done', sub: '5' },
          ],
          pointers: [],
        },
        {
          note: 'Done: order preserved, four copies for seven elements — erase in the middle is O(n).',
          cells: [
            { value: '11', state: 'done', sub: '0' },
            { value: '22', state: 'done', sub: '1' },
            { value: '44', state: 'done', sub: '2' },
            { value: '55', state: 'done', sub: '3' },
            { value: '66', state: 'done', sub: '4' },
            { value: '77', state: 'done', sub: '5' },
          ],
          pointers: [],
          output: ['size = 6'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Vector lifecycle',
      caption: 'How a vector grows: construct, push, double, index, erase — click each stage for the mechanics.',
      stages: [
        {
          id: 'ctor',
          label: 'Construct',
          sub: 'vector<int> v;',
          detail: 'Empty vector: size 0, capacity 0. No memory grabbed yet — growth has not begun.',
        },
        {
          id: 'first',
          label: 'push_back(15)',
          sub: 'size 0 → 1',
          detail: 'The first push forces an allocation: capacity becomes 1 and 15 lands in slot 0.',
        },
        {
          id: 'grow',
          label: 'push_back(28)',
          sub: 'capacity 1 → 2',
          detail: 'No room left. A bigger block (capacity 2) is allocated and the old elements are copied across.',
        },
        {
          id: 'grow2',
          label: 'Keep growing',
          sub: 'capacity 2 → 4 → 8',
          detail: 'Each full house doubles capacity. Copies happen, but averaged over many pushes each push stays O(1).',
        },
        {
          id: 'idx',
          label: 'Index it',
          sub: 'v[1] — instant',
          detail: 'Elements sit side by side, so v[1] is one address calculation: O(1) random access.',
        },
        {
          id: 'erase',
          label: 'erase it',
          sub: 'middle → shift',
          detail: 'Removing from the middle slides every later element one slot left: O(n) work, order preserved.',
        },
      ],
      finalLabel: 'v = [15, 28, 6]',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The vector API in motion, then an in-place reverse with two pointers.',
      programs: [
        {
          file: 'vectorBasics.cpp',
          code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(15);
    v.push_back(28);
    v.push_back(6);
    cout << v.size() << endl;
    cout << v[1] << endl;
    v.pop_back();
    cout << v.back() << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'main begins — the vector story starts empty.', scope: 'main', vars: [] },
            { line: 6, explain: 'v exists with size 0 and capacity 0 — no memory allocated yet.', scope: 'main', vars: [{ name: 'v', value: '[] size=0 cap=0' }] },
            { line: 7, explain: 'push_back(15) — first allocation, capacity becomes 1. v: [15].', scope: 'main', vars: [{ name: 'v', value: '[15] size=1 cap=1' }] },
            { line: 8, explain: 'push_back(28) — the block is full, capacity doubles to 2 and both values are copied. v: [15, 28].', scope: 'main', vars: [{ name: 'v', value: '[15, 28] size=2 cap=2' }] },
            { line: 9, explain: 'push_back(6) — capacity doubles again to 4. v: [15, 28, 6].', scope: 'main', vars: [{ name: 'v', value: '[15, 28, 6] size=3 cap=4' }] },
            { line: 10, explain: 'size() reports three live elements.', scope: 'main', vars: [{ name: 'v', value: '[15, 28, 6] size=3 cap=4' }], out: '3' },
            { line: 11, explain: 'v[1] is 28 — one address calculation, no walking.', scope: 'main', vars: [{ name: 'v', value: '[15, 28, 6] size=3 cap=4' }], out: '28' },
            { line: 12, explain: 'pop_back() removes the last element — O(1), nothing shifts. v: [15, 28].', scope: 'main', vars: [{ name: 'v', value: '[15, 28] size=2 cap=4' }] },
            { line: 13, explain: 'back() reads the new last element, 28.', scope: 'main', vars: [{ name: 'v', value: '[15, 28] size=2 cap=4' }], out: '28' },
            { line: 14, explain: 'return 0 — capacity stays 4 even though size dropped; shrinking is not automatic.', scope: 'main', vars: [{ name: 'v', value: '[15, 28] size=2 cap=4' }] },
          ],
        },
        {
          file: 'reverseInPlace.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[] = {5, 12, 7};
    int n = 3;
    int lo = 0, hi = n - 1;

    while (lo < hi) {
        int tmp = a[lo];
        a[lo] = a[hi];
        a[hi] = tmp;
        lo++;
        hi--;
    }

    for (int i = 0; i < n; i++) {
        cout << a[i] << " ";
    }
    cout << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'a gets three values — reversing needs no extra array.', scope: 'main', vars: [{ name: 'a', value: '{5, 12, 7}' }] },
            { line: 6, explain: 'n = 3 — odd length, the middle element will not move.', scope: 'main', vars: [{ name: 'a', value: '{5, 12, 7}' }, { name: 'n', value: '3' }] },
            { line: 7, explain: 'lo = 0 and hi = 2 — two pointers at the two ends.', scope: 'main', vars: [{ name: 'a', value: '{5, 12, 7}' }, { name: 'n', value: '3' }, { name: 'lo', value: '0' }, { name: 'hi', value: '2' }] },
            { line: 9, explain: '0 < 2 — the ends are not touching yet, enter the loop.', scope: 'main', vars: [{ name: 'a', value: '{5, 12, 7}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '2' }] },
            { line: 10, explain: 'tmp = a[0] = 5 — hold the left value before overwriting it.', scope: 'main', vars: [{ name: 'a', value: '{5, 12, 7}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '2' }, { name: 'tmp', value: '5' }] },
            { line: 11, explain: 'a[0] = a[2] = 7 — the right value lands on the left. a: {7, 12, 7}.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 7}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '2' }, { name: 'tmp', value: '5' }] },
            { line: 12, explain: 'a[2] = tmp = 5 — the saved value lands on the right. a: {7, 12, 5}.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'lo', value: '0' }, { name: 'hi', value: '2' }, { name: 'tmp', value: '5' }] },
            { line: 9, explain: 'lo becomes 1, hi becomes 1 — 1 < 1 is false. Both pointers meet on the middle element, which never moves.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'lo', value: '1' }, { name: 'hi', value: '1' }] },
            { line: 17, explain: 'Print pass: i = 0.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'i', value: '0' }] },
            { line: 18, explain: 'Print a[0] = 7.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'i', value: '0' }], out: '7 ' },
            { line: 17, explain: 'i becomes 1.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'i', value: '1' }] },
            { line: 18, explain: 'Print a[1] = 12.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'i', value: '1' }], out: '12 ' },
            { line: 17, explain: 'i becomes 2.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'i', value: '2' }] },
            { line: 18, explain: 'Print a[2] = 5 — the array reads reversed.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }, { name: 'i', value: '2' }], out: '5 ' },
            { line: 20, explain: 'endl ends the line.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }] },
            { line: 21, explain: 'return 0 — n/2 swaps, O(n) time, O(1) extra memory.', scope: 'main', vars: [{ name: 'a', value: '{7, 12, 5}' }] },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Memory as boxes',
      caption: 'An int array in 3D: four boxes side by side, each written by a bare address calculation.',
      preset: 'array',
      labels: ['–', '–', '–', '–'],
      script: [
        { action: 'write', index: 0, value: '88', note: 'scores[0] = 88 — box zero is touched directly; no other box moves.' },
        { action: 'write', index: 1, value: '71', note: 'scores[1] = 71 — the address of box 1 is just start + 4 bytes.' },
        { action: 'write', index: 2, value: '93', note: 'scores[2] = 93 — contiguous means neighbors sit side by side.' },
        { action: 'write', index: 3, value: '64', note: 'scores[3] = 64 — four writes, four boxes, zero searching.' },
        { action: 'highlight', index: 2, note: 'Reading scores[2] is one address calculation — that is O(1) random access.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'push_back, erase and a fresh element — track size and positions carefully.',
      file: 'predict.cpp',
      hint: 'erase(v.begin() + 1) removes the value at index 1 and shifts the rest left. size() counts live elements.',
      code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(4);
    v.push_back(9);
    v.push_back(2);
    v.erase(v.begin() + 1);
    v.push_back(7);
    cout << v.size() << endl;
    cout << v[1] + v[2] << endl;
    return 0;
}`,
      output: ['3', '9'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'v[i]', right: 'O(1) random access — one address calculation on contiguous memory' },
        { left: 'push_back', right: 'Append at the end — amortized O(1) thanks to capacity doubling' },
        { left: 'pop_back', right: 'Remove the last element — O(1), nothing shifts' },
        { left: 'erase(mid)', right: 'Slide every later element left — O(n) in the middle' },
        { left: 'int a[5]', right: 'Fixed size decided at compile time — no growing, ever' },
        { left: 'range-for', right: 'for (int x : v) — visits every element without index math' },
        { left: 'v.at(9)', right: 'Bounds-checked access — throws out_of_range instead of undefined behavior' },
        { left: 'iterator invalidation', right: 'push_back may reallocate — old iterators point to freed memory' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Arrays are fixed; vectors grow by doubling capacity.',
        'Indexing is O(1) because elements sit side by side in memory.',
        'Middle insert and erase pay O(n) — every later element shifts.',
        'push_back may reallocate and copy — iterators die in the move.',
        'pop_back is always O(1); erase(begin()) costs O(n).',
        'Prefer v.at(i) while learning — it catches out-of-range bugs.',
      ],
    },
  ],
};
