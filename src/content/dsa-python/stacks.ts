import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'stacks',
  title: 'Stacks',
  description:
    'Watch a Python list act as a LIFO stack — undo rewinds, brackets balance and a monotonic stack sweeps Next Greater Element.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the stack',
      lead: 'A stack touches only its top. Whatever went in last comes out first — the rule behind undo, back buttons and every function call your interpreter makes.',
      points: [
        {
          heading: 'LIFO rule',
          text: 'Push 12 then 7, and the first pop hands back 7. The newest value always leaves first.',
        },
        {
          heading: 'A list is a stack',
          text: 'append() pushes onto the top, pop() removes the last item — both O(1). No new class needed.',
        },
        {
          heading: 'Peek and underflow',
          text: 'stack[-1] reads the top without removing it. Popping an empty list raises IndexError — stack underflow, Python style.',
        },
        {
          heading: 'Where you meet it',
          text: 'Undo history, browser back, matching brackets, the call stack and depth-first search all run on stacks.',
        },
        {
          heading: 'The faster cousin',
          text: 'collections.deque gives O(1) append and pop on both ends — the hot-loop choice when a list would copy.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Undo rewind',
      caption: 'Typing "hello", undoing twice, then finishing the word — watch the stack of snapshots rewind.',
      preset: 'stack',
      initial: {
        note: 'An empty stack of typed-text snapshots. Every keystroke pushes a new save point on top.',
        stack: [],
      },
      steps: [
        { note: 'Type "h" — snapshot "h" is pushed. top is now the newest save point.', stack: ['h'] },
        { note: 'Type "he" — "he" stacks on top. Nothing below ever moves.', stack: ['h', 'he'] },
        { note: 'Type "hel" — third push. Each one is O(1).', stack: ['h', 'he', 'hel'] },
        { note: 'Type "hell" — four frames of history.', stack: ['h', 'he', 'hel', 'hell'] },
        { note: 'Type "hello" — the top holds the full word, five snapshots deep.', stack: ['h', 'he', 'hel', 'hell', 'hello'] },
        { note: 'Undo: pop() removes "hello" — the most recent snapshot leaves first.', stack: ['h', 'he', 'hel', 'hell'] },
        { note: 'Undo again: "hell" goes. LIFO means history rewinds in exact reverse order.', stack: ['h', 'he', 'hel'] },
        { note: 'Typing resumes: "help" is pushed and reuses the slot "hell" vacated.', stack: ['h', 'he', 'hel', 'help'] },
        { note: 'stack[-1] peeks at "help" without removing it — read-only, stack unchanged.', stack: ['h', 'he', 'hel', 'help'] },
        { note: 'Four pops drain it: "help", "hel", "he", "h" — exactly reverse of the push order, and the stack is empty.', stack: [] },
      ],
    },
    {
      kind: 'flow',
      title: 'NGE flow',
      caption: 'The monotonic-stack loop for Next Greater Element: each index is pushed once and popped once — that is why it is O(n).',
      nodes: [
        { id: 'start', label: 'i = 0, stack = []', shape: 'round', x: 450, y: 40 },
        { id: 'loop', label: 'i < n?', shape: 'diamond', x: 450, y: 135 },
        { id: 'left', label: 'leftovers answer -1', shape: 'rect', x: 770, y: 135 },
        { id: 'empty', label: 'stack empty?', shape: 'diamond', x: 450, y: 240 },
        { id: 'cmp', label: 'a[top] < a[i]?', shape: 'diamond', x: 450, y: 350 },
        { id: 'pop', label: 'pop top — its NGE is a[i]', shape: 'rect', x: 140, y: 350 },
        { id: 'push', label: 'push i; i += 1', shape: 'rect', x: 450, y: 460 },
      ],
      edges: [
        { from: 'start', to: 'loop' },
        { from: 'loop', to: 'left', label: 'no' },
        { from: 'loop', to: 'empty', label: 'yes' },
        { from: 'empty', to: 'push', label: 'yes' },
        { from: 'empty', to: 'cmp', label: 'no' },
        { from: 'cmp', to: 'pop', label: 'yes' },
        { from: 'pop', to: 'cmp', label: 'pop more?' },
        { from: 'cmp', to: 'push', label: 'no' },
        { from: 'push', to: 'loop' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A list doing honest stack duty — then the bracket checker that interviews love.',
      programs: [
        {
          file: 'stack_ops.py',
          code: `stack = []

stack.append(12)
stack.append(7)
stack.append(21)
print(stack[-1])

stack.pop()
stack.pop()
print(stack)`,
          steps: [
            { line: 1, scope: 'main', explain: 'stack starts as an empty list — Python\u2019s simplest stack.', vars: [{ name: 'stack', value: '[]' }] },
            { line: 3, scope: 'main', explain: 'append(12) pushes 12: it lands on top, at index 0.', vars: [{ name: 'stack', value: '[12]' }] },
            { line: 4, scope: 'main', explain: 'append(7) pushes 7 on top of 12.', vars: [{ name: 'stack', value: '[12, 7]' }] },
            { line: 5, scope: 'main', explain: 'append(21) — three values stacked, top = 21.', vars: [{ name: 'stack', value: '[12, 7, 21]' }] },
            { line: 6, scope: 'main', explain: 'stack[-1] peeks: the top is 21 — nothing was removed.', vars: [{ name: 'stack', value: '[12, 7, 21]' }], out: '21' },
            { line: 8, scope: 'main', explain: 'pop() removes and returns 21 — the newest value leaves first.', vars: [{ name: 'stack', value: '[12, 7]' }] },
            { line: 9, scope: 'main', explain: 'pop() removes 7. LIFO: the pile unwinds in reverse.', vars: [{ name: 'stack', value: '[12]' }] },
            { line: 10, scope: 'main', explain: 'print shows the leftovers — only the oldest value survives.', vars: [{ name: 'stack', value: '[12]' }], out: '[12]' },
          ],
        },
        {
          file: 'brackets.py',
          code: `pairs = {')': '(', ']': '[', '}': '{'}

def is_balanced(s):
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return not stack

print(is_balanced("{[()]}"))
print(is_balanced("{(])}"))`,
          steps: [
            { line: 1, scope: 'main', explain: 'pairs maps each closing bracket to its opener — the matching table the checker relies on.', vars: [{ name: 'pairs', value: "{')': '(', ']': '[', '}': '{'}" }] },
            { line: 12, scope: 'main', explain: 'Call is_balanced("{[()]}") — six brackets to verify.', vars: [{ name: 'pairs', value: "{')': '(', ']': '[', '}': '{'}" }] },
            { line: 4, scope: 'is_balanced', explain: 'Inside the call: the working stack starts empty.', vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: '[]' }] },
            { line: 7, scope: 'is_balanced', explain: "ch = '{' — an opener goes straight onto the stack.", vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: "['{']" }] },
            { line: 7, scope: 'is_balanced', explain: "ch = '[' — push again.", vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: "['{', '[']" }] },
            { line: 7, scope: 'is_balanced', explain: "ch = '(' — push. Three openers now wait for their closers.", vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: "['{', '[', '(']" }] },
            { line: 8, scope: 'is_balanced', explain: "ch = ')' — pop '(' and compare with pairs[')'] = '(' — match.", vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: "['{', '[']" }] },
            { line: 8, scope: 'is_balanced', explain: "ch = ']' — pop '[' — match.", vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: "['{']" }] },
            { line: 8, scope: 'is_balanced', explain: "ch = '}' — pop '{' — match. The stack is empty again.", vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: '[]' }] },
            { line: 10, scope: 'is_balanced', explain: 'Input exhausted — return not stack: True means nothing was left unclosed.', vars: [{ name: 's', value: '"{[()]}"' }, { name: 'stack', value: '[]' }] },
            { line: 12, scope: 'main', explain: 'The first string is balanced.', vars: [{ name: 'pairs', value: "{')': '(', ']': '[', '}': '{'}" }], out: 'True' },
            { line: 13, scope: 'main', explain: 'Second call: "{(])}" — the trap is ] arriving while ( sits on top.', vars: [{ name: 'pairs', value: "{')': '(', ']': '[', '}': '{'}" }] },
            { line: 7, scope: 'is_balanced', explain: "ch = '{' then '(' — both openers, both pushed.", vars: [{ name: 's', value: '"{(])}"' }, { name: 'stack', value: "['{', '(']" }] },
            { line: 8, scope: 'is_balanced', explain: "ch = ']' — pop '(' but pairs[']'] is '[' — mismatch!", vars: [{ name: 's', value: '"{(])}"' }, { name: 'stack', value: "['{']" }] },
            { line: 9, scope: 'is_balanced', explain: 'return False immediately — no point reading the rest.', vars: [{ name: 's', value: '"{(])}"' }, { name: 'stack', value: "['{']" }] },
            { line: 13, scope: 'main', explain: 'The trap is caught: the wrong closer on top of the stack fails the match.', vars: [{ name: 'pairs', value: "{')': '(', ']': '[', '}': '{'}" }], out: 'False' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Monotonic sweep',
      caption: 'Five values, one pass: the stack holds only indices still waiting for their next greater element.',
      preset: 'array',
      initial: {
        note: 'Find the next greater element for every value. The stack keeps indices whose answer is still pending.',
        cells: [
          { value: '4', sub: '0' },
          { value: '8', sub: '1' },
          { value: '5', sub: '2' },
          { value: '2', sub: '3' },
          { value: '9', sub: '4' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'i = 0: the stack is empty, so push index 0. Value 4 waits for something bigger.',
          cells: [
            { value: '4', state: 'active', sub: '0' },
            { value: '8', sub: '1' },
            { value: '5', sub: '2' },
            { value: '2', sub: '3' },
            { value: '9', sub: '4' },
          ],
          pointers: [{ index: 0, label: 'i' }],
        },
        {
          note: 'i = 1: a[1] = 8 beats stack-top 4 → pop index 0. Its next greater element is 8.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'active', sub: '1' },
            { value: '5', sub: '2' },
            { value: '2', sub: '3' },
            { value: '9', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'i' }],
          output: ['4 → 8'],
        },
        {
          note: 'Stack is empty again — push index 1. Value 8 now waits.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'active', sub: '1' },
            { value: '5', sub: '2' },
            { value: '2', sub: '3' },
            { value: '9', sub: '4' },
          ],
          pointers: [{ index: 1, label: 'i' }],
          output: ['4 → 8'],
        },
        {
          note: 'i = 2: 5 < 8 → push index 2. The stacked values read 8, 5 — always decreasing.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'active', sub: '1' },
            { value: '5', state: 'compare', sub: '2' },
            { value: '2', sub: '3' },
            { value: '9', sub: '4' },
          ],
          pointers: [{ index: 2, label: 'i' }],
          output: ['4 → 8'],
        },
        {
          note: 'i = 3: 2 < 5 → push index 3. Stack of values: 8, 5, 2.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'active', sub: '1' },
            { value: '5', state: 'compare', sub: '2' },
            { value: '2', state: 'compare', sub: '3' },
            { value: '9', sub: '4' },
          ],
          pointers: [{ index: 3, label: 'i' }],
          output: ['4 → 8'],
        },
        {
          note: 'i = 4: 9 > 2 → pop index 3: the next greater of 2 is 9.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'active', sub: '1' },
            { value: '5', state: 'compare', sub: '2' },
            { value: '2', state: 'done', sub: '2 → 9' },
            { value: '9', state: 'active', sub: '4' },
          ],
          pointers: [{ index: 4, label: 'i' }],
          output: ['4 → 8', '2 → 9'],
        },
        {
          note: '9 > 5 → pop index 2: answer 9.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'active', sub: '1' },
            { value: '5', state: 'done', sub: '5 → 9' },
            { value: '2', state: 'done', sub: '2 → 9' },
            { value: '9', state: 'active', sub: '4' },
          ],
          pointers: [{ index: 4, label: 'i' }],
          output: ['4 → 8', '2 → 9', '5 → 9'],
        },
        {
          note: '9 > 8 → pop index 1: answer 9.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'done', sub: '8 → 9' },
            { value: '5', state: 'done', sub: '5 → 9' },
            { value: '2', state: 'done', sub: '2 → 9' },
            { value: '9', state: 'active', sub: '4' },
          ],
          pointers: [{ index: 4, label: 'i' }],
          output: ['4 → 8', '2 → 9', '5 → 9', '8 → 9'],
        },
        {
          note: 'Stack empty — push index 4. Value 9 has no right-hand neighbour left.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'done', sub: '8 → 9' },
            { value: '5', state: 'done', sub: '5 → 9' },
            { value: '2', state: 'done', sub: '2 → 9' },
            { value: '9', state: 'active', sub: '4' },
          ],
          pointers: [{ index: 4, label: 'i' }],
          output: ['4 → 8', '2 → 9', '5 → 9', '8 → 9'],
        },
        {
          note: 'Scan finished: 9 never met anything greater, so its answer is -1.',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'done', sub: '8 → 9' },
            { value: '5', state: 'done', sub: '5 → 9' },
            { value: '2', state: 'done', sub: '2 → 9' },
            { value: '9', state: 'done', sub: '9 → -1' },
          ],
          pointers: [],
          output: ['4 → 8', '2 → 9', '5 → 9', '8 → 9', '9 → -1'],
        },
        {
          note: 'Each index is pushed once and popped once → O(n) total. Brute force re-scans rightwards: O(n²).',
          cells: [
            { value: '4', state: 'done', sub: '4 → 8' },
            { value: '8', state: 'done', sub: '8 → 9' },
            { value: '5', state: 'done', sub: '5 → 9' },
            { value: '2', state: 'done', sub: '2 → 9' },
            { value: '9', state: 'done', sub: '9 → -1' },
          ],
          output: ['4 → 8', '2 → 9', '5 → 9', '8 → 9', '9 → -1'],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Call stack in 3D',
      caption: 'Every call pushes a frame, every return pops one — spin the pile while factorial unwinds.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'Python starts running — the first frame lands on the call stack.' },
        { action: 'push', value: 'fact(4)', note: 'main calls fact(4) — a new frame stacks on top with n = 4.' },
        { action: 'push', value: 'fact(3)', note: 'fact(4) needs fact(3) — another frame lands.' },
        { action: 'push', value: 'fact(2)', note: 'fact(3) calls fact(2). Four frames deep now.' },
        { action: 'highlight', index: 3, note: 'fact(2) hits the base case — it returns 2 without calling anything.' },
        { action: 'pop', note: 'fact(2) returns 2 — its frame pops; 3 * 2 = 6 computes inside fact(3).' },
        { action: 'pop', note: 'fact(3) returns 6 — popped; 4 * 6 = 24 computes inside fact(4).' },
        { action: 'pop', note: 'fact(4) returns 24 — control is back in main().' },
        { action: 'pop', note: 'main finishes — the stack is empty again. Four frames lived and died in LIFO order.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A sticky-key cleaner: "<" is a backspace that pops the last typed character.',
      file: 'predict.py',
      hint: 'Walk the string one char at a time. Letters append, every "<" pops the newest character off the stack.',
      code: `stk = []
text = "he<lo<l"
for ch in text:
    if ch == "<":
        stk.pop()
    else:
        stk.append(ch)
print("".join(stk))
print(len(stk))`,
      output: ['hll', '3'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'append(x)', right: 'Push: x lands on top of the stack in O(1)' },
        { left: 'pop()', right: 'Remove and return the top — the newest value first' },
        { left: 'stack[-1]', right: 'Peek: read the top without removing it' },
        { left: 'IndexError', right: 'Popping an empty list — stack underflow, Python style' },
        { left: 'LIFO', right: 'Last In, First Out — the stack\u2019s whole personality' },
        { left: 'deque', right: 'O(1) appends and pops on both ends — the hot-loop stack' },
        { left: 'call stack', right: 'Each function call pushes a frame; each return pops one' },
        { left: 'monotonic stack', right: 'Values kept decreasing inside — solves Next Greater Element in O(n)' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A Python list is a stack: append() to push, pop() to pop — both O(1).',
        'stack[-1] peeks at the top; popping an empty list raises IndexError.',
        'LIFO order: the last value pushed is the first value popped.',
        'Undo history, browser back and the call stack are stacks you already use daily.',
        'Balanced brackets need a stack: push openers, pop and match each closer.',
        'The monotonic stack solves Next Greater Element in O(n) — push once, pop once per index.',
      ],
    },
  ],
};
