import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'blocks-procs-and-lambdas',
  title: 'Blocks, Procs and Lambdas',
  description:
    'Attach chunks of code to method calls, store them in variables as Procs and lambdas, and hand them around like objects.',
  sections: [
    {
      kind: 'intro',
      title: 'Code you can attach and carry',
      lead: 'Blocks are chunks of code glued to method calls — the secret behind each, times and every elegant Ruby loop. Procs and lambdas turn them into objects you can keep.',
      points: [
        {
          heading: 'A Block = Attached Code',
          text: 'Write it between braces { } or do...end and glue it onto any method call.',
        },
        {
          heading: 'yield Runs It',
          text: 'Inside your own method, yield hands control over to the attached block.',
        },
        {
          heading: 'Procs Are Objects',
          text: 'Proc.new wraps a block in an object — store it, pass it, call it later with .call.',
        },
        {
          heading: 'Lambdas Act Like Methods',
          text: 'lambda makes a stricter proc: it counts its arguments and returns like a method.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Blocks in action',
      caption: 'Two little programs: one shows a block running per element, one shows blocks stored as objects.',
      programs: [
        {
          file: 'each_demo.rb',
          code: `[1, 2, 3].each do |n|
  puts n * 2
end
puts "done"`,
          steps: [
            { line: 1, explain: 'each starts: it yields the first element, and the block parameter |n| catches 1.', scope: 'block', vars: [{ name: 'n', value: '1' }] },
            { line: 2, explain: 'The body runs inside the block — puts shows 1 * 2.', scope: 'block', vars: [{ name: 'n', value: '1' }], out: '2' },
            { line: 1, explain: 'Control returns to each, which yields the next element: n is now 2.', scope: 'block', vars: [{ name: 'n', value: '2' }] },
            { line: 2, explain: 'The block runs again — this time it prints 4.', scope: 'block', vars: [{ name: 'n', value: '2' }], out: '4' },
            { line: 1, explain: 'One element left: each yields 3.', scope: 'block', vars: [{ name: 'n', value: '3' }] },
            { line: 2, explain: 'The block prints 6.', scope: 'block', vars: [{ name: 'n', value: '3' }], out: '6' },
            { line: 3, explain: 'The collection is used up — each returns the array and the block-local n disappears.', scope: 'main', vars: [] },
            { line: 4, explain: 'The script ends with one last puts.', scope: 'main', vars: [], out: 'done' },
          ],
        },
        {
          file: 'procs_demo.rb',
          code: `twice = Proc.new { |x| x * 2 }
puts twice.call(5)
thrice = lambda { |n| n * 3 }
puts thrice.call(4)
puts [1, 2, 3].map(&twice)
puts "procs are objects"`,
          steps: [
            { line: 1, explain: 'Proc.new wraps the block in an object and stores it in twice — the code is data now.', scope: 'main', vars: [{ name: 'twice', value: '#<Proc>' }] },
            { line: 2, explain: 'call(5) runs the stored block with x = 5 — it returns 10.', scope: 'main', vars: [{ name: 'twice', value: '#<Proc>' }], out: '10' },
            { line: 3, explain: 'lambda also builds a proc — one that checks argument counts strictly and returns like a method.', scope: 'main', vars: [{ name: 'twice', value: '#<Proc>' }, { name: 'thrice', value: '#<Lambda>' }] },
            { line: 4, explain: 'call(4) runs it: 4 * 3 is 12.', scope: 'main', vars: [{ name: 'twice', value: '#<Proc>' }, { name: 'thrice', value: '#<Lambda>' }], out: '12' },
            { line: 5, explain: '&twice converts the Proc back into a block so map can yield into it — first yield: 1 doubled is 2.', scope: 'block', vars: [{ name: 'twice', value: '#<Proc>' }, { name: 'thrice', value: '#<Lambda>' }], out: '2' },
            { line: 5, explain: 'map yields 2 next — the proc returns 4.', scope: 'block', vars: [{ name: 'twice', value: '#<Proc>' }, { name: 'thrice', value: '#<Lambda>' }], out: '4' },
            { line: 5, explain: 'Last yield: 3 doubled is 6.', scope: 'block', vars: [{ name: 'twice', value: '#<Proc>' }, { name: 'thrice', value: '#<Lambda>' }], out: '6' },
            { line: 6, explain: 'Done — a block you can store, pass and call is just an ordinary object.', scope: 'main', vars: [{ name: 'twice', value: '#<Proc>' }, { name: 'thrice', value: '#<Lambda>' }], out: 'procs are objects' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Watch each walk the array',
      caption: 'each visits the cells one by one and yields every value to your block. Play the script, then drag to orbit.',
      preset: 'array',
      labels: ['1', '2', '3'],
      script: [
        { action: 'highlight', index: 0, note: 'each yields the first element — the block runs once with n = 1.' },
        { action: 'highlight', index: 1, note: 'Control hops back to each, which yields the second element: n = 2.' },
        { action: 'highlight', index: 2, note: 'Last cell: each yields 3, the block runs a third time, then the loop ends.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the callable vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'do ... end', right: 'Block style usually attached to multi-line method calls' },
        { left: 'yield', right: 'Runs the block attached to the current method call' },
        { left: 'Proc.new { }', right: 'Wraps a block in an object you can store and call later' },
        { left: 'lambda { }', right: 'A proc that checks its arguments strictly and returns like a method' },
        { left: '&:upcase', right: 'Symbol-to-proc shortcut — map(&:upcase) calls upcase on every item' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One loop collects a total, one lambda gets reused by map.',
      file: 'blocks.rb',
      hint: 'each runs the block once per element, in order, so total gathers 2 + 4 + 6. map(&double) calls the lambda on every element and collects the results in a new array of two items.',
      code: `total = 0
[2, 4, 6].each do |n|
  total = total + n
end
puts total

double = lambda { |x| x * 2 }
puts double.call(3)
puts [1, 2].map(&double).length`,
      output: ['12', '6', '2'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Attach a block with { } or do...end; the method runs it with yield.',
        'each yields one element at a time; |n| names the parameter that catches it.',
        'Proc.new and lambda turn blocks into objects with a call method.',
        'Lambdas behave like methods: strict arity, return exits the lambda.',
        '&:method is the shortcut for calling one method on every element.',
      ],
    },
  ],
};
