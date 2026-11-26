import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'functions-in-cpp',
  title: 'Functions and Modular Programming',
  description:
    'Package work into reusable blocks: parameters in, return values out — and one name wearing many overloads.',
  sections: [
    {
      kind: 'intro',
      title: 'Name a block of work',
      lead: 'A function is packaged work: give it a name, hand it inputs, get an answer back — reuse it forever.',
      points: [
        { heading: 'Why functions', text: 'Write a block once, call it everywhere — no copy-paste, one place to fix bugs.' },
        { heading: 'Parameters', text: 'The inputs a function receives: square(int n) gets n from the caller.' },
        { heading: 'Return value', text: 'return sends the result back to the caller and ends the call immediately.' },
        { heading: 'Overloading', text: 'Same name, different parameter lists — C++ picks the version by your arguments.' },
        { heading: 'Modular thinking', text: 'Small single-job functions are easier to read, test and fix than one giant main.' },
      ],
    },
    {
      kind: 'flow',
      title: 'The journey of one call',
      caption: 'Follow square(4): arguments travel in, a frame is pushed, the answer travels back, the frame pops.',
      nodes: [
        { id: 'm', label: 'main() runs', shape: 'round', x: 450, y: 55 },
        { id: 'c', label: 'call square(4)', shape: 'rect', x: 450, y: 175 },
        { id: 'f', label: 'frame: n = 4', shape: 'rect', x: 450, y: 295 },
        { id: 'r', label: 'return n * n', shape: 'rect', x: 450, y: 405 },
        { id: 'b', label: 'back with 16', shape: 'rect', x: 450, y: 480 },
      ],
      edges: [
        { from: 'm', to: 'c' },
        { from: 'c', to: 'f', label: 'call' },
        { from: 'f', to: 'r' },
        { from: 'r', to: 'b', label: 'returns' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Call it, return it, overload it',
      caption: 'Two tabs: a first function returning a square, then two overloads sharing the name area.',
      programs: [
        {
          file: 'square.cpp',
          code: `#include <iostream>

int square(int n) {
    return n * n;
}

int main() {
    int result = square(4);
    std::cout << result << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 7, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 8, explain: 'square(4) is called — a new frame is pushed and n = 4 inside it.', scope: 'square', vars: [{ name: 'n', value: '4' }] },
            { line: 8, explain: 'return n * n computes 4 * 4 = 16 and hands it back to main.', scope: 'square', vars: [{ name: 'n', value: '4' }] },
            { line: 8, explain: 'Back in main: the returned 16 is stored in result.', scope: 'main', vars: [{ name: 'result', value: '16' }] },
            { line: 9, explain: 'cout prints the value the function produced.', scope: 'main', out: '16' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'area.cpp',
          code: `#include <iostream>

int area(int side) {
    return side * side;
}
int area(int w, int h) {
    return w * h;
}

int main() {
    std::cout << area(5) << "\\n";
    std::cout << area(3, 4) << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 10, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 11, explain: 'area(5) — one int argument, so the one-parameter overload is picked.', scope: 'area(int)', vars: [{ name: 'side', value: '5' }] },
            { line: 11, explain: 'That version returns side * side = 25.', scope: 'area(int)', vars: [{ name: 'side', value: '5' }] },
            { line: 11, explain: 'main receives 25 and cout prints it.', scope: 'main', out: '25' },
            { line: 12, explain: 'area(3, 4) — two arguments this time, so the two-parameter overload runs.', scope: 'area(int, int)', vars: [{ name: 'w', value: '3' }, { name: 'h', value: '4' }] },
            { line: 12, explain: 'That version returns w * h = 12.', scope: 'area(int, int)', vars: [{ name: 'w', value: '3' }, { name: 'h', value: '4' }] },
            { line: 12, explain: 'main receives 12 and cout prints it.', scope: 'main', out: '12' },
            { line: 13, explain: 'return 0 — one name, two jobs, both done.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The call stack in 3D',
      caption: 'Each call pushes a frame on the stack; each return pops it. Drag to orbit, then play the script.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'main() starts — its frame is pushed onto the call stack.' },
        { action: 'push', value: 'area(5)', note: 'Calling area(5) pushes a new frame; the one-parameter overload runs in it.' },
        { action: 'pop', note: 'It returns 25 — the frame pops and 25 lands back in main().' },
        { action: 'push', value: 'area(3, 4)', note: 'Now area(3, 4) pushes a frame — the two-parameter overload this time.' },
        { action: 'pop', note: 'It returns 12 — frame gone. Same name, two frames, both short-lived.' },
        { action: 'pop', note: 'main() ends — the stack is empty and the program exits.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the function vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'parameter', right: 'The input a function receives — n in square(int n)' },
        { left: 'return', right: 'Sends the result back to the caller and ends the call' },
        { left: 'overloading', right: 'Same function name, different parameter lists' },
        { left: 'void', right: 'Return type for a function that sends nothing back' },
        { left: 'call', right: 'Running a function by name with arguments, like square(4)' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two calls, one name — which overload answers each?',
      file: 'pick.cpp',
      hint: 'One int argument matches the first overload, so 3 + 1 prints. Two arguments match the second, so 3 * 4 prints.',
      code: `#include <iostream>

int pick(int a) {
    return a + 1;
}
int pick(int a, int b) {
    return a * b;
}

int main() {
    std::cout << pick(3) << "\\n";
    std::cout << pick(3, 4) << "\\n";
    return 0;
}`,
      output: ['4', '12'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A function is packaged work: parameters in, return value out.',
        'Calling a function pushes a frame on the call stack; returning pops it.',
        'Overloads share a name — the argument list decides which one runs.',
        'Write small functions that do one job — that is modular programming.',
      ],
    },
  ],
};
