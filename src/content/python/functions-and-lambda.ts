import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'functions-and-lambda',
  title: 'Functions and Lambda',
  description:
    'Package logic into functions and lambdas — watch arguments flow in and return values travel back out.',
  sections: [
    {
      kind: 'intro',
      title: 'Package your logic',
      lead: 'Functions let you name a chunk of work once and reuse it everywhere — with values flowing in and out.',
      points: [
        {
          heading: 'def Defines It',
          text: 'def greet(name): stores the function — the body only runs when you call it.',
        },
        {
          heading: 'Parameters In',
          text: 'Arguments like "Ada" land in the parameters, which are local to each call.',
        },
        {
          heading: 'return Sends Back',
          text: 'return hands a value to the caller and ends the call immediately.',
        },
        {
          heading: 'lambda = One-Liner',
          text: 'lambda n: n * 2 is a tiny nameless function built from a single expression.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The life of a call',
      caption: 'Press Run and follow add(2, 3) from the call site to the returned value.',
      stages: [
        {
          id: 'call',
          label: 'Call',
          sub: 'add(2, 3)',
          detail: 'The call add(2, 3) pauses main and jumps into the function, carrying the arguments 2 and 3.',
        },
        {
          id: 'frame',
          label: 'New frame',
          sub: 'a = 2, b = 3',
          detail: 'A fresh frame opens with its own local variables: the parameters a and b receive 2 and 3.',
        },
        {
          id: 'body',
          label: 'Body runs',
          sub: 'a + b',
          detail: 'The body computes a + b — here 5 — possibly using values that only exist inside this call.',
        },
        {
          id: 'return',
          label: 'return',
          sub: 'sends 5 back',
          detail: 'return hands the value 5 to the caller and the frame is destroyed immediately.',
        },
        {
          id: 'resume',
          label: 'Back in main',
          sub: 'result = 5',
          detail: 'main picks up exactly where it left off — the call expression is now simply the value 5.',
        },
      ],
      finalLabel: 'result = 5',
    },
    {
      kind: 'stepper',
      title: 'Calls, frames and lambdas',
      caption: 'Watch the scope switch from main into a function and back — then see a lambda do the same in one line.',
      programs: [
        {
          file: 'funcs.py',
          code: `def double(n):
    return n * 2

x = double(4)
print(x)

def triple(n):
    return n * 3

y = triple(2)
print(y)`,
          steps: [
            { line: 1, explain: 'def stores the function double — its body waits for a call.', scope: 'main', vars: [] },
            { line: 4, explain: 'double(4) is called: a new frame opens and the parameter n receives 4.', scope: 'double', vars: [{ name: 'n', value: '4' }] },
            { line: 2, explain: 'return n * 2 computes 8, hands it back and closes the frame.', scope: 'double', vars: [{ name: 'n', value: '4' }] },
            { line: 4, explain: 'Back in main, the returned 8 lands in x.', scope: 'main', vars: [{ name: 'x', value: '8' }] },
            { line: 5, explain: 'print shows the value that travelled back.', scope: 'main', vars: [{ name: 'x', value: '8' }], out: '8' },
            { line: 7, explain: 'def stores triple the same way — definitions run top to bottom.', scope: 'main', vars: [{ name: 'x', value: '8' }] },
            { line: 10, explain: 'triple(2) opens a fresh frame with n = 2.', scope: 'triple', vars: [{ name: 'n', value: '2' }] },
            { line: 8, explain: 'return n * 3 computes 6 and pops the frame.', scope: 'triple', vars: [{ name: 'n', value: '2' }] },
            { line: 10, explain: 'Back in main, y receives 6.', scope: 'main', vars: [{ name: 'x', value: '8' }, { name: 'y', value: '6' }] },
            { line: 11, explain: 'print shows 6 — two calls, two frames, two values home safe.', scope: 'main', vars: [{ name: 'x', value: '8' }, { name: 'y', value: '6' }], out: '6' },
            { line: 11, explain: 'The program ends.', scope: 'main' },
          ],
        },
        {
          file: 'lambda.py',
          code: `double = lambda n: n * 2
print(double(5))

add = lambda a, b: a + b
print(add(2, 3))`,
          steps: [
            { line: 1, explain: 'lambda builds a tiny one-expression function; the name double points at it.', scope: 'main', vars: [{ name: 'double', value: 'function' }] },
            { line: 2, explain: 'double(5) is called — n gets 5.', scope: 'double', vars: [{ name: 'double', value: 'function' }, { name: 'n', value: '5' }] },
            { line: 1, explain: 'The single expression n * 2 computes 10 and is returned at once.', scope: 'double', vars: [{ name: 'double', value: 'function' }, { name: 'n', value: '5' }] },
            { line: 2, explain: 'Back in main, print shows the returned value.', scope: 'main', vars: [{ name: 'double', value: 'function' }], out: '10' },
            { line: 4, explain: 'A lambda can take two parameters — add glues them together.', scope: 'main', vars: [{ name: 'double', value: 'function' }, { name: 'add', value: 'function' }] },
            { line: 5, explain: 'add(2, 3) runs the expression a + b.', scope: 'add', vars: [{ name: 'a', value: '2' }, { name: 'b', value: '3' }] },
            { line: 4, explain: 'The result 5 comes straight back to print — no return keyword needed.', scope: 'add', vars: [{ name: 'a', value: '2' }, { name: 'b', value: '3' }] },
            { line: 5, explain: 'print shows 5. Lambdas shine as short throw-away helpers.', scope: 'main', vars: [{ name: 'double', value: 'function' }, { name: 'add', value: 'function' }], out: '5' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'A call pushes, return pops',
      caption: 'Every call opens a frame on the call stack; return closes it and delivers the value home.',
      nodes: [
        { id: 'm', label: 'main frame', sub: 'line by line', x: 150, y: 60, shape: 'round' },
        { id: 'call', label: 'call double(4)', x: 150, y: 190, shape: 'rect' },
        { id: 'open', label: 'frame opens', sub: 'n = 4', x: 440, y: 190, shape: 'rect' },
        { id: 'ret', label: 'return 8', x: 440, y: 320, shape: 'rect' },
        { id: 'home', label: 'value lands in x', x: 150, y: 320, shape: 'rect' },
        { id: 'cont', label: 'main continues', x: 150, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'm', to: 'call' },
        { from: 'call', to: 'open' },
        { from: 'open', to: 'ret' },
        { from: 'ret', to: 'home' },
        { from: 'home', to: 'cont' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the function words',
      caption: 'Click a term, then click its role in a call.',
      pairs: [
        { left: 'def', right: 'Creates and stores a reusable function' },
        { left: 'return', right: 'Sends a value back to the caller and ends the call at once' },
        { left: 'lambda', right: 'A one-expression function with no name' },
        { left: 'parameter', right: 'The placeholder inside the parentheses that receives a value' },
        { left: 'argument', right: 'The real value you pass in when you call' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A def and a lambda walk into a program — and one call nests inside another.',
      file: 'square.py',
      hint: 'Calls nest: the inner call triple(2) runs first, and its value 6 is what square receives.',
      code: `def square(n):
    return n * n

triple = lambda n: n * 3

print(square(3))
print(triple(2))
print(square(triple(2)))`,
      output: ['9', '6', '36'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'def stores a function; the call opens a fresh frame with its own locals.',
        'return hands the value back and pops the frame immediately.',
        'Locals vanish when the call ends — frames do not keep leftovers.',
        'lambda n: n * 2 is a compact def for one-expression helpers.',
        'A call is an expression: it is replaced by whatever it returns.',
      ],
    },
  ],
};
