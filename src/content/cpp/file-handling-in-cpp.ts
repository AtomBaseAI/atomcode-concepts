import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'file-handling-in-cpp',
  title: 'File Handling',
  description:
    'Programs that remember — ofstream writes, ifstream reads, and the full file round trip is animated for you.',
  sections: [
    {
      kind: 'intro',
      title: 'Persistence at last',
      lead: 'Variables vanish when the program ends. Files are how a program remembers between runs.',
      points: [
        {
          heading: 'ofstream',
          text: 'Output file stream — creates or opens a file for writing, then << sends data into it.',
        },
        {
          heading: 'ifstream',
          text: 'Input file stream — opens a file for reading, then >> pulls the data back out.',
        },
        {
          heading: 'The usual operators',
          text: '<< and >> work on files exactly like on cout and cin — you already know how to drive them.',
        },
        {
          heading: 'close()',
          text: 'Flushes buffered data safely to disk and releases the file — or let the stream object clean itself up.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Opening a file safely',
      caption: 'Files can be missing or locked — the stream tells you, if you ask it. Follow both branches.',
      nodes: [
        { id: 'open', label: 'ofstream out', sub: 'open file', x: 450, y: 60, shape: 'rect' },
        { id: 'q', label: 'File opened?', sub: 'check the stream', x: 450, y: 190, shape: 'diamond' },
        { id: 'bad', label: 'Handle error', sub: 'fail bit set', x: 180, y: 330, shape: 'rect' },
        { id: 'good', label: 'Write data', sub: 'out << text', x: 720, y: 330, shape: 'rect' },
        { id: 'msg', label: 'Print warning', sub: 'tell the user', x: 180, y: 460, shape: 'round' },
        { id: 'close', label: 'close()', sub: 'flush to disk', x: 720, y: 460, shape: 'round' },
      ],
      edges: [
        { from: 'open', to: 'q' },
        { from: 'q', to: 'bad', label: 'no' },
        { from: 'q', to: 'good', label: 'yes' },
        { from: 'bad', to: 'msg' },
        { from: 'good', to: 'close' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'A file\u2019s round trip',
      caption: 'Write today, read tomorrow — the four stream moves that make data survive.',
      stages: [
        {
          id: 'open',
          label: 'Open',
          sub: 'ofstream f',
          detail: 'The stream constructor creates or opens the file — ready for <<.',
        },
        {
          id: 'write',
          label: 'Write',
          sub: 'f << data',
          detail: 'Data streams into the file just like cout prints to the screen.',
        },
        {
          id: 'close',
          label: 'Close',
          sub: 'f.close()',
          detail: 'Buffers flush to disk and the file is released for other programs.',
        },
        {
          id: 'reopen',
          label: 'Reopen',
          sub: 'ifstream in',
          detail: 'A new ifstream opens the same file — this time for reading.',
        },
        {
          id: 'read',
          label: 'Read',
          sub: 'in >> word',
          detail: '>> pulls the data back — the program remembers yesterday.',
        },
      ],
      finalLabel: 'data survived',
    },
    {
      kind: 'stepper',
      title: 'Write a list, then read it back',
      caption: 'Press play — two items go to the file, then >> pulls them back to the console one pair at a time.',
      programs: [
        {
          file: 'diary.cpp',
          code: `#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::ofstream out("day.txt");
    out << "milk 2\\n";
    out << "bread 1\\n";
    out.close();

    std::ifstream in("day.txt");
    std::string item;
    int qty;
    while (in >> item >> qty) {
        std::cout << item << " x" << qty << "\\n";
    }
    in.close();
    std::cout << "End\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in fstream — ofstream and ifstream live here.', scope: 'preprocess' },
            { line: 2, explain: 'iostream brings cout for the console output.', scope: 'preprocess' },
            { line: 3, explain: 'string brings std::string for the item names.', scope: 'preprocess' },
            { line: 5, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 6,
              explain: 'ofstream out("day.txt") — the file is created and opened for writing.',
              scope: 'main',
              vars: [{ name: 'out', value: 'day.txt (write)' }],
            },
            {
              line: 7,
              explain: '<< streams "milk 2" into the file — the same operator as cout, aimed at day.txt.',
              scope: 'main',
              vars: [{ name: 'out', value: 'day.txt (write)' }],
            },
            {
              line: 8,
              explain: '"bread 1" lands right after it — all of this goes to the file, not the screen.',
              scope: 'main',
              vars: [{ name: 'out', value: 'day.txt (write)' }],
            },
            {
              line: 9,
              explain: 'close() flushes the text safely to disk and releases the file.',
              scope: 'main',
              vars: [{ name: 'out', value: 'closed' }],
            },
            {
              line: 11,
              explain: 'ifstream in("day.txt") — the same file is reopened, this time for reading.',
              scope: 'main',
              vars: [
                { name: 'out', value: 'closed' },
                { name: 'in', value: 'day.txt (read)' },
              ],
            },
            {
              line: 14,
              explain: 'First read succeeds: in >> item >> qty grabs "milk" and 2 — the loop body runs.',
              scope: 'main',
              vars: [
                { name: 'out', value: 'closed' },
                { name: 'in', value: 'day.txt (read)' },
                { name: 'item', value: '"milk"' },
                { name: 'qty', value: '2' },
              ],
            },
            {
              line: 15,
              explain: 'The console prints the pair — data read back from disk.',
              scope: 'main',
              out: 'milk x2',
            },
            {
              line: 14,
              explain: 'The condition tries again — a second pair is waiting: item becomes "bread", qty 1.',
              scope: 'main',
              vars: [
                { name: 'out', value: 'closed' },
                { name: 'in', value: 'day.txt (read)' },
                { name: 'item', value: '"bread"' },
                { name: 'qty', value: '1' },
              ],
            },
            {
              line: 15,
              explain: 'Printed the same way.',
              scope: 'main',
              out: 'bread x1',
            },
            {
              line: 14,
              explain: 'Third attempt: the file is exhausted — the condition turns false and the loop ends.',
              scope: 'main',
            },
            {
              line: 17,
              explain: 'in.close() — done reading.',
              scope: 'main',
              vars: [
                { name: 'out', value: 'closed' },
                { name: 'in', value: 'closed' },
              ],
            },
            {
              line: 18,
              explain: 'Back to the console for a final message.',
              scope: 'main',
              out: 'End',
            },
            { line: 19, explain: 'return 0 — two values stored, two values remembered.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the stream toolkit',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'ofstream', right: 'Output file stream: opens a file for writing' },
        { left: 'ifstream', right: 'Input file stream: opens a file for reading' },
        { left: 'out << "hi"', right: 'Streams text into the file, like cout to the screen' },
        { left: 'in >> word', right: 'Pulls the next chunk of text from the file' },
        { left: 'close()', right: 'Flushes buffers and releases the file to the OS' },
        { left: '<fstream>', right: 'The header where all the file streams live' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A loop writes to a file — what reaches the console?',
      file: 'logger.cpp',
      hint: 'The loop writes 10, 20 and 30 into log.txt on disk — only the final cout line ever reaches the console.',
      code: `#include <fstream>
#include <iostream>

int main() {
    std::ofstream out("log.txt");
    for (int i = 1; i <= 3; i = i + 1) {
        out << i * 10 << "\\n";
    }
    out.close();
    std::cout << "saved 3 values\\n";
    return 0;
}`,
      output: ['saved 3 values'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'ofstream writes, ifstream reads — fstream is the header for both.',
        '<< and >> work on files exactly like on the console.',
        'Check that the stream opened before trusting it with data.',
        'close() flushes data to disk; destructors do it for you at scope exit.',
        'while (in >> x) loops until the data runs out — the classic read pattern.',
      ],
    },
  ],
};
