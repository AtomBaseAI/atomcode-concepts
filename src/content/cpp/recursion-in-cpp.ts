import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'recursion-in-cpp',
  title: 'Recursion',
  description:
    'A function that calls itself: watch factorial stack its frames, hit the base case and unwind the answer.',
  sections: [
    {
      kind: 'intro',
      title: 'Solve big by thinking small',
      lead: 'Recursion solves a problem by calling the same function on a smaller copy of it — until a trivial case returns.',
      points: [
        { heading: 'Base case', text: 'The input where the function stops recursing and just returns — the exit door.' },
        { heading: 'Recursive case', text: 'The function calls itself with a smaller input, trusting the smaller answer.' },
        { heading: 'The call stack', text: 'Every pending call parks a frame on the stack — factorial(3) stacks three frames.' },
        { heading: 'Unwinding', text: 'The base case returns first; answers combine as the frames pop.' },
        { heading: 'No base case?', text: 'Frames pile up forever — the crash is called a stack overflow.' },
      ],
    },
    {
      kind: 'flow',
      title: 'One recursive decision',
      caption: 'Every recursive call asks the same question: is this small enough to answer directly?',
      nodes: [
        { id: 'start', label: 'factorial(3)', shape: 'rect', x: 450, y: 60 },
        { id: 'd1', label: 'n <= 1?', shape: 'diamond', x: 450, y: 190 },
        { id: 'base', label: 'return 1', shape: 'rect', x: 170, y: 330 },
        { id: 'rec', label: 'call itself', sub: 'with n - 1', shape: 'rect', x: 450, y: 330 },
        { id: 'unw', label: 'answers unwind', shape: 'rect', x: 450, y: 460 },
      ],
      edges: [
        { from: 'start', to: 'd1' },
        { from: 'd1', to: 'base', label: 'yes' },
        { from: 'd1', to: 'rec', label: 'no' },
        { from: 'rec', to: 'd1', label: 'smaller n' },
        { from: 'base', to: 'unw', label: 'pop' },
        { from: 'rec', to: 'unw', label: 'pop' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Factorial, two ways',
      caption: 'Two tabs, same answer: the recursive version stacks frames, the loop version just multiplies.',
      programs: [
        {
          file: 'factorial.cpp',
          code: `#include <iostream>

int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main() {
    std::cout << factorial(3) << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 10, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 11, explain: 'factorial(3) is called — a frame is pushed with n = 3 inside it.', scope: 'factorial(3)', vars: [{ name: 'n', value: '3' }] },
            { line: 11, explain: 'n <= 1 is false, so factorial(3) calls factorial(2) — another frame stacks on top.', scope: 'factorial(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 11, explain: 'n <= 1 is false again — factorial(2) calls factorial(1). Third frame!', scope: 'factorial(1)', vars: [{ name: 'n', value: '1' }] },
            { line: 11, explain: 'Base case: n <= 1 is true — factorial(1) returns 1 without calling anything.', scope: 'factorial(1)', vars: [{ name: 'n', value: '1' }] },
            { line: 11, explain: 'Unwinding: factorial(2) resumes, computes 2 * 1 = 2 and returns it.', scope: 'factorial(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 11, explain: 'Unwinding: factorial(3) resumes, computes 3 * 2 = 6 and returns it.', scope: 'factorial(3)', vars: [{ name: 'n', value: '3' }] },
            { line: 11, explain: 'main receives 6 — cout prints it.', scope: 'main', out: '6' },
            { line: 12, explain: 'return 0 — three frames came and went; one answer came back.', scope: 'main' },
          ],
        },
        {
          file: 'factorial_loop.cpp',
          code: `#include <iostream>

int main() {
    int fact = 1;
    for (int i = 1; i <= 3; i++) {
        fact = fact * i;
    }
    std::cout << fact << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'fact starts at 1 — the running product.', scope: 'main', vars: [{ name: 'fact', value: '1' }] },
            { line: 5, explain: 'Loop init: i = 1. Test: 1 <= 3 is true.', scope: 'main', vars: [{ name: 'fact', value: '1' }, { name: 'i', value: '1' }] },
            { line: 6, explain: 'fact = 1 * 1 = 1.', scope: 'main', vars: [{ name: 'fact', value: '1' }, { name: 'i', value: '1' }] },
            { line: 5, explain: 'i becomes 2; 2 <= 3 is true.', scope: 'main', vars: [{ name: 'fact', value: '1' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'fact = 1 * 2 = 2.', scope: 'main', vars: [{ name: 'fact', value: '2' }, { name: 'i', value: '2' }] },
            { line: 5, explain: 'i becomes 3; 3 <= 3 is true — last pass.', scope: 'main', vars: [{ name: 'fact', value: '2' }, { name: 'i', value: '3' }] },
            { line: 6, explain: 'fact = 2 * 3 = 6.', scope: 'main', vars: [{ name: 'fact', value: '6' }, { name: 'i', value: '3' }] },
            { line: 5, explain: 'i becomes 4; 4 <= 3 is false — the loop ends.', scope: 'main', vars: [{ name: 'fact', value: '6' }, { name: 'i', value: '4' }] },
            { line: 8, explain: 'cout prints 6 — same answer, no frames stacked.', scope: 'main', out: '6' },
            { line: 9, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A recursive sum — how deep does it go, and what comes back?',
      file: 'sumup.cpp',
      hint: 'sum(4) = 4 + sum(3), sum(3) = 3 + sum(2)... down to sum(0) = 0. Add the pieces back up: 4 + 3 + 2 + 1 + 0.',
      code: `#include <iostream>

int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}

int main() {
    std::cout << sum(4) << "\\n";
    return 0;
}`,
      output: ['10'],
    },
    {
      kind: 'match',
      title: 'Match the recursion terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'base case', right: 'The condition that stops the self-calls' },
        { left: 'recursive case', right: 'The branch where the function calls itself' },
        { left: 'call stack', right: 'Frames pile up, one per pending call' },
        { left: 'stack overflow', right: 'What happens with no base case — too many frames' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Recursion = a function calling itself with a smaller input.',
        'Every recursion needs a base case — the stop that makes unwinding possible.',
        'Each call waits on the stack until the deeper call returns.',
        'Any loop can be rewritten as recursion and vice versa — pick the clearer one.',
      ],
    },
  ],
};
