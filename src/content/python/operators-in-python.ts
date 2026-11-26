import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'operators-in-python',
  title: 'Operators',
  description:
    'Arithmetic, comparison and logic — watch operators combine values and learn which one computes first.',
  sections: [
    {
      kind: 'intro',
      title: 'Doing things with values',
      lead: 'Operators are the verbs of Python — they add, compare and combine the values your program holds.',
      points: [
        {
          heading: 'Arithmetic',
          text: '+ - * / do the math you know; / always returns a float, even 10 / 2.',
        },
        {
          heading: 'Comparisons',
          text: '> < == != compare two values and answer with True or False.',
        },
        {
          heading: 'Logic',
          text: 'and, or and not combine booleans into smarter questions.',
        },
        {
          heading: 'Precedence',
          text: '* binds tighter than +; parentheses ( ) let you decide the order yourself.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How an expression is evaluated',
      caption: 'Press Run and follow 5 + 3 * 2 from raw tokens to a single value.',
      stages: [
        {
          id: 'tokens',
          label: 'Tokens',
          sub: '5 + 3 * 2',
          detail: 'Python first splits the expression into pieces: the numbers 5, 3 and 2 plus the operators + and *.',
        },
        {
          id: 'precedence',
          label: 'Precedence',
          sub: '* before +',
          detail: 'Multiplication binds tighter than addition, so * is grouped first — exactly like in math class.',
        },
        {
          id: 'multiply',
          label: 'Multiply',
          sub: '3 * 2 = 6',
          detail: 'The * operator runs and turns 3 * 2 into 6. The whole expression is now simply 5 + 6.',
        },
        {
          id: 'add',
          label: 'Add',
          sub: '5 + 6 = 11',
          detail: 'Finally + runs: 5 + 6 becomes 11 — the single value the expression evaluates to.',
        },
      ],
      finalLabel: '11',
    },
    {
      kind: 'stepper',
      title: 'Operators at work',
      caption: 'One program, every operator family — watch each print produce its answer.',
      programs: [
        {
          file: 'operators.py',
          code: `a = 7
b = 2

print(a + b)
print(a * b)
print(a / b)
print(a > b)
print(a == b)

has_ticket = True
is_vip = False
print(has_ticket and not is_vip)`,
          steps: [
            { line: 1, explain: 'a points to 7.', scope: 'main', vars: [{ name: 'a', value: '7' }] },
            { line: 2, explain: 'b points to 2.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }] },
            { line: 4, explain: '+ adds: 7 + 2 is 9.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }], out: '9' },
            { line: 5, explain: '* multiplies: 7 * 2 is 14.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }], out: '14' },
            { line: 6, explain: '/ always divides as a float — even with whole numbers, the answer is 3.5.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }], out: '3.5' },
            { line: 7, explain: 'The comparison 7 > 2 is correct, so Python answers True.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }], out: 'True' },
            { line: 8, explain: '== checks equality: 7 equals 2? No — False.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }], out: 'False' },
            { line: 10, explain: 'has_ticket stores the bool True.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }, { name: 'has_ticket', value: 'True' }] },
            { line: 11, explain: 'is_vip stores the bool False.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }, { name: 'has_ticket', value: 'True' }, { name: 'is_vip', value: 'False' }] },
            { line: 12, explain: 'not flips False into True, and True and True is True.', scope: 'main', vars: [{ name: 'a', value: '7' }, { name: 'b', value: '2' }, { name: 'has_ticket', value: 'True' }, { name: 'is_vip', value: 'False' }], out: 'True' },
            { line: 12, explain: 'The program ends — every operator family has spoken.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Parentheses change everything. Trace each line before you guess.',
      file: 'precedence.py',
      hint: 'Multiplication runs before addition. and needs both sides True; or is happy with one.',
      code: `x = 4
y = 3

result = x + y * 2
print(result)
print((x + y) * 2)

print(x > 1 and y > 5)
print(x > 1 or y > 5)`,
      output: ['10', '14', 'False', 'True'],
    },
    {
      kind: 'match',
      title: 'Match the operator',
      caption: 'Click a symbol, then click what it really does.',
      pairs: [
        { left: '+', right: 'Adds numbers — and glues strings: "py" + "thon" is "python"' },
        { left: '*', right: 'Multiplies numbers — and repeats strings: "ab" * 2 is "abab"' },
        { left: '==', right: 'Compares two values; the answer is True or False' },
        { left: 'and', right: 'True only when both sides are True' },
        { left: 'not', right: 'Flips True into False and False into True' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        '/ always produces a float — even 10 / 2 prints 5.0.',
        'Comparisons and logic always answer with a bool: True or False.',
        '* runs before +; use parentheses to force your own order.',
        'and needs both sides True, or needs at least one, not flips the answer.',
        'Operators work on many types: + adds numbers but glues strings.',
      ],
    },
  ],
};
