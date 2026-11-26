import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: '2d-arrays-in-java',
  title: '2D Arrays',
  description:
    'From rows to grids: store values in table[row][column] cells and visit every one with a loop inside a loop.',
  sections: [
    {
      kind: 'intro',
      title: 'From row to grid',
      lead: 'A 2D array is a table: cells live at table[row][column], and nested loops walk them row by row.',
      points: [
        {
          heading: 'Grid of cells',
          text: 'A 2D array is rows and columns — you address a cell with grid[row][column].',
        },
        {
          heading: 'Two sizes',
          text: 'int[][] grid = new int[2][3] makes 2 rows, each with 3 zero-filled cells.',
        },
        {
          heading: 'Nested loops fill it',
          text: 'The outer loop walks rows, the inner loop walks the columns of each row.',
        },
        {
          heading: 'Two lengths',
          text: 'grid.length counts rows; grid[0].length counts the cells in row 0.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Sum a 2x2 grid',
      caption: 'Press play: the outer loop picks a row, the inner loop sweeps its columns, and total grows cell by cell.',
      programs: [
        {
          file: 'GridDemo.java',
          code: `public class GridDemo {
    public static void main(String[] args) {
        int[][] grid = { {3, 5}, {7, 9} };
        int total = 0;
        for (int r = 0; r < 2; r++) {
            for (int c = 0; c < 2; c++) {
                total = total + grid[r][c];
            }
        }
        System.out.println("Total: " + total);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the GridDemo class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'The initializer builds the grid: row 0 is {3, 5}, row 1 is {7, 9}.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }] },
            { line: 4, explain: 'total starts at 0 — it will collect every cell.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '0' }] },
            { line: 5, explain: 'Outer loop: r = 0, and 0 < 2 is true — row 0 first.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '0' }, { name: 'r', value: '0' }] },
            { line: 6, explain: 'Inner loop: c = 0 — start at column 0 of row 0.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '0' }, { name: 'r', value: '0' }, { name: 'c', value: '0' }] },
            { line: 7, explain: 'total = 0 + grid[0][0] = 3.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '3' }, { name: 'r', value: '0' }, { name: 'c', value: '0' }] },
            { line: 6, explain: 'c becomes 1; 1 < 2 is true — next column.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '3' }, { name: 'r', value: '0' }, { name: 'c', value: '1' }] },
            { line: 7, explain: 'total = 3 + grid[0][1] = 8 — row 0 is done.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '8' }, { name: 'r', value: '0' }, { name: 'c', value: '1' }] },
            { line: 5, explain: 'Back at the outer loop: r = 1, and 1 < 2 is true — row 1 next.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '8' }, { name: 'r', value: '1' }, { name: 'c', value: '2' }] },
            { line: 6, explain: 'Inner loop restarts: c = 0.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '8' }, { name: 'r', value: '1' }, { name: 'c', value: '0' }] },
            { line: 7, explain: 'total = 8 + grid[1][0] = 15.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '15' }, { name: 'r', value: '1' }, { name: 'c', value: '0' }] },
            { line: 6, explain: 'c becomes 1 again.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '15' }, { name: 'r', value: '1' }, { name: 'c', value: '1' }] },
            { line: 7, explain: 'total = 15 + grid[1][1] = 24 — every cell is counted.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '24' }, { name: 'r', value: '1' }, { name: 'c', value: '1' }] },
            { line: 5, explain: 'r becomes 2; 2 < 2 is false — both rows are done, the loops end.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'grid', value: '{{3, 5}, {7, 9}}' }, { name: 'total', value: '24' }, { name: 'r', value: '2' }, { name: 'c', value: '2' }] },
            { line: 10, explain: 'The grand total prints.', scope: 'main', out: 'Total: 24' },
            { line: 11, explain: 'main is done — the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'A grid row in memory',
      caption: 'Each row of a 2D array is its own array. Play the script to fill one flat row of grid cells.',
      preset: 'array',
      labels: ['r0 c0', 'r0 c1', 'r1 c0', 'r1 c1'],
      script: [
        { action: 'write', index: 0, value: '3', note: 'grid[0][0] = 3 — row 0, column 0.' },
        { action: 'write', index: 1, value: '5', note: 'grid[0][1] = 5 — row 0, column 1.' },
        { action: 'write', index: 2, value: '7', note: 'grid[1][0] = 7 — row 1 begins.' },
        { action: 'write', index: 3, value: '9', note: 'grid[1][1] = 9 — the grid is full.' },
        { action: 'highlight', index: 2, note: 'grid[1][0] still holds 7 — two indexes pick exactly one cell.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the grid words',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'int[][] grid', right: 'A variable that can point to a grid of ints' },
        { left: 'new int[2][3]', right: '2 rows, each with 3 columns' },
        { left: 'grid[1][0]', right: 'Row 1, column 0 — second row, first cell' },
        { left: 'grid.length', right: 'The number of rows' },
        { left: 'grid[0].length', right: 'The number of cells in row 0' },
        { left: 'nested loop', right: 'A loop inside a loop — rows outside, columns inside' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A nested loop visiting every cell of a tiny grid.',
      file: 'MiniGrid.java',
      hint: 'The nested loops visit every cell row by row, left to right. Each value is multiplied by 10 before printing.',
      code: `public class MiniGrid {
    public static void main(String[] args) {
        int[][] t = { {1, 2}, {3, 4} };
        for (int r = 0; r < 2; r++) {
            for (int c = 0; c < 2; c++) {
                System.out.println(t[r][c] * 10);
            }
        }
    }
}`,
      output: ['10', '20', '30', '40'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A 2D array is a grid: table[row][column], both indexes starting at 0.',
        'new int[2][3] makes 2 rows of 3 zero-filled cells.',
        'Nested loops are the natural fit: outer loop = rows, inner loop = columns.',
        'grid.length is the row count; grid[0].length is the column count.',
        'Writing grid[1][2] means row 1, column 2 — row index first, always.',
      ],
    },
  ],
};
