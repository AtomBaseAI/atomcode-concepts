import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'error-handling-in-python',
  title: 'Error Handling and Exceptions',
  description:
    'Turn crashes into handled moments — wrap risky code in try, catch exceptions, and clean up with finally.',
  sections: [
    {
      kind: 'intro',
      title: 'When things go wrong',
      lead: 'Errors are normal — Python raises exceptions, and try/except lets your program catch them and carry on.',
      points: [
        {
          heading: 'Exceptions Crash',
          text: 'An unhandled error, like 5 / 0, stops the program with a red traceback.',
        },
        {
          heading: 'try Wraps Risk',
          text: 'Put the risky lines inside try: — Python jumps out at the first failure.',
        },
        {
          heading: 'except Catches',
          text: 'A matching except block runs instead of a crash, and the program continues.',
        },
        {
          heading: 'finally Always Runs',
          text: 'The finally block executes whether or not an error happened — perfect for cleanup.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How try/except decides',
      caption: 'The try block is a safety zone: an error diverts the flow into the matching handler.',
      nodes: [
        { id: 'start', label: 'Run try block', x: 450, y: 55, shape: 'round' },
        { id: 'ok', label: 'Error thrown ?', x: 450, y: 175, shape: 'diamond' },
        { id: 'handler', label: 'Run except', sub: 'the fallback', x: 130, y: 175, shape: 'rect' },
        { id: 'skip', label: 'Skip except', x: 770, y: 175, shape: 'rect' },
        { id: 'fin', label: 'Run finally', x: 450, y: 315, shape: 'rect' },
        { id: 'end', label: 'Program ends', x: 450, y: 440, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'ok' },
        { from: 'ok', to: 'handler', label: 'yes' },
        { from: 'ok', to: 'skip', label: 'no' },
        { from: 'handler', to: 'fin' },
        { from: 'skip', to: 'fin' },
        { from: 'fin', to: 'end' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Catch it and carry on',
      caption: 'Two accidents, two recoveries — watch execution jump into the handler and then keep going.',
      programs: [
        {
          file: 'index.py',
          code: `nums = [1, 2, 3]

try:
    print(nums[5])
except IndexError:
    print("no such slot")

print("still running")`,
          steps: [
            { line: 1, explain: 'nums has three elements — the valid indexes are 0, 1 and 2.', scope: 'main', vars: [{ name: 'nums', value: '[1, 2, 3]' }] },
            { line: 4, explain: 'Python evaluates nums[5] — but the last index is 2, so this cannot work.', scope: 'main', vars: [{ name: 'nums', value: '[1, 2, 3]' }] },
            { line: 5, explain: 'An IndexError is raised and Python jumps straight to the matching except.', scope: 'main', vars: [{ name: 'nums', value: '[1, 2, 3]' }] },
            { line: 6, explain: 'The handler prints the fallback message instead of crashing.', scope: 'main', vars: [{ name: 'nums', value: '[1, 2, 3]' }], out: 'no such slot' },
            { line: 8, explain: 'The program continues as if nothing happened.', scope: 'main', vars: [{ name: 'nums', value: '[1, 2, 3]' }], out: 'still running' },
            { line: 8, explain: 'No traceback, no crash — the error was handled.', scope: 'main' },
          ],
        },
        {
          file: 'divide.py',
          code: `try:
    print(10 / 2)
    print(10 / 0)
    print("never reached")
except ZeroDivisionError:
    print("cannot divide by zero")

print("after try")`,
          steps: [
            { line: 1, explain: 'try opens the safety zone.', scope: 'main', vars: [] },
            { line: 2, explain: '10 / 2 works fine and prints 5.0.', scope: 'main', vars: [], out: '5.0' },
            { line: 3, explain: '10 / 0 raises ZeroDivisionError — the rest of the try body is abandoned.', scope: 'main', vars: [] },
            { line: 6, explain: 'The matching except runs: the message prints.', scope: 'main', vars: [], out: 'cannot divide by zero' },
            { line: 8, explain: 'Execution resumes after the whole try/except block.', scope: 'main', vars: [], out: 'after try' },
            { line: 8, explain: 'The program ends normally.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the exceptions',
      caption: 'Click an error name, then click the mistake that raises it.',
      pairs: [
        { left: 'ZeroDivisionError', right: 'Dividing by zero — 5 / 0 raises it instantly' },
        { left: 'IndexError', right: 'Asking a list for a slot that does not exist' },
        { left: 'KeyError', right: 'Reading a dict with a key that was never added' },
        { left: 'ValueError', right: 'The type fits but the value makes no sense, like int("hi")' },
        { left: 'finally', right: 'The block that runs whether or not an error happened' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'This try block contains no bug at all — trace what runs and what never does.',
      file: 'convert.py',
      hint: 'int("12") succeeds, so the except block never runs — but finally always does.',
      code: `try:
    x = int("12")
    print(x + 1)
except ValueError:
    print("bad number")
finally:
    print("done")`,
      output: ['13', 'done'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'try wraps the risky code; except catches the error type you name.',
        'The first failing line abandons the rest of the try body.',
        'finally runs every time — error or not — making it ideal for cleanup.',
        'IndexError, KeyError, ValueError and ZeroDivisionError each name their own cause.',
        'Read tracebacks bottom-up: the last line names the error and where it hit.',
      ],
    },
  ],
};
