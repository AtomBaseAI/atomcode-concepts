import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'arrays-in-cpp',
  title: '1D Arrays',
  description:
    'One name, many values: reserve a row of score cells, index them from 0 and let a for loop walk and sum them.',
  sections: [
    {
      kind: 'intro',
      title: 'A row of boxes, one name',
      lead: 'An array stores many values of the same type side by side — and loops know exactly how to walk it.',
      points: [
        { heading: 'One name, many cells', text: 'int scores[3]; reserves three int boxes glued side by side under one name.' },
        { heading: 'Indexing starts at 0', text: 'scores[0] is the first cell, scores[2] the last — valid indexes run 0 .. size - 1.' },
        { heading: 'Read and write', text: 'scores[1] = 6 stores a value; scores[1] reads it — brackets work both ways.' },
        { heading: 'Loops love arrays', text: 'for (int i = 0; i < 3; i++) visits every cell — the counter is the index.' },
        { heading: 'Fixed size', text: 'An array never grows. Plan the size up front — vector comes later in the course.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How an array sits in memory',
      caption: 'An array is one contiguous strip of cells — press Run to walk it cell by cell.',
      stages: [
        { id: 'decl', label: 'int a[3]', sub: 'one request', detail: 'int a[3]; asks the compiler for three int-sized boxes, side by side in memory.' },
        { id: 'c0', label: 'a[0]', sub: 'first cell', detail: 'Index 0 is the first cell — C++ starts counting at zero, always.' },
        { id: 'c1', label: 'a[1]', sub: 'next door', detail: 'Cell 1 sits immediately after cell 0 — array memory is one continuous strip.' },
        { id: 'c2', label: 'a[2]', sub: 'last cell', detail: 'The last valid index is size - 1. Three cells means indexes 0, 1 and 2.' },
        { id: 'oob', label: 'a[3]?', sub: 'out of bounds', detail: 'There is no cell 3. C++ will not stop you from touching it — checking is your job.' },
      ],
      finalLabel: 'one contiguous block',
    },
    {
      kind: 'stepper',
      title: 'Fill the cells, then sum them',
      caption: 'Press play — three writes fill the array, then a loop visits every cell for the total.',
      programs: [
        {
          file: 'scores.cpp',
          code: `#include <iostream>

int main() {
    int scores[3];
    scores[0] = 8;
    scores[1] = 6;
    scores[2] = 9;
    int total = 0;
    for (int i = 0; i < 3; i++) {
        total = total + scores[i];
    }
    std::cout << "Total: " << total << "\\n";
    return 0;
}`,
          steps: [
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'scores reserves three int cells — the values are undefined for now.', scope: 'main', vars: [{ name: 'scores', value: '[?, ?, ?]' }] },
            { line: 5, explain: 'scores[0] = 8 — the first cell now holds 8.', scope: 'main', vars: [{ name: 'scores', value: '[8, ?, ?]' }] },
            { line: 6, explain: 'scores[1] = 6 — the middle cell fills.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, ?]' }] },
            { line: 7, explain: 'scores[2] = 9 — every cell is filled.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }] },
            { line: 8, explain: 'total starts at 0 — the running sum.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '0' }] },
            { line: 9, explain: 'Loop init: i = 0. Test: 0 < 3 is true — enter the body.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '0' }, { name: 'i', value: '0' }] },
            { line: 10, explain: 'total = 0 + scores[0] = 8.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '8' }, { name: 'i', value: '0' }] },
            { line: 9, explain: 'i becomes 1; 1 < 3 is true — keep going.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '8' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'total = 8 + scores[1] = 14.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '14' }, { name: 'i', value: '1' }] },
            { line: 9, explain: 'i becomes 2; 2 < 3 is true — one more.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '14' }, { name: 'i', value: '2' }] },
            { line: 10, explain: 'total = 14 + scores[2] = 23.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '23' }, { name: 'i', value: '2' }] },
            { line: 9, explain: 'i becomes 3; 3 < 3 is false — the loop ends.', scope: 'main', vars: [{ name: 'scores', value: '[8, 6, 9]' }, { name: 'total', value: '23' }, { name: 'i', value: '3' }] },
            { line: 12, explain: 'All three cells summed — the total prints.', scope: 'main', out: 'Total: 23' },
            { line: 13, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Linear search',
      caption: 'Searching for 9: two decisions per cell — is the index still valid, and does the cell match?',
      nodes: [
        { id: 'start', label: 'i = 0', shape: 'round', x: 450, y: 55 },
        { id: 'd1', label: 'i < 3?', shape: 'diamond', x: 450, y: 180 },
        { id: 'd2', label: 'a[i] == 9?', shape: 'diamond', x: 450, y: 310 },
        { id: 'found', label: 'found it!', shape: 'rect', x: 170, y: 440 },
        { id: 'inc', label: 'i++', shape: 'rect', x: 450, y: 440 },
        { id: 'miss', label: 'not found', shape: 'rect', x: 730, y: 440 },
      ],
      edges: [
        { from: 'start', to: 'd1' },
        { from: 'd1', to: 'd2', label: 'yes' },
        { from: 'd1', to: 'miss', label: 'no' },
        { from: 'd2', to: 'found', label: 'yes' },
        { from: 'd2', to: 'inc', label: 'no' },
        { from: 'inc', to: 'd1', label: 'next cell' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'An initializer list, one overwrite, three prints — trace the cells.',
      file: 'cells.cpp',
      hint: 'The initializer fills {2, 4, 6}; then a[1] is overwritten with a[0] + a[2] = 8.',
      code: `#include <iostream>

int main() {
    int a[3] = {2, 4, 6};
    a[1] = a[0] + a[2];
    std::cout << a[0] << " ";
    std::cout << a[1] << " ";
    std::cout << a[2] << "\\n";
    return 0;
}`,
      output: ['2 8 6'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'An array is a fixed row of same-type cells under one name.',
        'Indexing starts at 0 — the last valid index is size - 1.',
        'C++ does not check indexes: a[5] on a 3-cell array is your bug to find.',
        'Pair arrays with for loops — the counter is the index.',
      ],
    },
  ],
};
