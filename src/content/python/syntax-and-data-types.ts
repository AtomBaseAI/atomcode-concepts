import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'syntax-and-data-types',
  title: 'Python Syntax and Data Types',
  description:
    'Every value carries a type — meet ints, floats, strings and booleans working together in one tiny program.',
  sections: [
    {
      kind: 'intro',
      title: 'Names, values and types',
      lead: 'A Python variable is just a name pointing at a value — and the value always knows its own type.',
      points: [
        {
          heading: 'No Declarations',
          text: 'Write age = 25 and you are done — no int keyword, no semicolon; Python figures the type out.',
        },
        {
          heading: 'The Core Four',
          text: 'int for whole numbers, float for decimals, str for text in quotes, bool for True and False.',
        },
        {
          heading: 'Syntax Is Minimal',
          text: 'Statements end at the line break, and blocks open with a colon followed by an indented body.',
        },
        {
          heading: 'Comments with #',
          text: 'Everything after # on a line is ignored — use it to leave notes for human readers.',
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'A name points at a value',
      caption: 'Python variables are labels, not boxes. Play the script and watch names point at typed values.',
      preset: 'pointer',
      labels: ['age', 'name'],
      script: [
        { action: 'write', index: 0, value: '36', note: 'age = 36 stores a whole number — an int.' },
        { action: 'point', index: 0, note: 'The name age is a label pointing at the value 36.' },
        { action: 'write', index: 1, value: "'Ada'", note: 'name = "Ada" stores text — a str wrapped in quotes.' },
        { action: 'point', index: 1, note: 'Each label points at its own typed value.' },
        { action: 'write', index: 0, value: '37', note: 'age = 37 re-points the label to a new int — the old 36 is left behind.' },
        { action: 'point', index: 0, note: 'Same name, new value: that is dynamic typing in action.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Meet the four core types',
      caption: 'Step through a tiny program and watch one value of each type appear — then let type() introduce them.',
      programs: [
        {
          file: 'types.py',
          code: `age = 25
pi = 3.14
name = "Ada"
is_cool = True

print(type(age))
print(type(pi))
print(type(name))
print(type(is_cool))`,
          steps: [
            { line: 1, explain: 'age points to 25 — an int, a whole number without a decimal point.', scope: 'main', vars: [{ name: 'age', value: '25' }] },
            { line: 2, explain: 'pi points to 3.14 — a float, a number with a decimal point.', scope: 'main', vars: [{ name: 'age', value: '25' }, { name: 'pi', value: '3.14' }] },
            { line: 3, explain: 'name points to the text "Ada" — a str, wrapped in quotes.', scope: 'main', vars: [{ name: 'age', value: '25' }, { name: 'pi', value: '3.14' }, { name: 'name', value: "'Ada'" }] },
            { line: 4, explain: 'is_cool points to True — a bool, spelled with a capital first letter.', scope: 'main', vars: [{ name: 'age', value: '25' }, { name: 'pi', value: '3.14' }, { name: 'name', value: "'Ada'" }, { name: 'is_cool', value: 'True' }] },
            { line: 6, explain: 'type(age) reports what kind of value age points to.', scope: 'main', vars: [{ name: 'age', value: '25' }, { name: 'pi', value: '3.14' }, { name: 'name', value: "'Ada'" }, { name: 'is_cool', value: 'True' }], out: "<class 'int'>" },
            { line: 7, explain: 'The decimal point makes it a float.', scope: 'main', vars: [{ name: 'age', value: '25' }, { name: 'pi', value: '3.14' }, { name: 'name', value: "'Ada'" }, { name: 'is_cool', value: 'True' }], out: "<class 'float'>" },
            { line: 8, explain: 'Quotes make it a str — even "42" would be text, not a number.', scope: 'main', vars: [{ name: 'age', value: '25' }, { name: 'pi', value: '3.14' }, { name: 'name', value: "'Ada'" }, { name: 'is_cool', value: 'True' }], out: "<class 'str'>" },
            { line: 9, explain: 'True and False are the only two bool values.', scope: 'main', vars: [{ name: 'age', value: '25' }, { name: 'pi', value: '3.14' }, { name: 'name', value: "'Ada'" }, { name: 'is_cool', value: 'True' }], out: "<class 'bool'>" },
            { line: 9, explain: 'The bottom of the file is reached — the program ends.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the type to the value',
      caption: 'Click a literal, then click the type it creates.',
      pairs: [
        { left: '25', right: 'an int — a whole number with no decimal point' },
        { left: '3.14', right: 'a float — a number with a decimal point' },
        { left: '"Ada"', right: 'a str — text wrapped in quotes' },
        { left: 'True', right: 'a bool — only True or False, with a capital first letter' },
        { left: '# note', right: 'a comment — Python skips the rest of the line' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'What happens when text meets numbers? Type your guess, one line per line.',
      file: 'mixing.py',
      hint: '"5" + "5" glues two texts into "55". int("5") converts text into the number 5 before adding.',
      code: `count = "5"
score = 5
total = count + count

print(total)
print(int(count) + score)
print(score > 3)`,
      output: ['55', '10', 'True'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A variable is only a name; the object it points to carries the type.',
        'int = whole numbers, float = decimals, str = text, bool = True or False.',
        'Types are dynamic: the same name can point to an int now and a str later.',
        'int("5") converts text to a number — but "5" + "5" just glues strings.',
        'Blocks open with a colon and are marked by indentation; # starts a comment.',
      ],
    },
  ],
};
