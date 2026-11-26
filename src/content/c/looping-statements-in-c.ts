import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'looping-statements-in-c',
  title: 'Looping Statements',
  description: 'Meet for, while and do-while — three ways to repeat work, plus the traps that make loops run forever.',
  sections: [
    {
      kind: 'intro',
      title: 'Three ways to repeat',
      lead: 'Same idea, three dialects: for when you know the count, while when you do not, do-while when the body must run at least once.',
      points: [
        { heading: 'for', text: 'Bundles init; condition; update on one line — best when the number of passes is known.' },
        { heading: 'while', text: 'Checks first, runs after. A false condition from the start means zero passes.' },
        { heading: 'do-while', text: 'Runs the body first, checks later — the body always executes at least once.' },
        { heading: 'break & continue', text: 'break exits the loop early; continue skips straight to the next pass.' },
      ],
    },
    {
      kind: 'flow',
      title: 'Anatomy of a while loop',
      caption: 'The condition gate is revisited after every pass — that is what makes it loop.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 60, shape: 'round' },
        { id: 'cond', label: 'i <= 5 ?', x: 450, y: 170, shape: 'diamond' },
        { id: 'body', label: 'sum = sum + i', x: 660, y: 290, shape: 'rect' },
        { id: 'update', label: 'i = i + 1', x: 450, y: 390, shape: 'rect' },
        { id: 'done', label: 'print sum', x: 160, y: 290, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'body', label: 'yes' },
        { from: 'body', to: 'update' },
        { from: 'update', to: 'cond', label: 'repeat' },
        { from: 'cond', to: 'done', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Count with for, act with do-while',
      caption: 'Two programs, two tabs — watch the for loop re-check its condition line, then a do-while that acts before it thinks.',
      programs: [
        {
          file: 'evens.c',
          code: `#include <stdio.h>

int main(void) {
    for (int i = 2; i <= 10; i = i + 2) {
        printf("%d is even\\n", i);
    }
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'The for loop starts: i is created with 2, then 2 <= 10 is checked — true.', scope: 'main', vars: [{ name: 'i', value: '2' }] },
            { line: 5, explain: 'First pass prints.', scope: 'main', vars: [{ name: 'i', value: '2' }], out: '2 is even' },
            { line: 4, explain: 'i steps by 2 up to 4; 4 <= 10 — loop again.', scope: 'main', vars: [{ name: 'i', value: '4' }] },
            { line: 5, explain: 'Second pass prints.', scope: 'main', vars: [{ name: 'i', value: '4' }], out: '4 is even' },
            { line: 4, explain: 'i becomes 6; 6 <= 10 — keep going.', scope: 'main', vars: [{ name: 'i', value: '6' }] },
            { line: 5, explain: 'Third pass prints.', scope: 'main', vars: [{ name: 'i', value: '6' }], out: '6 is even' },
            { line: 4, explain: 'i becomes 8; 8 <= 10 — one more after this.', scope: 'main', vars: [{ name: 'i', value: '8' }] },
            { line: 5, explain: 'Fourth pass prints.', scope: 'main', vars: [{ name: 'i', value: '8' }], out: '8 is even' },
            { line: 4, explain: 'i becomes 10; 10 <= 10 is still true — the last pass.', scope: 'main', vars: [{ name: 'i', value: '10' }] },
            { line: 5, explain: 'Fifth pass prints.', scope: 'main', vars: [{ name: 'i', value: '10' }], out: '10 is even' },
            { line: 4, explain: 'i becomes 12; 12 <= 10 is false — the loop ends.', scope: 'main', vars: [{ name: 'i', value: '12' }] },
            { line: 7, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'dowhile.c',
          code: `#include <stdio.h>

int main(void) {
    int n = 7;
    do {
        printf("n = %d\\n", n);
        n = n - 3;
    } while (n > 0);
    printf("Done\\n");
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'n starts with 7.', scope: 'main', vars: [{ name: 'n', value: '7' }] },
            { line: 6, explain: 'A do-while runs the body FIRST — no check has happened yet.', scope: 'main', vars: [{ name: 'n', value: '7' }], out: 'n = 7' },
            { line: 7, explain: 'n becomes 7 - 3 = 4.', scope: 'main', vars: [{ name: 'n', value: '4' }] },
            { line: 8, explain: 'NOW the check happens: 4 > 0 is true — go around again.', scope: 'main', vars: [{ name: 'n', value: '4' }] },
            { line: 6, explain: 'The body runs again.', scope: 'main', vars: [{ name: 'n', value: '4' }], out: 'n = 4' },
            { line: 7, explain: 'n becomes 1.', scope: 'main', vars: [{ name: 'n', value: '1' }] },
            { line: 8, explain: '1 > 0 is true — one more pass.', scope: 'main', vars: [{ name: 'n', value: '1' }] },
            { line: 6, explain: 'The body runs a third time.', scope: 'main', vars: [{ name: 'n', value: '1' }], out: 'n = 1' },
            { line: 7, explain: 'n becomes -2.', scope: 'main', vars: [{ name: 'n', value: '-2' }] },
            { line: 8, explain: '-2 > 0 is false — the loop finally stops.', scope: 'main', vars: [{ name: 'n', value: '-2' }] },
            { line: 9, explain: 'Three passes happened even though the check failed at the end.', scope: 'main', vars: [{ name: 'n', value: '-2' }], out: 'Done' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A while loop that shrinks n by 2 each pass — where does it stop?',
      file: 'shrink.c',
      hint: 'The loop prints n before shrinking it, and stops the moment n > 3 is false — n ends at 2.',
      code: `#include <stdio.h>

int main(void) {
    int n = 8;
    while (n > 3) {
        printf("%d\\n", n);
        n = n - 2;
    }
    printf("Stopped at %d\\n", n);
    return 0;
}`,
      output: ['8', '6', '4', 'Stopped at 2'],
    },
    {
      kind: 'match',
      title: 'Match the loop toolkit',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'for', right: 'Best when the number of passes is known up front' },
        { left: 'while', right: 'Checks the condition before every pass' },
        { left: 'do-while', right: 'Guarantees the body runs at least once' },
        { left: 'break', right: 'Exits the loop immediately' },
        { left: 'continue', right: 'Skips the rest of the body, starts the next pass' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'for packs init; condition; update into one line — use it for counting.',
        'while checks before each pass; do-while checks after and always runs once.',
        'Every loop needs a start, a condition that can turn false, and progress toward it.',
        'break leaves the loop now; continue jumps to the next pass.',
        'i = i + 2 walks the counter in bigger steps — handy for evens.',
      ],
    },
  ],
};
