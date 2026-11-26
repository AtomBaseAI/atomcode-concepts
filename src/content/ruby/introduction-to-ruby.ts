import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-ruby',
  title: 'Introduction to Ruby',
  description:
    'Meet the language built for developer happiness — from a 1995 hobby project to the Ruby 3 era.',
  sections: [
    {
      kind: 'intro',
      title: 'Why learn Ruby?',
      lead: 'Ruby was designed to make programmers happy — an elegant, object-oriented language that feels like sketching.',
      points: [
        {
          heading: 'Designed for Happiness',
          text: 'Matz built Ruby around human joy first and machine convenience second.',
        },
        {
          heading: 'Elegant Syntax',
          text: 'Parentheses are optional and code reads like sentences: 3.times { print "hi" }.',
        },
        {
          heading: 'Everything is an Object',
          text: 'Numbers, strings, even nil — every value has methods you can call.',
        },
        {
          heading: 'Web Famous',
          text: 'Ruby on Rails powers giants like GitHub and Shopify around the world.',
        },
      ],
      timeline: [
        { tag: '1995', title: 'Ruby 0.95', text: 'Yukihiro "Matz" Matsumoto releases the first public version in Japan.' },
        { tag: '1998', title: 'Ruby 1.0', text: 'The language stabilizes — elegant, fully object-oriented, made for humans.' },
        { tag: '2005', title: 'Rails boom', text: 'Ruby on Rails turns Ruby into a web-development superstar.' },
        { tag: '2007', title: 'Ruby 1.9 + YARV', text: 'A brand-new virtual machine makes Ruby dramatically faster.' },
        { tag: '2020s', title: 'Ruby 3 speed', text: 'Ruby 3 ships the promised big speedups and keeps maturing type tools like RBS.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How Ruby code runs',
      caption: 'Press Run and watch hello.rb travel through the interpreter — Ruby also skips any manual build step.',
      stages: [
        {
          id: 'source',
          label: 'Source Code',
          sub: 'hello.rb',
          detail: 'You write Ruby in a .rb text file. To run it you only need the ruby command — nothing to build first.',
        },
        {
          id: 'parser',
          label: 'Parser',
          sub: 'tokenizes + parses',
          detail: 'The interpreter reads the file, breaks it into tokens and parses them into a syntax tree that represents your program.',
        },
        {
          id: 'yarv',
          label: 'YARV VM',
          sub: 'bytecode compile',
          detail: 'The tree is compiled into bytecode for YARV — Yet Another Ruby Virtual Machine, the engine inside modern Ruby.',
        },
        {
          id: 'instr',
          label: 'Instructions',
          sub: 'stack machine',
          detail: 'YARV executes the bytecode one instruction at a time, pushing and popping values on an internal stack.',
        },
        {
          id: 'output',
          label: 'Output',
          sub: 'console',
          detail: 'puts writes each finished line to the console. When the last line runs, the interpreter exits.',
        },
      ],
      finalLabel: 'Runs with one command',
    },
    {
      kind: 'stepper',
      title: 'Your first Ruby program',
      caption: 'Press play — variables appear and puts writes to the console line by line.',
      programs: [
        {
          file: 'hello.rb',
          code: `# hello.rb
print "Your name: "
name = gets.chomp
greeting = "Hi, " + name + "!"
puts greeting
puts "Ruby makes this fun."`,
          steps: [
            { line: 1, explain: 'Comments start with # — the interpreter skips straight over this line.', scope: 'main', vars: [] },
            { line: 2, explain: 'print writes the prompt but stays on the same line — no newline.', scope: 'main', vars: [], out: 'Your name: ' },
            { line: 3, explain: 'gets pauses and reads what the user types (say "Ada"); chomp strips the newline off the end.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }] },
            { line: 4, explain: 'Strings join with + — greeting now reads "Hi, Ada!".', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'greeting', value: 'Hi, Ada!' }] },
            { line: 5, explain: 'puts prints the greeting and adds a newline.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'greeting', value: 'Hi, Ada!' }], out: 'Hi, Ada!' },
            { line: 6, explain: 'One last puts — and the script ends by itself.', scope: 'main', vars: [{ name: 'name', value: 'Ada' }, { name: 'greeting', value: 'Hi, Ada!' }], out: 'Ruby makes this fun.' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the Ruby tools',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'ruby hello.rb', right: 'Runs the file directly with the interpreter' },
        { left: 'puts', right: 'Prints a value and adds a newline' },
        { left: 'gets.chomp', right: 'Reads typed input and strips the trailing newline' },
        { left: 'irb', right: 'Interactive Ruby shell for trying code line by line' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Strings can do surprising things — think about precedence first.',
      file: 'guess.rb',
      hint: 'Multiplication binds tighter than addition, so "na" * 2 repeats first. And "1" + "2" glues text — it does not add numbers.',
      code: `word = "ba" + "na" * 2
puts word
puts word + "!"
puts "1" + "2"`,
      output: ['banana', 'banana!', '12'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'ruby hello.rb runs the file directly: parse → compile to YARV bytecode → execute.',
        'puts adds a newline; print does not.',
        'gets.chomp reads typed input and strips the trailing newline.',
        'irb is the interactive Ruby shell — perfect for experiments.',
      ],
    },
  ],
};
