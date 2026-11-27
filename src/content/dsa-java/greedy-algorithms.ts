import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'greedy-algorithms',
  title: 'Greedy Algorithms',
  description:
    'Watch a meeting room fill by earliest finish, then count out 63 in coins — one irrevocable greedy choice at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'The greedy contract',
      lead: 'A greedy algorithm makes the best-looking choice right now, commits to it, and never looks back. When the rule is right, that single sweep beats any exhaustive search.',
      points: [
        {
          heading: 'The contract',
          text: 'Take the locally best option, commit irrevocably, move on. No undo, no dp table — usually just a sort followed by one O(n) pass.',
        },
        {
          heading: 'Earliest finish wins',
          text: 'Activity selection sorts meetings by end time and books every one that fits: A(1-3), C(4-7) and F(8-10) fill the room — 3 of the 6 requests.',
        },
        {
          heading: 'Why it is safe',
          text: 'The meeting that ends earliest leaves the most room behind it. The exchange argument shows swapping it into any schedule never loses a meeting.',
        },
        {
          heading: 'Coins, biggest first',
          text: 'Change 63 from {25, 10, 5, 1}: 25 + 25 + 10 + 1 + 1 + 1 — 6 coins. On this canonical set greedy is provably optimal.',
        },
        {
          heading: 'When greedy fails',
          text: 'Coins {4, 3, 1}, amount 6: greedy pays 4 + 1 + 1 (3 coins) while 3 + 3 needs just 2. Non-canonical systems break the rule.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Picking meetings',
      caption: 'Six meeting requests, sorted by finish time. Booked meetings glow green; turned-away ones fade.',
      preset: 'array',
      initial: {
        note: 'Six meeting requests, already sorted by finish time. Rule: book any meeting that starts at or after the last booked one ends.',
        cells: [
          { value: 'A', sub: '1-3' },
          { value: 'B', sub: '2-5' },
          { value: 'C', sub: '4-7' },
          { value: 'D', sub: '1-8' },
          { value: 'E', sub: '5-9' },
          { value: 'F', sub: '8-10' },
        ],
      },
      steps: [
        {
          note: 'A goes first: start 1, finish 3 — the room is empty all morning, so take it. lastEnd = 3.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', sub: '2-5' },
            { value: 'C', sub: '4-7' },
            { value: 'D', sub: '1-8' },
            { value: 'E', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 0, label: 'lastEnd 3', tone: 'good' }],
        },
        {
          note: 'B (2-5) next: does start 2 ≥ lastEnd 3? No — B would crash into A.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'compare', sub: '2-5' },
            { value: 'C', sub: '4-7' },
            { value: 'D', sub: '1-8' },
            { value: 'E', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 0, label: 'lastEnd 3', tone: 'good' }],
        },
        {
          note: 'B is skipped — the room is busy until 3.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', sub: '4-7' },
            { value: 'D', sub: '1-8' },
            { value: 'E', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 0, label: 'lastEnd 3', tone: 'good' }],
        },
        {
          note: 'C (4-7): does start 4 ≥ 3? Yes — the room freed up at exactly 3.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'compare', sub: '4-7' },
            { value: 'D', sub: '1-8' },
            { value: 'E', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 0, label: 'lastEnd 3', tone: 'good' }],
        },
        {
          note: 'Take C. It runs until 7, so lastEnd jumps to 7.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', sub: '1-8' },
            { value: 'E', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 2, label: 'lastEnd 7', tone: 'good' }],
        },
        {
          note: 'D (1-8): start 1 ≥ 7? No — D began hours before C even ends.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', state: 'compare', sub: '1-8' },
            { value: 'E', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 2, label: 'lastEnd 7', tone: 'good' }],
        },
        {
          note: 'D skipped — it overlaps both A and C.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', state: 'dim', sub: '1-8' },
            { value: 'E', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 2, label: 'lastEnd 7', tone: 'good' }],
        },
        {
          note: 'E (5-9): start 5 ≥ 7? No — E starts while C is still running.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', state: 'dim', sub: '1-8' },
            { value: 'E', state: 'compare', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 2, label: 'lastEnd 7', tone: 'good' }],
        },
        {
          note: 'E skipped as well — two rejections in a row, and lastEnd has not moved.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', state: 'dim', sub: '1-8' },
            { value: 'E', state: 'dim', sub: '5-9' },
            { value: 'F', sub: '8-10' },
          ],
          pointers: [{ index: 2, label: 'lastEnd 7', tone: 'good' }],
        },
        {
          note: 'F (8-10): start 8 ≥ 7? Yes — the room has been free since 7.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', state: 'dim', sub: '1-8' },
            { value: 'E', state: 'dim', sub: '5-9' },
            { value: 'F', state: 'compare', sub: '8-10' },
          ],
          pointers: [{ index: 2, label: 'lastEnd 7', tone: 'good' }],
        },
        {
          note: 'Take F. lastEnd = 10 — the day is fully booked.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', state: 'dim', sub: '1-8' },
            { value: 'E', state: 'dim', sub: '5-9' },
            { value: 'F', state: 'done', sub: '8-10' },
          ],
          pointers: [{ index: 5, label: 'lastEnd 10', tone: 'good' }],
        },
        {
          note: 'Three meetings — A, C, F — with zero overlaps. Sorting by finish time makes that provably the maximum.',
          cells: [
            { value: 'A', state: 'done', sub: '1-3' },
            { value: 'B', state: 'dim', sub: '2-5' },
            { value: 'C', state: 'done', sub: '4-7' },
            { value: 'D', state: 'dim', sub: '1-8' },
            { value: 'E', state: 'dim', sub: '5-9' },
            { value: 'F', state: 'done', sub: '8-10' },
          ],
          pointers: [
            { index: 0, label: 'A', tone: 'good' },
            { index: 2, label: 'C', tone: 'good' },
            { index: 5, label: 'F', tone: 'good' },
          ],
          output: ['picked: A, C, F'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The greedy template',
      caption: 'Every greedy algorithm is this one loop: sort, test, commit, move on — no revisiting.',
      nodes: [
        { id: 'sort', label: 'sort by finish time', shape: 'rect', x: 450, y: 45 },
        { id: 'init', label: 'lastEnd = 0', shape: 'round', x: 450, y: 140 },
        { id: 'cond', label: 'more candidates?', shape: 'diamond', x: 450, y: 240 },
        { id: 'fits', label: 'start ≥ lastEnd?', shape: 'diamond', x: 450, y: 350 },
        { id: 'take', label: 'take it: lastEnd = finish', shape: 'rect', x: 740, y: 350 },
        { id: 'skip', label: 'skip it', shape: 'rect', x: 160, y: 350 },
        { id: 'done', label: 'count = answer', shape: 'round', x: 450, y: 465 },
      ],
      edges: [
        { from: 'sort', to: 'init' },
        { from: 'init', to: 'cond' },
        { from: 'cond', to: 'fits', label: 'yes' },
        { from: 'cond', to: 'done', label: 'no' },
        { from: 'fits', to: 'take', label: 'yes' },
        { from: 'fits', to: 'skip', label: 'no' },
        { from: 'take', to: 'cond' },
        { from: 'skip', to: 'cond' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The meeting picker and the change maker in real Java — one sweep each, O(n) after sorting.',
      programs: [
        {
          file: 'Meetings.java',
          code: `public class Meetings {
    public static void main(String[] args) {
        String[] name  = {"A", "B", "C", "D", "E", "F"};
        int[] start    = {1, 2, 4, 1, 5, 8};
        int[] finish   = {3, 5, 7, 8, 9, 10};
        int n = 6, count = 0, lastEnd = 0;

        for (int i = 0; i < n; i++) {
            if (start[i] >= lastEnd) {
                count++;
                lastEnd = finish[i];
                System.out.println("take " + name[i]);
            }
        }
        System.out.println(count + " meetings fit");
    }
}`,
          steps: [
            { line: 5, explain: 'finish = [3, 5, 7, 8, 9, 10] — already sorted ascending, with start aligned to match. That sort is the greedy precondition.', scope: 'main', vars: [{ name: 'name', value: '[A, B, C, D, E, F]' }, { name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }] },
            { line: 6, explain: 'n = 6 candidates; count = 0 booked so far; lastEnd = 0 — nothing scheduled yet, so anything fits.', scope: 'main', vars: [{ name: 'name', value: '[A, B, C, D, E, F]' }, { name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'n', value: '6' }, { name: 'count', value: '0' }, { name: 'lastEnd', value: '0' }] },
            { line: 8, explain: 'i = 0 — candidate A (1-3) walks in first.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'n', value: '6' }, { name: 'count', value: '0' }, { name: 'lastEnd', value: '0' }, { name: 'i', value: '0' }] },
            { line: 9, explain: 'start[0] = 1 ≥ lastEnd 0 → A fits; the room is free all day.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '0' }, { name: 'lastEnd', value: '0' }, { name: 'i', value: '0' }] },
            { line: 11, explain: 'lastEnd = finish[0] = 3 — A runs until 3. (count++ at line 10 makes it 1.)', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '1' }, { name: 'lastEnd', value: '3' }, { name: 'i', value: '0' }] },
            { line: 12, explain: 'Print the booking.', scope: 'main', vars: [{ name: 'count', value: '1' }, { name: 'lastEnd', value: '3' }, { name: 'i', value: '0' }], out: 'take A' },
            { line: 9, explain: 'The loop is at B (i = 1): start 2 ≥ 3? No — B opens while A is still running. Skipped.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '1' }, { name: 'lastEnd', value: '3' }, { name: 'i', value: '1' }] },
            { line: 9, explain: 'C (i = 2): start 4 ≥ 3 → the room freed at 3, so C fits.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '1' }, { name: 'lastEnd', value: '3' }, { name: 'i', value: '2' }] },
            { line: 11, explain: 'lastEnd = finish[2] = 7, and count climbs to 2.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '2' }, { name: 'lastEnd', value: '7' }, { name: 'i', value: '2' }] },
            { line: 12, explain: 'Print the second booking.', scope: 'main', vars: [{ name: 'count', value: '2' }, { name: 'lastEnd', value: '7' }, { name: 'i', value: '2' }], out: 'take C' },
            { line: 9, explain: 'D (i = 3): start 1 ≥ 7? No — D began hours before C ends.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '2' }, { name: 'lastEnd', value: '7' }, { name: 'i', value: '3' }] },
            { line: 9, explain: 'E (i = 4): start 5 ≥ 7? No — E would overlap the 4-7 run.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '2' }, { name: 'lastEnd', value: '7' }, { name: 'i', value: '4' }] },
            { line: 9, explain: 'F (i = 5): start 8 ≥ 7 → free again. Take it.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '2' }, { name: 'lastEnd', value: '7' }, { name: 'i', value: '5' }] },
            { line: 11, explain: 'lastEnd = finish[5] = 10; count = 3.', scope: 'main', vars: [{ name: 'start', value: '[1, 2, 4, 1, 5, 8]' }, { name: 'finish', value: '[3, 5, 7, 8, 9, 10]' }, { name: 'count', value: '3' }, { name: 'lastEnd', value: '10' }, { name: 'i', value: '5' }] },
            { line: 12, explain: 'Print the third booking.', scope: 'main', vars: [{ name: 'count', value: '3' }, { name: 'lastEnd', value: '10' }, { name: 'i', value: '5' }], out: 'take F' },
            { line: 15, explain: 'Loop done — three meetings, and provably the most this room can host.', scope: 'main', vars: [{ name: 'count', value: '3' }, { name: 'lastEnd', value: '10' }], out: '3 meetings fit' },
          ],
        },
        {
          file: 'Change.java',
          code: `public class Change {
    public static void main(String[] args) {
        int[] coins = {25, 10, 5, 1};
        int amount = 36;
        int count = 0;
        int i = 0;

        while (amount > 0) {
            if (coins[i] <= amount) {
                amount -= coins[i];
                count++;
            } else {
                i++;
            }
        }
        System.out.println(count + " coins");
    }
}`,
          steps: [
            { line: 3, explain: 'coins = [25, 10, 5, 1] — biggest first. Greedy always tries the largest coin that still fits.', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }] },
            { line: 4, explain: 'amount = 36 — the change to hand back.', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '36' }] },
            { line: 6, explain: 'i = 0 starts at the 25 (count = 0 from line 5).', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '36' }, { name: 'count', value: '0' }, { name: 'i', value: '0' }] },
            { line: 9, explain: 'amount 36 > 0, so the while iterates. coins[0] = 25 ≤ 36 → the quarter fits.', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '36' }, { name: 'count', value: '0' }, { name: 'i', value: '0' }] },
            { line: 10, explain: 'amount = 36 - 25 = 11.', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '11' }, { name: 'count', value: '0' }, { name: 'i', value: '0' }] },
            { line: 11, explain: 'count = 1 — one coin handed over.', scope: 'main', vars: [{ name: 'amount', value: '11' }, { name: 'count', value: '1' }, { name: 'i', value: '0' }] },
            { line: 9, explain: '25 ≤ 11? No — the quarter is too big now.', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '11' }, { name: 'count', value: '1' }, { name: 'i', value: '0' }] },
            { line: 13, explain: 'i = 1 — fall through to the 10.', scope: 'main', vars: [{ name: 'amount', value: '11' }, { name: 'count', value: '1' }, { name: 'i', value: '1' }] },
            { line: 9, explain: 'coins[1] = 10 ≤ 11 → take it.', scope: 'main', vars: [{ name: 'amount', value: '11' }, { name: 'count', value: '1' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'amount = 11 - 10 = 1.', scope: 'main', vars: [{ name: 'amount', value: '1' }, { name: 'count', value: '1' }, { name: 'i', value: '1' }] },
            { line: 9, explain: '10 ≤ 1? No. (count is 2 now — line 11 fired between checks.)', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '1' }, { name: 'count', value: '2' }, { name: 'i', value: '1' }] },
            { line: 13, explain: 'i = 2 — offer the nickel.', scope: 'main', vars: [{ name: 'amount', value: '1' }, { name: 'count', value: '2' }, { name: 'i', value: '2' }] },
            { line: 9, explain: '5 ≤ 1? No — the nickel never gets used. This is the dimmed coin in the animation.', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '1' }, { name: 'count', value: '2' }, { name: 'i', value: '2' }] },
            { line: 9, explain: 'i has moved on to 3: coins[3] = 1 ≤ 1 → take the final coin.', scope: 'main', vars: [{ name: 'coins', value: '[25, 10, 5, 1]' }, { name: 'amount', value: '1' }, { name: 'count', value: '2' }, { name: 'i', value: '3' }] },
            { line: 10, explain: 'amount = 1 - 1 = 0 — change made! (count becomes 3, and the while exits.)', scope: 'main', vars: [{ name: 'amount', value: '0' }, { name: 'count', value: '2' }, { name: 'i', value: '3' }] },
            { line: 16, explain: 'Print the total: 25 + 10 + 1 — greedy change in three coins.', scope: 'main', vars: [{ name: 'amount', value: '0' }, { name: 'count', value: '3' }], out: '3 coins' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Coin change greedy',
      caption: 'Amount 63 from coins {25, 10, 5, 1} — the biggest coin that fits, every single time.',
      preset: 'bars',
      initial: {
        note: 'Amount 63 to change, coin set {25, 10, 5, 1}. Greedy rule: always grab the biggest coin that still fits.',
        cells: [
          { value: '25' },
          { value: '10' },
          { value: '5' },
          { value: '1' },
        ],
      },
      steps: [
        {
          note: '25 ≤ 63 → take a 25. 38 left.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10' },
            { value: '5' },
            { value: '1' },
          ],
          output: ['took 25 — 38 left'],
        },
        {
          note: '25 ≤ 38 → take a second 25. 13 left.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10' },
            { value: '5' },
            { value: '1' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left'],
        },
        {
          note: 'A third 25? 13 < 25 — the quarter no longer fits.',
          cells: [
            { value: '25', state: 'compare' },
            { value: '10' },
            { value: '5' },
            { value: '1' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left'],
        },
        {
          note: 'Drop to the 10: 10 ≤ 13 → take it. 3 left.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10', state: 'done' },
            { value: '5' },
            { value: '1' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left', 'took 10 — 3 left'],
        },
        {
          note: 'Another 10? 3 < 10 — stop.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10', state: 'compare' },
            { value: '5' },
            { value: '1' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left', 'took 10 — 3 left'],
        },
        {
          note: 'Try the nickel: 3 < 5 — skipped entirely. The 5 never gets used.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10', state: 'done' },
            { value: '5', state: 'dim' },
            { value: '1' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left', 'took 10 — 3 left'],
        },
        {
          note: 'Only 1s fit now: 1 ≤ 3 → take one. 2 left.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10', state: 'done' },
            { value: '5', state: 'dim' },
            { value: '1', state: 'done' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left', 'took 10 — 3 left', 'took 1 — 2 left'],
        },
        {
          note: '1 ≤ 2 → take another. 1 left.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10', state: 'done' },
            { value: '5', state: 'dim' },
            { value: '1', state: 'done' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left', 'took 10 — 3 left', 'took 1 — 2 left', 'took 1 — 1 left'],
        },
        {
          note: '1 ≤ 1 → take a third. 0 left — the amount is made!',
          cells: [
            { value: '25', state: 'done' },
            { value: '10', state: 'done' },
            { value: '5', state: 'dim' },
            { value: '1', state: 'done' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left', 'took 10 — 3 left', 'took 1 — 2 left', 'took 1 — 1 left', 'took 1 — 0 left'],
        },
        {
          note: '6 coins: 25 + 25 + 10 + 1 + 1 + 1. Greedy is provably optimal on canonical sets like {25, 10, 5, 1}.',
          cells: [
            { value: '25', state: 'done' },
            { value: '10', state: 'done' },
            { value: '5', state: 'dim' },
            { value: '1', state: 'done' },
          ],
          output: ['took 25 — 38 left', 'took 25 — 13 left', 'took 10 — 3 left', 'took 1 — 2 left', 'took 1 — 1 left', 'took 1 — 0 left', 'total: 6 coins'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A non-canonical register — trace what greedy hands back for 6.',
      file: 'Predict.java',
      hint: 'Greedy grabs 4 first (6 → 2), then can only pay with 1s (2 → 1 → 0). The optimal 3 + 3 was one wrong first pick away.',
      code: `public class Predict {
    public static void main(String[] args) {
        int[] coins = {4, 3, 1};
        int amount = 6, count = 0, i = 0;

        while (amount > 0) {
            if (coins[i] <= amount) {
                amount -= coins[i];
                count++;
            } else {
                i++;
            }
        }
        System.out.println(count + " coins");
    }
}`,
      output: ['3 coins'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'Earliest finish', right: 'Activity selection sorts by end time — the room frees up soonest' },
        { left: 'start ≥ lastEnd', right: 'The only test a candidate must pass to be picked' },
        { left: 'Greedy choice', right: 'Take the best local option and commit — never revisit it' },
        { left: 'Exchange argument', right: 'Prove greedy optimal: swapping any pick for the greedy pick still works' },
        { left: '{25, 10, 5, 1}', right: 'Canonical coins — greedy change-making is provably optimal here' },
        { left: '{4, 3, 1}', right: 'Non-canonical: greedy pays 3 coins for 6, but 3 + 3 needs just 2' },
        { left: 'Sort first', right: 'The O(n log n) toll before the O(n) greedy sweep' },
        { left: 'No second thoughts', right: 'Greedy commits irrevocably — no backtracking, no dp table' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Greedy makes the locally best choice and never revisits it — irrevocable commitment.',
        'Activity selection: sort by finish time, take whatever starts at or after lastEnd — O(n log n) total.',
        'The exchange argument proves it: swapping any first pick for the greedy pick never loses ground.',
        'Coin change greedy is optimal only on canonical systems — {25, 10, 5, 1} yes, {4, 3, 1} no.',
        'Sort first, sweep second: nearly every greedy algorithm is a sort plus one O(n) pass.',
        'When no safe greedy rule exists, reach for DP — it revisits so greedy does not have to.',
      ],
    },
  ],
};
