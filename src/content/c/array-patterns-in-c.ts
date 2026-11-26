import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'array-patterns-in-c',
  title: 'Array Patterns',
  description: 'Learn the loops you will write forever: running sums, max scans, counting matches and reversing in place.',
  sections: [
    {
      kind: 'intro',
      title: 'Patterns you will reuse forever',
      lead: 'Most array code is four shapes in a trench coat: running totals, best-so-far scans, counting matches and two-index swaps.',
      points: [
        { heading: 'Running total', text: 'total = total + a[i] inside a loop — sums, averages and shopping carts all start here.' },
        { heading: 'Best so far', text: 'Keep a champion in a variable and replace it whenever a[i] beats it.' },
        { heading: 'Two indexes', text: 'One finger at each end, walking inward — the heart of reversing and many searches.' },
        { heading: 'Counting matches', text: 'A counter that grows by 1 each time a condition is true.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Reverse the array in place',
      caption: 'Press play — two fingers swap the ends, step inward, and stop the moment they meet.',
      programs: [
        {
          file: 'reverse.c',
          code: `#include <stdio.h>

int main(void) {
    int a[3] = {1, 2, 3};
    int i = 0;
    int j = 2;
    while (i < j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
        i = i + 1;
        j = j - 1;
    }
    printf("%d %d %d\\n", a[0], a[1], a[2]);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'The array to reverse: three boxes in a row.', scope: 'main', vars: [{ name: 'a', value: '{1, 2, 3}' }] },
            { line: 5, explain: 'i starts at the left end.', scope: 'main', vars: [{ name: 'a', value: '{1, 2, 3}' }, { name: 'i', value: '0' }] },
            { line: 6, explain: 'j starts at the right end.', scope: 'main', vars: [{ name: 'a', value: '{1, 2, 3}' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }] },
            { line: 7, explain: '0 < 2 — the two fingers have not met, so swap.', scope: 'main', vars: [{ name: 'a', value: '{1, 2, 3}' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }] },
            { line: 8, explain: 'tmp grabs a copy of a[0] = 1 before it is overwritten.', scope: 'main', vars: [{ name: 'a', value: '{1, 2, 3}' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }, { name: 'tmp', value: '1' }] },
            { line: 9, explain: 'a[0] = a[2] — the 3 moves to the front.', scope: 'main', vars: [{ name: 'a', value: '{3, 2, 3}' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }, { name: 'tmp', value: '1' }] },
            { line: 10, explain: 'a[2] = tmp — the saved 1 completes the swap at the back.', scope: 'main', vars: [{ name: 'a', value: '{3, 2, 1}' }, { name: 'i', value: '0' }, { name: 'j', value: '2' }, { name: 'tmp', value: '1' }] },
            { line: 11, explain: 'The left finger steps right to 1.', scope: 'main', vars: [{ name: 'a', value: '{3, 2, 1}' }, { name: 'i', value: '1' }, { name: 'j', value: '2' }] },
            { line: 12, explain: 'j steps left to 1.', scope: 'main', vars: [{ name: 'a', value: '{3, 2, 1}' }, { name: 'i', value: '1' }, { name: 'j', value: '1' }] },
            { line: 12, explain: 'With i also at 1, the next check 1 < 1 is false — the fingers met and the loop ends.', scope: 'main', vars: [{ name: 'a', value: '{3, 2, 1}' }, { name: 'i', value: '1' }, { name: 'j', value: '1' }] },
            { line: 14, explain: 'The middle element stays put — only the ends were swapped.', scope: 'main', vars: [{ name: 'a', value: '{3, 2, 1}' }], out: '3 2 1' },
            { line: 15, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The best-so-far scan',
      caption: 'One pass, one champion: every element gets one challenge match against the current best.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 50, shape: 'round' },
        { id: 'init', label: 'best = a[0]', x: 450, y: 150, shape: 'rect' },
        { id: 'cond', label: 'more items ?', x: 450, y: 260, shape: 'diamond' },
        { id: 'cmp', label: 'a[i] > best ?', x: 720, y: 380, shape: 'diamond' },
        { id: 'upd', label: 'best = a[i]', x: 720, y: 470, shape: 'rect' },
        { id: 'done', label: 'print best', x: 170, y: 380, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'init' },
        { from: 'init', to: 'cond' },
        { from: 'cond', to: 'cmp', label: 'yes' },
        { from: 'cond', to: 'done', label: 'no' },
        { from: 'cmp', to: 'upd', label: 'yes' },
        { from: 'cmp', to: 'cond', label: 'no' },
        { from: 'upd', to: 'cond', label: 'next' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The max scan — track the champion through every pass.',
      file: 'max.c',
      hint: 'best starts as a[0] = 3 and only changes when a bigger value appears — 9 beats everything.',
      code: `#include <stdio.h>

int main(void) {
    int a[4] = {3, 9, 4, 7};
    int best = a[0];
    for (int i = 1; i < 4; i = i + 1) {
        if (a[i] > best) {
            best = a[i];
        }
    }
    printf("Max: %d\\n", best);
    return 0;
}`,
      output: ['Max: 9'],
    },
    {
      kind: 'match',
      title: 'Match the patterns',
      caption: 'Click a pattern, then click its signature move to lock the pair.',
      pairs: [
        { left: 'running sum', right: 'total = total + a[i] inside a loop adds everything up' },
        { left: 'max scan', right: 'Keep the best so far in a variable; replace it when beaten' },
        { left: 'two-index reverse', right: 'Swap ends inward: i walks right, j walks left' },
        { left: 'count matches', right: 'Add 1 to a counter each time a condition is true' },
        { left: 'off-by-one', right: 'Reaching a[5] on a size-5 array — the classic index bug' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Most array problems are patterns: sum, max/min, count, reverse.',
        'Start a best-so-far scan at a[0], not at 0 — a[0] is a real value.',
        'Reversing swaps ends inward and stops when the fingers meet (i < j).',
        'Small, honest loops beat clever one-liners — trace them on paper.',
        'Every pattern is a for loop with a different body.',
      ],
    },
  ],
};
