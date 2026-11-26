import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'strings-in-cpp',
  title: 'Strings',
  description:
    'std::string is text with superpowers: glue words with +, count with length() and walk characters by index.',
  sections: [
    {
      kind: 'intro',
      title: 'Text as a first-class type',
      lead: 'std::string handles its own memory: text can grow, shrink, join and compare — no manual bookkeeping.',
      points: [
        { heading: 'std::string', text: 'The C++ text type — bring it in with #include <string> and it manages itself.' },
        { heading: '+ glues text', text: '"foot" + "ball" makes "football" — spaces are characters too.' },
        { heading: '.length()', text: 'Counts the characters: "Ada".length() is 3.' },
        { heading: 'Indexing', text: 's[0] is the first character; the last is s[s.length() - 1].' },
        { heading: 'Compare with ==', text: 'Two strings are equal only if every character matches, in order.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Building a greeting',
      caption: 'Press Run to walk the five operations that build and print one full name.',
      stages: [
        { id: 'create', label: 'create', sub: 'std::string', detail: 'std::string name; — an empty string is born, ready to hold any text.' },
        { id: 'assign', label: 'assign', sub: 'name = "Ada"', detail: 'The = operator stores text inside the string — it grows to fit, no size planning.' },
        { id: 'append', label: 'append', sub: '+ " Lovelace"', detail: '+ glues more text on the end and produces a longer string.' },
        { id: 'measure', label: 'measure', sub: '.length()', detail: '.length() reports how many characters are stored now, spaces included.' },
        { id: 'print', label: 'print', sub: 'cout << name', detail: 'cout streams the finished text to the console.' },
      ],
      finalLabel: 'Hello, Ada Lovelace!',
    },
    {
      kind: 'stepper',
      title: 'Join, measure, index',
      caption: 'Press play — two names become one, then the string reports its length and first character.',
      programs: [
        {
          file: 'fullname.cpp',
          code: `#include <iostream>
#include <string>

int main() {
    std::string first = "Ada";
    std::string last = "Lovelace";
    std::string full = first + " " + last;
    std::cout << full << "\\n";
    std::cout << full.length() << "\\n";
    std::cout << full[0] << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 2, explain: 'string brings std::string — the text type that manages itself.', scope: 'preprocess' },
            { line: 4, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 5, explain: 'first holds "Ada".', scope: 'main', vars: [{ name: 'first', value: '"Ada"' }] },
            { line: 6, explain: 'last holds "Lovelace".', scope: 'main', vars: [{ name: 'first', value: '"Ada"' }, { name: 'last', value: '"Lovelace"' }] },
            { line: 7, explain: '+ glues first, a space, and last into "Ada Lovelace".', scope: 'main', vars: [{ name: 'first', value: '"Ada"' }, { name: 'last', value: '"Lovelace"' }, { name: 'full', value: '"Ada Lovelace"' }] },
            { line: 8, explain: 'cout streams the joined text out.', scope: 'main', out: 'Ada Lovelace' },
            { line: 9, explain: '.length() counts 12 characters — the space counts too.', scope: 'main', out: '12' },
            { line: 10, explain: 'full[0] is the first character — printed as A.', scope: 'main', out: 'A' },
            { line: 11, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the string tool',
      caption: 'Click a tool, then click the job it does.',
      pairs: [
        { left: 's.length()', right: 'Number of characters in the string' },
        { left: 's[0]', right: 'The first character — indexing starts at 0' },
        { left: 's1 + s2', right: 'A new string with s2 glued after s1' },
        { left: 's1 == s2', right: 'True only when the two strings match exactly' },
        { left: '#include <string>', right: 'The header that brings std::string to life' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Concatenate, count, index — one small program, three answers.',
      file: 'words.cpp',
      hint: '+ joins "data" and "base" with no space. Count the characters: d-a-t-a-b-a-s-e. Index 2 is the third character.',
      code: `#include <iostream>
#include <string>

int main() {
    std::string a = "data";
    std::string b = "base";
    std::string c = a + b;
    std::cout << c << "\\n";
    std::cout << c.length() << "\\n";
    std::cout << c[2] << "\\n";
    return 0;
}`,
      output: ['database', '8', 't'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'std::string manages its own memory — no size planning, no manual cleanup.',
        '+ concatenates, .length() counts, [i] reads character i (from 0).',
        '== compares content, not addresses — "Ada" == "Ada" is true.',
        'Text in quotes is characters: "A" + "B" is "AB", not addition.',
      ],
    },
  ],
};
