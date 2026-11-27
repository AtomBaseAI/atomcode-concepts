import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'dynamic-programming',
  title: 'Dynamic Programming',
  description:
    'Fill a 4×6 knapsack table row by row and tabulate Fibonacci — every subproblem solved once, then reused forever.',
  sections: [
    {
      kind: 'intro',
      title: 'Recursion, with a memory',
      lead: 'Dynamic programming is recursion that refuses to repeat itself: solve each subproblem once, write the answer down, and look it up forever after.',
      points: [
        {
          heading: 'The bill naive recursion pays',
          text: 'Naive fib(6) recomputes fib(2) five times and fib(3) three times. A cache turns that exponential tree into a straight line.',
        },
        {
          heading: 'Two ingredients',
          text: 'Overlapping subproblems + optimal substructure. When both hold — fib, knapsack, LCS — DP applies; when they do not, it misfires.',
        },
        {
          heading: 'Define the state',
          text: 'dp[i][w] = the best value using the first i items within capacity w. Write that one sentence down before any code.',
        },
        {
          heading: 'Write the recurrence',
          text: 'Skip item i → dp[i-1][w]; take it → value[i] + dp[i-1][w - weight[i]]. The cell keeps the max of the two.',
        },
        {
          heading: 'Fill in dependency order',
          text: 'Row by row, left to right — every cell reads only cells that already exist. The bottom-right corner is the answer.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Knapsack fills the table',
      caption: 'Items (w=2, v=3), (w=3, v=4), (w=4, v=5), capacity 5 — watch 24 cells fill in dependency order.',
      preset: 'grid',
      rowHeaders: ['no items', 'i=1 w2 v3', 'i=2 w3 v4', 'i=3 w4 v5'],
      colHeaders: ['w=0', 'w=1', 'w=2', 'w=3', 'w=4', 'w=5'],
      initial: {
        note: 'dp[i][w] = best value from the first i items within capacity w. Row 0 is the base case: no items → 0 everywhere.',
        rows: [
          [
            { value: '0', state: 'done' },
            { value: '0', state: 'done' },
            { value: '0', state: 'done' },
            { value: '0', state: 'done' },
            { value: '0', state: 'done' },
            { value: '0', state: 'done' },
          ],
          [
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
          ],
          [
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
          ],
          [
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
            { value: '·', state: 'dim' },
          ],
        ],
      },
      steps: [
        {
          note: 'Row 1, item 1 (w=2, v=3): capacities 0 and 1 cannot lift weight 2 — both cells stay 0.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'From capacity 2 up, item 1 fits — row 1 runs [0, 0, 3, 3, 3, 3].',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Row 2, item 2 (w=3, v=4): capacities 0-2 cannot take it, so row 1 values carry down.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Row 2, w=3: skip → 3; take → 4 + dp[1][0] = 4. Take wins.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'active' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Row 2, w=4: skip → 3; take → 4 + dp[1][1] = 4. Take wins again.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '4', state: 'active' },
              { value: '·', state: 'dim' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Row 2, w=5: skip → 3; take → 4 + dp[1][2] = 4 + 3 = 7 — items 1 AND 2 share the knapsack.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '4', state: 'done' },
              { value: '7', state: 'active' },
            ],
            [
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Row 3, item 3 (w=4, v=5): capacities 0-3 cannot lift weight 4 — row 2 carries down.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '4', state: 'done' },
              { value: '7', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '·', state: 'dim' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Row 3, w=4: skip → 4; take → 5 + dp[2][0] = 5. Take wins.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '4', state: 'done' },
              { value: '7', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '5', state: 'active' },
              { value: '·', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Row 3, w=5: skip → 7; take → 5 + dp[2][1] = 5. Skip wins — the table keeps 7.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '4', state: 'done' },
              { value: '7', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '5', state: 'done' },
              { value: '7', state: 'active' },
            ],
          ],
        },
        {
          note: 'Table full: dp[3][5] = 7 — items 1 + 2 (weight 2+3 = 5, value 3+4 = 7). Item 3 never made the cut.',
          rows: [
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
              { value: '3', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '4', state: 'done' },
              { value: '7', state: 'done' },
            ],
            [
              { value: '0', state: 'done' },
              { value: '0', state: 'done' },
              { value: '3', state: 'done' },
              { value: '4', state: 'done' },
              { value: '5', state: 'done' },
              { value: '7', state: 'done' },
            ],
          ],
          output: ['best value: 7 (items 1 + 2)'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Recurrence to result',
      caption: 'Five moves turn any brute-force recursion into a table that never repeats work.',
      stages: [
        {
          id: 'fit',
          label: 'Spot the fit',
          sub: 'two signals',
          detail: 'Naive fib(6) recomputes fib(2) five times. Overlapping subproblems plus optimal substructure — both present means DP territory.',
        },
        {
          id: 'state',
          label: 'Define the state',
          sub: 'dp[i][w]',
          detail: 'One sentence: dp[i][w] = best value from the first i items within capacity w. Every other decision hangs off it.',
        },
        {
          id: 'recurrence',
          label: 'Write the recurrence',
          sub: 'skip or take',
          detail: 'dp[i][w] = max(dp[i-1][w], value[i] + dp[i-1][w - weight[i]]) — ignore item i, or pack it and solve the smaller knapsack.',
        },
        {
          id: 'order',
          label: 'Choose fill order',
          sub: 'row by row',
          detail: 'Row i reads only row i-1, so fill top to bottom: every dependency is ready before it is needed.',
        },
        {
          id: 'answer',
          label: 'Read the answer',
          sub: 'one cell',
          detail: 'The corner cell holds the whole problem: dp[n][cap] for knapsack, fib[n] for Fibonacci.',
        },
      ],
      finalLabel: 'dp[3][5] = 7',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The knapsack table builder and the Fibonacci tabulation — dependencies first, answers after.',
      programs: [
        {
          file: 'Knapsack.java',
          code: `public class Knapsack {
    public static void main(String[] args) {
        int[] weight = {2, 3, 4};
        int[] value  = {3, 4, 5};
        int cap = 5;
        int[][] dp = new int[4][6];

        for (int i = 1; i <= 3; i++) {
            for (int w = 0; w <= cap; w++) {
                dp[i][w] = dp[i - 1][w];
                if (weight[i - 1] <= w) {
                    int take = value[i - 1] + dp[i - 1][w - weight[i - 1]];
                    if (take > dp[i][w]) dp[i][w] = take;
                }
            }
        }
        System.out.println("best value: " + dp[3][5]);
    }
}`,
          steps: [
            { line: 4, explain: 'weight = [2, 3, 4] and value = [3, 4, 5] — three items; item i lives at index i-1.', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }] },
            { line: 6, explain: 'cap = 5; dp is 4 rows × 6 columns, zero-filled — row 0 (no items) is the base case, done for free.', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }, { name: 'cap', value: '5' }, { name: 'dp', value: '[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]' }] },
            { line: 8, explain: 'i = 1 — item 1 (w=2, v=3) is about to get its row.', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }, { name: 'cap', value: '5' }, { name: 'dp', value: '[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'The inner loop has reached w = 2: dp[1][2] defaults to dp[0][2] = 0 — the skip-item-1 value.', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }, { name: 'dp', value: '[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]' }, { name: 'i', value: '1' }, { name: 'w', value: '2' }] },
            { line: 13, explain: 'weight[0] = 2 ≤ 2 → the item fits: take = value[0] + dp[0][0] = 3 + 0 = 3 beats 0, so dp[1][2] = 3.', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }, { name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]]' }, { name: 'i', value: '1' }, { name: 'w', value: '2' }, { name: 'take', value: '3' }] },
            { line: 9, explain: 'w = 3, 4, 5 replay the same comparison — row 1 ends as [0, 0, 3, 3, 3, 3].', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }, { name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,0,0,0,0],[0,0,0,0,0,0]]' }, { name: 'i', value: '1' }, { name: 'w', value: '3' }] },
            { line: 8, explain: 'i = 2 — item 2 (w=3, v=4) takes over.', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }, { name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,0,0,0,0],[0,0,0,0,0,0]]' }, { name: 'i', value: '2' }] },
            { line: 12, explain: 'At w = 3: take = value[1] + dp[1][0] = 4 + 0 = 4, versus the skip default 3.', scope: 'main', vars: [{ name: 'weight', value: '[2, 3, 4]' }, { name: 'value', value: '[3, 4, 5]' }, { name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,3,0,0],[0,0,0,0,0,0]]' }, { name: 'i', value: '2' }, { name: 'w', value: '3' }, { name: 'take', value: '4' }] },
            { line: 13, explain: '4 > 3 → dp[2][3] = 4.', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,0,0],[0,0,0,0,0,0]]' }, { name: 'i', value: '2' }, { name: 'w', value: '3' }, { name: 'take', value: '4' }] },
            { line: 12, explain: 'At w = 5: take = value[1] + dp[1][2] = 4 + 3 = 7 — items 1 AND 2 together.', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,3],[0,0,0,0,0,0]]' }, { name: 'i', value: '2' }, { name: 'w', value: '5' }, { name: 'take', value: '7' }] },
            { line: 13, explain: '7 > 3 → dp[2][5] = 7. Row 2 is complete: [0, 0, 3, 4, 4, 7].', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,0,0,0,0]]' }, { name: 'i', value: '2' }, { name: 'w', value: '5' }, { name: 'take', value: '7' }] },
            { line: 8, explain: 'i = 3 — item 3 (w=4, v=5) fills the last row.', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,0,0,0,0]]' }, { name: 'i', value: '3' }] },
            { line: 12, explain: 'At w = 4: take = value[2] + dp[2][0] = 5 + 0 = 5, versus the skip default 4.', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,3,4,4,0]]' }, { name: 'i', value: '3' }, { name: 'w', value: '4' }, { name: 'take', value: '5' }] },
            { line: 13, explain: '5 > 4 → dp[3][4] = 5.', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,3,4,5,0]]' }, { name: 'i', value: '3' }, { name: 'w', value: '4' }, { name: 'take', value: '5' }] },
            { line: 12, explain: 'At w = 5: take = value[2] + dp[2][1] = 5 + 0 = 5, versus dp[3][5] = 7 — skip wins, 7 stands.', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,3,4,5,7]]' }, { name: 'i', value: '3' }, { name: 'w', value: '5' }, { name: 'take', value: '5' }] },
            { line: 17, explain: 'All 24 cells done. dp[3][5] = 7: items 1 + 2 (weight 5, value 7). Item 3 left behind.', scope: 'main', vars: [{ name: 'dp', value: '[[0,0,0,0,0,0],[0,0,3,3,3,3],[0,0,3,4,4,7],[0,0,3,4,5,7]]' }], out: 'best value: 7' },
          ],
        },
        {
          file: 'Fib.java',
          code: `public class Fib {
    public static void main(String[] args) {
        int n = 7;
        int[] fib = new int[n];
        fib[0] = 0;
        fib[1] = 1;
        for (int i = 2; i < n; i++) {
            fib[i] = fib[i - 1] + fib[i - 2];
        }
        System.out.println("fib(6) = " + fib[6]);
    }
}`,
          steps: [
            { line: 3, explain: 'n = 7 — cells for fib(0) through fib(6).', scope: 'main', vars: [{ name: 'n', value: '7' }] },
            { line: 4, explain: 'fib = [0, 0, 0, 0, 0, 0, 0] — seven zero-filled slots.', scope: 'main', vars: [{ name: 'n', value: '7' }, { name: 'fib', value: '[0, 0, 0, 0, 0, 0, 0]' }] },
            { line: 5, explain: 'fib[0] = 0 — the first base case.', scope: 'main', vars: [{ name: 'n', value: '7' }, { name: 'fib', value: '[0, 0, 0, 0, 0, 0, 0]' }] },
            { line: 6, explain: 'fib[1] = 1 — the second base case. Now every future cell has its inputs ready.', scope: 'main', vars: [{ name: 'n', value: '7' }, { name: 'fib', value: '[0, 1, 0, 0, 0, 0, 0]' }] },
            { line: 7, explain: 'i = 2 — the fill loop starts.', scope: 'main', vars: [{ name: 'n', value: '7' }, { name: 'fib', value: '[0, 1, 0, 0, 0, 0, 0]' }, { name: 'i', value: '2' }] },
            { line: 8, explain: 'fib[2] = fib[1] + fib[0] = 1 + 0 = 1.', scope: 'main', vars: [{ name: 'fib', value: '[0, 1, 1, 0, 0, 0, 0]' }, { name: 'i', value: '2' }] },
            { line: 8, explain: 'i = 3: fib[3] = fib[2] + fib[1] = 1 + 1 = 2.', scope: 'main', vars: [{ name: 'fib', value: '[0, 1, 1, 2, 0, 0, 0]' }, { name: 'i', value: '3' }] },
            { line: 8, explain: 'i = 4: fib[4] = 2 + 1 = 3.', scope: 'main', vars: [{ name: 'fib', value: '[0, 1, 1, 2, 3, 0, 0]' }, { name: 'i', value: '4' }] },
            { line: 8, explain: 'i = 5: fib[5] = 3 + 2 = 5.', scope: 'main', vars: [{ name: 'fib', value: '[0, 1, 1, 2, 3, 5, 0]' }, { name: 'i', value: '5' }] },
            { line: 8, explain: 'i = 6: fib[6] = 5 + 3 = 8 — the last cell.', scope: 'main', vars: [{ name: 'fib', value: '[0, 1, 1, 2, 3, 5, 8]' }, { name: 'i', value: '6' }] },
            { line: 10, explain: 'Seven cells, seven writes, zero recomputation — O(n) time, O(n) space.', scope: 'main', vars: [{ name: 'fib', value: '[0, 1, 1, 2, 3, 5, 8]' }], out: 'fib(6) = 8' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Fibonacci tabulated',
      caption: 'fib[0..6] filled left to right — each cell written exactly once, never recomputed.',
      preset: 'array',
      initial: {
        note: 'fib[i] = fib[i-1] + fib[i-2]. Two base cases first, then fill left to right — each cell is read, never recomputed.',
        cells: [
          { value: '·', state: 'dim', sub: '0' },
          { value: '·', state: 'dim', sub: '1' },
          { value: '·', state: 'dim', sub: '2' },
          { value: '·', state: 'dim', sub: '3' },
          { value: '·', state: 'dim', sub: '4' },
          { value: '·', state: 'dim', sub: '5' },
          { value: '·', state: 'dim', sub: '6' },
        ],
      },
      steps: [
        {
          note: 'Base case: fib[0] = 0.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '·', state: 'dim', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
            { value: '·', state: 'dim', sub: '5' },
            { value: '·', state: 'dim', sub: '6' },
          ],
        },
        {
          note: 'Base case: fib[1] = 1.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '1', state: 'done', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
            { value: '·', state: 'dim', sub: '5' },
            { value: '·', state: 'dim', sub: '6' },
          ],
        },
        {
          note: 'i = 2: fib[2] reads fib[1] + fib[0] — both already computed, no recursion needed.',
          cells: [
            { value: '0', state: 'compare', sub: '0' },
            { value: '1', state: 'compare', sub: '1' },
            { value: '·', state: 'active', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
            { value: '·', state: 'dim', sub: '5' },
            { value: '·', state: 'dim', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'fib[2] = 1 + 0 = 1.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '1', state: 'done', sub: '1' },
            { value: '1', state: 'done', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
            { value: '·', state: 'dim', sub: '5' },
            { value: '·', state: 'dim', sub: '6' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'fib[3] = fib[2] + fib[1] = 1 + 1 = 2.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '1', state: 'done', sub: '1' },
            { value: '1', state: 'done', sub: '2' },
            { value: '2', state: 'done', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
            { value: '·', state: 'dim', sub: '5' },
            { value: '·', state: 'dim', sub: '6' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'fib[4] = fib[3] + fib[2] = 2 + 1 = 3.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '1', state: 'done', sub: '1' },
            { value: '1', state: 'done', sub: '2' },
            { value: '2', state: 'done', sub: '3' },
            { value: '3', state: 'done', sub: '4' },
            { value: '·', state: 'dim', sub: '5' },
            { value: '·', state: 'dim', sub: '6' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'fib[5] = fib[4] + fib[3] = 3 + 2 = 5.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '1', state: 'done', sub: '1' },
            { value: '1', state: 'done', sub: '2' },
            { value: '2', state: 'done', sub: '3' },
            { value: '3', state: 'done', sub: '4' },
            { value: '5', state: 'done', sub: '5' },
            { value: '·', state: 'dim', sub: '6' },
          ],
          pointers: [{ index: 5, label: 'i' }],
        },
        {
          note: 'fib[6] = fib[5] + fib[4] = 5 + 3 = 8 — the answer lands in the last cell.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '1', state: 'done', sub: '1' },
            { value: '1', state: 'done', sub: '2' },
            { value: '2', state: 'done', sub: '3' },
            { value: '3', state: 'done', sub: '4' },
            { value: '5', state: 'done', sub: '5' },
            { value: '8', state: 'done', sub: '6' },
          ],
          pointers: [{ index: 6, label: 'i' }],
        },
        {
          note: 'Seven cells, seven writes, zero recomputation — O(n) time, O(n) space. Naive recursion would have made 25 calls.',
          cells: [
            { value: '0', state: 'done', sub: '0' },
            { value: '1', state: 'done', sub: '1' },
            { value: '1', state: 'done', sub: '2' },
            { value: '2', state: 'done', sub: '3' },
            { value: '3', state: 'done', sub: '4' },
            { value: '5', state: 'done', sub: '5' },
            { value: '8', state: 'done', sub: '6' },
          ],
          pointers: [{ index: 6, label: 'answer', tone: 'good' }],
          output: ['fib(6) = 8'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Coin combinations, tabulated bottom-up — trace the ways array by hand.',
      file: 'Predict.java',
      hint: 'The coin loop sits OUTSIDE the amount loop, so order does not matter — these are combinations. ways[5] counts 1+1+1+1+1, 1+1+1+2, 1+2+2 and a single 5.',
      code: `public class Predict {
    public static void main(String[] args) {
        int[] coins = {1, 2, 5};
        int[] ways = new int[6];
        ways[0] = 1;
        for (int c = 0; c < 3; c++) {
            for (int a = coins[c]; a <= 5; a++) {
                ways[a] += ways[a - coins[c]];
            }
        }
        System.out.println(ways[5] + " combinations");
    }
}`,
      output: ['4 combinations'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'Overlapping subproblems', right: 'Naive fib(6) recomputes fib(2) five times — a cache makes it one' },
        { left: 'dp[i][w]', right: 'Best value using the first i items within capacity w' },
        { left: 'Base case', right: 'Row 0 of the table: no items → every cell is 0' },
        { left: 'Take or skip', right: 'dp[i][w] = max(dp[i-1][w], v + dp[i-1][w - wt])' },
        { left: 'Memoization', right: 'Top-down: recursion plus a cache keyed by the state' },
        { left: 'Tabulation', right: 'Bottom-up: fill the table so every dependency comes first' },
        { left: 'Two variables', right: 'Fibonacci needs only fib[i-1] + fib[i-2] — drop the array, O(1) space' },
        { left: '1D knapsack', right: 'Loop capacity DOWNWARD so each item is used at most once' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'DP is recursion with a memory: overlapping subproblems get solved exactly once.',
        'Define the state in one sentence before writing any code — dp[i][w] means what you say it means.',
        'The knapsack recurrence: dp[i][w] = max(dp[i-1][w], value + dp[i-1][w - weight]).',
        'Fill order matters: row by row so every cell reads cells that already exist.',
        'Fibonacci collapses to two variables — O(n) time, O(1) space.',
        'The 1D knapsack loops capacity downward; looping upward would reuse an item twice.',
      ],
    },
  ],
};
