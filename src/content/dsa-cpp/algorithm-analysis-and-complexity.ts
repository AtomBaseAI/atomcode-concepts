import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'algorithm-analysis-and-complexity',
  title: 'Algorithm Analysis and Complexity',
  description:
    'Count loop steps by hand, fill a triangular pair census, then watch O(n squared) explode as n keeps doubling.',
  sections: [
    {
      kind: 'intro',
      title: 'Counting cost',
      lead: 'Big-O is a vocabulary for cost: it counts operations instead of seconds, and keeps only the term that dominates as n grows.',
      points: [
        {
          heading: 'Operations, not seconds',
          text: 'Never time code with a stopwatch — machines lie. Count steps: a loop over n does n units of work.',
        },
        {
          heading: 'Constants get dropped',
          text: '3n + 20 steps is just O(n). As n grows, only the fastest-growing term survives.',
        },
        {
          heading: 'The growth ladder',
          text: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). Each rung dwarfs the one below it.',
        },
        {
          heading: 'Best vs worst',
          text: 'Linear search finds item 1 instantly (best) or scans everything (worst). Big-O quotes the worst case.',
        },
        {
          heading: 'Amortized push_back',
          text: 'vector doubling looks expensive, but averaged over many pushes each push costs O(1).',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Nested loop census',
      caption: 'A nested loop counts every pair (i, j) with j ≤ i — the grid fills row by row, 1 + 2 + 3 + 4 = 10 cells.',
      preset: 'grid',
      initial: {
        note: 'The inner loop runs from j = 0 up to j = i. Four rows, four columns — how many cells get touched?',
        rows: [
          [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
        ],
        rowHeaders: ['i = 0', 'i = 1', 'i = 2', 'i = 3'],
        colHeaders: ['j = 0', 'j = 1', 'j = 2', 'j = 3'],
      },
      steps: [
        {
          note: 'i = 0: the inner loop runs once — pair (0,0). Counter = 1.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          ],
          output: ['pairs = 1'],
        },
        {
          note: 'i = 1: the inner loop starts again from j = 0 — row one wakes up.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '', state: 'active' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          ],
          output: ['pairs = 1'],
        },
        {
          note: 'Row one complete: pairs (1,0) and (1,1). Counter = 1 + 2 = 3.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          ],
          output: ['pairs = 3'],
        },
        {
          note: 'i = 2: three cells to visit this time — the work per row is growing.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }, { value: '' }],
            [{ value: '', state: 'active' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          ],
          output: ['pairs = 3'],
        },
        {
          note: 'Row two complete: counter = 1 + 2 + 3 = 6 — a running triangle is forming.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }],
            [{ value: '' }, { value: '' }, { value: '' }, { value: '' }],
          ],
          output: ['pairs = 6'],
        },
        {
          note: 'i = 3: the last row has four cells — the heaviest pass of the loop.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }],
            [{ value: '', state: 'active' }, { value: '' }, { value: '' }, { value: '' }],
          ],
          output: ['pairs = 6'],
        },
        {
          note: 'Row three complete: counter = 1 + 2 + 3 + 4 = 10. That is half of 4² = 16.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }],
          ],
          output: ['pairs = 10'],
        },
        {
          note: 'n(n+1)/2 = 10 cells for n = 4. A triangular census is still O(n²) — just with a smaller constant.',
          rows: [
            [{ value: '+', state: 'done' }, { value: '' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '' }],
            [{ value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }, { value: '+', state: 'done' }],
          ],
          output: ['pairs = 10', 'formula: n(n+1)/2'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Classify the loop',
      caption: 'Three questions turn any code snippet into a Big-O class.',
      nodes: [
        { id: 'start', label: 'count operations', shape: 'round', x: 450, y: 40 },
        { id: 'q1', label: 'nested loops over n?', shape: 'diamond', x: 450, y: 150 },
        { id: 'n2', label: 'O(n²)', shape: 'rect', x: 150, y: 150 },
        { id: 'q2', label: 'window halves each step?', shape: 'diamond', x: 450, y: 290 },
        { id: 'lg', label: 'O(log n)', shape: 'rect', x: 150, y: 290 },
        { id: 'q3', label: 'one pass over n?', shape: 'diamond', x: 450, y: 430 },
        { id: 'ln', label: 'O(n)', shape: 'rect', x: 150, y: 430 },
        { id: 'nl', label: 'O(n log n)', shape: 'rect', x: 760, y: 430 },
      ],
      edges: [
        { from: 'start', to: 'q1' },
        { from: 'q1', to: 'n2', label: 'yes' },
        { from: 'q1', to: 'q2', label: 'no' },
        { from: 'q2', to: 'lg', label: 'yes' },
        { from: 'q2', to: 'q3', label: 'no' },
        { from: 'q3', to: 'ln', label: 'yes' },
        { from: 'q3', to: 'nl', label: 'divide + conquer' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A loop that adds up its own steps, then a halving loop that shows why log n is so cheap.',
      programs: [
        {
          file: 'gaussSum.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int n = 4;
    int total = 0;

    for (int i = 1; i <= n; i++) {
        total = total + i;
    }

    cout << "total = " << total << endl;
    cout << "loop ran " << n << " times" << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'n = 4 — the problem size.', scope: 'main', vars: [{ name: 'n', value: '4' }] },
            { line: 6, explain: 'total starts at 0 — it will collect one addition per loop pass.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '0' }] },
            { line: 8, explain: 'i = 1; 1 <= 4 is true — first pass begins.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '0' }, { name: 'i', value: '1' }] },
            { line: 9, explain: 'total = 0 + 1 = 1. One unit of work done.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '1' }, { name: 'i', value: '1' }] },
            { line: 8, explain: 'i becomes 2 — still <= 4.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '1' }, { name: 'i', value: '2' }] },
            { line: 9, explain: 'total = 1 + 2 = 3. Two units of work.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '3' }, { name: 'i', value: '2' }] },
            { line: 8, explain: 'i becomes 3.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '3' }, { name: 'i', value: '3' }] },
            { line: 9, explain: 'total = 3 + 3 = 6. Three units of work.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '6' }, { name: 'i', value: '3' }] },
            { line: 8, explain: 'i becomes 4 — the last pass.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '6' }, { name: 'i', value: '4' }] },
            { line: 9, explain: 'total = 6 + 4 = 10. Four units of work — one per element, so this loop is O(n).', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '10' }, { name: 'i', value: '4' }] },
            { line: 8, explain: 'i becomes 5; 5 <= 4 is false — the loop exits after exactly n passes.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '10' }, { name: 'i', value: '5' }] },
            { line: 12, explain: 'Print the accumulated sum.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '10' }], out: 'total = 10' },
            { line: 13, explain: 'The loop counter itself reports n iterations.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '10' }], out: 'loop ran 4 times' },
            { line: 14, explain: 'return 0 — n additions for n items: linear cost.', scope: 'main', vars: [{ name: 'n', value: '4' }, { name: 'total', value: '10' }] },
          ],
        },
        {
          file: 'halving.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int n = 12;
    int steps = 0;

    while (n > 1) {
        n = n / 2;
        steps = steps + 1;
    }

    cout << "steps = " << steps << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'n = 12 — halving loops need only a starting size.', scope: 'main', vars: [{ name: 'n', value: '12' }] },
            { line: 6, explain: 'steps counts the passes.', scope: 'main', vars: [{ name: 'n', value: '12' }, { name: 'steps', value: '0' }] },
            { line: 8, explain: '12 > 1 — keep halving.', scope: 'main', vars: [{ name: 'n', value: '12' }, { name: 'steps', value: '0' }] },
            { line: 9, explain: 'n = 12 / 2 = 6 — integer division again.', scope: 'main', vars: [{ name: 'n', value: '6' }, { name: 'steps', value: '0' }] },
            { line: 10, explain: 'steps = 1 — the first pass cost one operation, not twelve.', scope: 'main', vars: [{ name: 'n', value: '6' }, { name: 'steps', value: '1' }] },
            { line: 8, explain: '6 > 1 — continue.', scope: 'main', vars: [{ name: 'n', value: '6' }, { name: 'steps', value: '1' }] },
            { line: 9, explain: 'n = 6 / 2 = 3.', scope: 'main', vars: [{ name: 'n', value: '3' }, { name: 'steps', value: '1' }] },
            { line: 10, explain: 'steps = 2.', scope: 'main', vars: [{ name: 'n', value: '3' }, { name: 'steps', value: '2' }] },
            { line: 8, explain: '3 > 1 — one more halving fits.', scope: 'main', vars: [{ name: 'n', value: '3' }, { name: 'steps', value: '2' }] },
            { line: 9, explain: 'n = 3 / 2 = 1 — integer division floors the 1.5.', scope: 'main', vars: [{ name: 'n', value: '1' }, { name: 'steps', value: '2' }] },
            { line: 10, explain: 'steps = 3. Halving 12 needed only 3 steps — log₂(12) ≈ 3.6.', scope: 'main', vars: [{ name: 'n', value: '1' }, { name: 'steps', value: '3' }] },
            { line: 8, explain: '1 > 1 is false — the loop exits. Halving reaches 1 fast.', scope: 'main', vars: [{ name: 'n', value: '1' }, { name: 'steps', value: '3' }] },
            { line: 13, explain: 'Print how few passes it took.', scope: 'main', vars: [{ name: 'n', value: '1' }, { name: 'steps', value: '3' }], out: 'steps = 3' },
            { line: 14, explain: 'return 0 — a halving loop is O(log n): 1,000,000 would take about 20.', scope: 'main', vars: [{ name: 'n', value: '1' }, { name: 'steps', value: '3' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Growth race',
      caption: 'Five bars — one per growth class — as n doubles from 8 to 1,024. Watch the last bar swallow the stage.',
      preset: 'bars',
      initial: {
        note: 'n = 8. Linear is 8 steps, quadratic is 64 — a gap, but not yet a disaster.',
        cells: [
          { value: '1', sub: 'O(1)' },
          { value: '3', sub: 'O(log n)' },
          { value: '8', sub: 'O(n)' },
          { value: '24', sub: 'n·log n' },
          { value: '64', sub: 'O(n²)' },
        ],
      },
      steps: [
        {
          note: 'n doubles to 16: linear doubles too, but O(n²) jumped 4× — from 64 to 256.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '4', sub: 'O(log n)' },
            { value: '16', sub: 'O(n)' },
            { value: '64', sub: 'n·log n' },
            { value: '256', sub: 'O(n²)' },
          ],
        },
        {
          note: 'n = 32. The quadratic bar crosses 1,000 steps; linear sits at a calm 32.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '5', sub: 'O(log n)' },
            { value: '32', sub: 'O(n)' },
            { value: '160', sub: 'n·log n' },
            { value: '1024', sub: 'O(n²)' },
          ],
        },
        {
          note: 'n = 64. log n has grown by just 1 since the start — halving power barely moves.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '6', sub: 'O(log n)' },
            { value: '64', sub: 'O(n)' },
            { value: '384', sub: 'n·log n' },
            { value: '4096', sub: 'O(n²)' },
          ],
        },
        {
          note: 'n = 128. Quadratic work is now 128× the linear work for the same input.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '7', sub: 'O(log n)' },
            { value: '128', sub: 'O(n)' },
            { value: '896', sub: 'n·log n' },
            { value: '16384', sub: 'O(n²)' },
          ],
        },
        {
          note: 'n = 256. O(n log n) — merge sort territory — stays within shouting distance of linear.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '8', sub: 'O(log n)' },
            { value: '256', sub: 'O(n)' },
            { value: '2048', sub: 'n·log n' },
            { value: '65536', sub: 'O(n²)' },
          ],
        },
        {
          note: 'n = 512. The quadratic bar has left the stage — only its cap is visible now.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '9', sub: 'O(log n)' },
            { value: '512', sub: 'O(n)' },
            { value: '4608', sub: 'n·log n' },
            { value: '262144', sub: 'O(n²)' },
          ],
        },
        {
          note: 'n = 1,024: linear is 1,024 steps, quadratic is 1,048,576 — a thousand-fold gap born of one nested loop.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '10', sub: 'O(log n)' },
            { value: '1024', sub: 'O(n)' },
            { value: '10240', sub: 'n·log n' },
            { value: '1048576', sub: 'O(n²)' },
          ],
        },
        {
          note: 'Same hardware, same n — only the growth class differs. Choosing the class IS the optimization.',
          cells: [
            { value: '1', sub: 'O(1)' },
            { value: '10', sub: 'O(log n)' },
            { value: '1024', sub: 'O(n)' },
            { value: '10240', sub: 'n·log n' },
            { value: '1048576', sub: 'O(n²)' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One doubling loop plus one fixed loop — count each pass before you answer.',
      file: 'predict.cpp',
      hint: 'i *= 2 visits 1, 2, 4, 8, 16, 32, 64 and stops at 128. The second loop always adds 10 five times.',
      code: `#include <iostream>
using namespace std;

int main() {
    int n = 100;
    int count = 0;

    for (int i = 1; i <= n; i *= 2) {
        count++;
    }
    for (int i = 0; i < 5; i++) {
        count += 10;
    }

    cout << count << endl;
    return 0;
}`,
      output: ['57'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a class, then click its signature behavior to lock the pair.',
      pairs: [
        { left: 'O(1)', right: 'Constant work — 10 items or 10 million, same cost' },
        { left: 'O(log n)', right: 'Halving loops: 1,000,000 items take about 20 steps' },
        { left: 'O(n)', right: 'One pass over the data — linear growth' },
        { left: 'O(n log n)', right: 'Good sorting: merge sort and quicksort live here' },
        { left: 'O(n²)', right: 'Nested loops over the same n — 1,000 items means 1,000,000 steps' },
        { left: 'two loops in a row', right: 'Sequential loops ADD: n + n is still O(n)' },
        { left: 'Ω (Big-Omega)', right: 'The lower bound — at least this much work even in the best case' },
        { left: 'amortized O(1)', right: 'Average cost per push_back thanks to capacity doubling' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Count operations, never seconds — hardware changes, step counts do not.',
        'Big-O keeps only the dominant term: 3n + 20 is O(n).',
        'Nested loops multiply; sequential loops add.',
        'A loop that halves n each pass runs about log₂(n) times.',
        'O(n²) at n = 1,024 is over a million steps — the growth class matters more than clever constants.',
        'vector push_back is amortized O(1) thanks to doubling.',
      ],
    },
  ],
};
