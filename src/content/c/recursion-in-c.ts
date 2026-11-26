import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'recursion-in-c',
  title: 'Recursion and Inline Functions',
  description: 'Watch a function call itself: every frame stacks up, the base case fires, and the answers climb back down.',
  sections: [
    {
      kind: 'intro',
      title: 'A function that calls itself',
      lead: 'Recursion splits a problem into smaller copies of itself. Each call gets its own frame on the stack until the base case says stop.',
      points: [
        { heading: 'The Big Idea', text: 'A recursive function calls itself on a smaller input until a base case stops the chain.' },
        { heading: 'Base Case', text: 'The condition that ends the recursion — without it, the stack overflows and the program crashes.' },
        { heading: 'Recursive Case', text: 'The branch that does one small piece of work and hands the rest to another call.' },
        { heading: 'The Call Stack', text: 'Every call gets its own frame with its own n — frames stack up, then pop as answers return.' },
        { heading: 'inline (C99)', text: 'Small helpers can be marked inline — a hint asking the compiler to paste the body at each call for speed.' },
      ],
    },
    {
      kind: 'flow',
      title: 'The fork inside every call',
      caption: 'Each call asks the same question: is this the base case, or do I call myself again?',
      nodes: [
        { id: 'call', label: 'fact(n) runs', x: 450, y: 70, shape: 'rect' },
        { id: 'base', label: 'n == 1 ?', x: 450, y: 190, shape: 'diamond' },
        { id: 'ret', label: 'return 1', x: 150, y: 320, shape: 'rect' },
        { id: 'rec', label: 'n * fact(n - 1)', x: 450, y: 320, shape: 'rect' },
        { id: 'unwind', label: 'answers climb up', x: 750, y: 320, shape: 'round' },
      ],
      edges: [
        { from: 'call', to: 'base' },
        { from: 'base', to: 'ret', label: 'yes' },
        { from: 'base', to: 'rec', label: 'no' },
        { from: 'rec', to: 'call', label: 'recurse' },
        { from: 'ret', to: 'unwind' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Two traces of the stack',
      caption: 'Two programs, two tabs — watch factorial print as its frames unwind, then trace the two-way fork of fibonacci.',
      programs: [
        {
          file: 'fact.c',
          code: `#include <stdio.h>

int fact(int n);

int main(void) {
    fact(3);
    return 0;
}

int fact(int n) {
    if (n == 1) return 1;
    int down = fact(n - 1);
    printf("%d! is %d\\n", n, n * down);
    return n * down;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 6, explain: 'main calls fact(3) — control jumps into the function below.', scope: 'main', vars: [] },
            { line: 10, explain: 'A frame fact(3) opens: its parameter n gets 3.', scope: 'fact(3)', vars: [{ name: 'n', value: '3' }] },
            { line: 11, explain: 'n == 1 is false — not the base case yet.', scope: 'fact(3)', vars: [{ name: 'n', value: '3' }] },
            { line: 12, explain: 'fact(3) pauses waiting for fact(2) — a new frame opens with n = 2.', scope: 'fact(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 11, explain: 'n == 1 is false again — fact(2) also needs help.', scope: 'fact(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 12, explain: 'fact(2) pauses waiting for fact(1) — a third frame opens, n = 1.', scope: 'fact(1)', vars: [{ name: 'n', value: '1' }] },
            { line: 11, explain: 'n == 1 is TRUE — the base case fires and fact(1) returns 1.', scope: 'fact(1)', vars: [{ name: 'n', value: '1' }] },
            { line: 13, explain: 'fact(2) resumes with down = 1 and prints.', scope: 'fact(2)', vars: [{ name: 'n', value: '2' }, { name: 'down', value: '1' }], out: '2! is 2' },
            { line: 14, explain: 'fact(2) returns 2 × 1 = 2 to fact(3) — its frame is popped.', scope: 'fact(2)', vars: [{ name: 'n', value: '2' }, { name: 'down', value: '1' }] },
            { line: 13, explain: 'fact(3) resumes with down = 2 and prints.', scope: 'fact(3)', vars: [{ name: 'n', value: '3' }, { name: 'down', value: '2' }], out: '3! is 6' },
            { line: 14, explain: 'fact(3) returns 3 × 2 = 6 to main — done. (main would next run return 0.)', scope: 'fact(3)', vars: [{ name: 'n', value: '3' }, { name: 'down', value: '2' }] },
          ],
        },
        {
          file: 'fib.c',
          code: `#include <stdio.h>

int fib(int n);

int main(void) {
    fib(4);
    return 0;
}

int fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 6, explain: 'main calls fib(4) — the fork begins.', scope: 'main', vars: [] },
            { line: 10, explain: 'A frame fib(4) opens with n = 4.', scope: 'fib(4)', vars: [{ name: 'n', value: '4' }] },
            { line: 11, explain: '4 <= 2 is false — not the base case.', scope: 'fib(4)', vars: [{ name: 'n', value: '4' }] },
            { line: 12, explain: 'fib(4) calls fib(3) first — a new frame opens with n = 3.', scope: 'fib(3)', vars: [{ name: 'n', value: '3' }] },
            { line: 11, explain: '3 <= 2 is false — fib(3) forks too.', scope: 'fib(3)', vars: [{ name: 'n', value: '3' }] },
            { line: 12, explain: 'fib(3) calls fib(2) — frame opens with n = 2.', scope: 'fib(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 11, explain: '2 <= 2 is TRUE — base case, fib(2) returns 1.', scope: 'fib(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 12, explain: 'fib(3) has its first 1; now it calls fib(1) — a fresh frame, n = 1.', scope: 'fib(1)', vars: [{ name: 'n', value: '1' }] },
            { line: 11, explain: '1 <= 2 is true — base case, fib(1) returns 1.', scope: 'fib(1)', vars: [{ name: 'n', value: '1' }] },
            { line: 12, explain: 'fib(3) adds them: 1 + 1 = 2, and returns 2 to fib(4).', scope: 'fib(3)', vars: [{ name: 'n', value: '3' }] },
            { line: 12, explain: 'fib(4) has its first 2; now it calls fib(2) AGAIN — recursion repeats work!', scope: 'fib(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 11, explain: '2 <= 2 true — this fib(2) also returns 1.', scope: 'fib(2)', vars: [{ name: 'n', value: '2' }] },
            { line: 12, explain: 'fib(4) adds: 2 + 1 = 3 — the answer climbs back to main.', scope: 'fib(4)', vars: [{ name: 'n', value: '4' }] },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The call stack in 3D',
      caption: 'Every call pushes a frame; every return pops one. Drag to orbit while the script plays.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main', note: 'main() is running — its frame sits at the bottom of the stack.' },
        { action: 'push', value: 'fact(3)', note: 'main calls fact(3) — a new frame stacks on top.' },
        { action: 'push', value: 'fact(2)', note: 'fact(3) needs fact(2) — the stack grows again.' },
        { action: 'push', value: 'fact(1)', note: 'fact(2) needs fact(1) — three frames deep and nothing has returned yet.' },
        { action: 'pop', note: 'fact(1) hits the base case, returns 1 — its frame is popped.' },
        { action: 'pop', note: 'fact(2) finishes 2 × 1 = 2 and pops.' },
        { action: 'pop', note: 'fact(3) finishes 3 × 2 = 6 and pops — the answer lands back in main.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Fibonacci forks twice per call — what does fib(5) add up to?',
      file: 'fib5.c',
      hint: 'Base cases return 1 — build upward: fib(3) = 2, fib(4) = 3, fib(5) = 3 + 2 = 5.',
      code: `#include <stdio.h>

int fib(int n) {
    if (n <= 2) {
        return 1;
    }
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    printf("%d\\n", fib(5));
    return 0;
}`,
      output: ['5'],
    },
    {
      kind: 'match',
      title: 'Match the recursion words',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'base case', right: 'The condition that stops the self-calls' },
        { left: 'recursive case', right: 'The branch where the function calls itself' },
        { left: 'call stack', right: 'The pile of frames — one per unfinished call' },
        { left: 'stack overflow', right: 'What happens when the base case is never reached' },
        { left: 'inline', right: 'A C99 hint to paste a small function body at each call' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every recursive function needs a base case — or the stack never stops growing.',
        'Each call gets its own frame: its own n, its own locals.',
        'Calls stack up on the way down and resolve on the way back up.',
        'Fibonacci calls itself twice per level — the call tree grows fast.',
        'inline is a C99 hint asking the compiler to paste small function bodies at the call site.',
      ],
    },
  ],
};
