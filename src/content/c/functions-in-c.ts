import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'functions-in-c',
  title: 'Functions and Modular Programming',
  description: 'Package code into named, reusable blocks — parameters in, one value back out, and copies all the way down.',
  sections: [
    {
      kind: 'intro',
      title: 'Divide and conquer',
      lead: 'Functions turn one big program into small named pieces you can call again and again — inputs arrive as parameters, one value comes back.',
      points: [
        { heading: 'Functions', text: 'A named block you can call from anywhere. Write it once, reuse it forever.' },
        { heading: 'Parameters', text: 'The named inputs a function declares — the caller sends arguments that fill them.' },
        { heading: 'Return value', text: 'return sends one value back to the caller and ends the call immediately.' },
        { heading: 'Copies, not originals', text: "C passes arguments by value: a function works on copies, so the caller's variables never change." },
      ],
    },
    {
      kind: 'flow',
      title: 'Anatomy of a function call',
      caption: 'A call pushes a frame onto the stack; the return pops it back off.',
      nodes: [
        { id: 'start', label: 'main() starts', x: 140, y: 90, shape: 'round' },
        { id: 'call', label: 'total = add(3, 4)', x: 140, y: 230, shape: 'rect' },
        { id: 'push', label: 'Frame pushed', sub: 'stack grows', x: 450, y: 230, shape: 'rect' },
        { id: 'body', label: 'Body executes', sub: 'a + b', x: 450, y: 360, shape: 'rect' },
        { id: 'pop', label: 'Frame popped', sub: 'return to caller', x: 740, y: 360, shape: 'rect' },
        { id: 'back', label: 'main continues', x: 740, y: 230, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'call' },
        { from: 'call', to: 'push' },
        { from: 'push', to: 'body' },
        { from: 'body', to: 'pop', label: 'returns' },
        { from: 'pop', to: 'back' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Watch calls come and go',
      caption: 'Two programs, two tabs — watch a value return from add(), then see why bonus() cannot touch the original score.',
      programs: [
        {
          file: 'add.c',
          code: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    int total = add(3, 4);
    printf("Total: %d\\n", total);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 7, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 8, explain: 'add(3, 4) is called: the 3 is copied into parameter a, the 4 into b.', scope: 'add', vars: [{ name: 'a', value: '3' }, { name: 'b', value: '4' }] },
            { line: 8, explain: 'Inside the frame, the body computes a + b = 7.', scope: 'add', vars: [{ name: 'a', value: '3' }, { name: 'b', value: '4' }] },
            { line: 8, explain: 'return hands 7 back to main and the add frame disappears.', scope: 'add', vars: [{ name: 'a', value: '3' }, { name: 'b', value: '4' }] },
            { line: 8, explain: 'Back in main, the returned 7 lands in total.', scope: 'main', vars: [{ name: 'total', value: '7' }] },
            { line: 9, explain: 'printf prints the result.', scope: 'main', vars: [{ name: 'total', value: '7' }], out: 'Total: 7' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'bonus.c',
          code: `#include <stdio.h>

void bonus(int s) {
    s = s + 10;
    printf("Inside: %d\\n", s);
}

int main(void) {
    int score = 40;
    bonus(score);
    printf("Score: %d\\n", score);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 8, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 9, explain: 'score gets a box filled with 40 — the original.', scope: 'main', vars: [{ name: 'score', value: '40' }] },
            { line: 10, explain: 'bonus(score) is called: only the VALUE 40 is copied into the parameter s.', scope: 'bonus', vars: [{ name: 'score', value: '40' }, { name: 's', value: '40' }] },
            { line: 10, explain: 'Inside, s = s + 10 makes the copy 50 — the original score is untouched.', scope: 'bonus', vars: [{ name: 'score', value: '40' }, { name: 's', value: '50' }] },
            { line: 10, explain: 'bonus prints from inside and returns; s vanishes with its frame.', scope: 'bonus', vars: [{ name: 'score', value: '40' }, { name: 's', value: '50' }], out: 'Inside: 50' },
            { line: 10, explain: 'Back in main: score is still 40 — the copy changed, not the original.', scope: 'main', vars: [{ name: 'score', value: '40' }] },
            { line: 11, explain: 'printf proves the original survived.', scope: 'main', vars: [{ name: 'score', value: '40' }], out: 'Score: 40' },
            { line: 12, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two calls to the same function — what comes back each time?',
      file: 'triple.c',
      hint: 'Each call runs the body fresh: triple(4) is 12, and triple(1) + triple(2) is 3 + 6.',
      code: `#include <stdio.h>

int triple(int n) {
    return n * 3;
}

int main(void) {
    printf("%d\\n", triple(4));
    printf("%d\\n", triple(1) + triple(2));
    return 0;
}`,
      output: ['12', '9'],
    },
    {
      kind: 'match',
      title: 'Match the function words',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'parameter', right: 'The named input a function declares, like int a' },
        { left: 'argument', right: 'The real value you pass when calling, like add(3, 4)' },
        { left: 'return', right: 'Sends one value back and ends the call at once' },
        { left: 'void', right: 'Return type for functions that hand nothing back' },
        { left: 'prototype', right: 'A preview line telling the compiler the function exists' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Functions turn big problems into small, named, reusable pieces.',
        "Arguments are copied into parameters — the caller's originals never change.",
        'return sends one value back and ends the call immediately.',
        'void means no return value; a prototype lets main call a function defined below it.',
        'Each call pushes its own frame on the stack — popped the moment it returns.',
      ],
    },
  ],
};
