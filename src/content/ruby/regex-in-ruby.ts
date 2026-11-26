import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'regex-in-ruby',
  title: 'Regular Expressions',
  description:
    'Patterns in slashes: find where text fits with =~, harvest every match with scan, and rewrite strings with sub and gsub.',
  sections: [
    {
      kind: 'intro',
      title: 'A pattern language inside the language',
      lead: 'A regex like /c.t/ is a tiny search recipe: Ruby slides it across a string and reports every place it fits.',
      points: [
        {
          heading: 'Regexes Are Literal',
          text: 'Write patterns between slashes: /cat/, /\\d+/, /^hi/ — they are Regex objects.',
        },
        {
          heading: '=~ Finds the Spot',
          text: 'text =~ /pattern/ returns the index of the first match, or nil when nothing fits.',
        },
        {
          heading: 'scan Collects All',
          text: 'text.scan(/pattern/) gathers every match into an array.',
        },
        {
          heading: 'sub and gsub Rewrite',
          text: 'sub replaces the first match; gsub replaces every one of them.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How the engine finds a match',
      caption: 'The pattern slides across the string one position at a time until it fits — or the string ends.',
      nodes: [
        { id: 'start', label: 'Start at pos 0', sub: 'anchor the pattern', x: 120, y: 80, shape: 'round' },
        { id: 'fits', label: 'Pattern fits?', sub: 'at this position', x: 430, y: 80, shape: 'diamond' },
        { id: 'hit', label: 'Report match', sub: 'record the index', x: 740, y: 80, shape: 'rect' },
        { id: 'slide', label: 'Slide 1 char right', x: 430, y: 230, shape: 'rect' },
        { id: 'endq', label: 'End of string?', x: 430, y: 370, shape: 'diamond' },
        { id: 'nomatch', label: 'No match', sub: 'nil / empty array', x: 740, y: 370, shape: 'rect' },
      ],
      edges: [
        { from: 'start', to: 'fits' },
        { from: 'fits', to: 'hit', label: 'yes' },
        { from: 'fits', to: 'slide', label: 'no' },
        { from: 'slide', to: 'endq' },
        { from: 'endq', to: 'fits', label: 'no' },
        { from: 'endq', to: 'nomatch', label: 'yes' },
      ],
    },
    {
      kind: 'stepper',
      title: 'One pattern, four tools',
      caption: 'The dot in /c.t/ matches any single character — watch each tool report differently.',
      programs: [
        {
          file: 'regex.rb',
          code: `text = "cat, cot, cut"

puts text =~ /cot/
puts text.scan(/c.t/)
puts text.match(/c.t/)[0]
puts text.sub(/c.t/, "dog")`,
          steps: [
            { line: 1, explain: 'text holds three c-t words separated by commas.', scope: 'main', vars: [{ name: 'text', value: 'cat, cot, cut' }] },
            { line: 3, explain: '=~ slides /cot/ across text and returns where it first fits: index 5.', scope: 'main', vars: [{ name: 'text', value: 'cat, cot, cut' }], out: '5' },
            { line: 4, explain: 'scan keeps sliding /c.t/ — c, any single character, t — collecting every fit.', scope: 'main', vars: [{ name: 'text', value: 'cat, cot, cut' }] },
            { line: 4, explain: 'Three fits: cat, cot, cut — puts prints an array one element per line.', scope: 'main', vars: [{ name: 'text', value: 'cat, cot, cut' }], out: 'cat\ncot\ncut' },
            { line: 5, explain: 'match returns a MatchData object; [0] is the whole first match: "cat".', scope: 'main', vars: [{ name: 'text', value: 'cat, cot, cut' }], out: 'cat' },
            { line: 6, explain: 'sub replaces only the FIRST match — cat becomes dog, the rest are untouched.', scope: 'main', vars: [{ name: 'text', value: 'cat, cot, cut' }], out: 'dog, cot, cut' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The array scan builds',
      caption: 'scan collects its matches into a new array, one fit per cell. Play the script, then drag to orbit.',
      preset: 'array',
      labels: ['cat', 'cot', 'cut'],
      script: [
        { action: 'highlight', index: 0, note: 'First fit: /c.t/ matches "cat" at index 0 — it lands in the result array.' },
        { action: 'highlight', index: 1, note: 'The engine slides on and matches "cot" — second cell filled.' },
        { action: 'highlight', index: 2, note: 'And "cut" completes the array: scan returns ["cat", "cot", "cut"].' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'mississippi versus four different pattern tools.',
      file: 'mississippi.rb',
      hint: 'scan(/ss/) finds two non-overlapping "ss" pairs. =~ reports the starting index of "iss" (1). gsub swaps every match while sub swaps only the first single s.',
      code: `word = "mississippi"

puts word.scan(/ss/).length
puts word =~ /iss/
puts word.gsub(/ss/, "S")
puts word.sub(/s/, "T")`,
      output: ['2', '1', 'miSippi', 'miTssissippi'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A regex like /c.t/ is a pattern: the dot matches any single character.',
        '=~ returns the match index, or nil when nothing fits.',
        'match gives you a MatchData object; scan collects every match into an array.',
        'sub replaces the first match; gsub replaces them all.',
        'Escapes like \\d, \\w and \\s match digits, word characters and whitespace.',
      ],
    },
  ],
};
