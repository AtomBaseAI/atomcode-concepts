import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'stacks',
  title: 'Stacks',
  description:
    'Push, pop and peek your way to LIFO mastery — then watch the call stack juggle function frames in 3D.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the stack',
      lead: 'A stack is a pile where only the top is ever touched. Whatever went in last comes out first — that rule powers everything from Ctrl+Z to function calls.',
      points: [
        {
          heading: 'LIFO rule',
          text: 'Last In, First Out. Push 12 then 7, and the first pop hands you back 7 — the newest value always leaves first.',
        },
        {
          heading: 'Three O(1) moves',
          text: 'push places a value on top, pop removes it, peek just reads it. None of them ever shift the other elements.',
        },
        {
          heading: 'Where you meet it',
          text: 'Undo history, the browser back button, matching brackets and the function call stack are all stacks doing their thing.',
        },
        {
          heading: 'Two homes',
          text: 'An array with a top index or a linked list with a head pointer — both implement the same stack interface.',
        },
        {
          heading: 'Overflow is literal',
          text: 'Push onto a full stack and you get the error that gave this website its name: stack overflow.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Push & pop live',
      caption: 'One slot of contact — watch values stack up and leave in reverse order.',
      preset: 'stack',
      initial: {
        note: 'An empty stack — top is -1. Values will land here one on top of another.',
        stack: [],
      },
      steps: [
        { note: 'push(12) — 12 lands on the floor of the stack. top = 0.', stack: ['12'] },
        { note: 'push(7) — 7 stacks on top of 12. top = 1.', stack: ['12', '7'] },
        { note: 'push(21) — top = 2. Notice nothing below ever moves.', stack: ['12', '7', '21'] },
        { note: 'push(35) — still O(1): one comparison and one slot up.', stack: ['12', '7', '21', '35'] },
        { note: 'pop() removes 35 — the most recent value leaves first.', stack: ['12', '7', '21'] },
        { note: 'pop() removes 21. LIFO in action: newest out, oldest waits.', stack: ['12', '7'] },
        { note: 'push(90) — the slot 21 vacated is reused immediately.', stack: ['12', '7', '90'] },
        { note: 'peek() reads 90 without removing it — the top stays intact.', stack: ['12', '7', '90'] },
        { note: 'Two pops would empty it: 90 then 7 leave, top back over 12.', stack: ['12', '7', '90'] },
        { note: 'pop(), pop() — the stack is empty again and top = -1.', stack: [] },
      ],
    },
    {
      kind: 'flow',
      title: 'Bracket checker flow',
      caption: 'The classic interview question: is "{[()]}" balanced? The stack decides.',
      nodes: [
        { id: 'read', label: 'read next char', shape: 'io', x: 450, y: 50 },
        { id: 'open', label: 'opening bracket?', shape: 'diamond', x: 450, y: 150 },
        { id: 'pushn', label: 'push it', shape: 'rect', x: 150, y: 150 },
        { id: 'emptyd', label: 'stack empty?', shape: 'diamond', x: 450, y: 265 },
        { id: 'matchd', label: 'top pairs with it?', shape: 'diamond', x: 450, y: 380 },
        { id: 'popn', label: 'pop the top', shape: 'rect', x: 150, y: 380 },
        { id: 'fail', label: 'unbalanced', shape: 'rect', x: 760, y: 265 },
        { id: 'done', label: 'stack empty → balanced', shape: 'round', x: 450, y: 480 },
      ],
      edges: [
        { from: 'read', to: 'open', label: 'char' },
        { from: 'read', to: 'done', label: 'end of input' },
        { from: 'open', to: 'pushn', label: 'yes' },
        { from: 'pushn', to: 'read' },
        { from: 'open', to: 'emptyd', label: 'no' },
        { from: 'emptyd', to: 'fail', label: 'yes' },
        { from: 'emptyd', to: 'matchd', label: 'no' },
        { from: 'matchd', to: 'popn', label: 'yes' },
        { from: 'matchd', to: 'fail', label: 'no' },
        { from: 'popn', to: 'read' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'An array-backed stack with push and pop — plus the bracket checker in action.',
      programs: [
        {
          file: 'arrayStack.cpp',
          code: `#include <iostream>
using namespace std;

int stk[5];
int top = -1;

void push(int v) {
    if (top == 4) { cout << "full" << endl; return; }
    stk[++top] = v;
}

int pop() {
    if (top == -1) return -1;
    return stk[top--];
}

int main() {
    push(12);
    push(7);
    push(21);
    cout << pop() << endl;
    cout << pop() << endl;
    return 0;
}`,
          steps: [
            { line: 4, explain: 'stk reserves 5 integer slots — the stack\u2019s body.', scope: 'global', vars: [{ name: 'stk', value: '[_, _, _, _, _]' }] },
            { line: 5, explain: 'top = -1 is the universal C-style sign of an empty stack.', scope: 'global', vars: [{ name: 'stk', value: '[_, _, _, _, _]' }, { name: 'top', value: '-1' }] },
            { line: 18, explain: 'main calls push(12) — a frame opens with v = 12.', scope: 'push', vars: [{ name: 'v', value: '12' }, { name: 'top', value: '-1' }] },
            { line: 8, explain: 'top is -1, not 4 — there is room.', scope: 'push', vars: [{ name: 'v', value: '12' }, { name: 'top', value: '-1' }] },
            { line: 9, explain: '++top makes top = 0, then stk[0] = 12 lands.', scope: 'push', vars: [{ name: 'v', value: '12' }, { name: 'top', value: '0' }, { name: 'stk', value: '[12, _, _, _, _]' }] },
            { line: 19, explain: 'push(7) — v = 7 in a fresh frame.', scope: 'push', vars: [{ name: 'v', value: '7' }, { name: 'top', value: '0' }] },
            { line: 9, explain: 'top becomes 1; stk[1] = 7.', scope: 'push', vars: [{ name: 'v', value: '7' }, { name: 'top', value: '1' }, { name: 'stk', value: '[12, 7, _, _, _]' }] },
            { line: 20, explain: 'push(21) — v = 21.', scope: 'push', vars: [{ name: 'v', value: '21' }, { name: 'top', value: '1' }] },
            { line: 9, explain: 'top becomes 2; stk[2] = 21.', scope: 'push', vars: [{ name: 'v', value: '21' }, { name: 'top', value: '2' }, { name: 'stk', value: '[12, 7, 21, _, _]' }] },
            { line: 21, explain: 'cout << pop() — call pop to fetch the newest value.', scope: 'pop', vars: [{ name: 'top', value: '2' }, { name: 'stk', value: '[12, 7, 21, _, _]' }] },
            { line: 14, explain: 'return stk[2] = 21 — and top-- drops to 1 in one move.', scope: 'pop', vars: [{ name: 'top', value: '1' }], out: '21' },
            { line: 22, explain: 'cout << pop() again — now the top is 7.', scope: 'pop', vars: [{ name: 'top', value: '1' }, { name: 'stk', value: '[12, 7, 21, _, _]' }] },
            { line: 14, explain: 'return stk[1] = 7; top falls to 0.', scope: 'pop', vars: [{ name: 'top', value: '0' }], out: '7' },
            { line: 23, explain: 'return 0 — popped order 21, 7 is the exact reverse of 12, 7, 21.', scope: 'main', vars: [{ name: 'top', value: '0' }] },
          ],
        },
        {
          file: 'brackets.cpp',
          code: `#include <iostream>
#include <stack>
using namespace std;

int main() {
    string s = "{[()]}";
    stack<char> st;

    for (char c : s) {
        if (c == '{' || c == '[' || c == '(') {
            st.push(c);
        } else {
            st.pop();
        }
    }

    if (st.empty()) cout << "balanced" << endl;
    else cout << "leftover" << endl;
    return 0;
}`,
          steps: [
            { line: 6, explain: 's = "{[()]}" — six characters to check.', scope: 'main', vars: [{ name: 's', value: '"{[()]}"' }] },
            { line: 7, explain: 'st starts empty.', scope: 'main', vars: [{ name: 's', value: '"{[()]}"' }, { name: 'st', value: '[]' }] },
            { line: 9, explain: 'c = \u0027{\u0027 — the first character.', scope: 'main', vars: [{ name: 'c', value: "'{'" }, { name: 'st', value: '[]' }] },
            { line: 11, explain: 'Opening bracket → push it. st: {', scope: 'main', vars: [{ name: 'c', value: "'{'" }, { name: 'st', value: "['{']" }] },
            { line: 9, explain: 'c = \u0027[\u0027.', scope: 'main', vars: [{ name: 'c', value: "'['" }, { name: 'st', value: "['{']" }] },
            { line: 11, explain: 'Push. st: { [', scope: 'main', vars: [{ name: 'c', value: "'['" }, { name: 'st', value: "['{', '[']" }] },
            { line: 9, explain: 'c = \u0027(\u0027.', scope: 'main', vars: [{ name: 'c', value: "'('" }, { name: 'st', value: "['{', '[']" }] },
            { line: 11, explain: 'Push. st: { [ (', scope: 'main', vars: [{ name: 'c', value: "'('" }, { name: 'st', value: "['{', '[', '(']" }] },
            { line: 9, explain: 'c = \u0027)\u0027 — the first closer.', scope: 'main', vars: [{ name: 'c', value: "')'" }, { name: 'st', value: "['{', '[', '(']" }] },
            { line: 13, explain: 'Pop \u0027(\u0027 — it pairs perfectly with )', scope: 'main', vars: [{ name: 'c', value: "')'" }, { name: 'st', value: "['{', '[']" }] },
            { line: 9, explain: 'c = \u0027]\u0027.', scope: 'main', vars: [{ name: 'c', value: "']'" }, { name: 'st', value: "['{', '[']" }] },
            { line: 13, explain: 'Pop \u0027[\u0027 — pairs with ]', scope: 'main', vars: [{ name: 'c', value: "']'" }, { name: 'st', value: "['{']" }] },
            { line: 9, explain: 'c = \u0027}\u0027 — the last character.', scope: 'main', vars: [{ name: 'c', value: "'}'" }, { name: 'st', value: "['{']" }] },
            { line: 13, explain: 'Pop \u0027{\u0027 — the stack is empty again.', scope: 'main', vars: [{ name: 'c', value: "'}'" }, { name: 'st', value: '[]' }] },
            { line: 17, explain: 'st.empty() is true → every opener found its closer.', scope: 'main', vars: [{ name: 'st', value: '[]' }], out: 'balanced' },
            { line: 19, explain: 'return 0 — balanced, thanks to LIFO order.', scope: 'main', vars: [{ name: 'st', value: '[]' }] },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Call stack in 3D',
      caption: 'Every function call pushes a frame; every return pops one — spin the pile around.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'The program starts — main() gets the first frame.' },
        { action: 'push', value: 'area(3, 4)', note: 'main calls area(3, 4) — a new frame lands on top.' },
        { action: 'highlight', index: 1, note: 'area computes 3 * 4 = 12 inside its own frame.' },
        { action: 'pop', note: 'area returns 12 — its frame pops away instantly.' },
        { action: 'push', value: 'print(12)', note: 'main calls print(12) — another frame stacks up.' },
        { action: 'pop', note: 'print finishes — frame popped, control returns to main().' },
        { action: 'pop', note: 'main returns 0 — the last frame pops and the stack is empty.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Manual push/pop with ++top and top-- — trace every line.',
      file: 'predict.cpp',
      hint: '++top increments BEFORE using it, top-- uses the old value first. The final print shows what remains.',
      code: `#include <iostream>
using namespace std;

int main() {
    int stk[10];
    int top = -1;

    stk[++top] = 4;
    stk[++top] = 9;
    stk[++top] = 2;
    cout << stk[top--] << endl;
    cout << stk[top--] << endl;
    cout << top << endl;
    return 0;
}`,
      output: ['2', '9', '0'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'LIFO', right: 'Last In, First Out — the stack\u2019s whole personality' },
        { left: 'push', right: 'Place a value on top — O(1), nothing else moves' },
        { left: 'pop', right: 'Remove the most recent value and hand it back' },
        { left: 'peek', right: 'Read the top value without removing it' },
        { left: 'top = -1', right: 'The universal C-style sign of an empty stack' },
        { left: 'undo', right: 'Ctrl+Z pops the last action — a stack you use daily' },
        { left: 'call stack', right: 'Every function call is pushed; every return pops' },
        { left: 'overflow', right: 'Pushing onto a full stack — the error is named after it' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A stack touches only the top: push, pop and peek are all O(1).',
        'LIFO order — the value pushed last is the first one out.',
        'top = -1 means empty; pushing onto a full array stack overflows.',
        'Undo history, back buttons and the function call stack are real-world stacks.',
        'Balanced-bracket checking is the classic interview use of a stack.',
        'Arrays and linked lists both implement stacks — the interface is what matters.',
      ],
    },
  ],
};
