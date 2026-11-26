import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'dynamic-memory-in-c',
  title: 'Dynamic Memory Allocation',
  description: 'Ask the heap for memory at runtime with malloc, fill it, and hand it back with free — leaks not included.',
  sections: [
    {
      kind: 'intro',
      title: 'Memory sized at runtime',
      lead: 'Sometimes you cannot know the size you need until the program runs — the heap exists for exactly that.',
      points: [
        { heading: 'Sizes unknown up front', text: 'When the amount of data depends on user input, fixed-size arrays are not enough.' },
        { heading: 'malloc asks the heap', text: 'malloc(n) reserves n bytes while the program runs and hands back the address.' },
        { heading: 'free gives it back', text: 'Every malloc must be matched by exactly one free — otherwise the memory leaks.' },
        { heading: 'Check for NULL', text: 'If the request fails, malloc returns NULL — test the pointer before using it.' },
      ],
    },
    {
      kind: 'memory3d',
      title: 'A heap block in 3D',
      caption: 'malloc hands you a block of cells on the heap. Drag to orbit, then play the script to fill and free it.',
      preset: 'array',
      labels: ['—', '—', '—', '—'],
      script: [
        { action: 'highlight', index: 0, note: 'malloc(4 * sizeof(int)) reserves 4 int-sized cells on the heap — buf stores the address.' },
        { action: 'write', index: 0, value: '10', note: 'buf[0] = 10 — heap memory is yours to fill like any array.' },
        { action: 'write', index: 1, value: '20', note: 'buf[1] = 20.' },
        { action: 'write', index: 2, value: '30', note: 'buf[2] = 30.' },
        { action: 'write', index: 3, value: '40', note: 'buf[3] = 40 — all four cells in use.' },
        { action: 'highlight', index: 1, note: 'free(buf) returns the whole block — every cell goes back to the heap at once.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'malloc, fill, free',
      caption: 'Press play — reserve the block, fill it with a loop, print, then give it back.',
      programs: [
        {
          file: 'heap.c',
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *buf = malloc(3 * sizeof(int));
    if (buf == NULL) {
        printf("Out of memory!\\n");
        return 1;
    }
    for (int i = 0; i < 3; i = i + 1) {
        buf[i] = (i + 1) * 10;
    }
    printf("Last: %d\\n", buf[2]);
    free(buf);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h and stdlib.h — malloc and free live in stdlib.h.', scope: 'preprocess' },
            { line: 4, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 5, explain: 'malloc reserves room for 3 ints on the heap; buf stores the address of the block.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }] },
            { line: 6, explain: 'buf is not NULL — the request succeeded, so the error branch is skipped.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }] },
            { line: 10, explain: 'The loop starts: i is 0 and 0 < 3 is true.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '0' }] },
            { line: 11, explain: 'buf[0] = 10 — the first heap cell is filled.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '0' }] },
            { line: 10, explain: 'i becomes 1; 1 < 3 is still true — loop again.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '1' }] },
            { line: 11, explain: 'buf[1] = 20.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'i becomes 2; 2 < 3 — the last real pass.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '2' }] },
            { line: 11, explain: 'buf[2] = 30.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '2' }] },
            { line: 10, explain: 'i becomes 3; 3 < 3 is false — the loop ends.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '3' }] },
            { line: 13, explain: 'buf[2] still holds 30 — the heap block reads like a normal array.', scope: 'main', vars: [{ name: 'buf', value: 'heap block (3 ints)' }, { name: 'i', value: '3' }], out: 'Last: 30' },
            { line: 14, explain: 'free(buf) — the 3-int block returns to the heap. This is the one free for the one malloc.', scope: 'main', vars: [{ name: 'buf', value: 'freed' }] },
            { line: 15, explain: 'return 0 — success, no leaks.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The malloc checklist',
      caption: 'Four moves, always in this order: ask, check, use, free.',
      nodes: [
        { id: 'ask', label: 'Ask the heap', sub: 'malloc(size)', x: 450, y: 60, shape: 'rect' },
        { id: 'check', label: 'Got NULL?', x: 450, y: 180, shape: 'diamond' },
        { id: 'fail', label: 'Handle the error', sub: 'print & exit', x: 160, y: 310, shape: 'rect' },
        { id: 'use', label: 'Fill & read', sub: 'buf[i] ...', x: 740, y: 310, shape: 'rect' },
        { id: 'free', label: 'free(buf)', sub: 'block returned', x: 740, y: 440, shape: 'rect' },
        { id: 'done', label: 'Continue cleanly', x: 450, y: 480, shape: 'round' },
      ],
      edges: [
        { from: 'ask', to: 'check' },
        { from: 'check', to: 'fail', label: 'yes' },
        { from: 'check', to: 'use', label: 'no' },
        { from: 'fail', to: 'done' },
        { from: 'use', to: 'free' },
        { from: 'free', to: 'done' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A heap block, a sum, a free — what gets printed?',
      file: 'sumheap.c',
      hint: 'The sum is computed while the block is alive — freeing first would leave nums dangling.',
      code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *nums = malloc(2 * sizeof(int));
    if (nums == NULL) {
        return 1;
    }
    nums[0] = 5;
    nums[1] = 7;
    int sum = nums[0] + nums[1];
    free(nums);
    printf("Sum: %d\\n", sum);
    return 0;
}`,
      output: ['Sum: 12'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'malloc(n) returns the address of n bytes on the heap — or NULL if it fails.',
        'Every malloc needs exactly one free, or the memory leaks.',
        'After free, the pointer dangles — never read or write through it again.',
        'calloc(n, size) also zeroes the memory; malloc leaves it uninitialized.',
        'Check for NULL before using the block — always.',
      ],
    },
  ],
};
