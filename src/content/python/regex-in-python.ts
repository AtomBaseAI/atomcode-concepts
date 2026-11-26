import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'regex-in-python',
  title: 'Regular Expressions',
  description:
    'Hunt text by pattern instead of by word: findall, search and the tiny symbols that match digits and wildcards.',
  sections: [
    {
      kind: 'intro',
      title: 'Patterns, not just words',
      lead: 'A regex describes a SHAPE — digits, letters, repeats — and the re module hunts down every spot in a string that fits.',
      points: [
        {
          heading: 'Patterns, Not Words',
          text: 'A regex is a rule for text: find me digits, find me words, find me any character here.',
        },
        {
          heading: 'findall = All Hits',
          text: 're.findall returns every match as a list; an empty list means nothing matched.',
        },
        {
          heading: 'search = First Hit',
          text: 're.search gives a match object with .group() and .start() — or None.',
        },
        {
          heading: 'Tiny Symbols',
          text: '\\d digits, \\w word characters, . any character — small glyphs, big power.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Search a string with re',
      caption: 'findall collects every hit, search reports the first with its exact position.',
      programs: [
        {
          file: 'hunt.py',
          code: `import re

text = "cats dogs cats birds"
print(re.findall("cats", text))

m = re.search("dogs", text)
print(m.group())
print(m.start())
print(re.findall("fish", text))`,
          steps: [
            { line: 1, explain: 're is the pattern-matching module — its tools hunt text by rules, not just fixed words.', scope: 'main', vars: [] },
            { line: 3, explain: 'The haystack: a plain string we will search inside.', scope: 'main', vars: [{ name: 'text', value: "'cats dogs cats birds'" }] },
            { line: 4, explain: 'findall returns EVERY match as a list — both occurrences of cats.', scope: 'main', vars: [{ name: 'text', value: "'cats dogs cats birds'" }], out: "['cats', 'cats']" },
            { line: 6, explain: 'search returns a match object for the FIRST hit — or None if nothing matched.', scope: 'main', vars: [{ name: 'text', value: "'cats dogs cats birds'" }, { name: 'm', value: 'match object' }] },
            { line: 7, explain: '.group() is the exact text that matched.', scope: 'main', vars: [{ name: 'text', value: "'cats dogs cats birds'" }, { name: 'm', value: 'match object' }], out: 'dogs' },
            { line: 8, explain: '.start() is the index where the match begins — counting from zero.', scope: 'main', vars: [{ name: 'text', value: "'cats dogs cats birds'" }, { name: 'm', value: 'match object' }], out: '5' },
            { line: 9, explain: 'No fish in the text: findall returns an empty list, never an error.', scope: 'main', vars: [{ name: 'text', value: "'cats dogs cats birds'" }, { name: 'm', value: 'match object' }], out: '[]' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How findall scans',
      caption: 'The engine slides through the text one index at a time, collecting everything that fits.',
      nodes: [
        { id: 'start', label: 'findall(p, text)', x: 450, y: 60, shape: 'round' },
        { id: 'scan', label: 'sit at index 0', x: 450, y: 190, shape: 'rect' },
        { id: 'ask', label: 'p matches here?', x: 450, y: 320, shape: 'diamond' },
        { id: 'keep', label: 'save the match', x: 170, y: 320, shape: 'rect' },
        { id: 'step', label: 'advance one index', x: 450, y: 450, shape: 'rect' },
        { id: 'done', label: 'hand back the list', x: 740, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'scan' },
        { from: 'scan', to: 'ask' },
        { from: 'ask', to: 'keep', label: 'yes' },
        { from: 'ask', to: 'step', label: 'no' },
        { from: 'keep', to: 'step' },
        { from: 'step', to: 'ask' },
        { from: 'step', to: 'done', label: 'end of text' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the regex symbols',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 're.findall(p, s)', right: 'List of every match of pattern p in string s' },
        { left: 're.search(p, s)', right: 'First match as an object — or None when nothing fits' },
        { left: '\\d', right: 'Matches one digit, 0 through 9' },
        { left: '\\d+', right: 'One or more digits in a row' },
        { left: '.', right: 'Any single character except a newline' },
        { left: '\\w', right: 'A letter, digit or underscore' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Digits on demand, plus one wildcard pattern hiding in the rooms.',
      file: 'logscan.py',
      hint: 'r"\\d+" grabs runs of digits. The dot in "o.m" is a wildcard for any single character — so it finds "oom" three times.',
      code: `import re

log = "room 3, room 17, room 4"
nums = re.findall(r"\\d+", log)
print(nums)
print(len(nums))

print(re.findall("o.m", log))`,
      output: ["['3', '17', '4']", '3', "['oom', 'oom', 'oom']"],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'import re; re.findall(pattern, text) returns a list of all matches.',
        're.search(pattern, text) returns a match object — use .group() and .start(), or check for None.',
        '\\d means one digit; adding + means one or more in a row.',
        'The dot . is a wildcard for any single character — mix it with \\w and \\d freely.',
        'No match? findall gives [] and search gives None — never an exception.',
      ],
    },
  ],
};
