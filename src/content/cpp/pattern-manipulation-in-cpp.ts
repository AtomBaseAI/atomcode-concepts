import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'pattern-manipulation-in-cpp',
  title: 'Pattern Manipulation',
  description:
    'Nested loops are printing presses: build squares, triangles and number pyramids one row and column at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'Print with a printing press',
      lead: 'Every pattern is rows of pieces. One loop prints the rows, a nested loop prints the pieces in each row.',
      points: [
        { heading: 'Outer loop = rows', text: 'One pass of the outer loop produces one full line of the pattern.' },
        { heading: 'Inner loop = columns', text: 'It prints the stars or numbers within the current row, then stops.' },
        { heading: 'End each row', text: 'One "\\n" after the inner loop finishes starts the next line.' },
        { heading: 'The pattern trick', text: 'Make the inner bound depend on the row: j <= i prints i stars in row i.' },
        { heading: 'Spaces count too', text: 'Pyramids print leading spaces — another inner loop places them.' },
      ],
    },
    {
      kind: 'flow',
      title: 'How the press runs',
      caption: 'Two loops, two decisions: still rows to print? still columns in this row? Then print, newline, repeat.',
      nodes: [
        { id: 'outer', label: 'for i = 1..3', shape: 'round', x: 450, y: 55 },
        { id: 'd1', label: 'i <= 3?', shape: 'diamond', x: 450, y: 180 },
        { id: 'd2', label: 'j <= i?', shape: 'diamond', x: 450, y: 310 },
        { id: 'star', label: 'print "*"', shape: 'rect', x: 170, y: 440 },
        { id: 'nl', label: 'print new line', shape: 'rect', x: 730, y: 440 },
        { id: 'done', label: 'pattern done', shape: 'rect', x: 730, y: 180 },
      ],
      edges: [
        { from: 'outer', to: 'd1' },
        { from: 'd1', to: 'd2', label: 'yes' },
        { from: 'd1', to: 'done', label: 'no' },
        { from: 'd2', to: 'star', label: 'yes' },
        { from: 'star', to: 'd2', label: 'next column' },
        { from: 'd2', to: 'nl', label: 'no' },
        { from: 'nl', to: 'outer', label: 'next row' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Print a right triangle',
      caption: 'Press play — row 1 prints 1 star, row 2 prints 2, row 3 prints 3, because the inner bound is j <= i.',
      programs: [
        {
          file: 'triangle.cpp',
          code: `#include <iostream>

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= i; j++) std::cout << "*";
        std::cout << "\\n";
    }
    return 0;
}`,
          steps: [
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'Outer loop: i = 1. Test: 1 <= 3 is true — row 1 begins.', scope: 'main', vars: [{ name: 'i', value: '1' }] },
            { line: 5, explain: 'Inner loop: j = 1; 1 <= i is true — print the first star of row 1.', scope: 'main', vars: [{ name: 'i', value: '1' }, { name: 'j', value: '1' }] },
            { line: 6, explain: 'j reached 2, which fails j <= i — the newline ends row 1: one star on the line.', scope: 'main', vars: [{ name: 'i', value: '1' }], out: '*' },
            { line: 4, explain: 'i becomes 2; 2 <= 3 is true — row 2 begins.', scope: 'main', vars: [{ name: 'i', value: '2' }] },
            { line: 5, explain: 'j = 1; 1 <= 2 is true — first star of row 2.', scope: 'main', vars: [{ name: 'i', value: '2' }, { name: 'j', value: '1' }] },
            { line: 5, explain: 'j = 2; 2 <= 2 is true — second star.', scope: 'main', vars: [{ name: 'i', value: '2' }, { name: 'j', value: '2' }] },
            { line: 6, explain: 'j reached 3, which fails j <= 2 — the newline ends row 2: two stars on the line.', scope: 'main', vars: [{ name: 'i', value: '2' }], out: '**' },
            { line: 4, explain: 'i becomes 3; 3 <= 3 is true — row 3 begins.', scope: 'main', vars: [{ name: 'i', value: '3' }] },
            { line: 5, explain: 'j = 1; 1 <= 3 is true — first star of row 3.', scope: 'main', vars: [{ name: 'i', value: '3' }, { name: 'j', value: '1' }] },
            { line: 5, explain: 'j = 2; 2 <= 3 is true — second star.', scope: 'main', vars: [{ name: 'i', value: '3' }, { name: 'j', value: '2' }] },
            { line: 5, explain: 'j = 3; 3 <= 3 is true — third star.', scope: 'main', vars: [{ name: 'i', value: '3' }, { name: 'j', value: '3' }] },
            { line: 6, explain: 'j reached 4, which fails j <= 3 — the newline ends row 3: three stars on the line.', scope: 'main', vars: [{ name: 'i', value: '3' }], out: '***' },
            { line: 4, explain: 'i becomes 4; 4 <= 3 is false — both loops are done.', scope: 'main', vars: [{ name: 'i', value: '4' }] },
            { line: 8, explain: 'return 0 — the triangle is complete.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the pattern recipe',
      caption: 'Click a pattern, then click the loop recipe that prints it.',
      pairs: [
        { left: 'square 3x3', right: 'Outer 3 rows; inner prints 3 stars every row' },
        { left: 'right triangle', right: 'Row i prints i stars — inner bound is j <= i' },
        { left: 'number pyramid', right: 'Inner loop prints j from 1 up to the row number' },
        { left: 'newline after row', right: 'Printed once per row, after the inner loop' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Same triangle shape — but the inner loop prints j, not a star.',
      file: 'numbers.cpp',
      hint: 'Row i lets j run from 1 up to i, printing j itself: row 2 prints 1 then 2.',
      code: `#include <iostream>

int main() {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= i; j++) {
            std::cout << j;
        }
        std::cout << "\\n";
    }
    return 0;
}`,
      output: ['1', '12', '123'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every pattern is rows x columns: outer loop for lines, inner loop for the pieces.',
        'The "\\n" after the inner loop is what starts the next row.',
        'Inner bound j <= i turns a square into a triangle.',
        'Print j instead of "*" and the triangle becomes a number pyramid.',
      ],
    },
  ],
};
