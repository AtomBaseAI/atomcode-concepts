import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: '2d-arrays-in-cpp',
  title: '2D Arrays',
  description:
    'Rows times columns: address a grid with [row][col], fill it with nested loops and see row-major memory in 3D.',
  sections: [
    {
      kind: 'intro',
      title: 'A grid of cells',
      lead: 'A 2D array is a grid: one index picks the row, the other picks the column — boards, matrices and tables.',
      points: [
        { heading: 'A grid of cells', text: 'int grid[2][3] reserves 2 rows x 3 columns — six ints in one block.' },
        { heading: 'Two indexes', text: 'grid[row][col] — both count from 0, so grid[1][2] is row 1, column 2.' },
        { heading: 'Nested loops', text: 'The outer loop walks the rows; the inner loop walks the columns of each row.' },
        { heading: 'Row-major memory', text: 'The grid flattens in memory: row 0 stored first, then row 1 — one continuous line.' },
        { heading: 'Where you will use it', text: 'Game boards, matrices, spreadsheets, images — all of them are grids.' },
      ],
    },
    {
      kind: 'memory3d',
      title: 'A 2D array in memory',
      caption: 'Six cells, one block — the grid flattens into row-major order. Drag to orbit, then play the script.',
      preset: 'array',
      labels: ['—', '—', '—', '—', '—', '—'],
      script: [
        { action: 'write', index: 0, value: '1', note: 'grid[0][0] = 1 — row 0 starts; memory keeps the cells side by side.' },
        { action: 'write', index: 1, value: '2', note: 'grid[0][1] = 2 — the next cell along row 0.' },
        { action: 'write', index: 2, value: '3', note: 'grid[0][2] = 3 — row 0 is complete.' },
        { action: 'write', index: 3, value: '4', note: 'grid[1][0] = 4 — row 1 continues right after row 0: row-major order.' },
        { action: 'write', index: 4, value: '5', note: 'grid[1][1] = 5 — second cell of row 1.' },
        { action: 'write', index: 5, value: '6', note: 'grid[1][2] = 6 — all six cells filled, in one strip.' },
        { action: 'highlight', index: 4, note: 'grid[1][1] — two indexes, one cell: [row][col].' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Nested loops walk the grid',
      caption: 'Press play — the outer loop picks a row, the inner loop crosses it, cell by cell.',
      programs: [
        {
          file: 'grid.cpp',
          code: `#include <iostream>

int main() {
    int grid[2][2] = { {1, 2}, {3, 4} };
    int sum = 0;
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 2; c++) {
            sum = sum + grid[r][c];
        }
    }
    std::cout << "Sum: " << sum << "\\n";
    return 0;
}`,
          steps: [
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'grid is created with {1, 2} in row 0 and {3, 4} in row 1.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }] },
            { line: 5, explain: 'sum starts at 0 — the running total.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '0' }] },
            { line: 6, explain: 'Outer loop: r = 0. Test: 0 < 2 is true — work on row 0.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '0' }, { name: 'r', value: '0' }] },
            { line: 7, explain: 'Inner loop: c = 0. Test: 0 < 2 is true — column 0.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '0' }, { name: 'r', value: '0' }, { name: 'c', value: '0' }] },
            { line: 8, explain: 'sum = 0 + grid[0][0] = 0 + 1 = 1.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '1' }, { name: 'r', value: '0' }, { name: 'c', value: '0' }] },
            { line: 7, explain: 'c becomes 1; 1 < 2 is true — column 1.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '1' }, { name: 'r', value: '0' }, { name: 'c', value: '1' }] },
            { line: 8, explain: 'sum = 1 + grid[0][1] = 1 + 2 = 3. Row 0 done.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '3' }, { name: 'r', value: '0' }, { name: 'c', value: '1' }] },
            { line: 6, explain: 'r becomes 1; 1 < 2 is true — row 1 begins.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '3' }, { name: 'r', value: '1' }] },
            { line: 7, explain: 'c restarts at 0 for the new row.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '3' }, { name: 'r', value: '1' }, { name: 'c', value: '0' }] },
            { line: 8, explain: 'sum = 3 + grid[1][0] = 3 + 3 = 6.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '6' }, { name: 'r', value: '1' }, { name: 'c', value: '0' }] },
            { line: 7, explain: 'c becomes 1 — column 1 of row 1.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '6' }, { name: 'r', value: '1' }, { name: 'c', value: '1' }] },
            { line: 8, explain: 'sum = 6 + grid[1][1] = 6 + 4 = 10.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '10' }, { name: 'r', value: '1' }, { name: 'c', value: '1' }] },
            { line: 6, explain: 'r becomes 2; 2 < 2 is false — both loops are done.', scope: 'main', vars: [{ name: 'grid', value: '[1, 2, 3, 4]' }, { name: 'sum', value: '10' }, { name: 'r', value: '2' }] },
            { line: 11, explain: 'cout prints the grand total.', scope: 'main', out: 'Sum: 10' },
            { line: 12, explain: 'return 0 — four cells, one total.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the grid vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'grid[2][3]', right: '2 rows and 3 columns — 6 elements total' },
        { left: 'grid[1][0]', right: 'Row 1, column 0 — both indexes start at 0' },
        { left: 'nested loops', right: 'Outer loop walks rows, inner loop walks columns' },
        { left: 'row-major', right: 'Memory stores the grid row after row, end to end' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Three lookups into one table — mind which index is the row.',
      file: 'table.cpp',
      hint: 'First index picks the row, second the column — t[1][0] is row 1, column 0, which holds 7.',
      code: `#include <iostream>

int main() {
    int t[2][3] = { {4, 5, 6}, {7, 8, 9} };
    std::cout << t[0][2] << "\\n";
    std::cout << t[1][0] << "\\n";
    std::cout << t[1][1] + t[0][1] << "\\n";
    return 0;
}`,
      output: ['6', '7', '13'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'int grid[2][3] means 2 rows, 3 columns, 6 cells in one memory block.',
        'grid[r][c]: row first, column second — both indexes start at 0.',
        'Nested loops fill or read a grid: outer = rows, inner = columns.',
        'Memory stores a 2D array row after row — that is row-major order.',
      ],
    },
  ],
};
