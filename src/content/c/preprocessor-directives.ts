import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'preprocessor-directives',
  title: 'Preprocessor Directives',
  description: 'Watch #define and #include rewrite your code before the compiler ever sees it — text in, program out.',
  sections: [
    {
      kind: 'intro',
      title: 'The pass before the pass',
      lead: 'Before the compiler runs, the preprocessor rewrites your text: directives starting with # never reach machine code.',
      points: [
        { heading: 'A text pass first', text: 'Lines starting with # are handled before compilation — they edit the source text itself.' },
        { heading: '#include pastes', text: 'It literally copies the whole header file into your source at that line.' },
        { heading: '#define swaps', text: 'Every later use of the macro name is replaced by its body — no variables, no memory.' },
        { heading: 'Macros can take arguments', text: '#define DOUBLE(x) ((x) * 2) expands like a text template, wherever you call it.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Your file meets the preprocessor',
      caption: 'Press Run and watch where the # lines fit into the journey from source to binary.',
      stages: [
        { id: 'src', label: 'main.c', sub: 'plain text', detail: 'You write directives and C code in one text file. Nothing has run yet.' },
        { id: 'cpp', label: 'Preprocess', sub: '# lines expand', detail: 'Every #include is pasted in and every macro name is swapped for its body. The result is one bigger, plainer file.' },
        { id: 'cc', label: 'Compile', sub: 'to assembly', detail: 'The compiler only now sees the file — it cannot tell #define was ever used, the names are already gone.' },
        { id: 'as', label: 'Assemble', sub: 'object file', detail: 'Assembly becomes machine code stored in an object file (main.o).' },
        { id: 'ld', label: 'Link', sub: 'libraries glued', detail: 'The linker attaches library code and produces the final executable.' },
      ],
      finalLabel: 'a.out runs',
    },
    {
      kind: 'stepper',
      title: 'Watch macros expand',
      caption: 'A constant macro and a macro with an argument — see the swaps happen before the C code runs.',
      programs: [
        {
          file: 'macros.c',
          code: `#include <stdio.h>

#define SIZE 3
#define DOUBLE(x) ((x) * 2)

int main(void) {
    int nums[SIZE] = {1, 2, 3};
    printf("Size: %d\\n", SIZE);
    int d = DOUBLE(5);
    printf("Double: %d\\n", d);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 3, explain: '#define SIZE 3 — the preprocessor remembers: every later SIZE becomes the literal 3.', scope: 'preprocess' },
            { line: 4, explain: '#define DOUBLE(x) — a text recipe: DOUBLE(anything) becomes ((anything) * 2).', scope: 'preprocess' },
            { line: 6, explain: 'The OS calls main() — the compiler sees a file with no #define lines left.', scope: 'main', vars: [] },
            { line: 7, explain: 'SIZE was already swapped for 3 — nums gets exactly 3 cells.', scope: 'main', vars: [{ name: 'nums', value: '{1, 2, 3}' }] },
            { line: 8, explain: 'SIZE printed as its swapped value: 3.', scope: 'main', out: 'Size: 3' },
            { line: 9, explain: 'DOUBLE(5) expanded to ((5) * 2) — then the compiler multiplies.', scope: 'main', vars: [{ name: 'nums', value: '{1, 2, 3}' }, { name: 'd', value: '10' }] },
            { line: 10, explain: 'The expanded result is printed.', scope: 'main', out: 'Double: 10' },
            { line: 11, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the directives',
      caption: 'Click a directive, then click what it does to lock the pair.',
      pairs: [
        { left: '#include', right: 'Pastes a whole header file into your source' },
        { left: '#define MAX 100', right: 'Every MAX below becomes 100 — a text swap' },
        { left: '#define SQ(x) ((x)*(x))', right: 'A macro with a parameter, expanded before compiling' },
        { left: '#ifdef DEBUG', right: 'Compiles the block only when DEBUG is defined' },
        { left: '#endif', right: 'Closes an #ifdef or #ifndef block' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The macro receives an expression — what does the swap produce?',
      file: 'expand.c',
      hint: 'The macro expands textually: DOUBLE(a + 1) becomes ((a + 1) * 2) — the parentheses keep it safe.',
      code: `#include <stdio.h>

#define DOUBLE(x) ((x) * 2)

int main(void) {
    int a = 4;
    printf("%d\\n", DOUBLE(a + 1));
    return 0;
}`,
      output: ['10'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Everything starting with # is handled before compilation — it is text processing.',
        '#include pastes a file; #define swaps names for text.',
        'Macro parameters have no type checking — wrap them in parentheses.',
        'Uppercase names like MAX tell readers "this came from the preprocessor".',
        'Header guards (#ifndef / #define / #endif) prevent double-pasting.',
      ],
    },
  ],
};
