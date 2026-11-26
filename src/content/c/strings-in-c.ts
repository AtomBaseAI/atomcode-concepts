import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'strings-in-c',
  title: 'Strings',
  description: 'In C a string is just a char array with an invisible \\0 at the end — meet the letters, the terminator and %s.',
  sections: [
    {
      kind: 'intro',
      title: 'A string is a char array',
      lead: 'C has no string type. A string is a row of char boxes with an invisible \\0 marking the end.',
      points: [
        { heading: 'char arrays', text: 'char name[5] holds 5 single characters — enough for "Lena" plus the terminator.' },
        { heading: 'The \\0 terminator', text: 'One byte, written \'\\0\' in code, that ends the string. Making room for it is your job.' },
        { heading: '%s prints it', text: 'printf("%s", name) writes characters one by one until it hits \\0.' },
        { heading: 'Strings are mutable', text: 'Assign to any index — word[0] = \'f\' turns "sun" into "fun" in place.' },
      ],
    },
    {
      kind: 'flow',
      title: 'Read it char by char',
      caption: 'Every string walk is the same loop: process s[i], step i forward, stop at the terminator.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 50, shape: 'round' },
        { id: 'set', label: 'i = 0', x: 450, y: 150, shape: 'rect' },
        { id: 'cond', label: 's[i] != \\0 ?', x: 450, y: 260, shape: 'diamond' },
        { id: 'body', label: 'print s[i], i++', x: 700, y: 380, shape: 'rect' },
        { id: 'done', label: 'Done', x: 170, y: 380, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'set' },
        { from: 'set', to: 'cond' },
        { from: 'cond', to: 'body', label: 'yes' },
        { from: 'body', to: 'cond', label: 'repeat' },
        { from: 'cond', to: 'done', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Measure a string by hand',
      caption: 'Press play — the loop walks the letters one index at a time until it bumps into the invisible \\0.',
      programs: [
        {
          file: 'name.c',
          code: `#include <stdio.h>

int main(void) {
    char name[5] = "Lena";
    int len = 0;
    while (name[len] != '\\0') {
        len = len + 1;
    }
    printf("Length: %d\\n", len);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'Five char boxes: L, e, n, a — and the closing \\0 that ends the string.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }] },
            { line: 5, explain: 'len starts at 0 — our counting finger.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '0' }] },
            { line: 6, explain: 'name[0] is L — not the terminator, so the loop body runs.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '0' }] },
            { line: 7, explain: 'len becomes 1.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '1' }] },
            { line: 6, explain: 'name[1] is e — still not the terminator.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '1' }] },
            { line: 7, explain: 'len becomes 2.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '2' }] },
            { line: 6, explain: 'name[2] is n — keep counting.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '2' }] },
            { line: 7, explain: 'len becomes 3.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '3' }] },
            { line: 6, explain: 'name[3] is a — one more letter.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '3' }] },
            { line: 7, explain: 'len becomes 4.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '4' }] },
            { line: 6, explain: 'name[4] IS \\0 — the string ends and the loop stops.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '4' }] },
            { line: 9, explain: 'Four letters — the terminator is never counted.', scope: 'main', vars: [{ name: 'name', value: 'L,e,n,a,\\0' }, { name: 'len', value: '4' }], out: 'Length: 4' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the string ideas',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'char s[10]', right: 'Room for 9 letters plus the closing \\0' },
        { left: '\\0', right: 'The invisible byte that ends every C string' },
        { left: '%s', right: 'The printf placeholder that prints a whole string' },
        { left: 'strlen(s)', right: 'Counts letters from s[0] up to — not including — \\0' },
        { left: "'A' vs \"A\"", right: 'Single quotes: one char. Double quotes: string + hidden \\0' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Strings can be edited letter by letter — what survives the swap?',
      file: 'word.c',
      hint: 'word[8] holds s, u, n and the closing \\0 — changing word[0] swaps the first letter in place.',
      code: `#include <stdio.h>

int main(void) {
    char word[8] = "sun";
    printf("%s!\\n", word);
    word[0] = 'f';
    printf("%s\\n", word);
    return 0;
}`,
      output: ['sun!', 'fun'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A C string is a char array ending in the invisible \\0.',
        'Room for \\0 is your job: "Lena" needs 5 boxes, not 4.',
        '%s prints from index 0 until the terminator.',
        'String walks stop at \\0 — like while (s[i] != \\0).',
        '"A" (double quotes) is a string with a hidden \\0; \'A\' (single quotes) is one plain char.',
      ],
    },
  ],
};
