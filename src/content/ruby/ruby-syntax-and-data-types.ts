import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'ruby-syntax-and-data-types',
  title: 'Ruby Syntax and Data Types',
  description:
    'puts, variables and the core values — Integer, Float, String, Symbol, true, false and nil — all in one tour.',
  sections: [
    {
      kind: 'intro',
      title: 'The building blocks',
      lead: 'Ruby lines are short and friendly: print values with puts, store them in variables, and never declare a type.',
      points: [
        {
          heading: 'puts prints a line',
          text: 'puts takes any value, prints it and moves the cursor to the next line.',
        },
        {
          heading: 'Variables just happen',
          text: 'Write name = "Ada" and the variable exists — there is no type to declare, ever.',
        },
        {
          heading: 'The core value family',
          text: 'Integer, Float, String, Symbol, true/false and nil cover almost everything you touch at first.',
        },
        {
          heading: 'Comments with #',
          text: 'Anything after # on a line is a note for humans — Ruby skips right past it.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How Ruby reads one line',
      caption: 'Every line gets checked, evaluated and printed — and one bad character can stop the show.',
      nodes: [
        { id: 'read', label: 'Read a line', sub: 'top to bottom', x: 130, y: 70, shape: 'rect' },
        { id: 'ok', label: 'Valid syntax?', x: 430, y: 70, shape: 'diamond' },
        { id: 'err', label: 'Error + stop', sub: 'read the message', x: 730, y: 70, shape: 'rect' },
        { id: 'eval', label: 'Evaluate the line', sub: 'compute the value', x: 430, y: 230, shape: 'rect' },
        { id: 'store', label: 'Store in variables', sub: 'if there is an =', x: 430, y: 380, shape: 'rect' },
        { id: 'print', label: 'puts prints a line', sub: 'value + newline', x: 730, y: 380, shape: 'rect' },
      ],
      edges: [
        { from: 'read', to: 'ok' },
        { from: 'ok', to: 'eval', label: 'yes' },
        { from: 'ok', to: 'err', label: 'no' },
        { from: 'eval', to: 'store' },
        { from: 'store', to: 'print' },
        { from: 'print', to: 'read', label: 'next' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Variables and values in action',
      caption: 'Press play — every value lands in a variable and puts writes it to the console.',
      programs: [
        {
          file: 'variables.rb',
          code: `name = "Ada"
age = 14
height = 1.55
likes_ruby = true

puts name
puts age
puts height
puts likes_ruby
puts age + 1`,
          steps: [
            { line: 1, explain: 'name now points to the String "Ada".', scope: 'main', vars: [{ name: 'name', value: 'Ada' }] },
            { line: 2, explain: 'age points to 14 — a whole number, so an Integer.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }] },
            { line: 3, explain: 'height points to 1.55 — the decimal point makes it a Float.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }, { name: 'height', value: '1.55' }] },
            { line: 4, explain: 'likes_ruby holds one of the two Booleans: true.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }, { name: 'height', value: '1.55' }, { name: 'likes_ruby', value: 'true' }] },
            { line: 6, explain: 'puts prints the value that name points to.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }, { name: 'height', value: '1.55' }, { name: 'likes_ruby', value: 'true' }], out: 'Ada' },
            { line: 7, explain: 'puts prints the Integer 14.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }, { name: 'height', value: '1.55' }, { name: 'likes_ruby', value: 'true' }], out: '14' },
            { line: 8, explain: 'The Float prints with its decimal point.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }, { name: 'height', value: '1.55' }, { name: 'likes_ruby', value: 'true' }], out: '1.55' },
            { line: 9, explain: 'Booleans print as plain true or false.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }, { name: 'height', value: '1.55' }, { name: 'likes_ruby', value: 'true' }], out: 'true' },
            { line: 10, explain: 'Ruby does the math first: 14 + 1 is 15, and puts shows it.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'age', value: '14' }, { name: 'height', value: '1.55' }, { name: 'likes_ruby', value: 'true' }], out: '15' },
          ],
        },
        {
          file: 'types.rb',
          code: `puts 42.class
puts 3.14.class
puts "hi".class
puts :ruby.class
puts true.class`,
          steps: [
            { line: 1, explain: 'Whole numbers are Integer objects.', scope: 'main', vars: [], out: 'Integer' },
            { line: 2, explain: 'Numbers with a decimal point are Floats.', scope: 'main', vars: [], out: 'Float' },
            { line: 3, explain: 'Quoted text is a String.', scope: 'main', vars: [], out: 'String' },
            { line: 4, explain: 'A colon in front makes a Symbol — a compact immutable name.', scope: 'main', vars: [], out: 'Symbol' },
            { line: 5, explain: 'true belongs to TrueClass — Booleans are objects too.', scope: 'main', vars: [], out: 'TrueClass' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the value types',
      caption: 'Click a value, then click its type to lock the pair.',
      pairs: [
        { left: '42', right: 'an Integer — whole numbers, no decimal point' },
        { left: '"Ada"', right: 'a String — text wrapped in quotes' },
        { left: '3.14', right: 'a Float — a number with a decimal point' },
        { left: ':ruby', right: 'a Symbol — a short immutable name' },
        { left: 'true / false', right: 'the two Boolean values' },
        { left: 'nil', right: '"nothing here" — the absence of a value' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Variables can be reassigned — but old copies do not follow along.',
      file: 'counter.rb',
      hint: 'count walks 3 → 7 → 14, one assignment at a time. And every value knows its class — a plain number answers Integer.',
      code: `count = 3
count = count + 4
count = count * 2

puts count
puts count.class`,
      output: ['14', 'Integer'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Variables appear the first time you assign them — no declarations.',
        'puts prints any value and adds a newline.',
        '42 is an Integer, 3.14 a Float, "text" a String, :word a Symbol.',
        'true, false and nil are values too — nil means "nothing here".',
        'Ask any value for .class to see what it is.',
      ],
    },
  ],
};
