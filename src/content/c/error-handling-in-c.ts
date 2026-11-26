import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'error-handling-in-c',
  title: 'Error Handling',
  description: 'C has no exceptions — return codes, errno and perror are your only safety net, so learn to use all three.',
  sections: [
    {
      kind: 'intro',
      title: 'Errors travel through returns',
      lead: 'C has no exceptions and no crash guards — errors travel back through return values, errno and stderr.',
      points: [
        { heading: 'Return codes', text: 'Functions signal trouble with their return value — 0 usually means success.' },
        { heading: 'errno remembers', text: 'Library calls store a small code in errno describing exactly what went wrong.' },
        { heading: 'perror explains', text: "perror(\"open\") prints your word plus the system's own explanation of errno." },
        { heading: 'stderr for errors', text: 'Error messages belong on stderr — the diagnostics channel, separate from normal output.' },
      ],
    },
    {
      kind: 'flow',
      title: 'The fopen safety pattern',
      caption: 'The most common error check in C: try to open, test for NULL, react.',
      nodes: [
        { id: 'open', label: 'fopen(path, "r")', x: 450, y: 60, shape: 'rect' },
        { id: 'check', label: 'Returned NULL?', x: 450, y: 180, shape: 'diamond' },
        { id: 'fail', label: 'perror("open")', x: 160, y: 310, shape: 'rect' },
        { id: 'read', label: 'Read the file', sub: 'fprintf / fgets', x: 740, y: 310, shape: 'rect' },
        { id: 'stop', label: 'Exit 1', x: 160, y: 440, shape: 'round' },
        { id: 'close', label: 'fclose(f)', x: 740, y: 440, shape: 'rect' },
      ],
      edges: [
        { from: 'open', to: 'check' },
        { from: 'check', to: 'fail', label: 'yes' },
        { from: 'check', to: 'read', label: 'no' },
        { from: 'fail', to: 'stop' },
        { from: 'read', to: 'close' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Report a failure, do not crash',
      caption: 'Press play — divide() refuses to divide by zero and reports it with a code instead of crashing.',
      programs: [
        {
          file: 'safediv.c',
          code: `#include <stdio.h>

int divide(int a, int b, int *out) {
    if (b == 0) {
        return -1;
    }
    *out = a / b;
    return 0;
}

int main(void) {
    int result = 0;
    int status = divide(9, 0, &result);
    if (status != 0) {
        fprintf(stderr, "Error: %d\\n", status);
        return 1;
    }
    printf("9 / 0 = %d\\n", result);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf and fprintf come from there.', scope: 'preprocess' },
            { line: 11, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 12, explain: 'result starts at 0 — a safe placeholder that divide may overwrite.', scope: 'main', vars: [{ name: 'result', value: '0' }] },
            { line: 13, explain: 'divide(9, 0, &result) runs: b is 0, so it returns -1 immediately without writing *out.', scope: 'divide', vars: [{ name: 'a', value: '9' }, { name: 'b', value: '0' }, { name: 'out', value: '&result' }, { name: 'result', value: '0' }] },
            { line: 13, explain: 'status now holds the return value -1 — the agreed code for "refused".', scope: 'main', vars: [{ name: 'result', value: '0' }, { name: 'status', value: '-1' }] },
            { line: 14, explain: 'status != 0 is true — trouble detected, skip the success path.', scope: 'main', vars: [{ name: 'result', value: '0' }, { name: 'status', value: '-1' }] },
            { line: 15, explain: 'fprintf writes to stderr — the error channel — instead of normal output.', scope: 'main', vars: [{ name: 'result', value: '0' }, { name: 'status', value: '-1' }], out: 'Error: -1' },
            { line: 16, explain: 'return 1 — tells the OS something went wrong.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the error toolkit',
      caption: 'Click a tool, then click its job to lock the pair.',
      pairs: [
        { left: 'return -1', right: "The function's way of saying \"this failed\"" },
        { left: 'errno', right: 'Global code set by library calls when something fails' },
        { left: 'perror("open")', right: 'Prints "open: No such file or directory" style messages' },
        { left: 'fprintf(stderr, ...)', right: 'Writes diagnostics to the error stream, not stdout' },
        { left: 'NULL', right: 'What fopen returns when the file cannot be opened' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The file does not exist in this run — which line prints?',
      file: 'safeopen.c',
      hint: 'No file called missing.txt exists — fopen fails and returns NULL, so the guard fires.',
      code: `#include <stdio.h>

int main(void) {
    FILE *f = fopen("missing.txt", "r");
    if (f == NULL) {
        printf("Could not open\\n");
        return 1;
    }
    printf("Opened fine\\n");
    return 0;
}`,
      output: ['Could not open'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'C has no exceptions — errors travel through return values.',
        'A 0 return usually means success; anything else means look closer.',
        'errno plus perror turn system failures into human sentences.',
        'Send errors to stderr so they never pollute program output.',
        'Check every risky call before using its result — fopen, malloc and friends have no guardrails.',
      ],
    },
  ],
};
