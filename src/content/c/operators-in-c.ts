import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'operators-in-c',
  title: 'Operators',
  description: 'Meet the symbols that do the work: do math, compare values and combine true and false — one operator at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'Operators: the verbs of C',
      lead: 'Operators are tiny symbols with big jobs — arithmetic, comparison and logic, all squeezed between your values.',
      points: [
        { heading: 'Arithmetic', text: '+ - * / % do the math. Two hide traps: / drops the fraction between ints, % gives the remainder.' },
        { heading: 'Relational', text: '== != < > <= >= compare two values and produce 1 (true) or 0 (false).' },
        { heading: 'Logical', text: '&& is AND, || is OR, ! flips. They chain simple tests into bigger decisions.' },
        { heading: 'Assignment', text: '= stores a value. Its shortcuts += -= *= /= %= update a variable in one step.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Order of operations',
      caption: 'One expression, four passes — click each stage to see how C untangles 2 + 3 * 5.',
      stages: [
        { id: 'paren', label: 'Parentheses', detail: 'Anything in brackets goes first, inside-out. (2 + 3) * 5 forces the addition to happen before the multiply.' },
        { id: 'muldiv', label: '* / %', detail: 'Next come multiplication, division and remainder, scanned left to right: 3 * 5 becomes 15.' },
        { id: 'addsub', label: '+ -', detail: 'Then addition and subtraction, also left to right: 2 + 15 becomes 17.' },
        { id: 'assign', label: '= assign', detail: 'Finally the finished value is stored into the variable on the left of the equals sign.' },
      ],
      finalLabel: 'total = 17',
    },
    {
      kind: 'stepper',
      title: 'Watch the operators run',
      caption: 'Two programs, two tabs — arithmetic and comparisons first, then the compound assignment shortcuts.',
      programs: [
        {
          file: 'arith.c',
          code: `#include <stdio.h>

int main(void) {
    int a = 17;
    int b = 5;
    printf("%d\\n", a / b);
    printf("%d\\n", a % b);
    printf("%d\\n", a > b);
    printf("%d\\n", a == b);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'a gets a box on the stack filled with 17.', scope: 'main', vars: [{ name: 'a', value: '17' }] },
            { line: 5, explain: 'b gets its own box filled with 5.', scope: 'main', vars: [{ name: 'a', value: '17' }, { name: 'b', value: '5' }] },
            { line: 6, explain: '17 / 5 is 3 — int division silently drops the fraction.', scope: 'main', vars: [{ name: 'a', value: '17' }, { name: 'b', value: '5' }], out: '3' },
            { line: 7, explain: '17 % 5 is 2 — the remainder after 5 fits in 17 three times.', scope: 'main', out: '2' },
            { line: 8, explain: '17 > 5 is true — comparisons produce the int 1.', scope: 'main', out: '1' },
            { line: 9, explain: '17 == 5 is false — comparisons produce the int 0.', scope: 'main', out: '0' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'coins.c',
          code: `#include <stdio.h>

int main(void) {
    int coins = 10;
    coins += 5;
    coins -= 3;
    coins *= 2;
    coins /= 4;
    printf("Coins: %d\\n", coins);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'coins starts with 10.', scope: 'main', vars: [{ name: 'coins', value: '10' }] },
            { line: 5, explain: 'coins += 5 means coins = coins + 5 — now 15.', scope: 'main', vars: [{ name: 'coins', value: '15' }] },
            { line: 6, explain: 'coins -= 3 — now 12.', scope: 'main', vars: [{ name: 'coins', value: '12' }] },
            { line: 7, explain: 'coins *= 2 — now 24.', scope: 'main', vars: [{ name: 'coins', value: '24' }] },
            { line: 8, explain: 'coins /= 4 — int division, now 6.', scope: 'main', vars: [{ name: 'coins', value: '6' }] },
            { line: 9, explain: 'One variable, four compound updates.', scope: 'main', vars: [{ name: 'coins', value: '6' }], out: 'Coins: 6' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'One test, two roads',
      caption: 'The % operator shines inside conditions: n % 2 == 0 is true exactly for even numbers.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 50, shape: 'round' },
        { id: 'check', label: 'n % 2 == 0 ?', x: 450, y: 150, shape: 'diamond' },
        { id: 'even', label: 'print Even', x: 160, y: 290, shape: 'rect' },
        { id: 'odd', label: 'print Odd', x: 740, y: 290, shape: 'rect' },
        { id: 'end', label: 'Done', x: 450, y: 410, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'even', label: 'yes' },
        { from: 'check', to: 'odd', label: 'no' },
        { from: 'even', to: 'end' },
        { from: 'odd', to: 'end' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the operators',
      caption: 'Click a symbol, then click what it does to lock the pair.',
      pairs: [
        { left: '%', right: 'Remainder after division — 17 % 5 is 2' },
        { left: '/', right: 'Integer division: 17 / 5 is 3, fraction dropped' },
        { left: '==', right: 'Compare for equality — two equals signs!' },
        { left: '&&', right: 'Logical AND — true only when both sides are true' },
        { left: '!', right: 'Logical NOT — flips true into false' },
        { left: '+=', right: 'Shorthand: x += 5 means x = x + 5' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Trace each printf by hand — then type your guess and check.',
      file: 'pizzas.c',
      hint: 'int division drops the fraction (7 / 2 is 3), % keeps the remainder, and a true comparison prints 1.',
      code: `#include <stdio.h>

int main(void) {
    int pizzas = 7;
    int kids = 2;
    printf("Each kid: %d\\n", pizzas / kids);
    printf("Left over: %d\\n", pizzas % kids);
    printf("More pizzas: %d\\n", pizzas > kids);
    return 0;
}`,
      output: ['Each kid: 3', 'Left over: 1', 'More pizzas: 1'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Arithmetic: + - * / % — int / int drops the fraction; % is the remainder.',
        'Comparisons produce 1 (true) or 0 (false); any non-zero value counts as true.',
        '&& means both, || means either, ! flips.',
        '= assigns; == compares. Mixing them up is the classic beginner bug.',
        'Compound shortcuts: coins += 5 is coins = coins + 5.',
      ],
    },
  ],
};
