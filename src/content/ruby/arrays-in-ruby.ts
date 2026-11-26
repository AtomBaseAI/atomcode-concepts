import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'arrays-in-ruby',
  title: 'Arrays',
  description:
    "Store ordered lists of values, grab anything by index, push new items on and walk everything with each.",
  sections: [
    {
      kind: 'intro',
      title: 'One variable, many values',
      lead: 'An array is an ordered box of values in a single variable — the everyday workhorse for lists of anything.',
      points: [
        {
          heading: 'Ordered lists',
          text: 'An array keeps its values in order: ["apple", "banana", "cherry"].',
        },
        {
          heading: 'Zero-based index',
          text: 'fruits[0] is the first item — counting starts at zero, not one.',
        },
        {
          heading: 'Grow with push',
          text: 'fruits.push("date") appends to the end; length reports how many you have.',
        },
        {
          heading: 'each walks it all',
          text: 'One block pass per element, in order — the friendliest way to visit everything.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Indexing, pushing and each',
      caption: 'Watch an array grow, then let each visit every element one by one.',
      programs: [
        {
          file: 'fruits.rb',
          code: `fruits = ["apple", "banana", "cherry"]

puts fruits[0]
puts fruits[2]
puts fruits.length

fruits.push("date")
puts fruits[3]

fruits.each do |f|
  puts "I like #{f}"
end`,
          steps: [
            { line: 1, explain: 'fruits starts with three strings, kept in order.', scope: 'main', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry"]' }] },
            { line: 3, explain: 'Index 0 is the first element — arrays count from zero.', scope: 'main', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry"]' }], out: 'apple' },
            { line: 4, explain: 'Index 2 is the third element.', scope: 'main', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry"]' }], out: 'cherry' },
            { line: 5, explain: 'length counts the elements: 3.', scope: 'main', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry"]' }], out: '3' },
            { line: 7, explain: 'push appends "date" — the array grows to four elements.', scope: 'main', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }] },
            { line: 8, explain: 'Index 3 now reads the newest element.', scope: 'main', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }], out: 'date' },
            { line: 10, explain: 'each starts: it yields the first element and |f| catches "apple".', scope: 'block', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }, { name: 'f', value: 'apple' }] },
            { line: 11, explain: 'The block runs for "apple".', scope: 'block', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }, { name: 'f', value: 'apple' }], out: 'I like apple' },
            { line: 10, explain: 'each yields the next element: f is "banana".', scope: 'block', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }, { name: 'f', value: 'banana' }] },
            { line: 11, explain: 'Second pass.', scope: 'block', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }, { name: 'f', value: 'banana' }], out: 'I like banana' },
            { line: 10, explain: 'each yields "cherry".', scope: 'block', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }, { name: 'f', value: 'cherry' }] },
            { line: 11, explain: 'Third pass.', scope: 'block', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }, { name: 'f', value: 'cherry' }], out: 'I like cherry' },
            { line: 12, explain: 'All elements visited — each is done and control returns to main.', scope: 'main', vars: [{ name: 'fruits', value: '["apple", "banana", "cherry", "date"]' }] },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'An array in memory',
      caption: 'Cells sit side by side, each with a number. Play the script, then drag to orbit.',
      preset: 'array',
      labels: ['apple', 'banana', 'cherry'],
      script: [
        { action: 'highlight', index: 0, note: 'Index 0 holds "apple" — arrays start counting at zero.' },
        { action: 'highlight', index: 2, note: 'Index 2 is the third cell: "cherry". Length 3 means indexes 0 to 2.' },
        { action: 'write', index: 3, value: 'date', note: 'push("date") appends a brand-new fourth cell at the end.' },
        { action: 'highlight', index: 3, note: 'fruits[3] reads "date" — the array grew to length 4.' },
        { action: 'write', index: 0, value: 'apricot', note: 'Assigning fruits[0] = "apricot" overwrites just that one cell.' },
        { action: 'highlight', index: 0, note: 'The old "apple" is gone — one cell holds exactly one value.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the array moves',
      caption: 'Click an expression, then click what it does to lock the pair.',
      pairs: [
        { left: 'fruits[0]', right: 'The first element — arrays count from zero' },
        { left: 'push("x")', right: 'Appends x to the end of the array' },
        { left: 'length', right: 'How many elements the array holds' },
        { left: 'each', right: 'Runs a block once per element, in order' },
        { left: 'fruits[-1]', right: 'A negative index counts from the end' },
        { left: 'first / last', right: 'Shortcut for element 0 and element length - 1' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Add up an array — including the element you just pushed.',
      file: 'sum.rb',
      hint: 'each adds every element into total, in order — including the 16 you pushed. 4 + 8 + 15 + 16 = 43.',
      code: `nums = [4, 8, 15]

puts nums.length
puts nums[1]
puts nums[0] + nums[2]

nums.push(16)
puts nums.last

total = 0
nums.each { |n| total = total + n }
puts total`,
      output: ['3', '8', '19', '16', '43'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Arrays keep order; index 0 is the first element.',
        'push appends, length counts, last grabs the final element.',
        'each runs a block once per element — no index bookkeeping needed.',
        'A negative index counts from the end: fruits[-1] is the last item.',
        'One cell holds exactly one value — assigning overwrites it.',
      ],
    },
  ],
};
