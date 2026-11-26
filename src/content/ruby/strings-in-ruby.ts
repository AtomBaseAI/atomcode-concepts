import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'strings-in-ruby',
  title: 'Strings',
  description:
    "Quotes, interpolation and a toolbox of methods — bend text into any shape with Ruby's friendliest type.",
  sections: [
    {
      kind: 'intro',
      title: 'Working with words',
      lead: 'Strings hold text — and Ruby gives them a toolbox of methods plus the elegant #{...} interpolation trick.',
      points: [
        {
          heading: 'Quotes make strings',
          text: 'Single or double quotes both work — but only "..." interpolates.',
        },
        {
          heading: 'Interpolation #{...}',
          text: 'Drops any Ruby expression straight into the text, results included.',
        },
        {
          heading: 'Methods on tap',
          text: 'upcase, length, reverse and friends return brand-new strings.',
        },
        {
          heading: 'Strings do math too',
          text: '+ glues two strings together; * repeats one: "ha" * 3 is "hahaha".',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Interpolation and friends',
      caption: 'One little string gets copied, counted and reversed — watch which methods change it and which do not.',
      programs: [
        {
          file: 'words.rb',
          code: `name = "ada"
greeting = "Hi, #{name}!"

puts greeting
puts name.upcase
puts name.length
puts greeting.reverse
puts "ha " * 3`,
          steps: [
            { line: 1, explain: 'name points to the lowercase String "ada".', scope: 'main', vars: [{ name: 'name', value: 'ada' }] },
            { line: 2, explain: 'The #{name} inside the double quotes is evaluated and "ada" is dropped into the text.', scope: 'main', vars: [{ name: 'name', value: 'ada' }, { name: 'greeting', value: 'Hi, ada!' }] },
            { line: 4, explain: 'puts prints the finished greeting.', scope: 'main', vars: [{ name: 'name', value: 'ada' }, { name: 'greeting', value: 'Hi, ada!' }], out: 'Hi, ada!' },
            { line: 5, explain: 'upcase returns a NEW all-caps copy — name itself is untouched.', scope: 'main', vars: [{ name: 'name', value: 'ada' }, { name: 'greeting', value: 'Hi, ada!' }], out: 'ADA' },
            { line: 6, explain: 'length counts characters: 3.', scope: 'main', vars: [{ name: 'name', value: 'ada' }, { name: 'greeting', value: 'Hi, ada!' }], out: '3' },
            { line: 7, explain: 'reverse builds a backwards copy — it does not flip greeting in place.', scope: 'main', vars: [{ name: 'name', value: 'ada' }, { name: 'greeting', value: 'Hi, ada!' }], out: '!ada ,iH' },
            { line: 8, explain: '* repeats the string three times, spaces included.', scope: 'main', vars: [{ name: 'name', value: 'ada' }, { name: 'greeting', value: 'Hi, ada!' }], out: 'ha ha ha ' },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Inside one interpolation',
      caption: 'From the # character to a finished string — what Ruby does the moment it builds "Hi, #{name}!".',
      stages: [
        {
          id: 'spot',
          label: 'Spot #{...}',
          sub: 'double quotes only',
          detail: 'While reading a double-quoted string, Ruby watches for the interpolation marker. Single quotes never interpolate.',
        },
        {
          id: 'eval',
          label: 'Evaluate the code',
          sub: 'any expression',
          detail: 'Whatever sits inside the braces — a variable, a method call, 2 + 2 — runs as normal Ruby.',
        },
        {
          id: 'to_s',
          label: 'Call to_s',
          sub: 'value → text',
          detail: 'The result is converted to text with to_s, so the number 7 becomes the character "7".',
        },
        {
          id: 'glue',
          label: 'Glue it in',
          sub: 'into the text',
          detail: 'The text result is pasted into the string at the exact spot the braces occupied.',
        },
        {
          id: 'ready',
          label: 'String ready',
          sub: 'one new object',
          detail: 'The finished string is one object — interpolation happened when the string was built, not when it prints.',
        },
      ],
      finalLabel: 'Hi, ada!',
    },
    {
      kind: 'match',
      title: 'Match the string methods',
      caption: 'Click a method, then click what it does to lock the pair.',
      pairs: [
        { left: 'upcase / downcase', right: 'Return ALL-CAPS / lowercase copies' },
        { left: 'length', right: 'Counts the characters, spaces included' },
        { left: 'reverse', right: 'Builds a backwards copy of the string' },
        { left: '#{name}', right: 'Interpolation — drops a value into the string' },
        { left: 'strip', right: 'Trims spaces from both ends' },
        { left: 'include?("a")', right: 'true when that piece of text is inside' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Double quotes work magic — single quotes stay honest. Five lines to trace.',
      file: 'magic.rb',
      hint: 'Only double-quoted strings interpolate — the single-quoted line prints its braces literally. And "Ruby" * 2 repeats without any space between.',
      code: `word = "Ruby"

puts word.length
puts word.downcase
puts word * 2
puts "#{word} is #{word.length} chars"
puts 'no magic #{word}'`,
      output: ['4', 'ruby', 'RubyRuby', 'Ruby is 4 chars', 'no magic #{word}'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Only double-quoted strings interpolate #{...}.',
        'upcase, reverse and friends return NEW strings — the original stays put.',
        '"ha" * 3 repeats text; + glues strings together.',
        'length counts every character, spaces included.',
        'to_s and to_i convert between text and numbers.',
      ],
    },
  ],
};
