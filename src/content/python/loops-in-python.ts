import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'loops-in-python',
  title: 'Loops',
  description:
    'Loops do the boring work — trace for and while as they count, accumulate and repeat without copy-paste.',
  sections: [
    {
      kind: 'intro',
      title: 'Repeat without repeating yourself',
      lead: 'Loops let a few lines do the work of hundreds — for walks a sequence, while watches a condition.',
      points: [
        {
          heading: 'for = Visitor',
          text: 'for i in range(3) hands i the values 0, 1 and 2 — one visit per value.',
        },
        {
          heading: 'range = Number Factory',
          text: 'range(1, 4) yields 1, 2, 3 — it starts at the first number and stops before the second.',
        },
        {
          heading: 'while = Watchman',
          text: 'Repeats the body as long as the condition stays True; it re-checks before every pass.',
        },
        {
          heading: 'Update or Loop Forever',
          text: 'Inside a while, something must move the condition toward False — like count = count - 1.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Two loops, step by step',
      caption: 'Watch i change on every pass of the for loop — and the while loop re-check its condition each round.',
      programs: [
        {
          file: 'count.py',
          code: `total = 0

for i in range(1, 4):
    total = total + i
    print(f"i={i} total={total}")

print(f"sum: {total}")`,
          steps: [
            { line: 1, explain: 'total starts at 0 — the accumulator that will collect the sum.', scope: 'main', vars: [{ name: 'total', value: '0' }] },
            { line: 3, explain: 'range(1, 4) yields 1, 2, 3 — the loop starts with i = 1.', scope: 'main', vars: [{ name: 'total', value: '0' }, { name: 'i', value: '1' }] },
            { line: 4, explain: 'total = total + i adds the current i: 0 + 1 = 1.', scope: 'main', vars: [{ name: 'total', value: '1' }, { name: 'i', value: '1' }] },
            { line: 5, explain: 'The f-string shows both values on one line.', scope: 'main', vars: [{ name: 'total', value: '1' }, { name: 'i', value: '1' }], out: 'i=1 total=1' },
            { line: 3, explain: 'One pass done — the for line pulls the next value: i becomes 2.', scope: 'main', vars: [{ name: 'total', value: '1' }, { name: 'i', value: '2' }] },
            { line: 4, explain: 'total grows: 1 + 2 = 3.', scope: 'main', vars: [{ name: 'total', value: '3' }, { name: 'i', value: '2' }] },
            { line: 5, explain: 'Second line of output.', scope: 'main', vars: [{ name: 'total', value: '3' }, { name: 'i', value: '2' }], out: 'i=2 total=3' },
            { line: 3, explain: 'The for line pulls the last value: i becomes 3.', scope: 'main', vars: [{ name: 'total', value: '3' }, { name: 'i', value: '3' }] },
            { line: 4, explain: 'total grows again: 3 + 3 = 6.', scope: 'main', vars: [{ name: 'total', value: '6' }, { name: 'i', value: '3' }] },
            { line: 5, explain: 'Third line of output — the range is used up.', scope: 'main', vars: [{ name: 'total', value: '6' }, { name: 'i', value: '3' }], out: 'i=3 total=6' },
            { line: 7, explain: 'The loop is over, so the line after it prints the final sum — and the program ends.', scope: 'main', vars: [{ name: 'total', value: '6' }, { name: 'i', value: '3' }], out: 'sum: 6' },
          ],
        },
        {
          file: 'timer.py',
          code: `count = 3

while count > 0:
    print(count)
    count = count - 1

print("Liftoff!")`,
          steps: [
            { line: 1, explain: 'count starts at 3.', scope: 'main', vars: [{ name: 'count', value: '3' }] },
            { line: 3, explain: 'First check: 3 > 0 is True — enter the body.', scope: 'main', vars: [{ name: 'count', value: '3' }] },
            { line: 4, explain: 'print shows the current count.', scope: 'main', vars: [{ name: 'count', value: '3' }], out: '3' },
            { line: 5, explain: 'count = count - 1 moves the condition toward False: count becomes 2.', scope: 'main', vars: [{ name: 'count', value: '2' }] },
            { line: 3, explain: 'Back to the check: 2 > 0 is True — go again.', scope: 'main', vars: [{ name: 'count', value: '2' }] },
            { line: 4, explain: 'Second pass prints 2.', scope: 'main', vars: [{ name: 'count', value: '2' }], out: '2' },
            { line: 5, explain: 'count drops to 1.', scope: 'main', vars: [{ name: 'count', value: '1' }] },
            { line: 3, explain: '1 > 0 is still True.', scope: 'main', vars: [{ name: 'count', value: '1' }] },
            { line: 4, explain: 'Third pass prints 1.', scope: 'main', vars: [{ name: 'count', value: '1' }], out: '1' },
            { line: 5, explain: 'count drops to 0.', scope: 'main', vars: [{ name: 'count', value: '0' }] },
            { line: 3, explain: '0 > 0 is False — the loop exits without running the body.', scope: 'main', vars: [{ name: 'count', value: '0' }] },
            { line: 7, explain: 'The line after the loop runs, and the program ends.', scope: 'main', vars: [{ name: 'count', value: '0' }], out: 'Liftoff!' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How a while loop thinks',
      caption: 'A while loop re-checks its condition after every pass — the arrow looping back IS the loop.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 55, shape: 'round' },
        { id: 'check', label: 'count > 0 ?', x: 450, y: 175, shape: 'diamond' },
        { id: 'body', label: 'Count down', sub: 'print, count = count - 1', x: 450, y: 315, shape: 'rect' },
        { id: 'after', label: 'Print Liftoff!', x: 770, y: 315, shape: 'rect' },
        { id: 'end', label: 'End', x: 450, y: 440, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'body', label: 'yes' },
        { from: 'body', to: 'check' },
        { from: 'check', to: 'after', label: 'no' },
        { from: 'after', to: 'end' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Inside range(1, 4)',
      caption: 'range is a number factory: press Run and watch it hand out values one pass at a time.',
      stages: [
        {
          id: 'ask',
          label: 'range(1, 4)',
          sub: 'a number factory',
          detail: 'Calling range(1, 4) does not build a list — it creates a lazy iterator ready to hand out numbers one at a time.',
        },
        {
          id: 'start',
          label: 'Start at 1',
          detail: 'The first argument is the starting value, so the first hand-out will be 1.',
        },
        {
          id: 'yield',
          label: 'Yield + step',
          detail: 'Each pass of the for loop pulls the current number, then the iterator adds the step — 1 by default.',
        },
        {
          id: 'stop',
          label: 'Stop before 4',
          detail: 'The second argument is the exclusive end. After yielding 3, the next value would be 4 — so the iterator stops.',
        },
        {
          id: 'empty',
          label: 'Iterator empty',
          detail: 'No numbers are left, so the for loop ends and the program moves to the line after the loop.',
        },
      ],
      finalLabel: '1, 2, 3',
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'String repetition meets a range — trace each pass before you guess.',
      file: 'repeat.py',
      hint: 'range(1, 3) yields 1 and 2 — the end value is excluded. "ab" * n repeats the string n times.',
      code: `word = "ab"

for n in range(1, 3):
    print(word * n)

print(len(word * 3))`,
      output: ['ab', 'abab', '6'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'range(1, 4) yields 1, 2, 3 — the end value is always excluded.',
        'for walks any sequence; while repeats until its condition turns False.',
        'The loop line is re-highlighted on every pass — that re-check IS the loop.',
        'Every while needs an update inside the body, or it never stops.',
        'Accumulate with a total variable: start at 0 and add inside the loop.',
      ],
    },
  ],
};
