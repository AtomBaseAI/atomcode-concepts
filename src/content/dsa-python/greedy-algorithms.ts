import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'greedy-algorithms',
  title: 'Greedy Algorithms',
  description:
    'Sort meetings by finish time and book them greedily \u2014 then watch coins {4, 3, 1} trip the strategy that 25/10/5/1 never trips.',
  sections: [
    {
      kind: 'intro',
      title: 'Why greedy works',
      lead: 'One pass, one sort, zero regret: greedy bets that the locally best choice never needs undoing \u2014 and usually the bet pays.',
      points: [
        {
          heading: 'The greedy deal',
          text: 'Take the locally best move now and never reconsider. One pass, tiny state, instant answers \u2014 no table, no recursion.',
        },
        {
          heading: 'The sort is the strategy',
          text: 'Activity selection sorts by finish time: the earliest finisher leaves the most room behind it \u2014 6 bookings, one comparison each.',
        },
        {
          heading: 'One variable of state',
          text: 'The whole scan needs last_end \u2014 start \u2265 last_end means compatible, and back-to-back (4 \u2265 3) counts as a fit.',
        },
        {
          heading: 'Greedy works\u2026 usually',
          text: 'Canonical coins like {25, 10, 5, 1} split any amount optimally biggest-first: 87 needs exactly 25+25+25+10+1+1.',
        },
        {
          heading: '\u2026and how it fails',
          text: 'Coins {4, 3, 1}, amount 6: greedy takes 4+1+1 (3 coins); optimal is 3+3 (2). No sort key can save it.',
        },
        {
          heading: 'The proof move',
          text: 'Exchange argument: swap any optimal pick for the greedy one \u2014 the solution stays valid, so greedy was safe all along.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Book the room',
      caption: 'Six bookings, one room, sorted by finish time. Green = booked, faded = skipped for good.',
      preset: 'array',
      initial: {
        note: 'Six bookings for one meeting room, pre-sorted by finish time. Rule: take any act whose start is \u2265 the last booked end. lastEnd = 0.',
        cells: [
          { value: '1-3', sub: 'A' }, { value: '2-5', sub: 'B' }, { value: '4-7', sub: 'C' },
          { value: '6-8', sub: 'D' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'Judge A (1\u20133) first \u2014 the sorted order guarantees the earliest finisher gets first say.',
          cells: [
            { value: '1-3', sub: 'A', state: 'active' }, { value: '2-5', sub: 'B' }, { value: '4-7', sub: 'C' },
            { value: '6-8', sub: 'D' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 0, label: 'i' }],
        },
        {
          note: 'start 1 \u2265 lastEnd 0 \u2192 book it. lastEnd = 3; the room is busy until 3.',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B' }, { value: '4-7', sub: 'C' },
            { value: '6-8', sub: 'D' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'Judge B (2\u20135).',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'active' }, { value: '4-7', sub: 'C' },
            { value: '6-8', sub: 'D' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'start 2 < lastEnd 3 \u2192 clash. B fades \u2014 skipped for good, no second chances.',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C' },
            { value: '6-8', sub: 'D' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'Judge C (4\u20137).',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'active' },
            { value: '6-8', sub: 'D' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'start 4 \u2265 3 \u2192 book it. lastEnd = 7.',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'Judge D (6\u20138).',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D', state: 'active' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'start 6 < 7 \u2192 clash, skipped.',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D', state: 'dim' }, { value: '8-10', sub: 'E' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'Judge E (8\u201310).',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D', state: 'dim' }, { value: '8-10', sub: 'E', state: 'active' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'start 8 \u2265 7 \u2192 book it. lastEnd = 10.',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D', state: 'dim' }, { value: '8-10', sub: 'E', state: 'done' }, { value: '9-11', sub: 'F' },
          ],
          pointers: [{ index: 5, label: 'i' }],
        },
        {
          note: 'Judge F (9\u201311).',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D', state: 'dim' }, { value: '8-10', sub: 'E', state: 'done' }, { value: '9-11', sub: 'F', state: 'active' },
          ],
          pointers: [{ index: 5, label: 'i' }],
        },
        {
          note: 'start 9 < 10 \u2192 clash, skipped. Scan complete \u2014 every booking judged exactly once.',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D', state: 'dim' }, { value: '8-10', sub: 'E', state: 'done' }, { value: '9-11', sub: 'F', state: 'dim' },
          ],
        },
        {
          note: 'Three of six booked: A, C, E \u2014 the earliest-finisher rule packed the room maximally with zero backtracking.',
          cells: [
            { value: '1-3', sub: 'A', state: 'done' }, { value: '2-5', sub: 'B', state: 'dim' }, { value: '4-7', sub: 'C', state: 'done' },
            { value: '6-8', sub: 'D', state: 'dim' }, { value: '8-10', sub: 'E', state: 'done' }, { value: '9-11', sub: 'F', state: 'dim' },
          ],
          output: ['picked: A C E', '3 of 6 activities'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Greedy loop',
      caption: 'The entire scheduler: one sort, one comparison, no second guesses.',
      nodes: [
        { id: 'sort', label: 'sort by finish time', sub: 'key = end', shape: 'round', x: 450, y: 42 },
        { id: 'more', label: 'activities left?', shape: 'diamond', x: 450, y: 142 },
        { id: 'done', label: 'report picked count', shape: 'rect', x: 785, y: 142 },
        { id: 'unpack', label: 'start, end = next act', shape: 'rect', x: 450, y: 245 },
        { id: 'fits', label: 'start \u2265 lastEnd?', shape: 'diamond', x: 450, y: 350 },
        { id: 'book', label: 'book it', sub: 'lastEnd = end', shape: 'rect', x: 160, y: 350 },
        { id: 'skip', label: 'skip it', shape: 'rect', x: 755, y: 350 },
      ],
      edges: [
        { from: 'sort', to: 'more' },
        { from: 'more', to: 'done', label: 'no' },
        { from: 'more', to: 'unpack', label: 'yes' },
        { from: 'unpack', to: 'fits' },
        { from: 'fits', to: 'book', label: 'yes \u2014 compatible' },
        { from: 'fits', to: 'skip', label: 'no \u2014 clash' },
        { from: 'book', to: 'more', label: 'next' },
        { from: 'skip', to: 'more', label: 'next' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Two greedy scans',
      caption: 'The scheduler filling a day, then the cashier breaking 87 \u2014 both one pass, both zero regret.',
      programs: [
        {
          file: 'activities.py',
          code: `acts = [(1, 3), (2, 5), (4, 7), (6, 8), (8, 10), (9, 11)]
acts.sort(key=lambda a: a[1])

picked = []
last_end = 0

for start, end in acts:
    if start >= last_end:
        picked.append((start, end))
        last_end = end

print(len(picked), 'activities:', picked)`,
          steps: [
            { line: 1, explain: 'Six bookings as (start, end) tuples \u2014 the day\u2019s calendar.', scope: 'module', vars: [{ name: 'acts', value: '[(1, 3), (2, 5), (4, 7), (6, 8), (8, 10), (9, 11)]' }] },
            { line: 2, explain: 'Sort by finish time \u2014 THE greedy sort key. Ends now run 3, 5, 7, 8, 10, 11 (already ordered; the sort is stable).', scope: 'module', vars: [{ name: 'acts', value: '[(1, 3), (2, 5), (4, 7), (6, 8), (8, 10), (9, 11)]' }] },
            { line: 4, explain: 'picked starts empty.', scope: 'module', vars: [{ name: 'acts', value: '[(1, 3), (2, 5), (4, 7), (6, 8), (8, 10), (9, 11)]' }, { name: 'picked', value: '[]' }] },
            { line: 5, explain: 'last_end = 0 \u2014 nothing booked, so any start beats it.', scope: 'module', vars: [{ name: 'picked', value: '[]' }, { name: 'last_end', value: '0' }] },
            { line: 7, explain: 'First unpack: (start, end) = (1, 3).', scope: 'module', vars: [{ name: 'picked', value: '[]' }, { name: 'last_end', value: '0' }, { name: 'start', value: '1' }, { name: 'end', value: '3' }] },
            { line: 8, explain: '1 \u2265 0 \u2192 compatible \u2192 book it: picked gains (1, 3) and last_end = 3.', scope: 'module', vars: [{ name: 'picked', value: '[(1, 3)]' }, { name: 'last_end', value: '3' }, { name: 'start', value: '1' }, { name: 'end', value: '3' }] },
            { line: 8, explain: 'Next: (2, 5). start 2 \u2265 last_end 3 is False \u2192 the if body never runs; this act is skipped.', scope: 'module', vars: [{ name: 'picked', value: '[(1, 3)]' }, { name: 'last_end', value: '3' }, { name: 'start', value: '2' }, { name: 'end', value: '5' }] },
            { line: 8, explain: 'Next: (4, 7). 4 \u2265 3 \u2192 book it; last_end = 7.', scope: 'module', vars: [{ name: 'picked', value: '[(1, 3), (4, 7)]' }, { name: 'last_end', value: '7' }, { name: 'start', value: '4' }, { name: 'end', value: '7' }] },
            { line: 8, explain: 'Next: (6, 8). 6 \u2265 7 is False \u2192 skipped.', scope: 'module', vars: [{ name: 'picked', value: '[(1, 3), (4, 7)]' }, { name: 'last_end', value: '7' }, { name: 'start', value: '6' }, { name: 'end', value: '8' }] },
            { line: 8, explain: 'Next: (8, 10). 8 \u2265 7 \u2192 book it; last_end = 10.', scope: 'module', vars: [{ name: 'picked', value: '[(1, 3), (4, 7), (8, 10)]' }, { name: 'last_end', value: '10' }, { name: 'start', value: '8' }, { name: 'end', value: '10' }] },
            { line: 8, explain: 'Next: (9, 11). 9 \u2265 10 is False \u2192 skipped. The loop is done.', scope: 'module', vars: [{ name: 'picked', value: '[(1, 3), (4, 7), (8, 10)]' }, { name: 'last_end', value: '10' }, { name: 'start', value: '9' }, { name: 'end', value: '11' }] },
            { line: 12, explain: 'print \u2014 three of six activities booked in one pass, no backtracking.', scope: 'module', vars: [{ name: 'picked', value: '[(1, 3), (4, 7), (8, 10)]' }, { name: 'last_end', value: '10' }], out: '3 activities: [(1, 3), (4, 7), (8, 10)]' },
          ],
        },
        {
          file: 'coin_greedy.py',
          code: `coins = [25, 10, 5, 1]
amount = 87
count = 0
used = []

for coin in coins:
    while amount >= coin:
        amount -= coin
        count += 1
        used.append(coin)

print(count, 'coins:', used)
print('left over:', amount)`,
          steps: [
            { line: 1, explain: 'Four denominations, biggest first \u2014 the greedy order matters.', scope: 'module', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }] },
            { line: 2, explain: 'amount = 87 to break down.', scope: 'module', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '87' }] },
            { line: 4, explain: 'count = 0 (line 3); used will record every coin taken.', scope: 'module', vars: [{ name: 'amount', value: '87' }, { name: 'count', value: '0' }, { name: 'used', value: '[]' }] },
            { line: 6, explain: 'coin = 25 \u2014 the biggest first.', scope: 'module', vars: [{ name: 'amount', value: '87' }, { name: 'count', value: '0' }, { name: 'used', value: '[]' }, { name: 'coin', value: '25' }] },
            { line: 7, explain: '87 \u2265 25 \u2192 the while opens.', scope: 'module', vars: [{ name: 'amount', value: '87' }, { name: 'count', value: '0' }, { name: 'used', value: '[]' }, { name: 'coin', value: '25' }] },
            { line: 8, explain: 'amount 87 \u2212 25 = 62; count 1; used [25].', scope: 'module', vars: [{ name: 'amount', value: '62' }, { name: 'count', value: '1' }, { name: 'used', value: '[25]' }, { name: 'coin', value: '25' }] },
            { line: 8, explain: '62 \u2265 25 again \u2192 amount 37, count 2.', scope: 'module', vars: [{ name: 'amount', value: '37' }, { name: 'count', value: '2' }, { name: 'used', value: '[25, 25]' }, { name: 'coin', value: '25' }] },
            { line: 8, explain: '37 \u2265 25 \u2192 amount 12, count 3, used [25, 25, 25].', scope: 'module', vars: [{ name: 'amount', value: '12' }, { name: 'count', value: '3' }, { name: 'used', value: '[25, 25, 25]' }, { name: 'coin', value: '25' }] },
            { line: 7, explain: '12 < 25 \u2192 leave the while. Next coin 10: 12 \u2265 10 \u2192 straight back in.', scope: 'module', vars: [{ name: 'amount', value: '12' }, { name: 'count', value: '3' }, { name: 'used', value: '[25, 25, 25]' }, { name: 'coin', value: '10' }] },
            { line: 8, explain: 'amount 12 \u2212 10 = 2; count 4.', scope: 'module', vars: [{ name: 'amount', value: '2' }, { name: 'count', value: '4' }, { name: 'used', value: '[25, 25, 25, 10]' }, { name: 'coin', value: '10' }] },
            { line: 7, explain: '2 < 10 \u2192 out; 2 < 5 \u2192 the 5 never fits; coin 1: 2 \u2265 1 \u2192 in.', scope: 'module', vars: [{ name: 'amount', value: '2' }, { name: 'count', value: '4' }, { name: 'used', value: '[25, 25, 25, 10]' }, { name: 'coin', value: '1' }] },
            { line: 8, explain: 'amount 1, count 5.', scope: 'module', vars: [{ name: 'amount', value: '1' }, { name: 'count', value: '5' }, { name: 'used', value: '[25, 25, 25, 10, 1]' }, { name: 'coin', value: '1' }] },
            { line: 8, explain: '1 \u2265 1 \u2192 final coin: amount 0, count 6, used [25, 25, 25, 10, 1, 1].', scope: 'module', vars: [{ name: 'amount', value: '0' }, { name: 'count', value: '6' }, { name: 'used', value: '[25, 25, 25, 10, 1, 1]' }, { name: 'coin', value: '1' }] },
            { line: 12, explain: 'print \u2014 six coins, exact change.', scope: 'module', vars: [{ name: 'amount', value: '0' }, { name: 'count', value: '6' }, { name: 'used', value: '[25, 25, 25, 10, 1, 1]' }], out: '6 coins: [25, 25, 25, 10, 1, 1]' },
            { line: 13, explain: 'The 0 confirms nothing was left over \u2014 greedy never had to backtrack.', scope: 'module', vars: [{ name: 'amount', value: '0' }, { name: 'count', value: '6' }, { name: 'used', value: '[25, 25, 25, 10, 1, 1]' }], out: 'left over: 0' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'When coins betray',
      caption: 'Same greedy rule, hostile coins: {4, 3, 1} for amount 6. The biggest-first pick blocks the perfect answer.',
      preset: 'bars',
      initial: {
        note: 'Make change for 6 from coins {4, 3, 1}, biggest first. Greedy rule: take the biggest coin that fits. Spoiler: this system trips greedy.',
        cells: [
          { value: '4', sub: '\u00d70' }, { value: '3', sub: '\u00d70' }, { value: '1', sub: '\u00d70' },
        ],
        pointers: [{ index: 0, label: 'coin' }],
      },
      steps: [
        {
          note: '6 \u2265 4 \u2192 the 4 fits. Take one; remaining drops to 2.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'active' }, { value: '3', sub: '\u00d70' }, { value: '1', sub: '\u00d70' },
          ],
          pointers: [{ index: 0, label: 'coin' }],
        },
        {
          note: '2 < 4 \u2192 no more 4s fit. One 4 is banked for good.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'done' }, { value: '3', sub: '\u00d70' }, { value: '1', sub: '\u00d70' },
          ],
          pointers: [{ index: 1, label: 'coin' }],
        },
        {
          note: 'Next denomination: 3. 2 < 3 \u2192 it would overshoot; skipped entirely.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'done' }, { value: '3', sub: '\u00d70', state: 'dim' }, { value: '1', sub: '\u00d70' },
          ],
          pointers: [{ index: 2, label: 'coin' }],
        },
        {
          note: 'Last denomination: 1. 2 \u2265 1 \u2192 take one; remaining 1.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'done' }, { value: '3', sub: '\u00d70', state: 'dim' }, { value: '1', sub: '\u00d71', state: 'active' },
          ],
          pointers: [{ index: 2, label: 'coin' }],
        },
        {
          note: '1 \u2265 1 \u2192 take a second 1; remaining 0 \u2014 change made.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'done' }, { value: '3', sub: '\u00d70', state: 'dim' }, { value: '1', sub: '\u00d72', state: 'active' },
          ],
          pointers: [{ index: 2, label: 'coin' }],
        },
        {
          note: 'Greedy total: 4 + 1 + 1 in 3 coins. Every choice locked in, zero reconsideration\u2026',
          cells: [
            { value: '4', sub: '\u00d71', state: 'done' }, { value: '3', sub: '\u00d70', state: 'dim' }, { value: '1', sub: '\u00d72', state: 'done' },
          ],
        },
        {
          note: '\u2026but replay optimally: 3 + 3 also makes 6 \u2014 in just TWO coins.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'dim' }, { value: '3', sub: '\u00d72', state: 'active' }, { value: '1', sub: '\u00d72', state: 'dim' },
          ],
        },
        {
          note: 'The 4 was the trap: it left a remainder of 2 that only pennies could fill.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'dim' }, { value: '3', sub: '\u00d72', state: 'active' }, { value: '1', sub: '\u00d72', state: 'dim' },
          ],
        },
        {
          note: 'Verdict: greedy 3 coins vs optimal 2. With {4, 3, 1} no ordering is safe \u2014 canonical systems like 25/10/5/1 never trip.',
          cells: [
            { value: '4', sub: '\u00d71', state: 'dim' }, { value: '3', sub: '\u00d72', state: 'active' }, { value: '1', sub: '\u00d72', state: 'dim' },
          ],
          output: ['greedy: 4+1+1 \u2192 3 coins', 'optimal: 3+3 \u2192 2 coins'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The greedy cashier meets hostile coins \u2014 count the picks.',
      file: 'predict.py',
      hint: 'Greedy grabs the 4 before the 3s ever get a look \u2014 the optimal 3 + 3 is unreachable. Two 1s mop up the remainder 2.',
      code: `coins = [4, 3, 1]
amount = 6
used = []
for coin in coins:
    while amount >= coin:
        amount -= coin
        used.append(coin)
print(len(used), used)
print('sum:', sum(used))`,
      output: ['3 [4, 1, 1]', 'sum: 6'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'greedy choice', right: 'Take the locally best option now and never reconsider it' },
        { left: 'sort by finish', right: 'The activity-selection key: the earliest finisher leaves the most room behind' },
        { left: 'exchange argument', right: 'Swap an optimal pick for the greedy one \u2014 the solution stays valid, so greedy was safe' },
        { left: 'last_end', right: 'Finish time of the latest pick \u2014 the only state the whole scan needs' },
        { left: 'start >= last_end', right: 'Back-to-back counts as compatible: 4 \u2265 3 fits, no gap required' },
        { left: 'canonical coins', right: '25/10/5/1-style systems \u2014 biggest-first is provably optimal' },
        { left: 'coins {4, 3, 1}', right: 'Amount 6: greedy 4+1+1 = 3 coins, optimal 3+3 = 2 \u2014 greedy fails here' },
        { left: 'when greedy fails', right: 'No safe sort key exists \u2014 reach for DP instead' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Greedy = one safe local choice per step, zero backtracking \u2014 the sort key IS the strategy.',
        'Activity selection: sort by finish time, keep any act with start \u2265 last_end.',
        'The exchange argument proves greedy safe: swapping an optimal pick for the greedy one still works.',
        'Canonical coin systems (25/10/5/1): biggest-first is always optimal.',
        'Coins {4, 3, 1} break greedy: 4+1+1 (3 coins) vs the optimal 3+3 (2 coins).',
        'No provably safe choice? Stop greedy-ing and build a DP table.',
      ],
    },
  ],
};
