import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'greedy-algorithms',
  title: 'Greedy Algorithms',
  description:
    'Watch a cashier grab the biggest coin that fits and a scheduler pack the most activities — one choice at a time, never looking back.',
  sections: [
    {
      kind: 'intro',
      title: 'Why greedy works',
      lead: 'A greedy algorithm takes the locally best choice at every step and never revisits it — blazing fast when that choice is provably safe.',
      points: [
        {
          heading: 'The greedy choice',
          text: 'Grab whatever looks best right now — the biggest coin, the earliest-finishing task — and lock it in forever.',
        },
        {
          heading: 'Coin change',
          text: '63¢ from {25, 10, 5, 1} takes six coins: 25 + 25 + 10 + 1 + 1 + 1 — found by always taking the biggest that fits.',
        },
        {
          heading: 'Activity selection',
          text: 'Sort by finish time, keep every activity with start ≥ lastEnd — three of these five activities survive.',
        },
        {
          heading: 'Proof by exchange',
          text: 'Swap any optimal solution toward the greedy one, piece by piece — if the value never drops, greedy is optimal.',
        },
        {
          heading: 'The trap',
          text: 'Coins {1, 3, 4} and amount 6: greedy pays 4+1+1 = 3 coins, but 3+3 = 2. Fast is not always right.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Coin change in motion',
      caption: 'Amount 63, coins {25, 10, 5, 1}. The biggest coin that fits gets taken — every single time.',
      preset: 'array',
      initial: {
        note: 'Make change for 63 with coins {25, 10, 5, 1}. Greedy rule: take the biggest coin that still fits, as often as it fits.',
        cells: [ { value: '25', sub: '×0' }, { value: '10', sub: '×0' }, { value: '5', sub: '×0' }, { value: '1', sub: '×0' }, ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: '63 ≥ 25 — take a 25. Remaining: 63 − 25 = 38.',
          cells: [ { value: '25', state: 'active', sub: '×1' }, { value: '10', sub: '×0' }, { value: '5', sub: '×0' }, { value: '1', sub: '×0' }, ],
        },
        {
          note: '38 ≥ 25 — take a second 25. Remaining: 13.',
          cells: [ { value: '25', state: 'active', sub: '×2' }, { value: '10', sub: '×0' }, { value: '5', sub: '×0' }, { value: '1', sub: '×0' }, ],
        },
        {
          note: '13 < 25 — no more 25s fit. That denomination is done: 2 coins banked.',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', sub: '×0' }, { value: '5', sub: '×0' }, { value: '1', sub: '×0' }, ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: '13 ≥ 10 — take a 10. Remaining: 3.',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', state: 'active', sub: '×1' }, { value: '5', sub: '×0' }, { value: '1', sub: '×0' }, ],
        },
        {
          note: '3 < 10 — done with 10s. Three coins so far.',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', state: 'done', sub: '×1' }, { value: '5', sub: '×0' }, { value: '1', sub: '×0' }, ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: '3 < 5 — a 5 would overshoot the amount. This coin is never used.',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', state: 'done', sub: '×1' }, { value: '5', state: 'dim', sub: '×0' }, { value: '1', sub: '×0' }, ],
        },
        {
          note: '3 ≥ 1 — take a 1. Remaining: 2.',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', state: 'done', sub: '×1' }, { value: '5', state: 'dim', sub: '×0' }, { value: '1', state: 'active', sub: '×1' }, ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: '2 ≥ 1 — another 1. Remaining: 1.',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', state: 'done', sub: '×1' }, { value: '5', state: 'dim', sub: '×0' }, { value: '1', state: 'active', sub: '×2' }, ],
        },
        {
          note: '1 ≥ 1 — a third 1. Remaining: 0 — change made!',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', state: 'done', sub: '×1' }, { value: '5', state: 'dim', sub: '×0' }, { value: '1', state: 'active', sub: '×3' }, ],
        },
        {
          note: 'Six coins: 25 + 25 + 10 + 1 + 1 + 1 = 63. Each choice locked in, zero reconsideration.',
          cells: [ { value: '25', state: 'done', sub: '×2' }, { value: '10', state: 'done', sub: '×1' }, { value: '5', state: 'dim', sub: '×0' }, { value: '1', state: 'done', sub: '×3' }, ],
          output: ['63 = 25+25+10+1+1+1', '6 coins'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Activity flow',
      caption: 'Activity selection in eight boxes: sorted order in, greedy picks out.',
      nodes: [
        { id: 'sort', label: 'sort by finish time', shape: 'round', x: 450, y: 45 },
        { id: 'cond', label: 'i < n?', shape: 'diamond', x: 450, y: 140 },
        { id: 'out', label: 'report picked count', shape: 'rect', x: 790, y: 140 },
        { id: 'chk', label: 'start[i] ≥ lastEnd?', shape: 'diamond', x: 450, y: 255 },
        { id: 'pick', label: 'pick it — lastEnd = end[i]', shape: 'rect', x: 150, y: 255 },
        { id: 'skip', label: 'skip it', shape: 'rect', x: 760, y: 255 },
        { id: 'adv', label: 'i++', shape: 'rect', x: 450, y: 380 },
      ],
      edges: [
        { from: 'sort', to: 'cond' },
        { from: 'cond', to: 'out', label: 'no' },
        { from: 'cond', to: 'chk', label: 'yes' },
        { from: 'chk', to: 'pick', label: 'yes' },
        { from: 'chk', to: 'skip', label: 'no' },
        { from: 'pick', to: 'adv' },
        { from: 'skip', to: 'adv' },
        { from: 'adv', to: 'cond' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The greedy cashier counting coins, then the scheduler filling a day — both in plain C++.',
      programs: [
        {
          file: 'coinChange.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int coins[] = {25, 10, 5, 1};
    int n = 4, amount = 40, count = 0;

    for (int i = 0; i < n; i++) {
        while (amount >= coins[i]) {
            amount -= coins[i]; count++;
        }
    }
    cout << count << " coins" << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'Four denominations, biggest first — the greedy order matters.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }] },
            { line: 6, explain: 'amount = 40 to break, count = 0 coins used so far.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'n', value: '4' }, { name: 'amount', value: '40' }, { name: 'count', value: '0' }] },
            { line: 8, explain: 'i = 0 — try 25s first.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '40' }, { name: 'count', value: '0' }, { name: 'i', value: '0' }] },
            { line: 9, explain: '40 ≥ 25 → the coin fits, enter the while.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '40' }, { name: 'count', value: '0' }, { name: 'i', value: '0' }] },
            { line: 10, explain: 'amount = 40 − 25 = 15, count = 1.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '15' }, { name: 'count', value: '1' }, { name: 'i', value: '0' }] },
            { line: 9, explain: '15 ≥ 25 is false — no more 25s, leave the while.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '15' }, { name: 'count', value: '1' }, { name: 'i', value: '0' }] },
            { line: 8, explain: 'i = 1 — try 10s.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '15' }, { name: 'count', value: '1' }, { name: 'i', value: '1' }] },
            { line: 9, explain: '15 ≥ 10 → fits.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '15' }, { name: 'count', value: '1' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'amount = 15 − 10 = 5, count = 2.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '5' }, { name: 'count', value: '2' }, { name: 'i', value: '1' }] },
            { line: 9, explain: '5 ≥ 10 false — move on.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '5' }, { name: 'count', value: '2' }, { name: 'i', value: '1' }] },
            { line: 8, explain: 'i = 2 — try 5s.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '5' }, { name: 'count', value: '2' }, { name: 'i', value: '2' }] },
            { line: 9, explain: '5 ≥ 5 → fits exactly.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '5' }, { name: 'count', value: '2' }, { name: 'i', value: '2' }] },
            { line: 10, explain: 'amount = 5 − 5 = 0, count = 3.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '0' }, { name: 'count', value: '3' }, { name: 'i', value: '2' }] },
            { line: 9, explain: '0 ≥ 5 false — and 0 ≥ 1 false too; every denomination is settled.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '0' }, { name: 'count', value: '3' }, { name: 'i', value: '2' }] },
            { line: 13, explain: 'Print the tally — 25 + 10 + 5 = 40 in three coins.', scope: 'main', vars: [{ name: 'coins', value: '{25, 10, 5, 1}' }, { name: 'amount', value: '0' }, { name: 'count', value: '3' }], out: '3 coins' },
            { line: 14, explain: 'return 0 — the greedy pass never once reconsidered a coin.', scope: 'main', vars: [{ name: 'amount', value: '0' }, { name: 'count', value: '3' }] },
          ],
        },
        {
          file: 'activities.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    int start[] = {1, 2, 4, 6}, end[] = {3, 4, 6, 8}, n = 4, last = -1, picked = 0;

    for (int i = 0; i < n; i++) {
        if (start[i] >= last) {
            picked++; last = end[i];
            cout << "pick " << start[i] << "-" << end[i] << endl;
        }
    }
    cout << picked << " activities" << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'Four activities already sorted by finish time; lastEnd starts at -1 so the first always fits.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'n', value: '4' }, { name: 'last', value: '-1' }, { name: 'picked', value: '0' }] },
            { line: 7, explain: 'i = 0 — judge activity 1-3.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '-1' }, { name: 'picked', value: '0' }, { name: 'i', value: '0' }] },
            { line: 8, explain: 'start 1 ≥ lastEnd -1 → compatible, take it.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '-1' }, { name: 'picked', value: '0' }, { name: 'i', value: '0' }] },
            { line: 9, explain: 'picked = 1, last = 3 — the day is busy until 3.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '3' }, { name: 'picked', value: '1' }, { name: 'i', value: '0' }] },
            { line: 10, explain: 'Print the pick.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '3' }, { name: 'picked', value: '1' }, { name: 'i', value: '0' }], out: 'pick 1-3' },
            { line: 7, explain: 'i = 1 — judge activity 2-4.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '3' }, { name: 'picked', value: '1' }, { name: 'i', value: '1' }] },
            { line: 8, explain: 'start 2 ≥ 3 is false — it starts before the last one ends. Skip.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '3' }, { name: 'picked', value: '1' }, { name: 'i', value: '1' }] },
            { line: 7, explain: 'i = 2 — judge activity 4-6.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '3' }, { name: 'picked', value: '1' }, { name: 'i', value: '2' }] },
            { line: 8, explain: 'start 4 ≥ 3 → compatible again.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '3' }, { name: 'picked', value: '1' }, { name: 'i', value: '2' }] },
            { line: 9, explain: 'picked = 2, last = 6.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '6' }, { name: 'picked', value: '2' }, { name: 'i', value: '2' }] },
            { line: 10, explain: 'Print the second pick.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '6' }, { name: 'picked', value: '2' }, { name: 'i', value: '2' }], out: 'pick 4-6' },
            { line: 7, explain: 'i = 3 — judge activity 6-8.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '6' }, { name: 'picked', value: '2' }, { name: 'i', value: '3' }] },
            { line: 8, explain: 'start 6 ≥ last 6 — back-to-back counts as compatible.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '6' }, { name: 'picked', value: '2' }, { name: 'i', value: '3' }] },
            { line: 9, explain: 'picked = 3, last = 8.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '8' }, { name: 'picked', value: '3' }, { name: 'i', value: '3' }] },
            { line: 10, explain: 'Print the third pick.', scope: 'main', vars: [{ name: 'start', value: '{1, 2, 4, 6}' }, { name: 'end', value: '{3, 4, 6, 8}' }, { name: 'last', value: '8' }, { name: 'picked', value: '3' }, { name: 'i', value: '3' }], out: 'pick 6-8' },
            { line: 13, explain: 'Three of four activities scheduled — one pass, no backtracking.', scope: 'main', vars: [{ name: 'last', value: '8' }, { name: 'picked', value: '3' }], out: '3 activities' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Pick the activities',
      caption: 'Five meetings, one room. Sorted by finish time, the earliest finisher always goes first.',
      preset: 'array',
      initial: {
        note: 'Five activities sorted by finish time. lastEnd = -1 — any start beats that, so the first one always fits.',
        cells: [ { value: '1-3', sub: 'A' }, { value: '2-5', sub: 'B' }, { value: '4-7', sub: 'C' }, { value: '5-9', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'A runs 1→3. 1 ≥ -1 — pick it; the earliest finish leaves the most room behind it.',
          cells: [ { value: '1-3', state: 'active', sub: 'A' }, { value: '2-5', sub: 'B' }, { value: '4-7', sub: 'C' }, { value: '5-9', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
        },
        {
          note: 'lastEnd = 3. A is locked in and the scan moves to B.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', sub: 'B' }, { value: '4-7', sub: 'C' }, { value: '5-9', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
          pointers: [ { index: 0, label: 'lastEnd', tone: 'good' }, { index: 1, label: 'i' }, ],
        },
        {
          note: 'B runs 2→5 — compare its start, 2, against lastEnd 3.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'compare', sub: 'B' }, { value: '4-7', sub: 'C' }, { value: '5-9', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
        },
        {
          note: '2 < 3 — B starts before A ends. Overlap: skipped for good.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'dim', sub: 'B' }, { value: '4-7', sub: 'C' }, { value: '5-9', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
        },
        {
          note: 'C runs 4→7. 4 ≥ 3 — it starts after A finishes. Pick it.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'dim', sub: 'B' }, { value: '4-7', state: 'active', sub: 'C' }, { value: '5-9', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
        },
        {
          note: 'lastEnd = 7. Two activities down, two to judge.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'dim', sub: 'B' }, { value: '4-7', state: 'done', sub: 'C' }, { value: '5-9', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
          pointers: [ { index: 2, label: 'lastEnd', tone: 'good' }, { index: 3, label: 'i' }, ],
        },
        {
          note: 'D runs 5→9 — compare start 5 against lastEnd 7.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'dim', sub: 'B' }, { value: '4-7', state: 'done', sub: 'C' }, { value: '5-9', state: 'compare', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
        },
        {
          note: '5 < 7 — D would overlap C. Skip.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'dim', sub: 'B' }, { value: '4-7', state: 'done', sub: 'C' }, { value: '5-9', state: 'dim', sub: 'D' }, { value: '8-10', sub: 'E' }, ],
        },
        {
          note: 'E runs 8→10. 8 ≥ 7 — fits. Pick it; lastEnd = 10.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'dim', sub: 'B' }, { value: '4-7', state: 'done', sub: 'C' }, { value: '5-9', state: 'dim', sub: 'D' }, { value: '8-10', state: 'done', sub: 'E' }, ],
        },
        {
          note: 'A, C, E — three activities, the maximum for this schedule. One pass, zero backtracking.',
          cells: [ { value: '1-3', state: 'done', sub: 'A' }, { value: '2-5', state: 'dim', sub: 'B' }, { value: '4-7', state: 'done', sub: 'C' }, { value: '5-9', state: 'dim', sub: 'D' }, { value: '8-10', state: 'done', sub: 'E' }, ],
          pointers: [],
          output: ['picked A(1-3), C(4-7), E(8-10)', '3 activities'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Same greedy cashier, hostile coins — trace it and see what it costs.',
      file: 'predict.cpp',
      hint: 'Greedy grabs the 4 first: 6 − 4 = 2, then two 1s. The optimal answer is 3 + 3 — just two coins. With awkward denominations, greedy loses.',
      code: `#include <iostream>
using namespace std;

int main() {
    int coins[] = {4, 3, 1};
    int n = 3, amount = 6, count = 0;

    for (int i = 0; i < n; i++) {
        while (amount >= coins[i]) {
            amount -= coins[i];
            count++;
        }
    }
    cout << count << " coins, " << amount << " left" << endl;
    return 0;
}`,
      output: ['3 coins, 0 left'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'greedy choice', right: 'Take the locally best option and never revisit it' },
        { left: 'earliest finish', right: 'Activity selection rule — done first leaves max room' },
        { left: 'start ≥ lastEnd', right: 'The compatibility test: 4 ≥ 3 → pick C' },
        { left: 'exchange argument', right: 'Prove greedy optimal by swapping any solution toward it' },
        { left: '{1, 3, 4}, amount 6', right: 'The coin trap: greedy 4+1+1 = 3 coins, optimal 3+3 = 2' },
        { left: 'sort first', right: 'Almost every greedy starts with a sort — O(n log n)' },
        { left: 'no backtracking', right: 'A greedy pick is final; there is no undo step' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Greedy = best local choice, locked in forever — no undo, no backtracking.',
        'Coin change is greedy-safe for {25, 10, 5, 1} — 63¢ takes just 6 coins.',
        'Activity selection: sort by finish time, pick anything with start ≥ lastEnd.',
        'The exchange argument is how you prove a greedy strategy is truly optimal.',
        'Coins {1, 3, 4} trap greedy: amount 6 costs 3 coins instead of 2.',
        'When the greedy-choice property fails, hand the problem to dynamic programming.',
      ],
    },
  ],
};
