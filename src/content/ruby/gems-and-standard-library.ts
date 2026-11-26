import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'gems-and-standard-library',
  title: 'Gems and Standard Library',
  description:
    'require, RubyGems and the standard library: JSON, Date and Set are one require away — never hand-roll what already exists.',
  sections: [
    {
      kind: 'intro',
      title: 'Batteries included, batteries downloadable',
      lead: 'Ruby ships with a standard library of ready-made tools, and RubyGems.org holds thousands more — both plug in with a single require.',
      points: [
        {
          heading: 'Stdlib Ships With Ruby',
          text: 'JSON, Date, Set, CSV, Net::HTTP — no install needed, just require them.',
        },
        {
          heading: 'require Loads Once',
          text: 'require "json" loads a library the first time; later requires of it are skipped.',
        },
        {
          heading: 'Gems Are Packages',
          text: 'gem install rails downloads a versioned package from RubyGems.org.',
        },
        {
          heading: 'Bundler Pins Versions',
          text: 'A Gemfile plus Bundler locks the exact gem versions a project depends on.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From require to running code',
      caption: 'Press Run and follow require "json" from request to usable API.',
      stages: [
        {
          id: 'ask',
          label: 'require "json"',
          sub: 'the request',
          detail: 'require "json" asks Ruby to load the JSON library — you name the feature, Ruby finds the file.',
        },
        {
          id: 'check',
          label: 'Already loaded?',
          sub: 'dedup check',
          detail: 'Ruby keeps a list of loaded features ($LOADED_FEATURES); a second require of the same file does nothing.',
        },
        {
          id: 'find',
          label: 'Find the file',
          sub: 'stdlib then gems',
          detail: 'Ruby searches the standard library load paths first, then the load paths of installed gems.',
        },
        {
          id: 'load',
          label: 'Load + run',
          sub: 'defines constants',
          detail: 'The library file executes top to bottom, defining classes and modules like JSON.',
        },
        {
          id: 'use',
          label: 'Use the API',
          sub: 'your code calls it',
          detail: 'Now JSON.parse is available anywhere in your program.',
        },
      ],
      finalLabel: 'Loaded once, usable everywhere',
    },
    {
      kind: 'stepper',
      title: 'Three stdlib friends in one script',
      caption: 'JSON turns text into Hashes, Set squashes duplicates, and Date does calendar math.',
      programs: [
        {
          file: 'stdlib.rb',
          code: `require "json"
require "set"

data = JSON.parse('{"name": "Ada", "age": 36}')
puts data["name"]

nums = Set[3, 1, 3, 2]
puts nums.length

require "date"
d = Date.new(2024, 1, 15)
puts d + 20`,
          steps: [
            { line: 1, explain: 'require "json" loads the JSON library from the standard library.', scope: 'main', vars: [] },
            { line: 2, explain: 'require "set" brings in the Set class the same way.', scope: 'main', vars: [] },
            { line: 4, explain: 'JSON.parse turns JSON text into a Ruby Hash with string keys.', scope: 'main', vars: [{ name: 'data', value: '{"name" => "Ada", "age" => 36}' }] },
            { line: 5, explain: 'String-key access pulls the name out of the Hash.', scope: 'main', vars: [{ name: 'data', value: '{"name" => "Ada", "age" => 36}' }], out: 'Ada' },
            { line: 7, explain: 'Set[3, 1, 3, 2] builds a set — duplicates collapse on arrival.', scope: 'main', vars: [{ name: 'data', value: '{"name" => "Ada", "age" => 36}' }, { name: 'nums', value: '#<Set: {3, 1, 2}>' }] },
            { line: 8, explain: 'Three unique numbers remain.', scope: 'main', vars: [{ name: 'data', value: '{"name" => "Ada", "age" => 36}' }, { name: 'nums', value: '#<Set: {3, 1, 2}>' }], out: '3' },
            { line: 10, explain: 'require "date" loads one more stdlib friend mid-script — totally legal.', scope: 'main', vars: [{ name: 'data', value: '{"name" => "Ada", "age" => 36}' }, { name: 'nums', value: '#<Set: {3, 1, 2}>' }] },
            { line: 11, explain: 'Date.new builds a calendar date: January 15, 2024.', scope: 'main', vars: [{ name: 'data', value: '{"name" => "Ada", "age" => 36}' }, { name: 'nums', value: '#<Set: {3, 1, 2}>' }, { name: 'd', value: '#<Date 2024-01-15>' }] },
            { line: 12, explain: 'Dates support arithmetic: plus 20 days rolls over January into February.', scope: 'main', vars: [{ name: 'data', value: '{"name" => "Ada", "age" => 36}' }, { name: 'nums', value: '#<Set: {3, 1, 2}>' }, { name: 'd', value: '#<Date 2024-01-15>' }], out: '2024-02-04' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the library landscape',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'require "json"', right: 'Loads a library once; later requires of it are skipped' },
        { left: 'gem install rails', right: 'Downloads a versioned package from RubyGems.org' },
        { left: 'JSON.parse', right: 'Turns JSON text into Hashes and Arrays' },
        { left: 'Set', right: 'A collection where every element appears exactly once' },
        { left: 'Date', right: 'Calendar dates you can add days to and compare' },
        { left: 'Bundler', right: 'Reads a Gemfile and locks the gems a project needs' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A set that dedupes and a date that rolls over the new year.',
      file: 'libs.rb',
      hint: 'Sets drop duplicates, so only a, b and c remain. Date arithmetic rolls over the year: December 25 plus 7 days lands on January 1 of the next year.',
      code: `require "set"

letters = Set["a", "b", "a", "c"]
puts letters.length

require "date"
d = Date.new(2025, 12, 25)
puts d + 7`,
      output: ['3', '2026-01-01'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'The standard library ships with Ruby: JSON, Date, Set, CSV and more.',
        'require loads a library once; Ruby tracks what is already loaded.',
        'Gems are installable, versioned packages from RubyGems.org.',
        'A Gemfile plus Bundler locks the exact versions a project needs.',
        'Reach for stdlib before writing your own parser, set or date math.',
      ],
    },
  ],
};
