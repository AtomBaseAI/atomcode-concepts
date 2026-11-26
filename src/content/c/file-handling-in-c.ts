import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'file-handling-in-c',
  title: 'File Handling in C',
  description: 'Open a file, write to it, read it back and close it — the full fopen, fprintf, fgets and fclose lifecycle.',
  sections: [
    {
      kind: 'intro',
      title: 'Data that outlives the program',
      lead: "Files are how a program's work survives after it exits — fopen opens the door, fclose closes it.",
      points: [
        { heading: 'FILE is a handle', text: 'fopen returns a FILE pointer — your ticket for every read and write that follows.' },
        { heading: 'Modes matter', text: '"r" reads an existing file, "w" creates or erases, "a" appends at the end.' },
        { heading: 'Check for NULL', text: 'fopen fails on missing files or bad paths and returns NULL — always test before writing.' },
        { heading: 'Always fclose', text: 'fclose flushes buffered bytes to disk and releases the file — forget it and you may lose data.' },
      ],
    },
    {
      kind: 'flow',
      title: 'The write-then-read lifecycle',
      caption: 'One handle at a time: open in write mode, close, reopen in read mode, close again.',
      nodes: [
        { id: 'openW', label: 'Open "w"', sub: 'erase & create', x: 200, y: 60, shape: 'rect' },
        { id: 'write', label: 'fprintf(f, ...)', sub: 'lines land on disk', x: 200, y: 190, shape: 'rect' },
        { id: 'closeW', label: 'fclose(f)', sub: 'flush & release', x: 200, y: 320, shape: 'rect' },
        { id: 'openR', label: 'Open "r"', sub: 'for reading', x: 500, y: 320, shape: 'rect' },
        { id: 'read', label: 'fgets / fscanf', sub: 'lines come back', x: 500, y: 450, shape: 'rect' },
        { id: 'closeR', label: 'fclose again', x: 800, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'openW', to: 'write' },
        { from: 'write', to: 'closeW' },
        { from: 'closeW', to: 'openR' },
        { from: 'openR', to: 'read' },
        { from: 'read', to: 'closeR' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Write a file, read it back',
      caption: 'Press play — fprintf sends text into the file, fgets brings it straight back out.',
      programs: [
        {
          file: 'score.c',
          code: `#include <stdio.h>

int main(void) {
    FILE *out = fopen("score.txt", "w");
    fprintf(out, "Ada scored %d\\n", 9);
    fclose(out);

    FILE *in = fopen("score.txt", "r");
    char line[40];
    fgets(line, 40, in);
    printf("%s", line);
    fclose(in);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — FILE, fopen and friends come from there.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'fopen opens score.txt in mode "w" — it creates the file, or erases it if it exists.', scope: 'main', vars: [{ name: 'out', value: 'FILE* (write)' }] },
            { line: 5, explain: 'fprintf writes into the FILE, not the screen — the first argument picks the destination.', scope: 'main', vars: [{ name: 'out', value: 'FILE* (write)' }] },
            { line: 6, explain: 'fclose flushes the text to disk and releases the file.', scope: 'main', vars: [{ name: 'out', value: 'closed' }] },
            { line: 8, explain: 'The same file is reopened in mode "r" — now for reading.', scope: 'main', vars: [{ name: 'in', value: 'FILE* (read)' }] },
            { line: 9, explain: 'A char buffer waits to receive the text.', scope: 'main', vars: [{ name: 'in', value: 'FILE* (read)' }, { name: 'line', value: '?' }] },
            { line: 10, explain: 'fgets reads one line — including its \\n — into line.', scope: 'main', vars: [{ name: 'in', value: 'FILE* (read)' }, { name: 'line', value: '"Ada scored 9\\n"' }] },
            { line: 11, explain: '%s prints line; the \\n stored inside moves the cursor to a new row.', scope: 'main', vars: [{ name: 'in', value: 'FILE* (read)' }, { name: 'line', value: '"Ada scored 9\\n"' }], out: 'Ada scored 9' },
            { line: 12, explain: 'fclose again — done with the file.', scope: 'main', vars: [{ name: 'in', value: 'closed' }] },
            { line: 13, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the file functions',
      caption: 'Click a call, then click what it does to lock the pair.',
      pairs: [
        { left: 'fopen("a.txt", "r")', right: 'Open for reading — fails if the file is missing' },
        { left: 'fopen("a.txt", "w")', right: 'Open for writing — creates it or erases the old content' },
        { left: 'fopen("a.txt", "a")', right: 'Open for appending — new text lands at the end' },
        { left: 'fprintf(f, "%d", n)', right: 'Writes a formatted line into the file' },
        { left: 'fgets(buf, 40, f)', right: 'Reads one line of text into buf' },
        { left: 'fclose(f)', right: 'Flushes buffers and releases the file' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Write one line, then read the whole file back — what appears on screen?',
      file: 'log.c',
      hint: 'Mode "w" writes first, then "r" reads the same file back — fgets returns each line, \\n included.',
      code: `#include <stdio.h>

int main(void) {
    FILE *f = fopen("log.txt", "w");
    fprintf(f, "hello\\n");
    fclose(f);

    f = fopen("log.txt", "r");
    char buf[20];
    while (fgets(buf, 20, f) != NULL) {
        printf("got: %s", buf);
    }
    fclose(f);
    return 0;
}`,
      output: ['got: hello'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'fopen(path, mode) returns a FILE* — your handle for all file operations.',
        '"w" erases immediately, "a" appends, "r" only reads.',
        'fprintf writes to files the way printf writes to the screen.',
        'Always check fopen for NULL before using the handle.',
        'fclose is not optional — it flushes buffered bytes to disk.',
      ],
    },
  ],
};
