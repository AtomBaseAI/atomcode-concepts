import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'symbols-and-ranges',
  title: 'Symbols and Ranges',
  description:
    "Symbols are Ruby's lightweight names; ranges are number spans — small types you will use every day.",
  sections: [
    {
      kind: 'intro',
      title: 'Small types, big habits',
      lead: 'Two tiny types appear everywhere in Ruby code: symbols name things, ranges describe spans of values.',
      points: [
        {
          heading: 'Symbols: :word',
          text: 'A symbol is a lightweight constant name — the same :word is always the same object.',
        },
        {
          heading: 'Where symbols shine',
          text: 'Hash keys and method names are symbols under the hood: :name, :level, :each.',
        },
        {
          heading: 'Ranges: 1..5',
          text: 'A range is a span of values with a start and an end — numbers, letters, more.',
        },
        {
          heading: 'Two dots vs three',
          text: '1..5 includes 5; 1...5 stops at 4 — the extra dot leaves the end out.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Symbols and ranges running',
      caption: 'A symbol prints without its colon; a range answers include? and walks itself with each.',
      programs: [
        {
          file: 'spans.rb',
          code: `status = :active

puts status
puts status.class

dice = 1..6

puts dice.include?(4)

dice.each do |n|
  puts "roll #{n}"
end`,
          steps: [
            { line: 1, explain: 'status gets the Symbol :active.', scope: 'main', vars: [{ name: 'status', value: ':active' }] },
            { line: 3, explain: 'puts prints a symbol without the colon — the text is just active.', scope: 'main', vars: [{ name: 'status', value: ':active' }], out: 'active' },
            { line: 4, explain: 'Its class is Symbol.', scope: 'main', vars: [{ name: 'status', value: ':active' }], out: 'Symbol' },
            { line: 6, explain: 'dice gets the range 1..6 — every number from 1 to 6, ends included.', scope: 'main', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }] },
            { line: 8, explain: 'include? asks the range a question: yes, 4 lies between 1 and 6.', scope: 'main', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }], out: 'true' },
            { line: 10, explain: 'each starts at the beginning of the range: |n| catches 1.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '1' }] },
            { line: 11, explain: 'First roll.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '1' }], out: 'roll 1' },
            { line: 10, explain: 'each moves to 2.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '2' }] },
            { line: 11, explain: 'Second roll.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '2' }], out: 'roll 2' },
            { line: 10, explain: 'each moves to 3.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '3' }] },
            { line: 11, explain: 'Third roll.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '3' }], out: 'roll 3' },
            { line: 10, explain: 'each moves to 4.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '4' }] },
            { line: 11, explain: 'Fourth roll.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '4' }], out: 'roll 4' },
            { line: 10, explain: 'each moves to 5.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '5' }] },
            { line: 11, explain: 'Fifth roll.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '5' }], out: 'roll 5' },
            { line: 10, explain: 'each reaches the end of the range: n is 6.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '6' }] },
            { line: 11, explain: 'Last roll — the range is used up.', scope: 'block', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }, { name: 'n', value: '6' }], out: 'roll 6' },
            { line: 12, explain: 'each is done and control returns to main.', scope: 'main', vars: [{ name: 'status', value: ':active' }, { name: 'dice', value: '1..6' }] },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Is a number inside a range?',
      caption: 'include? asks two questions in a row — both must say yes before the value counts as inside.',
      nodes: [
        { id: 'ask', label: 'Range check', sub: '(1..10).include?(7)', x: 100, y: 70, shape: 'round' },
        { id: 'lo', label: '7 >= 1?', sub: 'past the start?', x: 400, y: 70, shape: 'diamond' },
        { id: 'hi', label: '7 <= 10?', sub: 'before the end?', x: 400, y: 250, shape: 'diamond' },
        { id: 'inside', label: 'Included!', sub: 'returns true', x: 700, y: 250, shape: 'rect' },
        { id: 'outside', label: 'Not included', sub: 'returns false', x: 700, y: 430, shape: 'rect' },
      ],
      edges: [
        { from: 'ask', to: 'lo' },
        { from: 'lo', to: 'hi', label: 'yes' },
        { from: 'lo', to: 'outside', label: 'no' },
        { from: 'hi', to: 'inside', label: 'yes' },
        { from: 'hi', to: 'outside', label: 'no' },
      ],
    },
    {
      kind: 'match',
      title: 'Match symbols and ranges',
      caption: 'Click an expression, then click what it is to lock the pair.',
      pairs: [
        { left: ':name', right: 'A Symbol — an immutable, reusable name' },
        { left: '"name"', right: 'A String — mutable text, heavier than a symbol' },
        { left: '1..5', right: 'An inclusive range: 1, 2, 3, 4, 5' },
        { left: '1...5', right: 'An exclusive range: 1, 2, 3, 4 — 5 is left out' },
        { left: 'include?(3)', right: 'true when 3 lies inside the range' },
        { left: 'to_a', right: 'Expands a range into a full array' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Identity check: two strings, two objects — but one symbol, forever the same.',
      file: 'identity.rb',
      hint: 'Every :ruby in your program is the same object, but each "ruby" literal is a fresh string with its own identity. And 1...4 excludes the endpoint, so 4 is not inside — only 1, 2, 3 are.',
      code: `s = :ruby

puts s.class
puts s == :ruby
puts "ruby".object_id == "ruby".object_id
puts :ruby.object_id == :ruby.object_id

r = 1...4
puts r.include?(4)
puts r.to_a.length`,
      output: ['Symbol', 'true', 'false', 'true', 'false', '3'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        ':name is a Symbol — an immutable name, always the same object.',
        'Symbols are perfect hash keys; strings are for text you build and change.',
        '1..5 includes both ends; 1...5 excludes the last number.',
        'Ranges answer include?, expand with to_a and iterate with each.',
        'A symbol prints without its colon: puts :active shows active.',
      ],
    },
  ],
};
