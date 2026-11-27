import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'dynamic-programming',
  title: 'Dynamic Programming',
  description:
    'Watch a knapsack DP table fill row by row to a value of 7 — and stair-count ways stack up from two base cells.',
  sections: [
    {
      kind: 'intro',
      title: 'Why DP wins',
      lead: 'Dynamic programming never solves the same subproblem twice — it fills a table once and reads the answer off the corner.',
      points: [
        {
          heading: 'The core trick',
          text: 'Solve each subproblem once and store it — overlapping subproblems are the tell that DP applies.',
        },
        {
          heading: 'Two styles',
          text: 'Memoization caches recursive calls top-down; tabulation fills a table bottom-up from base cases.',
        },
        {
          heading: 'The knapsack table',
          text: 'dp[i][c] = best value from the first i items within capacity c — 24 cells for 3 items, cap 5.',
        },
        {
          heading: 'Climbing stairs',
          text: 'ways[i] = ways[i-1] + ways[i-2] — Fibonacci in hiking boots: 1, 1, 2, 3, 5.',
        },
        {
          heading: 'The win',
          text: 'Naive knapsack branches exponentially; the table flattens it to O(n × cap) — and beats greedy on coin {1,3,4}.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Knapsack table live',
      caption: 'Capacity 5, items A(w2 v3), B(w3 v4), C(w4 v5). Row by row, cell by cell — each computed once.',
      preset: 'grid',
      rowHeaders: ['no items', '+A w2 v3', '+B w3 v4', '+C w4 v5'],
      colHeaders: ['cap 0', 'cap 1', 'cap 2', 'cap 3', 'cap 4', 'cap 5'],
      initial: {
        note: '0/1 knapsack, capacity 5. dp[i][c] = best value using the first i items within capacity c — the table starts empty.',
        rows: [
          [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
        ],
      },
      steps: [
        {
          note: 'Base row — with no items at all, every capacity holds value 0.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'Item A weighs 2 — caps 0 and 1 cannot hold it, so dp stays 0 there.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'cap 2: A fits — take = 3 + dp[no items][0] = 3 beats skip 0.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'active' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'Caps 3–5: A is still the only option → 3 across. Row A complete.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'B weighs 3 — caps 0–2 cannot add it, so row B copies row A: 0, 0, 3.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '·' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'cap 3: skip = 3, take = 4 + dp[A][0] = 4 → the take wins.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'active' }, { value: '·' }, { value: '·' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'cap 4: take = 4 + dp[A][1] = 4 → 4. cap 5: take = 4 + dp[A][2] = 7 → a new record!',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'C weighs 4 — caps 0–3 copy row B unchanged: 0, 0, 3, 4.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '·' }, { value: '·' }],
          ],
        },
        {
          note: 'cap 4: skip = 4, take = 5 + dp[B][0] = 5 → 5.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '5', state: 'active' }, { value: '·' }],
          ],
        },
        {
          note: 'cap 5: skip = 7 (A+B), take = 5 + dp[B][1] = 5 → 7 stands. Table complete.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '5', state: 'done' }, { value: '7', state: 'done' }],
          ],
        },
        {
          note: 'Answer: dp[C][5] = 7 — items A and B, weights 2+3 = 5, values 3+4 = 7. 24 cells, each filled once.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '0', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '5', state: 'done' }, { value: '7', state: 'done' }],
          ],
          output: ['dp = 7', 'pick A + B'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From state to answer',
      caption: 'Five moves take a DP problem from a vague wish to a filled table and a number.',
      stages: [
        {
          id: 'state',
          label: 'Define the state',
          sub: 'dp[i][c]',
          detail: 'dp[i][c] means "best value using the first i items within capacity c". A precise state is half the solution.',
        },
        {
          id: 'recur',
          label: 'Write the recurrence',
          sub: 'max(skip, take)',
          detail: 'Each cell: skip the item (dp[i-1][c]) or take it (v[i] + dp[i-1][c-w[i]]) — the bigger one wins.',
        },
        {
          id: 'base',
          label: 'Nail the base case',
          sub: 'row 0 = all 0',
          detail: 'With no items, every capacity holds value 0. Everything else grows out of this row.',
        },
        {
          id: 'order',
          label: 'Pick a fill order',
          sub: 'row by row',
          detail: 'A cell may only read cells that are already final — rows build on the row above, caps go left to right.',
        },
        {
          id: 'answer',
          label: 'Read the answer',
          sub: 'dp[n][cap]',
          detail: 'The bottom-right cell — dp[C][5] = 7 — is the best knapsack value. No recursion needed at read time.',
        },
      ],
      finalLabel: '7',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The tabulation loop in real C++ — a smaller knapsack (cap 4, two items) traced cell by cell.',
      programs: [
        {
          file: 'knapsack.cpp',
          code: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int cap = 4, n = 2, w[] = {2, 3}, v[] = {3, 4};
    int dp[3][5] = {};

    for (int i = 1; i <= n; i++) {
        for (int c = 0; c <= cap; c++) {
            dp[i][c] = dp[i - 1][c];
            if (w[i - 1] <= c) dp[i][c] = max(dp[i][c], v[i - 1] + dp[i - 1][c - w[i - 1]]);
        }
    }
    cout << dp[n][cap] << endl;
    return 0;
}`,
          steps: [
            { line: 6, explain: 'cap = 4, two items: A (w2 v3) and B (w3 v4).', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'n', value: '2' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }] },
            { line: 7, explain: 'dp[3][5] zero-filled — row 0 is the "no items" base case.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'n', value: '2' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,0,0,0; 0,0,0,0,0}' }] },
            { line: 9, explain: 'i = 1 — build row A (w2, v3).', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,0,0,0; 0,0,0,0,0}' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'c = 0 then 1: each cell copies the row above — A (weight 2) cannot fit in either.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,0,0,0; 0,0,0,0,0}' }, { name: 'i', value: '1' }, { name: 'c', value: '0→1' }] },
            { line: 11, explain: 'c = 2: dp[1][2] = dp[0][2] = 0 — copy first, then try the take.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,0,0,0; 0,0,0,0,0}' }, { name: 'i', value: '1' }, { name: 'c', value: '2' }] },
            { line: 12, explain: 'w[0] = 2 ≤ 2 → max(0, 3 + dp[0][0] = 3) = 3 — A lands in the table.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,0,0; 0,0,0,0,0}' }, { name: 'i', value: '1' }, { name: 'c', value: '2' }] },
            { line: 10, explain: 'c marches to 3 and 4 — copy 0, then A fits again: row A = {0, 0, 3, 3, 3}.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,0,0,0}' }, { name: 'i', value: '1' }, { name: 'c', value: '3→4' }] },
            { line: 9, explain: 'i = 2 — build row B (w3, v4).', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,0,0,0}' }, { name: 'i', value: '2' }] },
            { line: 10, explain: 'c = 0, 1, 2: B is too heavy below cap 3, so row B copies row A: 0, 0, 3.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,3,0,0}' }, { name: 'i', value: '2' }, { name: 'c', value: '0→2' }] },
            { line: 11, explain: 'c = 3: dp[2][3] = dp[1][3] = 3 — the skip-B value so far.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,3,3,0}' }, { name: 'i', value: '2' }, { name: 'c', value: '3' }] },
            { line: 12, explain: 'w[1] = 3 ≤ 3 → max(3, 4 + dp[1][0] = 4) = 4 — B alone beats A alone.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,3,4,0}' }, { name: 'i', value: '2' }, { name: 'c', value: '3' }] },
            { line: 11, explain: 'c = 4: dp[2][4] = dp[1][4] = 3 — copy first again.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,3,4,3}' }, { name: 'i', value: '2' }, { name: 'c', value: '4' }] },
            { line: 12, explain: '3 ≤ 4 → max(3, 4 + dp[1][1] = 4) = 4 — A+B would need cap 5, so 4 stands.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'w', value: '{2, 3}' }, { name: 'v', value: '{3, 4}' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,3,4,4}' }, { name: 'i', value: '2' }, { name: 'c', value: '4' }] },
            { line: 15, explain: 'Print the bottom-right cell — the best value within capacity 4.', scope: 'main', vars: [{ name: 'cap', value: '4' }, { name: 'n', value: '2' }, { name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,3,4,4}' }], out: '4' },
            { line: 16, explain: 'return 0 — 15 cells filled once each; no recursion, no repeats.', scope: 'main', vars: [{ name: 'dp', value: '{0,0,0,0,0; 0,0,3,3,3; 0,0,3,4,4}' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Stairs count up',
      caption: 'One stair at a time or two — the ways table sums the two cells behind it.',
      preset: 'array',
      initial: {
        note: 'dp[i] = number of ways to reach stair i using 1- or 2-steps. Five cells, one per stair 0–4.',
        cells: [ { value: '·', sub: '0' }, { value: '·', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'Base case: ways[0] = 1 — exactly one way to be on the ground: start there.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '·', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, ],
        },
        {
          note: 'ways[1] = 1 — a single 1-step is the only route.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'ways[2] = ways[1] + ways[0] = 1 + 1 = 2 — either 1+1 or one 2-step.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'active', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, ],
        },
        {
          note: 'ways[2] locked in — from here on, every stair sums the two behind it.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'done', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, ],
        },
        {
          note: 'ways[3] = ways[2] + ways[1] = 2 + 1 = 3.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'done', sub: '2' }, { value: '3', state: 'active', sub: '3' }, { value: '·', sub: '4' }, ],
        },
        {
          note: 'ways[3] = 3 locked in: 1+1+1, 1+2, 2+1.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'done', sub: '2' }, { value: '3', state: 'done', sub: '3' }, { value: '·', sub: '4' }, ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'ways[4] = ways[3] + ways[2] = 3 + 2 = 5.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'done', sub: '2' }, { value: '3', state: 'done', sub: '3' }, { value: '5', state: 'active', sub: '4' }, ],
        },
        {
          note: 'ways[4] = 5 — five distinct routes up four stairs, computed with n additions.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'done', sub: '2' }, { value: '3', state: 'done', sub: '3' }, { value: '5', state: 'done', sub: '4' }, ],
          output: ['ways[4] = 5'],
        },
        {
          note: 'The DP recipe in miniature: base cases first, then each entry built only from cheaper ones — O(n) time, O(n) space.',
          cells: [ { value: '1', state: 'done', sub: '0' }, { value: '1', state: 'done', sub: '1' }, { value: '2', state: 'done', sub: '2' }, { value: '3', state: 'done', sub: '3' }, { value: '5', state: 'done', sub: '4' }, ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Six stairs, steps of 1 or 2 — tabulate the ways and read the last cell.',
      file: 'predict.cpp',
      hint: 'Every cell sums the two before it: 1, 1, 2, 3, 5, 8. ways[5] = ways[4] + ways[3] = 5 + 3.',
      code: `#include <iostream>
using namespace std;

int main() {
    int ways[6] = {1, 1, 0, 0, 0, 0};
    for (int i = 2; i < 6; i++) {
        ways[i] = ways[i - 1] + ways[i - 2];
    }
    cout << ways[5] << endl;
    return 0;
}`,
      output: ['8'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'overlapping subproblems', right: 'Naive fib(5) recomputes fib(2) three times — DP computes it once' },
        { left: 'tabulation', right: 'Bottom-up: fill the table from base cases to the answer' },
        { left: 'memoization', right: 'Top-down: recursion plus a cache of solved subproblems' },
        { left: 'dp[i][c]', right: 'Best value from the first i items within capacity c' },
        { left: 'max(skip, take)', right: 'Knapsack cell: max(dp[i-1][c], v[i] + dp[i-1][c-w[i]])' },
        { left: 'base case', right: 'Row 0 is all zeros — no items, no value anywhere' },
        { left: 'ways[i] = w[i-1] + w[i-2]', right: 'Climbing stairs — fib in disguise: 1, 1, 2, 3, 5' },
        { left: 'O(n × cap)', right: 'Knapsack table cost — every cell computed exactly once' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'DP solves each subproblem once and stores it — overlapping subproblems are the signal.',
        'Tabulation fills bottom-up; memoization caches top-down recursion.',
        'Every table starts at base cases: row 0 of knapsack is all zeros.',
        'Knapsack recurrence: dp[i][c] = max(dp[i-1][c], v[i] + dp[i-1][c-w[i]]).',
        'Fill order matters — a cell may only read cells that are already final.',
        'dp[C][5] = 7 here: items A + B, weight 5, value 7 — in O(n × cap).',
      ],
    },
  ],
};
