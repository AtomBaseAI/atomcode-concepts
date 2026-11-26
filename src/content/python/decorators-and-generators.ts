import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'decorators-and-generators',
  title: 'Decorators and Generators',
  description:
    'Wrap functions with @decorators, pause them with yield — two Python superpowers you will use constantly.',
  sections: [
    {
      kind: 'intro',
      title: 'Functions that wrap, functions that pause',
      lead: 'Two elegant patterns, one idea each: decorators hand your function to another function; generators freeze at yield and resume on demand.',
      points: [
        {
          heading: 'Functions Take Functions',
          text: 'A decorator is a function receiving your function and returning a wrapped upgrade.',
        },
        {
          heading: '@ Is Just Shorthand',
          text: '@shout above a def means hello = shout(hello) — same thing, nicer to read.',
        },
        {
          heading: 'yield = Pause Button',
          text: 'One yield turns a function into a generator: frozen at each yield, resumed by next().',
        },
        {
          heading: 'Lazy by Design',
          text: 'Generators produce one value at a time — they never build the whole sequence in memory.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'What @shout really does',
      caption: 'Press Run to see the decorator machinery assemble a better hello.',
      stages: [
        {
          id: 'plain',
          label: 'plain def',
          detail: 'hello exists first as an ordinary function that returns "hello".',
        },
        {
          id: 'read',
          label: '@shout read',
          detail: 'Python sees the decorator line above the def and prepares to apply it.',
        },
        {
          id: 'call',
          label: 'shout(hello)',
          detail: 'The original function is passed into shout as its func parameter.',
        },
        {
          id: 'wrap',
          label: 'wrapper built',
          detail: 'shout defines and returns wrapper — a function that calls func and adds behavior.',
        },
        {
          id: 'rebind',
          label: 'name rebound',
          detail: 'hello is rebound to wrapper: from now on, calling hello() runs the wrapper first.',
        },
      ],
      finalLabel: 'decorated hello',
    },
    {
      kind: 'stepper',
      title: 'Wrap a function, then pause one',
      caption: 'Tab one shows the decorator rewiring hello; tab two drives a generator three times with next().',
      programs: [
        {
          file: 'decorators.py',
          code: `def shout(func):
    def wrapper():
        return func().upper() + "!"
    return wrapper

@shout
def hello():
    return "hello"

print(hello())`,
          steps: [
            { line: 1, explain: 'shout is a function that takes a function — that is all a decorator is.', scope: 'main', vars: [] },
            { line: 7, explain: 'def hello stores the plain version: it returns "hello".', scope: 'main', vars: [] },
            { line: 6, explain: '@shout tells Python: hello = shout(hello). shout runs right now, with func = the original hello.', scope: 'shout', vars: [] },
            { line: 6, explain: 'Inside shout, wrapper is being defined — it will call the original and SHOUT the result.', scope: 'shout', vars: [] },
            { line: 6, explain: 'return wrapper hands the fresh function back, and the name hello is rebound to it.', scope: 'shout', vars: [] },
            { line: 6, explain: 'Decoration complete — back at the @ line, hello is now wrapper in disguise.', scope: 'main', vars: [] },
            { line: 10, explain: 'hello() actually calls wrapper — the original is wrapped inside it.', scope: 'wrapper', vars: [] },
            { line: 10, explain: 'wrapper runs func() to get "hello", uppercases it and appends "!".', scope: 'wrapper', vars: [] },
            { line: 10, explain: 'print shows the decorated result — new behavior, original code untouched.', scope: 'main', vars: [], out: 'HELLO!' },
          ],
        },
        {
          file: 'generators.py',
          code: `def counter(n):
    i = 1
    while i <= n:
        yield i
        i = i + 1

gen = counter(3)
print(next(gen))
print(next(gen))
print(next(gen))`,
          steps: [
            { line: 1, explain: 'yield inside the body makes counter a GENERATOR function — calling it builds a paused machine.', scope: 'main', vars: [] },
            { line: 7, explain: 'gen = counter(3) — nothing has run yet; the body sits frozen at the very top.', scope: 'main', vars: [{ name: 'gen', value: 'generator' }] },
            { line: 8, explain: 'First next(gen) starts the body: i = 1, the while check passes, yield hands out 1 and pauses.', scope: 'counter', vars: [{ name: 'gen', value: 'generator' }, { name: 'i', value: '1' }], out: '1' },
            { line: 9, explain: 'next(gen) resumes AFTER the yield: i becomes 2, the check passes, yield hands out 2.', scope: 'counter', vars: [{ name: 'gen', value: 'generator' }, { name: 'i', value: '2' }], out: '2' },
            { line: 10, explain: 'next(gen): i becomes 3, yield hands out 3 — then the while check will finally fail.', scope: 'counter', vars: [{ name: 'gen', value: 'generator' }, { name: 'i', value: '3' }], out: '3' },
            { line: 10, explain: 'A fourth next() would find no yield left and raise StopIteration — generators end cleanly.', scope: 'main', vars: [{ name: 'gen', value: 'generator' }, { name: 'i', value: '3' }] },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The generator dance',
      caption: 'Frozen, woken by next(), running to the next yield, freezing again — until the yields run out.',
      nodes: [
        { id: 'make', label: 'gen = counter(3)', x: 450, y: 60, shape: 'round' },
        { id: 'frozen', label: 'frozen at the start', x: 450, y: 185, shape: 'rect' },
        { id: 'ask', label: 'next() called?', x: 450, y: 320, shape: 'diamond' },
        { id: 'yield', label: 'run to yield', x: 170, y: 320, shape: 'rect' },
        { id: 'pause', label: 'pause & hand value', x: 170, y: 450, shape: 'rect' },
        { id: 'done', label: 'StopIteration', x: 740, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'make', to: 'frozen' },
        { from: 'frozen', to: 'ask' },
        { from: 'ask', to: 'yield', label: 'yes' },
        { from: 'yield', to: 'pause' },
        { from: 'pause', to: 'ask' },
        { from: 'ask', to: 'done', label: 'no' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A generator that climbs by twos — trace the pauses.',
      file: 'odds.py',
      hint: 'Each next() resumes right after the previous yield and runs to the next one. This generator steps by 2.',
      code: `def up_to(n):
    i = 1
    while i <= n:
        yield i
        i = i + 2

odd = up_to(7)
print(next(odd))
print(next(odd))
print(next(odd))`,
      output: ['1', '3', '5'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        '@decorator is sugar for func = decorator(func).',
        'The wrapper usually calls the original, adds something, and returns the result.',
        'One yield turns a function into a generator; next() drives it forward.',
        'Each next() resumes right after the last yield and runs to the next one.',
        'When there is nothing left to yield, the generator raises StopIteration and ends.',
      ],
    },
  ],
};
