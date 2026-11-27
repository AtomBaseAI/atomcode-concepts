import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'algorithm-analysis-and-complexity',
  title: 'Algorithm Analysis and Complexity',
  description:
    'Watch step counts explode across a grid as n grows — and see why halving beats counting every single time.',
  sections: [
    {
      kind: 'intro',
      title: 'Why Big-O exists',
      lead: 'Big-O is a promise about growth: how does the cost of an algorithm stretch as the input gets bigger? Constants and small inputs stop mattering; the shape is everything.',
      points: [
        {
          heading: 'What Big-O means',
          text: 'An upper bound on growth. O(n) says: double the input, roughly double the work — no matter what the input looks like.',
        },
        {
          heading: 'Drop the constants',
          text: 'O(2n) and O(100n) are both written O(n). At scale, the multiplier is noise; only the shape survives.',
        },
        {
          heading: 'The pecking order',
          text: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²). Each step up is a catastrophic jump: 1,048,576 items cost 20 probes vs 1.1 trillion for n².',
        },
        {
          heading: 'Worst case rules',
          text: 'Big-O usually quotes the worst case: the target missing, the array reversed. Best cases are luck; promises must hold always.',
        },
        {
          heading: 'Space counts too',
          text: 'Time is steps, space is extra memory. Bubble sort is O(1) space; merge sort needs an O(n) auxiliary array.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Growth at scale',
      caption: 'One grid, three input sizes, four growth rates — watch the columns split apart as n doubles and doubles again.',
      preset: 'grid',
      colHeaders: ['log₂ n', 'n', 'n·log₂ n', 'n²'],
      rowHeaders: ['n = 8', 'n = 1,024', 'n = 1,048,576'],
      initial: {
        note: 'Step counts for four growth rates, filled in as n explodes from 8 to a million.',
        rows: [
          [
            { value: '—', state: 'dim' },
            { value: '—', state: 'dim' },
            { value: '—', state: 'dim' },
            { value: '—', state: 'dim' },
          ],
        ],
      },
      steps: [
        {
          note: 'log₂ 8 = 3 — halving 8→4→2→1 takes three steps, even at toy size.',
          rows: [
            [
              { value: '3', state: 'active' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'A linear loop over 8 elements: 8 trips — the O(n) baseline.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'active' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'n·log₂ n = 8 × 3 = 24 — merge sort\u2019s bill at this size.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'active' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'n² = 8² = 64 — nested loops square the work. Row one complete.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'active' },
            ],
          ],
        },
        {
          note: 'Now n = 1,024. log₂ n = 10 — ten probes still find anything.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'active' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'The linear loop walks all 1,024 elements — 128× more work than binary search.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'done' },
              { value: '1,024', state: 'active' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: '1,024 × 10 = 10,240 — n·log n behaves like n wearing a small hat.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'done' },
              { value: '1,024', state: 'done' },
              { value: '10,240', state: 'active' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: '1,024² = 1,048,576 — a thousand elements cost a million steps. Row two complete.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'done' },
              { value: '1,024', state: 'done' },
              { value: '10,240', state: 'done' },
              { value: '≈1.05 million', state: 'active' },
            ],
          ],
        },
        {
          note: 'n = 2²⁰ now: log₂ n = 20. Halving barely notices the explosion.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'done' },
              { value: '1,024', state: 'done' },
              { value: '10,240', state: 'done' },
              { value: '≈1.05 million', state: 'done' },
            ],
            [
              { value: '20', state: 'active' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Linear: 1,048,576 trips — the gap to binary search is now over 50,000×.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'done' },
              { value: '1,024', state: 'done' },
              { value: '10,240', state: 'done' },
              { value: '≈1.05 million', state: 'done' },
            ],
            [
              { value: '20', state: 'done' },
              { value: '1,048,576', state: 'active' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'n·log₂ n ≈ 20.9 million — efficient sorts still chew through this in seconds.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'done' },
              { value: '1,024', state: 'done' },
              { value: '10,240', state: 'done' },
              { value: '≈1.05 million', state: 'done' },
            ],
            [
              { value: '20', state: 'done' },
              { value: '1,048,576', state: 'done' },
              { value: '≈20.9 million', state: 'active' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'n² ≈ 1.1 trillion — at a billion steps per second, that is ~18 minutes of pure nested looping.',
          rows: [
            [
              { value: '3', state: 'done' },
              { value: '8', state: 'done' },
              { value: '24', state: 'done' },
              { value: '64', state: 'done' },
            ],
            [
              { value: '10', state: 'done' },
              { value: '1,024', state: 'done' },
              { value: '10,240', state: 'done' },
              { value: '≈1.05 million', state: 'done' },
            ],
            [
              { value: '20', state: 'done' },
              { value: '1,048,576', state: 'done' },
              { value: '≈20.9 million', state: 'done' },
              { value: '≈1.1 trillion', state: 'active' },
            ],
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Naming the cost',
      caption: 'Reading Big-O off a snippet: look at the loops, keep the fastest-growing term.',
      nodes: [
        { id: 'start', label: 'look at the loops', shape: 'round', x: 450, y: 30 },
        { id: 'half', label: 'does the input halve each step?', shape: 'diamond', x: 450, y: 130 },
        { id: 'logn', label: 'O(log n)', shape: 'rect', x: 150, y: 130 },
        { id: 'single', label: 'one loop over n?', shape: 'diamond', x: 450, y: 240 },
        { id: 'lin', label: 'O(n)', shape: 'rect', x: 150, y: 240 },
        { id: 'nested', label: 'loop inside a loop?', shape: 'diamond', x: 450, y: 350 },
        { id: 'sq', label: 'O(n²)', shape: 'rect', x: 150, y: 350 },
        { id: 'const', label: 'O(1) — no loop at all', shape: 'rect', x: 450, y: 460 },
      ],
      edges: [
        { from: 'start', to: 'half' },
        { from: 'half', to: 'logn', label: 'yes' },
        { from: 'half', to: 'single', label: 'no' },
        { from: 'single', to: 'lin', label: 'yes' },
        { from: 'single', to: 'nested', label: 'no' },
        { from: 'nested', to: 'sq', label: 'yes' },
        { from: 'nested', to: 'const', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Two counting programs: a halving loop that logs, and a nested loop that squares.',
      programs: [
        {
          file: 'Halving.java',
          code: `public class Halving {
    public static void main(String[] args) {
        int size = 16;
        int halvings = 0;
        while (size > 1) {
            size = size / 2;
            halvings++;
        }
        System.out.println(halvings + " halvings");
    }
}`,
          steps: [
            { line: 3, explain: 'size = 16 — the problem starts big.', scope: 'main', vars: [{ name: 'size', value: '16' }] },
            { line: 4, explain: 'halvings = 0 — our step counter.', scope: 'main', vars: [{ name: 'size', value: '16' }, { name: 'halvings', value: '0' }] },
            { line: 5, explain: '16 > 1 — enter the loop.', scope: 'main', vars: [{ name: 'size', value: '16' }, { name: 'halvings', value: '0' }] },
            { line: 6, explain: '16 / 2 = 8 — integer division; the problem just shrank by half.', scope: 'main', vars: [{ name: 'size', value: '8' }, { name: 'halvings', value: '0' }] },
            { line: 7, explain: 'halvings = 1.', scope: 'main', vars: [{ name: 'size', value: '8' }, { name: 'halvings', value: '1' }] },
            { line: 6, explain: '8 / 2 = 4.', scope: 'main', vars: [{ name: 'size', value: '4' }, { name: 'halvings', value: '1' }] },
            { line: 7, explain: 'halvings = 2. Two more trips (4 → 2 → 1) follow the same rhythm.', scope: 'main', vars: [{ name: 'size', value: '4' }, { name: 'halvings', value: '2' }] },
            { line: 9, explain: 'size hit 1, the loop quit: 4 halvings total — log₂ 16. That is O(log n).', scope: 'main', vars: [{ name: 'size', value: '1' }, { name: 'halvings', value: '4' }], out: '4 halvings' },
          ],
        },
        {
          file: 'Nested.java',
          code: `public class Nested {
    public static void main(String[] args) {
        int pairs = 0;
        for (int i = 0; i < 4; i++) {
            for (int j = 0; j < 4; j++) {
                pairs++;
            }
        }
        System.out.println(pairs + " pairs");
        System.out.println("4 x 4 = 16: the n x n pattern");
    }
}`,
          steps: [
            { line: 3, explain: 'pairs = 0 — counts every (i, j) combination.', scope: 'main', vars: [{ name: 'pairs', value: '0' }] },
            { line: 4, explain: 'i = 0 — the outer loop begins its first row.', scope: 'main', vars: [{ name: 'pairs', value: '0' }, { name: 'i', value: '0' }] },
            { line: 5, explain: 'j = 0 — the inner loop scans four columns per row.', scope: 'main', vars: [{ name: 'pairs', value: '0' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }] },
            { line: 6, explain: 'pairs = 1 — one combination visited.', scope: 'main', vars: [{ name: 'pairs', value: '1' }, { name: 'i', value: '0' }, { name: 'j', value: '0' }] },
            { line: 5, explain: 'j scans 0..3 — four trips per row; pairs now sits at 3.', scope: 'main', vars: [{ name: 'pairs', value: '3' }, { name: 'i', value: '0' }, { name: 'j', value: '3' }] },
            { line: 6, explain: 'pairs = 4 — row one complete.', scope: 'main', vars: [{ name: 'pairs', value: '4' }, { name: 'i', value: '0' }, { name: 'j', value: '3' }] },
            { line: 4, explain: 'Rows 2 and 3 run the same way — at the i = 3 check, pairs = 12.', scope: 'main', vars: [{ name: 'pairs', value: '12' }, { name: 'i', value: '3' }] },
            { line: 6, explain: 'pairs = 16 — the very last combination.', scope: 'main', vars: [{ name: 'pairs', value: '16' }, { name: 'i', value: '3' }, { name: 'j', value: '3' }] },
            { line: 9, explain: '4 rows × 4 columns = 16 — the work is n × n.', scope: 'main', vars: [{ name: 'pairs', value: '16' }], out: '16 pairs' },
            { line: 10, explain: 'Nested loops are O(n²): 1,000 elements would mean 1,000,000 steps.', scope: 'main', vars: [{ name: 'pairs', value: '16' }], out: '4 x 4 = 16: the n x n pattern' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Best vs worst case',
      caption: 'Same algorithm, same array — the target\u2019s position alone decides whether you pay for one read or all of them.',
      preset: 'array',
      initial: {
        note: 'Hunting 78 again — this time to see how its hiding place changes the bill.',
        cells: [
          { value: '64', sub: '0' },
          { value: '87', sub: '1' },
          { value: '52', sub: '2' },
          { value: '91', sub: '3' },
          { value: '23', sub: '4' },
          { value: '78', sub: '5' },
          { value: '10', sub: '6' },
          { value: '45', sub: '7' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'a[0] = 64 — comparison #1, no match.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', sub: '1' },
            { value: '52', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'a[1] = 87 — comparison #2.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'a[2] = 52 — comparison #3.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'a[3] = 91 — comparison #4.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'a[4] = 23 — comparison #5.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 5, label: 'i' }],
        },
        {
          note: 'a[5] = 78 — comparison #6 hits.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', state: 'compare', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 5, label: 'i' }],
        },
        {
          note: 'Six comparisons because 78 sat at index 5. Slide it to index 0 and the same code costs 1.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', state: 'done', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 5, label: 'found', tone: 'good' }],
          output: ['found 78 after 6 comparisons'],
        },
        {
          note: 'Best case: target at index 0 — one comparison. Best cases are luck, not promises.',
          cells: [
            { value: '64', sub: '0' },
            { value: '87', sub: '1' },
            { value: '52', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 0, label: 'i' }],
        },
        {
          note: 'Worst case: target absent — all 8 cells checked. This worst case is exactly what O(n) promises.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', state: 'dim', sub: '5' },
            { value: '10', state: 'dim', sub: '6' },
            { value: '45', state: 'dim', sub: '7' },
          ],
          pointers: [{ index: 7, label: 'i' }],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A triangular loop and a halving loop — count the trips by hand.',
      file: 'Predict.java',
      hint: 'The inner loop\u2019s bound is i, not a constant: 1 + 2 + 3 trips. And 100 keeps halving while it is still greater than 1.',
      code: `public class Predict {
    public static void main(String[] args) {
        int count = 0;
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= i; j++) {
                count++;
            }
        }
        System.out.println(count);
        int x = 100;
        int halvings = 0;
        while (x > 1) {
            x = x / 2;
            halvings++;
        }
        System.out.println(halvings);
    }
}`,
      output: ['6', '6'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'Big-O', right: 'A growth promise: how cost stretches as input grows, constants ignored' },
        { left: 'O(1)', right: 'Constant — array get(i) costs the same at any size' },
        { left: 'O(log n)', right: 'Halving — binary search finds anything in ~20 probes among 1,000,000' },
        { left: 'O(n)', right: 'Linear — one loop, work grows with the input' },
        { left: 'O(n²)', right: 'Nested loops — 1,000 items already mean 1,000,000 steps' },
        { left: 'worst case', right: 'The slowest input — what Big-O usually reports' },
        { left: 'space complexity', right: 'Extra memory the algorithm needs while it runs' },
        { left: 'drop constants', right: 'O(2n) and O(100n) are both just O(n) — shape beats multipliers' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Big-O measures growth, not speed on one input — constants vanish, the shape remains.',
        'Ranking to memorize: O(1) < O(log n) < O(n) < O(n log n) < O(n²).',
        'A loop that halves the problem each trip is O(log n) — 1,048,576 needs just 20 halvings.',
        'Loops stacked inside loops multiply: n trips × n trips = n².',
        'Worst case is the honest promise: target missing, array reversed, everything unlucky.',
        'ArrayList.add is amortized O(1) — the occasional grow-and-copy spreads thin across cheap adds.',
      ],
    },
  ],
};
