import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'pointers-in-c',
  title: 'Pointers and Memory Management',
  description: 'Meet the & and * operators — store addresses, follow them, and let functions change your real variables in place.',
  sections: [
    {
      kind: 'intro',
      title: 'Memory has addresses',
      lead: 'Pointers are how C talks about memory itself — an address is just a number that names a location.',
      points: [
        { heading: 'A pointer is an address', text: 'A pointer is a variable whose value is the memory location of another variable.' },
        { heading: '& takes, * follows', text: '&x produces the address of x; *p follows an address back to the value stored there.' },
        { heading: 'Write through the arrow', text: '*p = 42 changes the variable p aims at — the pointer itself just holds a location.' },
        { heading: 'Why functions need them', text: 'C arguments are copies. Passing addresses is the only way a function can change your real variables.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Swap through pointers',
      caption: 'Tabs switch programs — watch a real swap() call, then replay the pointer mechanics step by step.',
      programs: [
        {
          file: 'swap.c',
          code: `#include <stdio.h>

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int x = 10;
    int y = 99;
    printf("Before: x=%d y=%d\\n", x, y);
    swap(&x, &y);
    printf("After: x=%d y=%d\\n", x, y);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 9, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 10, explain: 'x gets its own box on the stack, filled with 10.', scope: 'main', vars: [{ name: 'x', value: '10' }] },
            { line: 11, explain: 'y gets its own box, filled with 99.', scope: 'main', vars: [{ name: 'x', value: '10' }, { name: 'y', value: '99' }] },
            { line: 12, explain: 'printf fills its two %d placeholders with the current values.', scope: 'main', vars: [{ name: 'x', value: '10' }, { name: 'y', value: '99' }], out: 'Before: x=10 y=99' },
            { line: 13, explain: 'swap receives copies of the addresses &x and &y — inside the function, *a IS x and *b IS y.', scope: 'swap', vars: [{ name: 'a', value: '&x' }, { name: 'b', value: '&y' }, { name: 'x', value: '10' }, { name: 'y', value: '99' }] },
            { line: 13, explain: 'The body runs: tmp copies *a (10), *a = *b writes 99 into x, then *b = tmp writes 10 into y.', scope: 'swap', vars: [{ name: 'a', value: '&x' }, { name: 'b', value: '&y' }, { name: 'tmp', value: '10' }, { name: 'x', value: '99' }, { name: 'y', value: '10' }] },
            { line: 14, explain: 'swap returned — its frame is gone, but x and y really changed.', scope: 'main', vars: [{ name: 'x', value: '99' }, { name: 'y', value: '10' }] },
            { line: 14, explain: 'printf proves the swap happened through the pointers.', scope: 'main', vars: [{ name: 'x', value: '99' }, { name: 'y', value: '10' }], out: 'After: x=99 y=10' },
            { line: 15, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'pointers.c',
          code: `#include <stdio.h>

int main(void) {
    int x = 5;
    int y = 8;
    int *p = &x;
    *p = 50;
    p = &y;
    *p = 80;
    printf("x=%d y=%d\\n", x, y);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'x is created with 5.', scope: 'main', vars: [{ name: 'x', value: '5' }] },
            { line: 5, explain: 'y is created with 8.', scope: 'main', vars: [{ name: 'x', value: '5' }, { name: 'y', value: '8' }] },
            { line: 6, explain: 'p is a pointer — it stores the address of x. *p is another name for x.', scope: 'main', vars: [{ name: 'x', value: '5' }, { name: 'y', value: '8' }, { name: 'p', value: '&x' }] },
            { line: 7, explain: '*p = 50 writes through the pointer — x itself becomes 50.', scope: 'main', vars: [{ name: 'x', value: '50' }, { name: 'y', value: '8' }, { name: 'p', value: '&x' }] },
            { line: 8, explain: 'p = &y re-points the pointer at y instead.', scope: 'main', vars: [{ name: 'x', value: '50' }, { name: 'y', value: '8' }, { name: 'p', value: '&y' }] },
            { line: 9, explain: 'Now *p = 80 changes y — same syntax, different target.', scope: 'main', vars: [{ name: 'x', value: '50' }, { name: 'y', value: '80' }, { name: 'p', value: '&y' }] },
            { line: 10, explain: 'Both writes went through the one pointer p.', scope: 'main', vars: [{ name: 'x', value: '50' }, { name: 'y', value: '80' }, { name: 'p', value: '&y' }], out: 'x=50 y=80' },
            { line: 11, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'A pointer in 3D memory',
      caption: 'The purple box is the pointer. The arrow shows which variable it currently aims at — drag to orbit.',
      preset: 'pointer',
      labels: ['x = 10', 'y = 99'],
      script: [
        { action: 'point', index: 0, note: 'p = &x — the pointer stores the address of x, so the arrow points at x.' },
        { action: 'point', index: 1, note: 'p = &y — re-pointing! The same pointer now aims at y instead.' },
        { action: 'point', index: 0, note: 'Back to p = &x — *p reads or writes x through the arrow.' },
        { action: 'point', index: 1, note: 'One pointer, two targets — whichever box the arrow touches is what *p means.' },
      ],
    },
    {
      kind: 'flow',
      title: 'How swap() really works',
      caption: 'A call pushes a frame onto the stack; the return pops it back off.',
      nodes: [
        { id: 'start', label: 'main() starts', x: 140, y: 90, shape: 'round' },
        { id: 'call', label: 'swap(&x, &y)', sub: 'sends addresses', x: 140, y: 230, shape: 'rect' },
        { id: 'push', label: 'Frame pushed', sub: 'stack grows', x: 450, y: 230, shape: 'rect' },
        { id: 'body', label: 'Body executes', sub: 'tmp, *a, *b', x: 450, y: 360, shape: 'rect' },
        { id: 'pop', label: 'Frame popped', sub: 'return to caller', x: 740, y: 360, shape: 'rect' },
        { id: 'back', label: 'main continues', x: 740, y: 230, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'call' },
        { from: 'call', to: 'push' },
        { from: 'push', to: 'body' },
        { from: 'body', to: 'pop', label: 'returns' },
        { from: 'pop', to: 'back' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One pointer, one write — what ends up in a?',
      file: 'write.c',
      hint: 'p holds the address of a. *p = 42 writes through that address — a itself changes.',
      code: `#include <stdio.h>

int main(void) {
    int a = 5;
    int *p = &a;
    *p = 42;
    printf("a = %d\\n", a);
    return 0;
}`,
      output: ['a = 42'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A pointer stores an address; & takes one, * follows one.',
        '*p reads or writes whatever p points at — the arrow follows the address.',
        'C arguments are copies — pass addresses to let a function change the originals.',
        'swap(&x, &y) works because *a and *b ARE x and y inside the function.',
        'Local variables live on the stack; their frames vanish when the function returns.',
      ],
    },
  ],
};
