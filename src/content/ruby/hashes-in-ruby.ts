import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'hashes-in-ruby',
  title: 'Hashes',
  description:
    'Key–value pairs the Ruby way: symbol keys, instant lookups, and what happens when a key is missing.',
  sections: [
    {
      kind: 'intro',
      title: 'Label your data',
      lead: 'A hash stores pairs: every key points to exactly one value. You look things up by name, not by position.',
      points: [
        {
          heading: 'Key → value',
          text: 'A hash maps keys to values: { name: "Asha", level: 7 }.',
        },
        {
          heading: 'Symbol keys',
          text: 'The shorthand name: creates the Symbol :name — the classic Ruby hash style.',
        },
        {
          heading: 'Instant lookup',
          text: 'hero[:level] jumps straight to its value — no scanning, no indexes.',
        },
        {
          heading: 'Missing keys give nil',
          text: 'Look up a key that is not there and you get nil — not an error.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'What happens on one lookup',
      caption: 'hero[:hp] looks instant — here is the journey the hash makes for you.',
      stages: [
        {
          id: 'ask',
          label: 'Ask with a key',
          sub: 'hero[:hp]',
          detail: 'You hand the hash a key and ask for whatever is stored under it.',
        },
        {
          id: 'hash',
          label: 'Hash the key',
          sub: 'a number from a name',
          detail: 'The hash computes a number from the key — that number decides where the pair lives inside the hash.',
        },
        {
          id: 'jump',
          label: 'Jump to bucket',
          sub: 'straight to the spot',
          detail: 'The number points directly at one storage bucket — no searching through every pair.',
        },
        {
          id: 'compare',
          label: 'Compare keys',
          sub: 'is it a match?',
          detail: 'The hash checks that the key in the bucket really equals the one you asked for.',
        },
        {
          id: 'return',
          label: 'Return the value',
          sub: '100',
          detail: 'The stored value comes back. A missing key would return nil instead.',
        },
      ],
      finalLabel: '100',
    },
    {
      kind: 'stepper',
      title: 'Building and reading a hash',
      caption: 'Create pairs, add one mid-script, then ask for keys and the length.',
      programs: [
        {
          file: 'hero.rb',
          code: `hero = { name: "Asha", level: 7 }

puts hero[:name]
puts hero[:level]

hero[:hp] = 100

puts hero[:hp]
puts hero.length
puts hero.keys.join(", ")`,
          steps: [
            { line: 1, explain: 'hero starts with two pairs — symbol keys on the left, values on the right.', scope: 'main', vars: [{ name: 'hero', value: '{:name=>"Asha", :level=>7}' }] },
            { line: 3, explain: 'Lookup by key: :name gives back "Asha".', scope: 'main', vars: [{ name: 'hero', value: '{:name=>"Asha", :level=>7}' }], out: 'Asha' },
            { line: 4, explain: 'Same deal for :level — the Integer 7.', scope: 'main', vars: [{ name: 'hero', value: '{:name=>"Asha", :level=>7}' }], out: '7' },
            { line: 6, explain: 'Assigning to a new key adds a pair: :hp → 100.', scope: 'main', vars: [{ name: 'hero', value: '{:name=>"Asha", :level=>7, :hp=>100}' }] },
            { line: 8, explain: 'The new key works like any other.', scope: 'main', vars: [{ name: 'hero', value: '{:name=>"Asha", :level=>7, :hp=>100}' }], out: '100' },
            { line: 9, explain: 'length counts pairs, not values: 3.', scope: 'main', vars: [{ name: 'hero', value: '{:name=>"Asha", :level=>7, :hp=>100}' }], out: '3' },
            { line: 10, explain: 'keys returns every key as an array; join glues them into one line of text.', scope: 'main', vars: [{ name: 'hero', value: '{:name=>"Asha", :level=>7, :hp=>100}' }], out: 'name, level, hp' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the hash moves',
      caption: 'Click an expression, then click what it does to lock the pair.',
      pairs: [
        { left: '{ name: "Ada" }', right: 'A hash with the Symbol key :name' },
        { left: 'hero[:level]', right: 'Looks up the value stored under :level' },
        { left: 'hero[:hp] = 100', right: 'Adds a new pair — or overwrites :hp if it exists' },
        { left: 'keys', right: 'Returns an array of all keys in the hash' },
        { left: 'values', right: 'Returns an array of all values in the hash' },
        { left: 'nil', right: 'What you get when a key is not in the hash' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One new key, one overwritten key, one missing key — four lines of truth.',
      file: 'menu.rb',
      hint: 'Assigning to :tea overwrites the old 3. The final lookup is a key that was never added: it gives nil, and puts nil prints an empty line.',
      code: `menu = { tea: 3, cake: 4 }

menu[:coffee] = 2
menu[:tea] = 3.5

puts menu[:tea]
puts menu[:coffee]
puts menu.length
puts menu[:juice]`,
      output: ['3.5', '2', '3', ''],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Hashes map keys to values — symbol keys are the Ruby default style.',
        'hero[:hp] = 100 adds a pair, or overwrites one that already exists.',
        'Lookups are direct: hash the key, jump to its bucket, return the value.',
        'A missing key returns nil — and puts nil prints an empty line.',
        'keys and values hand the pairs back as arrays.',
      ],
    },
  ],
};
