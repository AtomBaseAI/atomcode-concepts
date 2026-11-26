import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'loops-and-iterators-in-ruby',
  title: 'Loops and Iterators',
  description:
    'While loops, times, each and upto — make Ruby repeat the work without copy-pasting a single line.',
  sections: [
    {
      kind: 'intro',
      title: 'Repeat without repeating yourself',
      lead: 'Loops run the same code many times with different data — Ruby gives you a low-level while and a family of elegant iterators.',
      points: [
        {
          heading: 'while',
          text: 'Repeats as long as a condition stays true — check first, run after.',
        },
        {
          heading: 'times',
          text: '3.times { } runs a block exactly three times, counting from 0.',
        },
        {
          heading: 'each',
          text: 'Walks a collection and hands you one element per pass.',
        },
        {
          heading: 'upto',
          text: '1.upto(5) counts up number by number.',
        },
        {
          heading: 'break',
          text: 'Bail out of any loop the moment you are done.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Watching loops turn',
      caption: 'A while loop re-checks its condition every pass; iterators yield one value at a time.',
      programs: [
        {
          file: 'countdown.rb',
          code: `count = 3

while count > 0
  puts count
  count = count - 1
end

puts "Liftoff!"`,
          steps: [
            { line: 1, explain: 'count gets 3.', scope: 'main', vars: [{ name: 'count', value: '3' }] },
            { line: 3, explain: 'while checks count > 0: true — step into the body.', scope: 'main', vars: [{ name: 'count', value: '3' }] },
            { line: 4, explain: 'The body prints the current count.', scope: 'main', vars: [{ name: 'count', value: '3' }], out: '3' },
            { line: 5, explain: 'count drops to 2 — this line is what moves the loop toward its end.', scope: 'main', vars: [{ name: 'count', value: '2' }] },
            { line: 3, explain: 'Back at the top: 2 > 0 is still true, so the body runs again.', scope: 'main', vars: [{ name: 'count', value: '2' }] },
            { line: 4, explain: 'Print 2.', scope: 'main', vars: [{ name: 'count', value: '2' }], out: '2' },
            { line: 5, explain: 'count drops to 1.', scope: 'main', vars: [{ name: 'count', value: '1' }] },
            { line: 3, explain: '1 > 0 is true — one more pass.', scope: 'main', vars: [{ name: 'count', value: '1' }] },
            { line: 4, explain: 'Print 1.', scope: 'main', vars: [{ name: 'count', value: '1' }], out: '1' },
            { line: 5, explain: 'count drops to 0.', scope: 'main', vars: [{ name: 'count', value: '0' }] },
            { line: 3, explain: '0 > 0 is false — the loop finally exits.', scope: 'main', vars: [{ name: 'count', value: '0' }] },
            { line: 8, explain: 'The first line after end runs once the loop is done.', scope: 'main', vars: [{ name: 'count', value: '0' }], out: 'Liftoff!' },
          ],
        },
        {
          file: 'iterators.rb',
          code: `3.times do |i|
  puts "lap #{i}"
end

1.upto(3) do |n|
  puts n * 10
end`,
          steps: [
            { line: 1, explain: 'times starts: it yields the first number, and |i| catches 0.', scope: 'block', vars: [{ name: 'i', value: '0' }] },
            { line: 2, explain: 'The block runs with i = 0 — times counts from zero.', scope: 'block', vars: [{ name: 'i', value: '0' }], out: 'lap 0' },
            { line: 1, explain: 'times yields again: i is now 1.', scope: 'block', vars: [{ name: 'i', value: '1' }] },
            { line: 2, explain: 'Second pass prints lap 1.', scope: 'block', vars: [{ name: 'i', value: '1' }], out: 'lap 1' },
            { line: 1, explain: 'Last yield: i is 2 — three passes total for 3.times.', scope: 'block', vars: [{ name: 'i', value: '2' }] },
            { line: 2, explain: 'Third pass prints lap 2.', scope: 'block', vars: [{ name: 'i', value: '2' }], out: 'lap 2' },
            { line: 5, explain: 'Now upto starts from 1: |n| catches 1.', scope: 'block', vars: [{ name: 'n', value: '1' }] },
            { line: 6, explain: 'The block computes 1 * 10.', scope: 'block', vars: [{ name: 'n', value: '1' }], out: '10' },
            { line: 5, explain: 'upto moves to 2.', scope: 'block', vars: [{ name: 'n', value: '2' }] },
            { line: 6, explain: '2 * 10 prints.', scope: 'block', vars: [{ name: 'n', value: '2' }], out: '20' },
            { line: 5, explain: 'upto reaches its end value: n is 3.', scope: 'block', vars: [{ name: 'n', value: '3' }] },
            { line: 6, explain: '3 * 10 prints — upto includes the end number, then stops.', scope: 'block', vars: [{ name: 'n', value: '3' }], out: '30' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the loop tools',
      caption: 'Click a tool, then click what it does to lock the pair.',
      pairs: [
        { left: 'while', right: 'Repeats while a condition stays true' },
        { left: 'times', right: 'Runs a block an exact number of times, counting from 0' },
        { left: 'each', right: 'Visits every element of a collection' },
        { left: 'upto', right: 'Counts up from one number to another, end included' },
        { left: 'break', right: 'Exits a loop immediately' },
        { left: 'loop do', right: 'Repeats forever until you break out' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A classic accumulator loop — and a sneaky look at what n is afterwards.',
      file: 'total.rb',
      hint: 'The loop adds 1 + 2 + 3 + 4 into total. It exits only after the check fails — and by then n had already been bumped to 5.',
      code: `total = 0
n = 1

while n <= 4
  total = total + n
  n = n + 1
end

puts total
puts n`,
      output: ['10', '5'],
    },
    {
      kind: 'pipeline',
      title: 'The life of one loop pass',
      caption: 'Every while pass takes the same four-step journey — until the check says no.',
      stages: [
        {
          id: 'check',
          label: 'Check condition',
          sub: 'count > 0?',
          detail: 'The while line is the gatekeeper: true means enter, false means the loop is over.',
        },
        {
          id: 'body',
          label: 'Run the body',
          sub: 'do the work',
          detail: 'Everything between while and end runs once — printing, counting, whatever the job is.',
        },
        {
          id: 'update',
          label: 'Update the value',
          sub: 'count = count - 1',
          detail: 'Something inside the body must move the condition toward false, or the loop never ends.',
        },
        {
          id: 'back',
          label: 'Back to the top',
          sub: 'and re-test',
          detail: 'Control jumps back to the while line, which re-checks the condition with fresh values.',
        },
        {
          id: 'exit',
          label: 'Condition false',
          sub: 'loop exits',
          detail: 'The first time the check fails, Ruby skips the body and continues after end.',
        },
      ],
      finalLabel: 'Liftoff!',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'while repeats until its condition turns false — re-checked every pass.',
        'Something in the body must move the condition toward false, or you loop forever.',
        'times counts from 0; upto counts from the start number and includes the end.',
        'each visits every element of a collection, one pass per element.',
        'break exits any loop immediately.',
      ],
    },
  ],
};
