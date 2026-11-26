import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'string-manipulation-in-c',
  title: 'String Manipulation',
  description: "Strings are just char arrays with a hidden '\\0' — count, copy and compare them by watching every character move.",
  sections: [
    {
      kind: 'intro',
      title: 'What is a C string?',
      lead: "C has no string type. A string is an array of char that ends with the invisible null terminator '\\0'.",
      points: [
        { heading: 'Just char arrays', text: "A C string is a char array whose last element is '\\0' — the terminator that marks the end." },
        { heading: 'Length is computed', text: 'strlen walks the array counting characters until it hits the terminator. No length is stored anywhere.' },
        { heading: 'The library helps', text: 'string.h gives you strcpy, strcmp, strcat and more — but each one is just a small loop you could write yourself.' },
        { heading: 'Always leave room', text: 'A string with n visible characters needs n + 1 cells: one extra for the terminator.' },
      ],
    },
    {
      kind: 'flow',
      title: 'How strlen counts',
      caption: 'The loop is the whole trick: keep walking until the terminator shows up.',
      nodes: [
        { id: 'start', label: 'Start: i = 0', x: 450, y: 60, shape: 'round' },
        { id: 'cond', label: "s[i] != '\\0' ?", x: 450, y: 190, shape: 'diamond' },
        { id: 'body', label: 'count++', sub: 'i = i + 1', x: 700, y: 320, shape: 'rect' },
        { id: 'done', label: 'return count', x: 200, y: 320, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'body', label: 'yes' },
        { from: 'body', to: 'cond', label: 'more' },
        { from: 'cond', to: 'done', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Count and copy, character by character',
      caption: 'Press play — watch the counter walk "code" one cell at a time, then watch a copy loop fill dst.',
      programs: [
        {
          file: 'length.c',
          code: `#include <stdio.h>

int main(void) {
    char word[] = "code";
    int len = 0;
    while (word[len] != '\\0') {
        len = len + 1;
    }
    printf("Length: %d\\n", len);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'word becomes a char array: c, o, d, e — plus the hidden terminator \\0 at the end.', scope: 'main', vars: [{ name: 'word', value: '"code"' }] },
            { line: 5, explain: 'len starts at 0 — it will count every character we pass.', scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '0' }] },
            { line: 6, explain: "word[0] is 'c' — not the terminator, so the condition is true and the loop runs.", scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '0' }] },
            { line: 7, explain: 'len becomes 1.', scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '1' }] },
            { line: 6, explain: "word[1] is 'o' — still not '\\0', keep counting.", scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '1' }] },
            { line: 7, explain: 'len becomes 2.', scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '2' }] },
            { line: 6, explain: "word[2] is 'd' — not the terminator yet.", scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '2' }] },
            { line: 7, explain: 'len becomes 3.', scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '3' }] },
            { line: 6, explain: "word[3] is 'e' — one more pass.", scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '3' }] },
            { line: 7, explain: 'len becomes 4.', scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '4' }] },
            { line: 6, explain: "word[4] is '\\0' — the terminator! The condition is false and the loop ends.", scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '4' }] },
            { line: 9, explain: 'The count is printed: "code" has 4 characters.', scope: 'main', vars: [{ name: 'word', value: '"code"' }, { name: 'len', value: '4' }], out: 'Length: 4' },
            { line: 10, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'copy.c',
          code: `#include <stdio.h>

int main(void) {
    char src[] = "hi";
    char dst[10];
    int i = 0;
    while (src[i] != '\\0') {
        dst[i] = src[i];
        i = i + 1;
    }
    dst[i] = '\\0';
    printf("%s\\n", dst);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'src holds "hi" — three cells: h, i and the terminator.', scope: 'main', vars: [{ name: 'src', value: '"hi"' }] },
            { line: 5, explain: 'dst is a 10-cell buffer, still uninitialized garbage.', scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '?' }] },
            { line: 6, explain: 'i starts at 0 — the copy cursor.', scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '?' }, { name: 'i', value: '0' }] },
            { line: 7, explain: "src[0] is 'h' — not the terminator, so we copy.", scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '?' }, { name: 'i', value: '0' }] },
            { line: 8, explain: "dst[0] = src[0] — the 'h' lands in dst.", scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"h"' }, { name: 'i', value: '0' }] },
            { line: 9, explain: 'i moves to 1.', scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"h"' }, { name: 'i', value: '1' }] },
            { line: 7, explain: "src[1] is 'i' — not the terminator, copy again.", scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"h"' }, { name: 'i', value: '1' }] },
            { line: 8, explain: "dst[1] = src[1] — the 'i' lands in dst.", scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"hi"' }, { name: 'i', value: '1' }] },
            { line: 9, explain: 'i moves to 2.', scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"hi"' }, { name: 'i', value: '2' }] },
            { line: 7, explain: "src[2] is '\\0' — done! The condition is false and the loop exits.", scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"hi"' }, { name: 'i', value: '2' }] },
            { line: 11, explain: "dst[2] = '\\0' — the copy adds its own terminator so dst is a valid string.", scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"hi\\0"' }, { name: 'i', value: '2' }] },
            { line: 12, explain: '%s prints dst up to its terminator.', scope: 'main', vars: [{ name: 'src', value: '"hi"' }, { name: 'dst', value: '"hi\\0"' }, { name: 'i', value: '2' }], out: 'hi' },
            { line: 13, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the string toolbox',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: "'\\0'", right: 'The null terminator that marks the end of every string' },
        { left: 'strlen(s)', right: 'Counts characters up to the terminator — 5 for "hello"' },
        { left: 'strcpy(dst, src)', right: 'Copies src into dst, terminator included' },
        { left: 'strcmp(a, b)', right: 'Returns 0 when the two strings are exactly equal' },
        { left: '%s in printf', right: 'Prints a whole string, stopping at the terminator' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A string is measured, then edited — what does the printout say?',
      file: 'bword.c',
      hint: "strcpy puts \"cat\" in; strlen counts 3 before the swap — and word[0] = 'b' only changes the first cell.",
      code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[10];
    strcpy(word, "cat");
    int n = strlen(word);
    word[0] = 'b';
    printf("%s has %d letters\\n", word, n);
    return 0;
}`,
      output: ['bat has 3 letters'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A C string is a char array ending with the hidden \\0 terminator.',
        'strlen counts by walking to the terminator — the length is never stored.',
        'strcpy copies the terminator too, so the destination stays a valid string.',
        'strcmp returns 0 for equal strings — remember: 0 means "same".',
        'Reserve n + 1 cells for n visible characters.',
      ],
    },
  ],
};
