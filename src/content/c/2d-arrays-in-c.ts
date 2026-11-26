import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: '2d-arrays-in-c',
  title: '2D Arrays',
  description: 'Rows times columns: build a grid of values, index it with two numbers, and see how it flattens into memory.',
  sections: [
    {
      kind: 'intro',
      title: 'A grid of boxes',
      lead: 'A 2D array is a grid: rows and columns of boxes. Two indexes pick one cell — and memory still stores it all in one line.',
      points: [
        { heading: 'Declaration', text: 'int m[2][3] reserves 2 rows of 3 columns — six boxes in total.' },
        { heading: 'Two indexes', text: 'm[r][c]: the first bracket picks the row, the second the column. Both count from 0.' },
        { heading: 'Nested loops', text: 'One loop per dimension: the outer walks rows, the inner walks each row\'s cells.' },
        { heading: 'Row-major memory', text: 'C lays the grid out row after row: m[0][0], m[0][1], m[0][2], m[1][0], ...' },
      ],
    },
    {
      kind: 'memory3d',
      title: 'One grid, one line of memory',
      caption: 'Six cells for a 2×3 grid — play the script and watch row 1 continue straight after row 0. Drag to orbit.',
      preset: 'array',
      labels: ['—', '—', '—', '—', '—', '—'],
      script: [
        { action: 'highlight', index: 0, note: 'int m[2][3] reserves 6 boxes in one unbroken row of memory.' },
        { action: 'write', index: 0, value: '1', note: 'm[0][0] = 1 — row 0, column 0, the very first box.' },
        { action: 'write', index: 1, value: '2', note: 'm[0][1] = 2 — row 0, column 1.' },
        { action: 'write', index: 2, value: '3', note: 'm[0][2] = 3 — row 0 is complete.' },
        { action: 'write', index: 3, value: '4', note: 'm[1][0] = 4 — row 1 continues straight after row 0 (row-major).' },
        { action: 'write', index: 4, value: '5', note: 'm[1][1] = 5 — second box of row 1.' },
        { action: 'write', index: 5, value: '6', note: 'm[1][2] = 6 — all 6 boxes filled, indexes 0..5.' },
        { action: 'highlight', index: 3, note: 'm[1][0] is really box number 3: address = base + 3 × cell size.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Sum the whole grid',
      caption: 'Press play — the outer loop picks a row, the inner loop walks every cell in it.',
      programs: [
        {
          file: 'grid.c',
          code: `#include <stdio.h>

int main(void) {
    int m[2][2] = { {1, 2}, {3, 4} };
    int total = 0;
    for (int r = 0; r < 2; r = r + 1) {
        for (int c = 0; c < 2; c = c + 1) {
            total = total + m[r][c];
        }
    }
    printf("Total: %d\\n", total);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'A 2×2 grid is reserved and filled: two rows of two boxes.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }] },
            { line: 5, explain: 'total starts at 0.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '0' }] },
            { line: 6, explain: 'Outer loop: r = 0, check 0 < 2 — row 0 it is.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '0' }, { name: 'r', value: '0' }] },
            { line: 7, explain: 'Inner loop: c = 0, check 0 < 2 — first cell of row 0.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '0' }, { name: 'r', value: '0' }, { name: 'c', value: '0' }] },
            { line: 8, explain: 'total = 0 + m[0][0] = 1.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '1' }, { name: 'r', value: '0' }, { name: 'c', value: '0' }] },
            { line: 7, explain: 'c steps to 1; 1 < 2 — second cell of row 0.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '1' }, { name: 'r', value: '0' }, { name: 'c', value: '1' }] },
            { line: 8, explain: 'total = 1 + m[0][1] = 3.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '3' }, { name: 'r', value: '0' }, { name: 'c', value: '1' }] },
            { line: 7, explain: 'c steps to 2; 2 < 2 is false — row 0 finished.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '3' }, { name: 'r', value: '0' }, { name: 'c', value: '2' }] },
            { line: 6, explain: 'Outer loop: r steps to 1; 1 < 2 — row 1 next.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '3' }, { name: 'r', value: '1' }] },
            { line: 7, explain: 'Inner loop restarts: c = 0 — first cell of row 1.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '3' }, { name: 'r', value: '1' }, { name: 'c', value: '0' }] },
            { line: 8, explain: 'total = 3 + m[1][0] = 6.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '6' }, { name: 'r', value: '1' }, { name: 'c', value: '0' }] },
            { line: 7, explain: 'c steps to 1 — second cell of row 1.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '6' }, { name: 'r', value: '1' }, { name: 'c', value: '1' }] },
            { line: 8, explain: 'total = 6 + m[1][1] = 10.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '10' }, { name: 'r', value: '1' }, { name: 'c', value: '1' }] },
            { line: 7, explain: 'c steps to 2; false — row 1 finished too.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '10' }, { name: 'r', value: '1' }, { name: 'c', value: '2' }] },
            { line: 6, explain: 'r steps to 2; 2 < 2 is false — the whole grid is summed.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '10' }, { name: 'r', value: '2' }] },
            { line: 11, explain: 'printf prints the grand total.', scope: 'main', vars: [{ name: 'm', value: '{ {1, 2}, {3, 4} }' }, { name: 'total', value: '10' }, { name: 'r', value: '2' }], out: 'Total: 10' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Row first, column second — which cells are these?',
      file: 'cells.c',
      hint: 'The first bracket picks the row, the second the column — both start at 0, so m[1][0] is row 1, column 0.',
      code: `#include <stdio.h>

int main(void) {
    int m[2][2] = { {5, 6}, {7, 8} };
    printf("%d\\n", m[1][0]);
    printf("%d\\n", m[0][1] + m[1][1]);
    return 0;
}`,
      output: ['7', '14'],
    },
    {
      kind: 'match',
      title: 'Match the grid ideas',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'int m[2][3]', right: 'A grid with 2 rows and 3 columns — 6 boxes' },
        { left: 'm[1][2]', right: 'Row 1, column 2 — third box of the second row' },
        { left: 'row-major', right: 'Rows stored one after another in one line of memory' },
        { left: 'nested loops', right: 'The standard way to visit every cell of a grid' },
        { left: 'm[r][c]', right: 'The cell at row r, column c — both indexes count from 0' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'int m[2][3] is 2 rows × 3 columns — six boxes, one name.',
        'm[r][c]: row first, column second, both starting at 0.',
        'Memory is one straight line — rows are simply laid end to end.',
        'Nested loops visit every cell: outer for rows, inner for columns.',
        'The last cell of int m[2][3] is m[1][2] — never m[2][3].',
      ],
    },
  ],
};
