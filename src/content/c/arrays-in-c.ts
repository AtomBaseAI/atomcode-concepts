import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'arrays-in-c',
  title: '1D Arrays',
  description: 'One name, many boxes: store a row of values, index any of them, and never forget that counting starts at 0.',
  sections: [
    {
      kind: 'intro',
      title: 'A row of numbered boxes',
      lead: 'An array stores many values under one name, side by side in memory. Each box gets an index — and counting starts at zero.',
      points: [
        { heading: 'Declaration', text: 'int a[5] reserves five int boxes in one unbroken block of memory.' },
        { heading: 'Indexing', text: 'a[0] is the first box and a[4] the last — valid indexes run from 0 to size - 1.' },
        { heading: 'Initializer', text: 'int a[3] = {7, 8, 9} fills all three boxes right at declaration.' },
        { heading: 'No guard rails', text: 'C never checks your index. a[5] on a size-5 array reads past the end silently.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How the CPU finds a[i]',
      caption: 'No searching — just one multiplication and one addition. Click each stage to follow the address math.',
      stages: [
        { id: 'decl', label: 'Declaration', detail: 'int a[5] tells the compiler: five int boxes, side by side, one block.' },
        { id: 'base', label: 'Base address', detail: 'The array name a is the address of the first box — the start of the block.' },
        { id: 'scale', label: 'Index × size', detail: 'Each int is 4 bytes, so index i sits exactly 4 × i bytes past the base.' },
        { id: 'offset', label: 'Base + offset', detail: 'Add them together and you have the precise address of a[i].' },
        { id: 'read', label: 'Read value', detail: 'The CPU fetches the value stored at that address — instant, no loop needed.' },
      ],
      finalLabel: 'a[i] in hand',
    },
    {
      kind: 'stepper',
      title: 'Sum an array, box by box',
      caption: 'Press play — watch the loop visit each index and fold every value into the running total.',
      programs: [
        {
          file: 'sum.c',
          code: `#include <stdio.h>

int main(void) {
    int a[3] = {7, 8, 9};
    int total = 0;
    for (int i = 0; i < 3; i = i + 1) {
        total = total + a[i];
    }
    printf("Total: %d\\n", total);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'Three int boxes are reserved side by side and filled at once.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }] },
            { line: 5, explain: 'total starts at 0 — the running sum.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '0' }] },
            { line: 6, explain: 'The for loop starts: i = 0, check 0 < 3 — true.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '0' }, { name: 'i', value: '0' }] },
            { line: 7, explain: 'a[0] is the first box: total = 0 + 7 = 7.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '7' }, { name: 'i', value: '0' }] },
            { line: 6, explain: 'i steps to 1; 1 < 3 — loop again.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '7' }, { name: 'i', value: '1' }] },
            { line: 7, explain: 'a[1] is the second box: total = 7 + 8 = 15.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '15' }, { name: 'i', value: '1' }] },
            { line: 6, explain: 'i steps to 2; 2 < 3 — one more.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '15' }, { name: 'i', value: '2' }] },
            { line: 7, explain: 'a[2] is the last box: total = 15 + 9 = 24.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '24' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'i steps to 3; 3 < 3 is false — every box visited.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '24' }, { name: 'i', value: '3' }] },
            { line: 9, explain: 'printf prints the final total.', scope: 'main', vars: [{ name: 'a', value: '{7, 8, 9}' }, { name: 'total', value: '24' }, { name: 'i', value: '3' }], out: 'Total: 24' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the array ideas',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'int a[5]', right: 'Declares five int boxes named a[0]..a[4]' },
        { left: 'a[0]', right: 'The first element — indexes start at zero' },
        { left: 'a[4]', right: 'The last valid element of a 5-box array' },
        { left: '{7, 8, 9}', right: 'An initializer list that fills the array at declaration' },
        { left: 'a[i]', right: 'Element number i — the index can be any int expression' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two reads and one overwrite — keep the indexes straight.',
      file: 'boxes.c',
      hint: 'a[1] is the second box and a[3] the fourth — and a[0] = a[2] - 1 overwrites the first box with 5.',
      code: `#include <stdio.h>

int main(void) {
    int a[4] = {2, 4, 6, 8};
    printf("%d\\n", a[1] + a[3]);
    a[0] = a[2] - 1;
    printf("%d\\n", a[0]);
    return 0;
}`,
      output: ['12', '5'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'One name, many boxes: int a[5] is five ints side by side.',
        'Counting starts at 0; the last index is always size - 1.',
        'C never checks indexes — staying in bounds is your job.',
        'The compiler finds a[i] with simple math: base + i × size.',
        'Loops plus arrays are best friends: for (int i = 0; i < size; i = i + 1).',
      ],
    },
  ],
};
