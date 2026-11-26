import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'operators-in-ruby',
  title: 'Operators',
  description:
    'Add, compare, repeat and split values with operators — and watch precedence pick the order for you.',
  sections: [
    {
      kind: 'intro',
      title: 'The symbol toolbox',
      lead: 'Operators are the punctuation of math and logic — a handful of symbols that compute, compare and combine values.',
      points: [
        {
          heading: 'Math first',
          text: '+ - * / and % do arithmetic; ** raises to a power: 2 ** 3 is 8.',
        },
        {
          heading: 'Division gotcha',
          text: 'Two Integers divided stay Integer: 7 / 2 is 3, and % grabs the leftover 1.',
        },
        {
          heading: 'Comparisons',
          text: '==, !=, < and > return true or false — perfect for feeding an if.',
        },
        {
          heading: 'Logic glue',
          text: '&& means both, || means either, and ! flips the answer.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Precedence in motion',
      caption: 'Watch 2 + 3 * 4 get evaluated — multiplication jumps the queue before addition ever runs.',
      stages: [
        {
          id: 'read',
          label: 'Read expression',
          sub: '2 + 3 * 4',
          detail: 'Ruby scans the whole expression first — it does not simply work left to right.',
        },
        {
          id: 'prec',
          label: '* before +',
          sub: 'precedence check',
          detail: 'Every operator has a priority. Multiplication and division bind tighter than addition and subtraction.',
        },
        {
          id: 'mul',
          label: '3 * 4 → 12',
          sub: 'high precedence first',
          detail: 'The multiplication runs first and its result, 12, takes the place of 3 * 4 in the expression.',
        },
        {
          id: 'add',
          label: '2 + 12 → 14',
          sub: 'what remains',
          detail: 'Now the addition has both operands ready: 2 + 12 becomes 14.',
        },
        {
          id: 'ans',
          label: 'Answer: 14',
          sub: 'one value left',
          detail: 'When only one value remains, that value is the result of the whole expression.',
        },
      ],
      finalLabel: '14',
    },
    {
      kind: 'stepper',
      title: 'Operators at work',
      caption: 'Arithmetic first, then comparisons — every line prints one true answer.',
      programs: [
        {
          file: 'math.rb',
          code: `a = 10
b = 3

puts a + b
puts a / b
puts a % b

puts a > b
puts a == b
puts a != b`,
          steps: [
            { line: 1, explain: 'a gets 10.', scope: 'main', vars: [{ name: 'a', value: '10' }] },
            { line: 2, explain: 'b gets 3.', scope: 'main', vars: [{ name: 'a', value: '10' }, { name: 'b', value: '3' }] },
            { line: 4, explain: 'Addition: 10 + 3 is 13.', scope: 'main', vars: [{ name: 'a', value: '10' }, { name: 'b', value: '3' }], out: '13' },
            { line: 5, explain: 'Integer division: 10 / 3 is 3 — the fraction is chopped off, not rounded.', scope: 'main', vars: [{ name: 'a', value: '10' }, { name: 'b', value: '3' }], out: '3' },
            { line: 6, explain: 'The modulo operator % keeps the remainder: 10 % 3 is 1.', scope: 'main', vars: [{ name: 'a', value: '10' }, { name: 'b', value: '3' }], out: '1' },
            { line: 8, explain: 'Comparison: 10 > 3 is true.', scope: 'main', vars: [{ name: 'a', value: '10' }, { name: 'b', value: '3' }], out: 'true' },
            { line: 9, explain: 'Equality: 10 == 3 is false — two equals signs compare, one assigns.', scope: 'main', vars: [{ name: 'a', value: '10' }, { name: 'b', value: '3' }], out: 'false' },
            { line: 10, explain: 'Inequality: 10 != 3 is true.', scope: 'main', vars: [{ name: 'a', value: '10' }, { name: 'b', value: '3' }], out: 'true' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the operators',
      caption: 'Click an operator, then click what it does to lock the pair.',
      pairs: [
        { left: '+', right: 'Adds numbers — or glues two strings together' },
        { left: '/', right: 'Divides; two Integers give an Integer: 7 / 2 is 3' },
        { left: '%', right: 'Remainder after division: 7 % 2 is 1' },
        { left: '**', right: 'Power: 2 ** 3 is 8' },
        { left: '==', right: 'true when two values are equal' },
        { left: '&& / ||', right: 'and / or — for combining conditions' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Integer division and one sneaky Float — trace each line before you guess.',
      file: 'divide.rb',
      hint: 'Two Integers divided give an Integer — the part after the decimal point vanishes. One Float anywhere makes the result a Float, and parentheses win over every operator.',
      code: `x = 7
y = 2

puts x / y
puts x % y
puts x / 2.0
puts (x + y) * 2`,
      output: ['3', '1', '3.5', '18'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        '7 / 2 is 3 with Integers — use 7 / 2.0 for the decimal answer.',
        '% is the remainder operator: 7 % 2 is 1.',
        '* and / bind tighter than + and - — use parentheses to be sure.',
        'Comparisons return true or false, ready for an if.',
        '&& means both, || means either, ! flips the answer.',
      ],
    },
  ],
};
