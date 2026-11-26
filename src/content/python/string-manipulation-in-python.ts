import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'string-manipulation-in-python',
  title: 'String Manipulation',
  description:
    'Slice, clean and combine text with string methods and f-strings — Python makes words easy to program.',
  sections: [
    {
      kind: 'intro',
      title: 'Text is data too',
      lead: 'Strings are sequences of characters — Python gives you dozens of methods plus f-strings to bend them.',
      points: [
        {
          heading: 'Sequences of Chars',
          text: 'Index and slice them like lists: s[0] is the first character, s[1:3] a mini-string.',
        },
        {
          heading: 'Methods Transform',
          text: 'upper(), lower(), strip() and replace() each return a NEW string.',
        },
        {
          heading: 'Immutability',
          text: 'A string never changes in place — every method hands you a modified copy.',
        },
        {
          heading: 'f-strings Inject',
          text: 'f"Hi {name}" evaluates the braces and builds the final text for you.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Cleaning up a name',
      caption: 'Press Run and follow one messy string through a small method chain.',
      stages: [
        {
          id: 'raw',
          label: 'Raw input',
          sub: '"  Ada!  "',
          detail: 'The raw text arrives with stray spaces around it: "  Ada!  ".',
        },
        {
          id: 'strip',
          label: '.strip()',
          detail: 'strip() removes whitespace from both ends — the text becomes "Ada!".',
        },
        {
          id: 'lower',
          label: '.lower()',
          detail: 'lower() makes an all-lowercase copy: "ada!".',
        },
        {
          id: 'result',
          label: 'Result',
          sub: 'clean text',
          detail: 'The cleaned value is ready to store or print. The original string was never modified — every method returns a new one.',
        },
      ],
      finalLabel: '"ada!"',
    },
    {
      kind: 'stepper',
      title: 'Clean a string, then inspect it',
      caption: 'Watch each method produce a new string — and the old one stay untouched.',
      programs: [
        {
          file: 'strings.py',
          code: `name = "  Ada  "
clean = name.strip()
loud = clean.upper()

print(loud)
print(clean)
print(len(clean))
print(clean[0])`,
          steps: [
            { line: 1, explain: 'name points to a str with spaces on both sides — they count as characters.', scope: 'main', vars: [{ name: 'name', value: "'  Ada  '" }] },
            { line: 2, explain: 'strip() returns a copy with the edges trimmed: clean is "Ada".', scope: 'main', vars: [{ name: 'name', value: "'  Ada  '" }, { name: 'clean', value: "'Ada'" }] },
            { line: 3, explain: 'upper() returns another new string, all caps: loud is "ADA".', scope: 'main', vars: [{ name: 'name', value: "'  Ada  '" }, { name: 'clean', value: "'Ada'" }, { name: 'loud', value: "'ADA'" }] },
            { line: 5, explain: 'The shouting version prints first.', scope: 'main', vars: [{ name: 'name', value: "'  Ada  '" }, { name: 'clean', value: "'Ada'" }, { name: 'loud', value: "'ADA'" }], out: 'ADA' },
            { line: 6, explain: 'clean still holds the trimmed version — name itself is unchanged.', scope: 'main', vars: [{ name: 'name', value: "'  Ada  '" }, { name: 'clean', value: "'Ada'" }, { name: 'loud', value: "'ADA'" }], out: 'Ada' },
            { line: 7, explain: 'len counts characters: three.', scope: 'main', vars: [{ name: 'name', value: "'  Ada  '" }, { name: 'clean', value: "'Ada'" }, { name: 'loud', value: "'ADA'" }], out: '3' },
            { line: 8, explain: 'Indexing works on strings too: clean[0] is the first character.', scope: 'main', vars: [{ name: 'name', value: "'  Ada  '" }, { name: 'clean', value: "'Ada'" }, { name: 'loud', value: "'ADA'" }], out: 'A' },
            { line: 8, explain: 'The program ends.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the string tools',
      caption: 'Click a call, then click what it produces.',
      pairs: [
        { left: 'len(s)', right: 'Counts characters — spaces count too' },
        { left: 's.upper()', right: 'An ALL-CAPS copy of the text' },
        { left: 's.strip()', right: 'A copy with spaces trimmed from both ends' },
        { left: 's.replace("a", "o")', right: 'A copy where every "a" became an "o"' },
        { left: 'f"Hi {name}"', right: 'An f-string — the value of name is injected into the text' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Counting, slicing and gluing — four lines, four answers.',
      file: 'banana.py',
      hint: 'count() counts occurrences of its argument; slices stop before the end index; + glues strings together.',
      code: `word = "banana"

print(word.count("a"))
print(word[1:3])
print(word.startswith("ba"))

print("py" + word[2:])`,
      output: ['3', 'an', 'True', 'pynana'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Strings are immutable — methods return new strings, never in-place edits.',
        'len(s) counts characters; indexes run from 0.',
        'strip() cleans the edges; upper() and lower() change the case.',
        'Slices work on text exactly like on lists: word[1:3] is "an".',
        'f-strings inject variables right into text: f"Hi {name}".',
      ],
    },
  ],
};
