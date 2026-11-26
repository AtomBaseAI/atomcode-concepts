import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'methods-in-ruby',
  title: 'Methods',
  description:
    'Wrap code into reusable methods with def, pass in parameters and let the last expression fly back out.',
  sections: [
    {
      kind: 'intro',
      title: 'Name a chunk of code',
      lead: 'A method is a named, reusable chunk of code: define it once with def, call it as many times as you like.',
      points: [
        {
          heading: 'def names it',
          text: 'def greet ... end stores the code under a name — nothing runs until you call it.',
        },
        {
          heading: 'Parameters catch input',
          text: 'Names between the parentheses catch the arguments you pass in at call time.',
        },
        {
          heading: 'Last line returns',
          text: 'No return keyword needed — the final expression of the body is the result.',
        },
        {
          heading: 'Parentheses optional',
          text: 'greet("Ada") and greet "Ada" both work — Ruby style prefers ( ) on methods with arguments.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Calls, parameters and returns',
      caption: 'Watch control hop into a method body and back — twice, with different arguments.',
      programs: [
        {
          file: 'greet.rb',
          code: `def greet(name)
  "Hi, #{name}!"
end
puts greet("Ada")
puts greet("Matz")`,
          steps: [
            { line: 1, explain: 'def greet stores the method — Ruby skips over the body until someone calls it.', scope: 'main', vars: [] },
            { line: 4, explain: 'puts calls greet("Ada") — execution hops into the method body with "Ada" as the argument.', scope: 'greet', vars: [{ name: 'name', value: 'Ada' }] },
            { line: 2, explain: 'name catches "Ada" and the last expression becomes the return value: "Hi, Ada!".', scope: 'greet', vars: [{ name: 'name', value: 'Ada' }] },
            { line: 4, explain: 'Back in main: greet returned "Hi, Ada!" and puts prints it.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }], out: 'Hi, Ada!' },
            { line: 5, explain: 'The second call runs the same body with "Matz" and returns "Hi, Matz!".', scope: 'main', vars: [{ name: 'name', value: 'Ada' }], out: 'Hi, Matz!' },
          ],
        },
        {
          file: 'math.rb',
          code: `def square(n)
  n * n
end

def add(a, b)
  a + b
end

x = square(4)
puts x
puts add(x, 2)`,
          steps: [
            { line: 1, explain: 'def square stores a one-parameter method.', scope: 'main', vars: [] },
            { line: 5, explain: 'def add stores a two-parameter method.', scope: 'main', vars: [] },
            { line: 9, explain: 'square(4) is called — inside the frame, n is 4 and n * n is being evaluated.', scope: 'square', vars: [{ name: 'n', value: '4' }] },
            { line: 9, explain: 'square returns 16 and x grabs it.', scope: 'main', vars: [{ name: 'x', value: '16' }] },
            { line: 10, explain: 'puts prints what x holds.', scope: 'main', vars: [{ name: 'x', value: '16' }], out: '16' },
            { line: 11, explain: 'add(x, 2) runs a + b with 16 and 2, returns 18 — printed on the spot.', scope: 'main', vars: [{ name: 'x', value: '16' }], out: '18' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The call stack: each call gets a frame',
      caption: 'Every method call pushes a frame onto the stack and every return pops it. Play the script, then drag to orbit.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main', note: 'The script starts running — main sits at the bottom of the stack.' },
        { action: 'push', value: 'greet', note: 'puts calls greet("Ada") — a frame for greet is pushed, holding name = "Ada".' },
        { action: 'pop', note: 'greet returns "Hi, Ada!" — its frame pops and main resumes.' },
        { action: 'push', value: 'square', note: 'square(4) is called — one new frame, holding n = 4.' },
        { action: 'pop', note: 'square returns 16 — main stores it in x.' },
        { action: 'push', value: 'add', note: 'add(16, 2) is called with a = 16 and b = 2.' },
        { action: 'pop', note: 'add returns 18 — every call is done and main wraps up.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the method parts',
      caption: 'Click a term, then click its job to lock the pair.',
      pairs: [
        { left: 'def name', right: 'Defines a new method and stores it under that name' },
        { left: 'parameter', right: 'A named input the method receives between the parentheses' },
        { left: 'return value', right: 'The last expression in the body, handed back to the caller' },
        { left: 'greet("Ada")', right: 'Calls the method and passes "Ada" as an argument' },
        { left: 'puts method', right: 'Prints whatever the method returned' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Methods calling methods — evaluate from the inside out.',
      file: 'shout.rb',
      hint: 'double(double(2)) runs inside-out: double(2) is 4, then double(4) is 8. And shout glues "!" onto the upcased word before returning it.',
      code: `def double(n)
  n * 2
end

def shout(word)
  word.upcase + "!"
end

puts double(5)
puts shout("hey")
puts double(double(2))`,
      output: ['10', 'HEY!', '8'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'def stores a method; calling it by name runs the body.',
        'Parameters catch arguments; the last expression is the return value.',
        'Each call pushes a stack frame; each return pops it.',
        'One method can call another — double(double(2)) runs inside-out.',
        'puts prints whatever the method returned.',
      ],
    },
  ],
};
