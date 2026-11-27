import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'dynamic-programming',
  title: 'Dynamic Programming',
  description:
    'Fill a knapsack table cell by cell, watch fib\u2019s memo erase repeat work, and learn why the 1-D loop must run backwards.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'Stop re-solving the same subproblems: cache each answer once, and exponential call trees collapse into neat tables.',
      points: [
        {
          heading: 'One idea, two styles',
          text: 'Memoization caches on the way down (top-down); tabulation fills a table on the way up (bottom-up). Same answers, opposite directions.',
        },
        {
          heading: 'Overlapping subproblems',
          text: 'Naive fib(6) makes 25 calls and recomputes fib(3) twice; the memoized version answers every subproblem exactly once.',
        },
        {
          heading: 'The knapsack question',
          text: 'Every cell asks one thing: is item i worth more skipped, or taken on top of the best load that fit before it?',
        },
        {
          heading: 'The recurrence',
          text: 'dp[i][w] = max(dp[i-1][w], dp[i-1][w - wt[i]] + val[i]) \u2014 skip versus take, written in a single line.',
        },
        {
          heading: 'The price tag',
          text: 'n items \u00d7 W capacities = O(n \u00d7 W) cells \u2014 pseudo-polynomial, and vastly cheaper than enumerating 2^n subsets.',
        },
        {
          heading: 'The 1-D squeeze',
          text: 'One rolling row can replace the whole table \u2014 provided the capacity loop runs backwards.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Knapsack table live',
      caption: 'Three items, one 5-unit knapsack \u2014 each cell asks: skip the item, or take it on top of the best smaller load?',
      preset: 'grid',
      rowHeaders: ['A (w2 v3)', 'B (w3 v4)', 'C (w4 v5)'],
      colHeaders: ['cap 0', 'cap 1', 'cap 2', 'cap 3', 'cap 4', 'cap 5'],
      initial: {
        note: 'A 0/1 knapsack table: three cargo items down the side, capacity 0..5 across the top. Empty cells are answers the loop has not reached yet.',
        rows: [[], [], []],
      },
      steps: [
        {
          note: 'Row A (weight 2, value 3) starts at capacity 0 \u2014 no space, no value: 0.',
          rows: [[{ value: '0', state: 'active' }], [], []],
        },
        {
          note: 'Capacity 1 still cannot fit weight 2 \u2014 another 0.',
          rows: [[{ value: '0', state: 'done' }, { value: '0', state: 'active' }], [], []],
        },
        {
          note: 'Capacity 2 fits A: max(skip = 0, take = 0 + 3) = 3. The first real number in the table.',
          rows: [[{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'active' }], [], []],
        },
        {
          note: 'Caps 3, 4 and 5 simply inherit 3 \u2014 A is already aboard and spare space adds nothing. Row A done.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [],
            [],
          ],
        },
        {
          note: 'Row B (weight 3, value 4): caps 0 and 1 cannot fit B \u2014 copy 0, 0. Cap 2 copies A\u2019s 3 from above.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'active' }],
            [],
          ],
        },
        {
          note: 'Capacity 3 fits B: max(skip = 3, take = 0 + 4) = 4 \u2014 taking B beats skipping it.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'active' }],
            [],
          ],
        },
        {
          note: 'Cap 4: taking B leaves 1 spare, worth 0 \u2014 0 + 4 = 4 still tops the 3 above.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'active' }],
            [],
          ],
        },
        {
          note: 'Cap 5: taking B leaves cap 2, which already carries A\u2019s 3 \u2192 3 + 4 = 7. Best row yet.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'active' }],
            [],
          ],
        },
        {
          note: 'Row C (weight 4, value 5): caps 0-3 cannot fit C \u2014 the row above is copied: 0, 0, 3, 4.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'active' }],
          ],
        },
        {
          note: 'Cap 4 fits C: max(skip = 4, take = 0 + 5) = 5 \u2014 C alone nudges the cell up by 1.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '5', state: 'active' }],
          ],
        },
        {
          note: 'Cap 5: max(skip = 7, take = 0 + 5) = 7 \u2014 the 7 survives; C cannot improve on A + B.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '5', state: 'done' }, { value: '7', state: 'active' }],
          ],
        },
        {
          note: 'The table is full: dp[5] = 7 \u2014 carry A + B (weights 2 + 3 = 5, values 3 + 4 = 7). C never earns its slot.',
          rows: [
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }, { value: '3', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '4', state: 'done' }, { value: '7', state: 'done' }],
            [{ value: '0', state: 'done' }, { value: '0', state: 'done' }, { value: '3', state: 'done' }, { value: '4', state: 'done' }, { value: '5', state: 'done' }, { value: '7', state: 'done' }],
          ],
          output: ['best value: 7'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'One cell\u2019s decision',
      caption: 'Every cell of the table runs this same decision \u2014 does it fit, and is taking it better than skipping?',
      nodes: [
        { id: 'start', label: 'fill cell (i, w)', shape: 'round', x: 450, y: 40 },
        { id: 'base', label: 'i == 0 or w == 0?', shape: 'diamond', x: 450, y: 135 },
        { id: 'zero', label: 'dp[i][w] = 0', shape: 'rect', x: 130, y: 135 },
        { id: 'fit', label: 'wt[i] <= w?', shape: 'diamond', x: 450, y: 245 },
        { id: 'copy', label: 'dp[i][w] = dp[i-1][w]', shape: 'rect', x: 770, y: 245 },
        { id: 'skip', label: 'skip = dp[i-1][w]', shape: 'rect', x: 220, y: 350 },
        { id: 'take', label: 'take = dp[i-1][w - wt[i]] + val[i]', shape: 'rect', x: 680, y: 350 },
        { id: 'best', label: 'dp[i][w] = max(skip, take)', shape: 'rect', x: 450, y: 445 },
        { id: 'next', label: 'dp[n][W] = the answer', shape: 'round', x: 450, y: 505 },
      ],
      edges: [
        { from: 'start', to: 'base' },
        { from: 'base', to: 'zero', label: 'yes' },
        { from: 'base', to: 'fit', label: 'no' },
        { from: 'fit', to: 'copy', label: 'no \u2014 too heavy' },
        { from: 'fit', to: 'skip', label: 'yes' },
        { from: 'fit', to: 'take', label: 'yes' },
        { from: 'copy', to: 'best' },
        { from: 'skip', to: 'best' },
        { from: 'take', to: 'best' },
        { from: 'best', to: 'next' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Memo vs table',
      caption: 'Top-down memo and bottom-up tabulation \u2014 the same two problems, solved in opposite directions.',
      programs: [
        {
          file: 'fib_memo.py',
          code: `memo = {}

def fib(n):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(6))
print(len(memo))`,
          steps: [
            { line: 1, explain: 'memo starts as an empty dict \u2014 the cache that will remember every fib answer we pay for once.', scope: 'module', vars: [{ name: 'memo', value: '{}' }] },
            { line: 11, explain: 'print(fib(6)) opens the first frame. 6 is neither cached nor a base case.', scope: 'fib(6)', vars: [{ name: 'memo', value: '{}' }, { name: 'n', value: '6' }] },
            { line: 8, explain: 'Line 8 needs fib(5) and fib(4) \u2014 fib(5) is summoned first, frame two.', scope: 'fib(5)', vars: [{ name: 'memo', value: '{}' }, { name: 'n', value: '5' }] },
            { line: 8, explain: 'fib(5) calls fib(4) \u2014 the descent continues and the cache is still empty.', scope: 'fib(4)', vars: [{ name: 'memo', value: '{}' }, { name: 'n', value: '4' }] },
            { line: 8, explain: 'fib(4) calls fib(3). Four frames deep, nothing reused yet.', scope: 'fib(3)', vars: [{ name: 'memo', value: '{}' }, { name: 'n', value: '3' }] },
            { line: 8, explain: 'fib(3) calls fib(2) \u2014 the last frame before the base cases.', scope: 'fib(2)', vars: [{ name: 'memo', value: '{}' }, { name: 'n', value: '2' }] },
            { line: 7, explain: 'Base case: fib(1) returns 1 immediately \u2014 n <= 1 answers without ever touching the cache.', scope: 'fib(1)', vars: [{ name: 'memo', value: '{}' }, { name: 'n', value: '1' }] },
            { line: 8, explain: 'fib(0) returns 0 the same way; fib(2) stores memo[2] = 1 + 0 = 1 \u2014 the first cached answer.', scope: 'fib(2)', vars: [{ name: 'memo', value: '{2: 1}' }, { name: 'n', value: '2' }] },
            { line: 8, explain: 'fib(3) adds a fresh fib(1) = 1 to the cached 1 \u2192 memo[3] = 2.', scope: 'fib(3)', vars: [{ name: 'memo', value: '{2: 1, 3: 2}' }, { name: 'n', value: '3' }] },
            { line: 5, explain: 'Back up in fib(4), fib(2) is asked for \u2014 cache hit! Line 5 returns 1 with zero work.', scope: 'fib(2)', vars: [{ name: 'memo', value: '{2: 1, 3: 2}' }, { name: 'n', value: '2' }] },
            { line: 8, explain: 'memo[4] = 2 + 1 = 3 \u2014 an entire subtree skipped for one dict lookup.', scope: 'fib(4)', vars: [{ name: 'memo', value: '{2: 1, 3: 2, 4: 3}' }, { name: 'n', value: '4' }] },
            { line: 8, explain: 'fib(5) finds fib(4) = 3 and fib(3) = 2 ready-made \u2192 memo[5] = 5.', scope: 'fib(5)', vars: [{ name: 'memo', value: '{2: 1, 3: 2, 4: 3, 5: 5}' }, { name: 'n', value: '5' }] },
            { line: 8, explain: 'memo[6] = 5 + 3 = 8 \u2014 every subproblem solved exactly once.', scope: 'fib(6)', vars: [{ name: 'memo', value: '{2: 1, 3: 2, 4: 3, 5: 5, 6: 8}' }, { name: 'n', value: '6' }] },
            { line: 11, explain: 'fib(6) returns 8 \u2014 11 calls instead of the naive 25.', scope: 'module', vars: [{ name: 'memo', value: '{2: 1, 3: 2, 4: 3, 5: 5, 6: 8}' }], out: '8' },
            { line: 12, explain: 'len(memo) is 5 \u2014 five answers stored; fib(1) and fib(0) never needed caching.', scope: 'module', vars: [{ name: 'memo', value: '{2: 1, 3: 2, 4: 3, 5: 5, 6: 8}' }], out: '5' },
          ],
        },
        {
          file: 'stairs.py',
          code: `stairs = 5
ways = [0] * (stairs + 1)
ways[0] = 1
ways[1] = 1

for i in range(2, stairs + 1):
    ways[i] = ways[i - 1] + ways[i - 2]

print(ways[stairs])
print(ways)`,
          steps: [
            { line: 1, explain: 'stairs = 5 \u2014 a flight of five steps, climbed 1 or 2 at a time.', scope: 'module', vars: [{ name: 'stairs', value: '5' }] },
            { line: 2, explain: 'ways reserves six slots \u2014 one per stair 0..5 \u2014 all zeros for now.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[0, 0, 0, 0, 0, 0]' }] },
            { line: 3, explain: 'ways[0] = 1 \u2014 one way to already be standing at the bottom.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 0, 0, 0, 0, 0]' }] },
            { line: 4, explain: 'ways[1] = 1 \u2014 a single 1-step is the only way to reach stair 1.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 0, 0, 0, 0]' }] },
            { line: 6, explain: 'i = 2 \u2014 the first stair reachable by both moves.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 0, 0, 0, 0]' }, { name: 'i', value: '2' }] },
            { line: 7, explain: 'ways[2] = ways[1] + ways[0] = 1 + 1 = 2 (step 1+1 or leap 2).', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 0, 0, 0]' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'i = 3.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 0, 0, 0]' }, { name: 'i', value: '3' }] },
            { line: 7, explain: 'ways[3] = 2 + 1 = 3 \u2014 every cell reads two cells finished earlier.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 3, 0, 0]' }, { name: 'i', value: '3' }] },
            { line: 6, explain: 'i = 4.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 3, 0, 0]' }, { name: 'i', value: '4' }] },
            { line: 7, explain: 'ways[4] = 3 + 2 = 5.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 3, 5, 0]' }, { name: 'i', value: '4' }] },
            { line: 6, explain: 'i = 5 \u2014 the top of the flight.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 3, 5, 0]' }, { name: 'i', value: '5' }] },
            { line: 7, explain: 'ways[5] = 5 + 3 = 8 \u2014 tabulation needed no recursion and no cache checks.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 3, 5, 8]' }, { name: 'i', value: '5' }] },
            { line: 9, explain: 'print(ways[stairs]) \u2014 eight ways up five stairs.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 3, 5, 8]' }], out: '8' },
            { line: 10, explain: 'The whole table: 1, 1, 2, 3, 5, 8 \u2014 Fibonacci in disguise, built bottom-up.', scope: 'module', vars: [{ name: 'stairs', value: '5' }, { name: 'ways', value: '[1, 1, 2, 3, 5, 8]' }], out: '[1, 1, 2, 3, 5, 8]' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Why the loop reverses',
      caption: 'Same table, one rolling row \u2014 loop capacity the wrong way and item A rides twice.',
      preset: 'array',
      initial: {
        note: 'The whole knapsack table squeezed into one row: dp holds capacities 0..5, all zeros. Item A (weight 2, value 3) is up first \u2014 attempted the obvious way, looping capacity upward.',
        cells: [
          { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '0', sub: '2' },
          { value: '0', sub: '3' }, { value: '0', sub: '4' }, { value: '0', sub: '5' },
        ],
        pointers: [{ index: 0, label: 'cap' }],
      },
      steps: [
        {
          note: 'cap 2: dp[2] = dp[0] + 3 = 3 \u2014 A placed once. All fine so far.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '3', state: 'active', sub: '2' },
            { value: '0', sub: '3' }, { value: '0', sub: '4' }, { value: '0', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'cap' }],
        },
        {
          note: 'cap 3: dp[3] = dp[1] + 3 = 3.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '3', sub: '2' },
            { value: '3', state: 'active', sub: '3' }, { value: '0', sub: '4' }, { value: '0', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'cap' }],
        },
        {
          note: 'cap 4: dp[4] = dp[2] + 3 = 6 \u2014 wait. dp[2] was updated moments ago in this same pass. That is item A counted twice.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '3', sub: '2' },
            { value: '3', sub: '3' }, { value: '6', state: 'active', sub: '4' }, { value: '0', sub: '5' },
          ],
          pointers: [{ index: 4, label: 'cap' }, { index: 2, label: 'dp[2]', tone: 'bad' }],
        },
        {
          note: 'cap 5: dp[5] = dp[3] + 3 = 6 \u2014 the corruption spreads across the row.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '3', sub: '2' },
            { value: '3', sub: '3' }, { value: '6', sub: '4' }, { value: '6', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 5, label: 'cap' }],
        },
        {
          note: 'One item, taken twice: the forward loop accidentally built an unbounded knapsack. Wipe the row and try again.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '0', sub: '2' },
            { value: '0', sub: '3' }, { value: '0', sub: '4' }, { value: '0', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'cap' }],
        },
        {
          note: 'Attempt two: loop capacity DOWNWARD, from 5 to 2. Now dp[k] reads dp[k \u2212 2] before this pass rewrites it.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '0', sub: '2' },
            { value: '0', sub: '3' }, { value: '0', sub: '4' }, { value: '0', sub: '5' },
          ],
          pointers: [{ index: 5, label: 'cap' }],
        },
        {
          note: 'cap 5: dp[5] = dp[3] + 3 = 3 \u2014 dp[3] still holds the previous item row\u2019s 0.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '0', sub: '2' },
            { value: '0', sub: '3' }, { value: '0', sub: '4' }, { value: '3', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 5, label: 'cap' }],
        },
        {
          note: 'cap 4: dp[4] = dp[2] + 3 = 3.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '0', sub: '2' },
            { value: '0', sub: '3' }, { value: '3', state: 'active', sub: '4' }, { value: '3', sub: '5' },
          ],
          pointers: [{ index: 4, label: 'cap' }],
        },
        {
          note: 'cap 3: dp[3] = dp[1] + 3 = 3.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '0', sub: '2' },
            { value: '3', state: 'active', sub: '3' }, { value: '3', sub: '4' }, { value: '3', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'cap' }],
        },
        {
          note: 'cap 2: dp[2] = dp[0] + 3 = 3.',
          cells: [
            { value: '0', sub: '0' }, { value: '0', sub: '1' }, { value: '3', state: 'active', sub: '2' },
            { value: '3', sub: '3' }, { value: '3', sub: '4' }, { value: '3', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'cap' }],
        },
        {
          note: 'Row A is correct: 0, 0, 3, 3, 3, 3 \u2014 identical to the big table\u2019s first row, produced by one array.',
          cells: [
            { value: '0', state: 'done', sub: '0' }, { value: '0', state: 'done', sub: '1' }, { value: '3', state: 'done', sub: '2' },
            { value: '3', state: 'done', sub: '3' }, { value: '3', state: 'done', sub: '4' }, { value: '3', state: 'done', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'cap' }],
        },
        {
          note: 'Direction is the whole trick: 0/1 knapsack scans capacity downward so each item is used at most once. Loop upward and you have quietly built the unbounded version.',
          cells: [
            { value: '0', state: 'done', sub: '0' }, { value: '0', state: 'done', sub: '1' }, { value: '3', state: 'done', sub: '2' },
            { value: '3', state: 'done', sub: '3' }, { value: '3', state: 'done', sub: '4' }, { value: '3', state: 'done', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'cap' }],
          output: ['0/1 \u2192 loop cap down'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A seeded cache, two calls, two prints \u2014 count the keys carefully.',
      file: 'predict.py',
      hint: 'The two base cases were seeded before any call and they count toward len(cache). fib(4) adds keys 2, 3, 4; fib(6) only needs 5 and 6.',
      code: `cache = {0: 0, 1: 1}

def fib(n):
    if n in cache:
        return cache[n]
    cache[n] = fib(n - 1) + fib(n - 2)
    return cache[n]

fib(4)
fib(6)
print(len(cache))
print(cache[5])`,
      output: ['7', '5'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'memoization', right: 'Top-down: cache each answer in a dict the first time it is computed' },
        { left: 'tabulation', right: 'Bottom-up: fill the table row by row from the base cases upward' },
        { left: 'overlapping subproblems', right: 'Naive fib(6) recomputes fib(3) twice \u2014 DP solves it once and reuses' },
        { left: 'dp[i][w]', right: 'max(value above, above-left + item value) \u2014 skip versus take in one cell' },
        { left: 'loop cap down', right: '1-D knapsack scans capacity backward so each item is used at most once' },
        { left: 'base case', right: 'Row 0 is all zeros \u2014 no items means no value, whatever the capacity' },
        { left: 'cache hit', right: 'if n in memo: return memo[n] \u2014 a whole call subtree skipped for free' },
        { left: 'O(n \u00d7 W)', right: 'Table cells to fill: items \u00d7 capacities \u2014 the knapsack price tag' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'DP = overlapping subproblems + optimal substructure: solve each subproblem once, store it, reuse it.',
        'Memoization is recursion plus a dict; tabulation is a table filled from the base cases up.',
        'Knapsack cell: dp[i][w] = max(dp[i-1][w], dp[i-1][w - wt[i]] + val[i]) \u2014 skip versus take.',
        'The 1-D knapsack loop runs capacity downward \u2014 upward silently lets one item be taken twice.',
        'Memoized fib makes 11 calls where naive fib makes 25 \u2014 the cache is the entire difference.',
        'When no greedy choice can be proven safe, reach for a table.',
      ],
    },
  ],
};
