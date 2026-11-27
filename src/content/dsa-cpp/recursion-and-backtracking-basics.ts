import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'recursion-and-backtracking-basics',
  title: 'Recursion and Backtracking Basics',
  description:
    'Watch factorial(4) stack four frames and unwind to 24 — then trace fibonacci\u2019s tree as it recomputes the same values.',
  sections: [
    {
      kind: 'intro',
      title: 'Why recursion works',
      lead: 'Recursion solves a problem by calling itself on a smaller copy — the call stack does the bookkeeping, and backtracking reuses the trick to explore choices.',
      points: [
        {
          heading: 'A function calls itself',
          text: 'factorial(4) = 4 * factorial(3) = 4 * 3 * factorial(2)… every call works on a strictly smaller input.',
        },
        {
          heading: 'The base case',
          text: 'factorial(1) returns 1 and stops the descent. No base case means frames pile up forever — stack overflow.',
        },
        {
          heading: 'Every call gets a frame',
          text: 'The call stack hands each call its own private n. factorial(4) stacks 4 frames before the first one returns.',
        },
        {
          heading: 'Unwinding',
          text: 'On the way back up, frames pop and results combine: 2 * 1 = 2, then 3 * 2 = 6, then 4 * 6 = 24.',
        },
        {
          heading: 'Backtracking',
          text: 'Recurse into a choice, undo it, try the next — the engine behind subsets, permutations and maze solving.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Call stack unwind',
      caption: 'factorial(4) pushes four frames, each with its own n — then the stack unwinds back to one answer.',
      preset: 'stack',
      initial: {
        note: 'main() is running and the stack is empty. Calling factorial(4) is about to pile frames up.',
        stack: [],
      },
      steps: [
        { note: 'factorial(4) is called — a frame lands on the stack holding its own n = 4.', stack: ['factorial(4)'] },
        { note: 'n = 4 is not the base case, so factorial(4) calls factorial(3) — a new frame stacks on top.', stack: ['factorial(4)', 'factorial(3)'] },
        { note: 'n = 3 is still above 1 — recurse again. Three frames now, each with its own n.', stack: ['factorial(4)', 'factorial(3)', 'factorial(2)'] },
        { note: 'factorial(2) calls factorial(1). Four frames — the deepest this chain will go.', stack: ['factorial(4)', 'factorial(3)', 'factorial(2)', 'factorial(1)'] },
        { note: 'n = 1 — base case hit! factorial(1) returns 1 immediately without calling anything.', stack: ['factorial(4)', 'factorial(3)', 'factorial(2)', 'factorial(1)'] },
        { note: 'factorial(1)\u2019s frame pops. factorial(2) wakes up and computes 2 * 1 = 2.', stack: ['factorial(4)', 'factorial(3)', 'factorial(2)'] },
        { note: 'factorial(2) returns 2 — its frame pops. factorial(3) resumes: 3 * 2 = 6.', stack: ['factorial(4)', 'factorial(3)'] },
        { note: 'factorial(3) returns 6. factorial(4) resumes: 4 * 6 = 24.', stack: ['factorial(4)'] },
        { note: 'factorial(4) returns 24 — the last frame pops and the stack is empty again.', stack: [] },
        { note: 'main receives 24. Four pushes, four pops — every frame\u2019s n survived its wait untouched.', stack: [], output: ['factorial(4) = 24'] },
      ],
    },
    {
      kind: 'flow',
      title: 'Anatomy of a call',
      caption: 'One recursive call is a round trip: descend, wait for the smaller answer, combine, pop.',
      nodes: [
        { id: 'call', label: 'call factorial(n)', shape: 'round', x: 450, y: 42 },
        { id: 'base', label: 'n <= 1 ?', shape: 'diamond', x: 450, y: 148 },
        { id: 'one', label: 'return 1', shape: 'rect', x: 150, y: 148 },
        { id: 'rec', label: 'call factorial(n-1)', shape: 'rect', x: 450, y: 262, sub: 'new frame, own n' },
        { id: 'mul', label: 'n * returned value', shape: 'rect', x: 450, y: 386 },
        { id: 'back', label: 'frame pops — return to caller', shape: 'round', x: 450, y: 488 },
      ],
      edges: [
        { from: 'call', to: 'base' },
        { from: 'base', to: 'one', label: 'yes — base case' },
        { from: 'base', to: 'rec', label: 'no' },
        { from: 'rec', to: 'call', label: 'recurse' },
        { from: 'rec', to: 'mul', label: 'when the call returns' },
        { from: 'mul', to: 'back' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Factorial stacking up and down — then binary digits, where printing happens during the unwind.',
      programs: [
        {
          file: 'factorial.cpp',
          code: `#include <iostream>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    cout << factorial(4) << endl;
    return 0;
}`,
          steps: [
            { line: 10, scope: 'factorial(4)', explain: 'main calls factorial(4) — a frame opens with its own n = 4.', vars: [{ name: 'n', value: '4' }] },
            { line: 5, scope: 'factorial(4)', explain: 'n is 4 — not ≤ 1, so this is not the base case.', vars: [{ name: 'n', value: '4' }] },
            { line: 6, scope: 'factorial(4)', explain: 'return 4 * factorial(3) — factorial(3) opens a fresh frame; the 4 freezes and waits.', vars: [{ name: 'n', value: '4' }] },
            { line: 5, scope: 'factorial(3)', explain: 'factorial(3) starts: n = 3, still not the base case.', vars: [{ name: 'n', value: '3' }] },
            { line: 6, scope: 'factorial(3)', explain: 'return 3 * factorial(2) — another frame opens with n = 2.', vars: [{ name: 'n', value: '3' }] },
            { line: 5, scope: 'factorial(2)', explain: 'factorial(2) starts: n = 2, not the base case.', vars: [{ name: 'n', value: '2' }] },
            { line: 6, scope: 'factorial(2)', explain: 'return 2 * factorial(1) — the last frame opens, n = 1.', vars: [{ name: 'n', value: '2' }] },
            { line: 5, scope: 'factorial(1)', explain: 'n is 1 — base case! factorial(1) returns 1 with no deeper call.', vars: [{ name: 'n', value: '1' }] },
            { line: 6, scope: 'factorial(2)', explain: 'factorial(1) handed back 1 — 2 * 1 = 2 returns up the chain.', vars: [{ name: 'n', value: '2' }] },
            { line: 6, scope: 'factorial(3)', explain: 'factorial(2) handed back 2 — 3 * 2 = 6 keeps climbing.', vars: [{ name: 'n', value: '3' }] },
            { line: 6, scope: 'factorial(4)', explain: 'factorial(3) handed back 6 — 4 * 6 = 24 returns to main.', vars: [{ name: 'n', value: '4' }] },
            { line: 10, scope: 'main', explain: 'factorial(4) returned 24 — cout prints it and endl ends the line.', out: '24' },
            { line: 11, scope: 'main', explain: 'return 0 — four frames pushed, four popped, one answer.', vars: [] },
          ],
        },
        {
          file: 'binaryDigits.cpp',
          code: `#include <iostream>
using namespace std;

void binary(int n) {
    if (n > 1) binary(n / 2);
    cout << n % 2;
}

int main() {
    binary(13);
    cout << endl;
    return 0;
}`,
          steps: [
            { line: 10, scope: 'binary(13)', explain: 'main calls binary(13) — the job: print 13 in binary.', vars: [{ name: 'n', value: '13' }] },
            { line: 5, scope: 'binary(13)', explain: '13 > 1 — recurse on 13 / 2 = 6 first; printing waits below.', vars: [{ name: 'n', value: '13' }] },
            { line: 5, scope: 'binary(6)', explain: '6 > 1 — recurse on 6 / 2 = 3.', vars: [{ name: 'n', value: '6' }] },
            { line: 5, scope: 'binary(3)', explain: '3 > 1 — recurse on 3 / 2 = 1.', vars: [{ name: 'n', value: '3' }] },
            { line: 5, scope: 'binary(1)', explain: '1 > 1 is false — base case reached, no deeper call. Printing starts here.', vars: [{ name: 'n', value: '1' }] },
            { line: 6, scope: 'binary(1)', explain: 'print 1 % 2 = 1 — the deepest frame prints first.', vars: [{ name: 'n', value: '1' }], out: '1' },
            { line: 6, scope: 'binary(3)', explain: 'binary(3) resumes and prints 3 % 2 = 1.', vars: [{ name: 'n', value: '3' }], out: '1' },
            { line: 6, scope: 'binary(6)', explain: 'binary(6) resumes and prints 6 % 2 = 0.', vars: [{ name: 'n', value: '6' }], out: '0' },
            { line: 6, scope: 'binary(13)', explain: 'binary(13) resumes and prints 13 % 2 = 1 — the screen reads 1101.', vars: [{ name: 'n', value: '13' }], out: '1' },
            { line: 11, scope: 'main', explain: 'endl ends the line — 13 in binary is 1101, no reversing logic needed.' },
            { line: 12, scope: 'main', explain: 'return 0 — the remainders lined themselves up during the unwind.' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Recursion tree',
      caption: 'fib(4) branches into a tree of 9 calls — and the same fib(2) is computed twice from scratch.',
      preset: 'tree',
      initial: {
        note: 'fib(4) is called. For n > 1 it must split into fib(n-1) + fib(n-2) — watch the tree grow call by call.',
        nodes: [
          { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
        ],
        edges: [],
      },
      steps: [
        {
          note: 'First call: fib(3) — the left branch. fib(4) freezes and waits for its result.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'active' },
          ],
          edges: [{ from: 'f4', to: 'f3a', state: 'active' }],
        },
        {
          note: 'fib(3) calls fib(2) — branching again, still no base case in sight.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'active' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'active' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'active' },
            { from: 'f3a', to: 'f2a', state: 'active' },
          ],
        },
        {
          note: 'fib(2) calls fib(1) and fib(0) — both are base cases that answer instantly.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'active' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'active' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'active' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'active' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'active' },
            { from: 'f3a', to: 'f2a', state: 'active' },
            { from: 'f2a', to: 'f1c', state: 'active' },
            { from: 'f2a', to: 'f0b', state: 'active' },
          ],
        },
        {
          note: 'fib(2) = 1 + 0 = 1 — the leftmost subtree collapses into one number.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'active' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'active' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
          ],
        },
        {
          note: 'Back up in fib(3): the second call is fib(1) — a base case right away.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'active' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
            { id: 'f1a', label: 'fib(1)', x: 44, y: 60, state: 'active' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'active' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
            { from: 'f3a', to: 'f1a', state: 'active' },
          ],
        },
        {
          note: 'fib(1) returns 1 without calling anything — the cheapest node in the tree.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'active' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
            { id: 'f1a', label: 'fib(1)', x: 44, y: 60, state: 'done' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'active' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
            { from: 'f3a', to: 'f1a', state: 'done' },
          ],
        },
        {
          note: 'fib(3) = 1 + 1 = 2 — its entire subtree is finished.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'done' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
            { id: 'f1a', label: 'fib(1)', x: 44, y: 60, state: 'done' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'done' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
            { from: 'f3a', to: 'f1a', state: 'done' },
          ],
        },
        {
          note: 'Now fib(4)\u2019s right branch: fib(2) — the same value is computed AGAIN.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'done' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
            { id: 'f1a', label: 'fib(1)', x: 44, y: 60, state: 'done' },
            { id: 'f2b', label: 'fib(2)', x: 78, y: 34, state: 'active' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'done' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
            { from: 'f3a', to: 'f1a', state: 'done' },
            { from: 'f4', to: 'f2b', state: 'active' },
          ],
        },
        {
          note: 'This fib(2) calls fib(1) and fib(0) — identical base cases, identical work.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'done' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
            { id: 'f1a', label: 'fib(1)', x: 44, y: 60, state: 'done' },
            { id: 'f2b', label: 'fib(2)', x: 78, y: 34, state: 'active' },
            { id: 'f1b', label: 'fib(1)', x: 62, y: 60, state: 'active' },
            { id: 'f0a', label: 'fib(0)', x: 92, y: 60, state: 'active' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'done' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
            { from: 'f3a', to: 'f1a', state: 'done' },
            { from: 'f4', to: 'f2b', state: 'active' },
            { from: 'f2b', to: 'f1b', state: 'active' },
            { from: 'f2b', to: 'f0a', state: 'active' },
          ],
        },
        {
          note: 'fib(2) = 1 + 0 = 1 — same answer, recomputed from scratch. That is the waste.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'done' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
            { id: 'f1a', label: 'fib(1)', x: 44, y: 60, state: 'done' },
            { id: 'f2b', label: 'fib(2)', x: 78, y: 34, state: 'done' },
            { id: 'f1b', label: 'fib(1)', x: 62, y: 60, state: 'done' },
            { id: 'f0a', label: 'fib(0)', x: 92, y: 60, state: 'done' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'done' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
            { from: 'f3a', to: 'f1a', state: 'done' },
            { from: 'f4', to: 'f2b', state: 'done' },
            { from: 'f2b', to: 'f1b', state: 'done' },
            { from: 'f2b', to: 'f0a', state: 'done' },
          ],
        },
        {
          note: 'fib(4) = 2 + 1 = 3. Nine calls for fib(4); fib(5) needs 15, fib(10) needs 177.',
          nodes: [
            { id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'done' },
            { id: 'f3a', label: 'fib(3)', x: 26, y: 34, state: 'done' },
            { id: 'f2a', label: 'fib(2)', x: 14, y: 60, state: 'done' },
            { id: 'f1c', label: 'fib(1)', x: 5, y: 88, state: 'done' },
            { id: 'f0b', label: 'fib(0)', x: 24, y: 88, state: 'done' },
            { id: 'f1a', label: 'fib(1)', x: 44, y: 60, state: 'done' },
            { id: 'f2b', label: 'fib(2)', x: 78, y: 34, state: 'done' },
            { id: 'f1b', label: 'fib(1)', x: 62, y: 60, state: 'done' },
            { id: 'f0a', label: 'fib(0)', x: 92, y: 60, state: 'done' },
          ],
          edges: [
            { from: 'f4', to: 'f3a', state: 'done' },
            { from: 'f4', to: 'f2b', state: 'done' },
            { from: 'f3a', to: 'f2a', state: 'done' },
            { from: 'f3a', to: 'f1a', state: 'done' },
            { from: 'f2b', to: 'f1b', state: 'done' },
            { from: 'f2b', to: 'f0a', state: 'done' },
            { from: 'f2a', to: 'f1c', state: 'done' },
            { from: 'f2a', to: 'f0b', state: 'done' },
          ],
          output: ['fib(4) = 3 — 9 calls'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two prints per call — one on the way down, one on the way up.',
      file: 'predict.cpp',
      hint: 'The first cout runs on the way DOWN (3, 2, 1, then 0 at the base case); the second runs on the way back UP (1, 2, 3).',
      code: `#include <iostream>
using namespace std;
void trace(int n) {
    if (n == 0) { cout << 0; return; }
    cout << n;
    trace(n - 1);
    cout << n;
}
int main() {
    trace(3);
    cout << endl;
    return 0;
}`,
      output: ['321123'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'base case', right: 'The stop sign — trace(0) returns without calling anything deeper' },
        { left: 'recursive case', right: 'The shrinking call: factorial(n) = n * factorial(n - 1)' },
        { left: 'call frame', right: 'Each call\u2019s private copy of n — factorial(4) stacks 4 frames at once' },
        { left: 'stack overflow', right: 'A missing base case: frames are pushed forever until memory runs out' },
        { left: 'unwinding', right: 'Frames pop on the way up: 2 * 1 = 2, then 3 * 2 = 6, then 4 * 6 = 24' },
        { left: 'backtracking', right: 'Recurse into a choice, undo it, try the next one' },
        { left: 'fib(4) calls', right: '9 calls naive — fib(10) needs 177 because subtrees are recomputed' },
        { left: 'binary(13)', right: 'Prints 1101 — remainders line up in order during the unwind' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every recursion needs a base case — factorial stops at n ≤ 1; without it the stack overflows.',
        'Each call gets its own frame with its own n — four live calls means four n values in memory.',
        'Code after the recursive call runs during the unwinding — that is how binary(13) prints 1101 in order.',
        'The stack grows on the way down and shrinks on the way up — the deepest call always finishes first.',
        'Backtracking = recurse, undo, try again — the engine behind subsets, permutations and mazes.',
        'Naive fibonacci recomputes the same subtree again and again — fib(10) makes 177 calls.',
      ],
    },
  ],
};
