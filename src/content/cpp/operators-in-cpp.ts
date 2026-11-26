import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'operators-in-cpp',
  title: 'Operators',
  description:
    'Arithmetic, comparison and logic: see why 17 / 5 is 3 in C++, what % keeps, and how && decides a condition.',
  sections: [
    {
      kind: 'intro',
      title: 'The verb set of C++',
      lead: 'Operators are the verbs of the language: they add, compare, flip and combine the values you store.',
      points: [
        { heading: 'Arithmetic', text: '+, -, * and / do the math you expect; % keeps only the remainder — 17 % 5 is 2.' },
        { heading: 'Integer division', text: 'When both sides are ints, / throws the fraction away: 17 / 5 is 3, not 3.4.' },
        { heading: 'Compound shortcuts', text: 'a += 3 grows a in place, b-- shrinks b by one — same math, less typing.' },
        { heading: 'Comparisons', text: '==, !=, <, <=, > and >= ask a question and answer 1 (true) or 0 (false).' },
        { heading: 'Logic glue', text: '&& demands both sides true, || accepts one, ! flips a condition upside down.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Who runs first? Precedence',
      caption: 'One line can hold several operators — press Run to see the order C++ evaluates them in.',
      stages: [
        { id: 'expr', label: 'The expression', sub: '3 + 4 * 2', detail: 'The compiler reads 3 + 4 * 2 — two operators, one line. Which one goes first?' },
        { id: 'mul', label: '* / % first', sub: '4 * 2 = 8', detail: 'Multiplication-family operators bind tightest, so 4 * 2 is computed before anything else.' },
        { id: 'add', label: '+ - next', sub: '3 + 8', detail: 'Only then does addition run, combining the 3 with the freshly made 8.' },
        { id: 'tie', label: 'Left to right', sub: 'equal rank', detail: 'Operators of the same rank go left to right: 10 - 4 - 3 means (10 - 4) - 3, which is 3.' },
        { id: 'paren', label: '( ) override', sub: 'you decide', detail: 'Parentheses outrank everything — (3 + 4) * 2 forces the addition first and gives 14.' },
        { id: 'value', label: 'One value', sub: '11', detail: 'The whole expression collapses into a single value: 3 + 4 * 2 is 11.' },
      ],
      finalLabel: '3 + 4 * 2 = 11',
    },
    {
      kind: 'stepper',
      title: 'Watch the operators work',
      caption: 'Press play — five cout lines, five different operators, one tiny program.',
      programs: [
        {
          file: 'operators.cpp',
          code: `#include <iostream>

int main() {
    int a = 17;
    int b = 5;
    std::cout << a + b << "\\n";
    std::cout << a / b << "\\n";
    std::cout << a % b << "\\n";
    a += 3;
    std::cout << a << "\\n";
    std::cout << (a > b) << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream — cout lives there.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'a holds 17.', scope: 'main', vars: [{ name: 'a', value: '17' }] },
            { line: 5, explain: 'b holds 5.', scope: 'main', vars: [{ name: 'a', value: '17' }, { name: 'b', value: '5' }] },
            { line: 6, explain: '+ adds 17 + 5 = 22 and cout prints it.', scope: 'main', out: '22' },
            { line: 7, explain: 'Both sides are ints, so / truncates: 17 / 5 is 3 — the .4 is gone.', scope: 'main', out: '3' },
            { line: 8, explain: '% keeps the remainder: 17 % 5 is 2, because 5 fits three times with 2 left over.', scope: 'main', out: '2' },
            { line: 9, explain: 'a += 3 is shorthand for a = a + 3 — a jumps to 20.', scope: 'main', vars: [{ name: 'a', value: '20' }, { name: 'b', value: '5' }] },
            { line: 10, explain: 'cout prints the new a.', scope: 'main', out: '20' },
            { line: 11, explain: 'The comparison a > b is true, and true prints as 1.', scope: 'main', out: '1' },
            { line: 12, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the operator',
      caption: 'Click an operator, then click the description that fits it.',
      pairs: [
        { left: '%', right: 'Remainder after division — 7 % 2 is 1' },
        { left: '++', right: 'Add one to a variable — count++ is count = count + 1' },
        { left: '==', right: 'Compare two values — true only when they are equal (= assigns!)' },
        { left: '&&', right: 'Logical AND — true only when both sides are true' },
        { left: '/=', right: 'Divide and store back — x /= 2 is x = x / 2' },
      ],
    },
    {
      kind: 'flow',
      title: 'Operators build conditions',
      caption: 'An age check: age >= 13 && age <= 18. Each comparison produces 1 or 0, and && demands both.',
      nodes: [
        { id: 'start', label: 'age = 15', shape: 'round', x: 450, y: 55 },
        { id: 'd1', label: 'age >= 13?', shape: 'diamond', x: 450, y: 185 },
        { id: 'd2', label: 'age <= 18?', shape: 'diamond', x: 450, y: 315 },
        { id: 'yes', label: 'prints 1', sub: 'true && true', shape: 'rect', x: 170, y: 450 },
        { id: 'no', label: 'prints 0', sub: '&& fails', shape: 'rect', x: 730, y: 450 },
      ],
      edges: [
        { from: 'start', to: 'd1' },
        { from: 'd1', to: 'd2', label: 'yes' },
        { from: 'd1', to: 'no', label: 'no' },
        { from: 'd2', to: 'yes', label: 'yes' },
        { from: 'd2', to: 'no', label: 'no' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Division, remainder, increment and a comparison — four lines, four surprises.',
      file: 'warmup.cpp',
      hint: 'Both x and y are ints, so / truncates. Then x becomes 8 and y becomes 2 + 8.',
      code: `#include <iostream>

int main() {
    int x = 7;
    int y = 2;
    std::cout << x / y << "\\n";
    std::cout << x % y << "\\n";
    x++;
    y += x;
    std::cout << x << " " << y << "\\n";
    std::cout << (x == y) << "\\n";
    return 0;
}`,
      output: ['3', '1', '8 10', '0'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        '/ between two ints truncates: 17 / 5 is 3 — reach for % when you need the leftover 2.',
        '++ adds one, += adds any amount — both update the variable in place.',
        '== compares, = assigns. Mixing them up is the classic beginner bug.',
        'Precedence: * / % before + -, equal ranks left to right, parentheses always win.',
        'Comparisons and && / || / ! build the conditions every if and loop will run on.',
      ],
    },
  ],
};
