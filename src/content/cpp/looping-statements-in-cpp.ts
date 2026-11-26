import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'looping-statements-in-cpp',
  title: 'Looping Statements',
  description:
    'Stop copy-pasting work: for, while and do-while repeat for you — follow one animated iteration at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'Repeat without repeating yourself',
      lead: 'A loop runs the same block again and again — with a counter or a condition deciding when to stop.',
      points: [
        { heading: 'for', text: 'Know the count? for (int i = 1; i <= 4; i++) packs init, test and update in one line.' },
        { heading: 'while', text: 'Repeat while a condition holds — the test runs first, the body after.' },
        { heading: 'do-while', text: 'The body runs once before the first check — perfect for menus.' },
        { heading: 'The update', text: 'i++ moves the loop toward its end. Forget it and the loop never stops.' },
        { heading: 'Off by one', text: 'i < 4 runs 4 times; i <= 4 runs 5. One character, one extra pass.' },
      ],
    },
    {
      kind: 'flow',
      title: 'Which loop fits?',
      caption: 'Three loops, one job each: counted repeats, check-first repeats, and run-at-least-once repeats.',
      nodes: [
        { id: 'start', label: 'need a loop?', shape: 'round', x: 450, y: 55 },
        { id: 'd1', label: 'count known?', shape: 'diamond', x: 450, y: 180 },
        { id: 'forl', label: 'use for', shape: 'rect', x: 170, y: 320 },
        { id: 'd2', label: 'run at least once?', shape: 'diamond', x: 450, y: 320 },
        { id: 'whilel', label: 'use while', shape: 'rect', x: 170, y: 450 },
        { id: 'dowhile', label: 'use do-while', shape: 'rect', x: 730, y: 450 },
      ],
      edges: [
        { from: 'start', to: 'd1' },
        { from: 'd1', to: 'forl', label: 'yes' },
        { from: 'd1', to: 'd2', label: 'no' },
        { from: 'd2', to: 'dowhile', label: 'yes' },
        { from: 'd2', to: 'whilel', label: 'no' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Anatomy of one loop pass',
      caption: 'Press Run to see the four moments every for-loop pass goes through.',
      stages: [
        { id: 'init', label: 'init', sub: 'int i = 1', detail: 'The setup runs exactly once, before anything else — the counter gets its first value.' },
        { id: 'test', label: 'test', sub: 'i <= 4?', detail: 'Checked before every pass. True? The body may run. False? The loop is over.' },
        { id: 'body', label: 'body', sub: 'the work', detail: 'The statements inside { } execute — this is the actual work being repeated.' },
        { id: 'update', label: 'update', sub: 'i++', detail: 'Runs after each pass, moving the counter toward the exit.' },
        { id: 'again', label: 'repeat', sub: 'back to test', detail: 'Control returns to the test. The cycle ends the first time the test says false.' },
      ],
      finalLabel: 'loop ends',
    },
    {
      kind: 'stepper',
      title: 'Sum 1 to 4 with a for loop',
      caption: 'Press play — watch i climb from 1 to 4 while sum collects each value.',
      programs: [
        {
          file: 'sumup.cpp',
          code: `#include <iostream>

int main() {
    int sum = 0;
    for (int i = 1; i <= 4; i++) {
        sum = sum + i;
    }
    std::cout << "Sum: " << sum << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'sum starts at 0 — the running total.', scope: 'main', vars: [{ name: 'sum', value: '0' }] },
            { line: 5, explain: 'Loop init: i = 1. Test: 1 <= 4 is true — enter the body.', scope: 'main', vars: [{ name: 'sum', value: '0' }, { name: 'i', value: '1' }] },
            { line: 6, explain: 'Pass 1: sum = 0 + 1 = 1.', scope: 'main', vars: [{ name: 'sum', value: '1' }, { name: 'i', value: '1' }] },
            { line: 5, explain: 'Update: i becomes 2. Test: 2 <= 4 is true.', scope: 'main', vars: [{ name: 'sum', value: '1' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'Pass 2: sum = 1 + 2 = 3.', scope: 'main', vars: [{ name: 'sum', value: '3' }, { name: 'i', value: '2' }] },
            { line: 5, explain: 'Update: i becomes 3. Still <= 4.', scope: 'main', vars: [{ name: 'sum', value: '3' }, { name: 'i', value: '3' }] },
            { line: 6, explain: 'Pass 3: sum = 3 + 3 = 6.', scope: 'main', vars: [{ name: 'sum', value: '6' }, { name: 'i', value: '3' }] },
            { line: 5, explain: 'Update: i becomes 4. Test: 4 <= 4 is true — one last pass.', scope: 'main', vars: [{ name: 'sum', value: '6' }, { name: 'i', value: '4' }] },
            { line: 6, explain: 'Pass 4: sum = 6 + 4 = 10.', scope: 'main', vars: [{ name: 'sum', value: '10' }, { name: 'i', value: '4' }] },
            { line: 5, explain: 'Update: i becomes 5. Test: 5 <= 4 is false — the loop ends.', scope: 'main', vars: [{ name: 'sum', value: '10' }, { name: 'i', value: '5' }] },
            { line: 8, explain: 'cout prints the finished total.', scope: 'main', out: 'Sum: 10' },
            { line: 9, explain: 'return 0 — four passes, one answer.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A while loop counts down — where exactly does it stop?',
      file: 'countdown.cpp',
      hint: 'The body prints n and then decrements it. When n reaches 0 the condition fails — Go! prints after the loop.',
      code: `#include <iostream>

int main() {
    int n = 5;
    while (n > 0) {
        std::cout << n << "\\n";
        n--;
    }
    std::cout << "Go!\\n";
    return 0;
}`,
      output: ['5', '4', '3', '2', '1', 'Go!'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'for = counted repeats, while = check-first repeats, do-while = runs at least once.',
        'Every loop needs three parts: a start, a test that can fail, and an update.',
        'The counter changes every pass — that is what eventually ends the loop.',
        'i < n is the safe habit for n repetitions; i <= n goes one past the end.',
      ],
    },
  ],
};
