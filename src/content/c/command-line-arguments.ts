import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'command-line-arguments',
  title: 'Command-Line Arguments',
  description: 'Your program just got arguments: argc counts the words, argv holds them — see the shell hand them over.',
  sections: [
    {
      kind: 'intro',
      title: 'main gets extra info',
      lead: 'Anything typed after the program name arrives in main as argc and argv — a count and a list of words.',
      points: [
        { heading: 'main gets extra info', text: 'main(int argc, char *argv[]) receives what the user typed after the program name.' },
        { heading: 'argc counts', text: 'argc is the number of words on the command line, including the program name itself.' },
        { heading: 'argv holds the words', text: 'argv[0] is the program name; argv[1], argv[2]... are the arguments the user typed.' },
        { heading: 'Everything is text', text: 'Arguments arrive as strings — use atoi (from stdlib.h) to turn "25" into the number 25.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From shell to main',
      caption: 'Press Run and follow the words you typed on their way into your program.',
      stages: [
        { id: 'type', label: 'You type', sub: './add 3 4', detail: 'The line arrives at the shell — one program name and two arguments, separated by spaces.' },
        { id: 'shell', label: 'Shell splits', sub: '3 words', detail: 'The shell splits the line at the spaces into three words and launches the program.' },
        { id: 'os', label: 'OS loads', sub: 'exec', detail: 'The operating system loads the program and hands over the word list.' },
        { id: 'main', label: 'main gets them', sub: 'argc = 3', detail: 'argc is 3; argv[0] is "./add", argv[1] is "3", argv[2] is "4".' },
        { id: 'run', label: 'Program runs', sub: 'uses argv', detail: 'Your code reads the words it needs and converts them to numbers.' },
      ],
      finalLabel: '3 + 4 printed',
    },
    {
      kind: 'stepper',
      title: 'argc and argv in action',
      caption: 'Press play — the program was started as ./add 3 4, so the words arrive before main even runs.',
      programs: [
        {
          file: 'add.c',
          code: `#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    if (argc < 3) {
        printf("Usage: %s a b\\n", argv[0]);
        return 1;
    }
    int a = atoi(argv[1]);
    int b = atoi(argv[2]);
    printf("%d + %d = %d\\n", a, b, a + b);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h and stdlib.h — atoi comes from stdlib.h.', scope: 'preprocess' },
            { line: 4, explain: 'main starts — the command line was "./add 3 4", so three words arrive.', scope: 'main', vars: [{ name: 'argc', value: '3' }, { name: 'argv[0]', value: '"./add"' }, { name: 'argv[1]', value: '"3"' }, { name: 'argv[2]', value: '"4"' }] },
            { line: 5, explain: 'argc is 3, so argc < 3 is false — the usage branch is skipped.', scope: 'main', vars: [{ name: 'argc', value: '3' }, { name: 'argv[0]', value: '"./add"' }, { name: 'argv[1]', value: '"3"' }, { name: 'argv[2]', value: '"4"' }] },
            { line: 9, explain: 'atoi("3") converts the TEXT "3" into the NUMBER 3.', scope: 'main', vars: [{ name: 'argc', value: '3' }, { name: 'argv[1]', value: '"3"' }, { name: 'argv[2]', value: '"4"' }, { name: 'a', value: '3' }] },
            { line: 10, explain: 'atoi("4") converts the second argument the same way.', scope: 'main', vars: [{ name: 'argc', value: '3' }, { name: 'argv[1]', value: '"3"' }, { name: 'argv[2]', value: '"4"' }, { name: 'a', value: '3' }, { name: 'b', value: '4' }] },
            { line: 11, explain: 'The converted numbers are added and printed.', scope: 'main', vars: [{ name: 'a', value: '3' }, { name: 'b', value: '4' }], out: '3 + 4 = 7' },
            { line: 12, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How argv is checked',
      caption: 'Never trust the user — count the words before reading them.',
      nodes: [
        { id: 'start', label: 'Program starts', x: 450, y: 60, shape: 'round' },
        { id: 'check', label: 'argc enough?', x: 450, y: 180, shape: 'diamond' },
        { id: 'usage', label: 'Print usage & exit', x: 160, y: 310, shape: 'rect' },
        { id: 'convert', label: 'atoi each arg', x: 740, y: 310, shape: 'rect' },
        { id: 'work', label: 'Do the job', x: 740, y: 450, shape: 'rect' },
        { id: 'done', label: 'Exit', x: 450, y: 480, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'usage', label: 'no' },
        { from: 'check', to: 'convert', label: 'yes' },
        { from: 'convert', to: 'work' },
        { from: 'work', to: 'done' },
        { from: 'usage', to: 'done' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The program is run as ./double 21 — what does it print?',
      file: 'double.c',
      hint: 'argc is 2, argv[1] is the text "21", and atoi turns it into the number 21.',
      code: `#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    if (argc < 2) {
        printf("Need a number!\\n");
        return 1;
    }
    int n = atoi(argv[1]) * 2;
    printf("Twice: %d\\n", n);
    return 0;
}`,
      output: ['Twice: 42'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'argc counts every word on the command line — the program name included.',
        'argv[0] is the program name; user arguments start at argv[1].',
        'Arguments arrive as strings — atoi converts them to numbers.',
        'Check argc before touching argv[k] — a missing argument means a crash.',
        'Returning 1 (not 0) signals failure to scripts and the shell.',
      ],
    },
  ],
};
