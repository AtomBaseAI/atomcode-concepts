import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'comprehensions-in-python',
  title: 'Comprehensions',
  description:
    'Replace clunky loops with one readable line — build lists and dicts with comprehensions and watch them assemble.',
  sections: [
    {
      kind: 'intro',
      title: 'A whole loop in one line',
      lead: 'Comprehensions build brand-new collections in a single expression: transform every element, filter some out, done.',
      points: [
        {
          heading: 'Loop Power, One Line',
          text: 'A comprehension builds a whole list in a single expression — transform, filter, finished.',
        },
        {
          heading: 'Fixed Word Order',
          text: 'Every comprehension reads the same way: expression, then for, then an optional if.',
        },
        {
          heading: 'Dicts Too',
          text: 'Swap the brackets for braces and you build dictionaries instead of lists.',
        },
        {
          heading: 'Fresh Results',
          text: 'Comprehensions never mutate the source — you always get a brand-new collection.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Transform, then filter',
      caption: 'One comprehension doubles every number; a second keeps only the odds. Watch both lists assemble.',
      programs: [
        {
          file: 'comps.py',
          code: `nums = [2, 3, 4, 5]
doubles = [n * 2 for n in nums]
odds = [n for n in nums if n % 2 == 1]
print(doubles)
print(odds)`,
          steps: [
            { line: 1, explain: 'nums is the source list — the comprehensions will visit every element once.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }] },
            { line: 2, explain: 'The comprehension starts: n takes 2, and 2 * 2 lands in the new list.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'n', value: '2' }, { name: 'doubles', value: '[4]' }] },
            { line: 2, explain: 'n takes 3: 3 * 2 = 6 is appended to doubles.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'n', value: '3' }, { name: 'doubles', value: '[4, 6]' }] },
            { line: 2, explain: 'n takes 4: 4 * 2 = 8 joins the new list.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'n', value: '4' }, { name: 'doubles', value: '[4, 6, 8]' }] },
            { line: 2, explain: 'n takes 5: 5 * 2 = 10 — doubles is complete, and nums was never touched.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'n', value: '5' }, { name: 'doubles', value: '[4, 6, 8, 10]' }] },
            { line: 3, explain: 'Second comprehension, now with a filter: if n % 2 == 1. n = 2 fails the test and is skipped.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'doubles', value: '[4, 6, 8, 10]' }, { name: 'n', value: '2' }, { name: 'odds', value: '[]' }] },
            { line: 3, explain: 'n = 3: 3 % 2 is 1, so 3 survives the filter.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'doubles', value: '[4, 6, 8, 10]' }, { name: 'n', value: '3' }, { name: 'odds', value: '[3]' }] },
            { line: 3, explain: 'n = 4: even again — the if rejects it and nothing is kept.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'doubles', value: '[4, 6, 8, 10]' }, { name: 'n', value: '4' }, { name: 'odds', value: '[3]' }] },
            { line: 3, explain: 'n = 5: odd, kept. The filter let only the odds through.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'doubles', value: '[4, 6, 8, 10]' }, { name: 'n', value: '5' }, { name: 'odds', value: '[3, 5]' }] },
            { line: 4, explain: 'print shows the transformed list — one line of code built all of it.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'doubles', value: '[4, 6, 8, 10]' }, { name: 'odds', value: '[3, 5]' }], out: '[4, 6, 8, 10]' },
            { line: 5, explain: 'And the filtered list — same pattern, plus the if at the end.', scope: 'main', vars: [{ name: 'nums', value: '[2, 3, 4, 5]' }, { name: 'doubles', value: '[4, 6, 8, 10]' }, { name: 'odds', value: '[3, 5]' }], out: '[3, 5]' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A dict comprehension and a filtered list — trace them element by element.',
      file: 'words.py',
      hint: 'A dict comprehension writes key: value pairs — here each word maps to its length. Only "ben" scores 5 or more.',
      code: `words = ["tea", "cake", "jam"]
lengths = {w: len(w) for w in words}
print(lengths)

marks = {"ada": 3, "ben": 5}
passed = [k for k in marks if marks[k] >= 5]
print(passed)`,
      output: ["{'tea': 3, 'cake': 4, 'jam': 3}", "['ben']"],
    },
    {
      kind: 'memory3d',
      title: 'Watch the new list fill up',
      caption: 'A comprehension builds its result slot by slot, in order — the original nums never changes.',
      preset: 'array',
      labels: ['-', '-', '-', '-'],
      script: [
        { action: 'highlight', index: 0, note: 'The result list starts empty — slot 0 will be filled first.' },
        { action: 'write', index: 0, value: '4', note: 'n is 2: 2 * 2 = 4 lands in slot 0.' },
        { action: 'write', index: 1, value: '6', note: 'n is 3: 3 * 2 = 6 lands in slot 1.' },
        { action: 'write', index: 2, value: '8', note: 'n is 4: 4 * 2 = 8 lands in slot 2.' },
        { action: 'write', index: 3, value: '10', note: 'n is 5: 5 * 2 = 10 — the comprehension finished in one pass.' },
        { action: 'highlight', index: 1, note: 'Every element was computed and stored in order — no append calls, no loop block.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the comprehension pieces',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: '[n * 2 for n in nums]', right: 'New list: every element transformed' },
        { left: '[n for n in nums if n > 2]', right: 'New list keeping only elements that pass the if' },
        { left: '{w: len(w) for w in words}', right: 'New dict: loop item as key, expression as value' },
        { left: 'for n in nums', right: 'The loop part — n visits every element in turn' },
        { left: 'if n % 2 == 1', right: 'Optional filter — fails and the element is skipped' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        '[expr for x in seq] builds a new list; [expr for x in seq if cond] filters first.',
        '{k: v for x in seq} builds a dict the same way — key and value from one loop.',
        'The word order is fixed: expression, then for, then the optional if.',
        'Comprehensions replace the loop-and-append dance with one readable line.',
        'The source collection is never modified — you always get a new object back.',
      ],
    },
  ],
};
