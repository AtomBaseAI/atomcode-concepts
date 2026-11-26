import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'exception-handling-and-multithreading',
  title: 'Exception Handling and Multithreading',
  description:
    'When things go wrong, throw and catch gracefully — then peek at std::thread doing two jobs at once.',
  sections: [
    {
      kind: 'intro',
      title: 'When code meets trouble',
      lead: 'Real programs hit bad input, missing files, impossible math. C++ offers a controlled escape hatch.',
      points: [
        {
          heading: 'throw',
          text: 'Raise an error object right away — the normal flow stops on the spot.',
        },
        {
          heading: 'try',
          text: 'Wrap the risky code in a guarded block so a throw inside can be caught.',
        },
        {
          heading: 'catch',
          text: 'Receives the thrown value and handles it — the program carries on instead of crashing.',
        },
        {
          heading: 'std::thread',
          text: 'A first taste of parallelism: a thread runs a function alongside main; join() waits for it.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'An exception\u2019s journey',
      caption: 'Follow the token: normal path — until the error check says yes and the catch block rescues it.',
      nodes: [
        { id: 'start', label: 'Risky call', sub: 'inside try', x: 450, y: 60, shape: 'round' },
        { id: 'check', label: 'Error?', sub: 'the test', x: 450, y: 190, shape: 'diamond' },
        { id: 'ok', label: 'Continue', sub: 'normal path', x: 200, y: 320, shape: 'rect' },
        { id: 'throwN', label: 'throw value', sub: 'jump out', x: 700, y: 320, shape: 'rect' },
        { id: 'done', label: 'Program goes on', sub: 'after try', x: 200, y: 460, shape: 'round' },
        { id: 'catchN', label: 'catch (value)', sub: 'handle it', x: 700, y: 460, shape: 'rect' },
      ],
      edges: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'ok', label: 'no' },
        { from: 'check', to: 'throwN', label: 'yes' },
        { from: 'throwN', to: 'catchN' },
        { from: 'ok', to: 'done' },
        { from: 'catchN', to: 'done' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From throw to catch',
      caption: 'What actually happens between the throw and the next normal line — stage by stage.',
      stages: [
        {
          id: 'try',
          label: 'Enter try',
          sub: 'risky code',
          detail: 'Execution proceeds normally until something goes wrong.',
        },
        {
          id: 'throw',
          label: 'throw 42',
          sub: 'error raised',
          detail: 'The throw statement stops the current code and sends an error value out.',
        },
        {
          id: 'unwind',
          label: 'Unwind',
          sub: 'skip ahead',
          detail: 'Everything between try and throw is skipped — there is no normal return path.',
        },
        {
          id: 'catch',
          label: 'catch (...)',
          sub: 'handler',
          detail: 'The first matching catch receives the value and runs.',
        },
        {
          id: 'resume',
          label: 'Resume',
          sub: 'after catch',
          detail: 'The program continues right after the catch block — it survived.',
        },
      ],
      finalLabel: 'no crash',
    },
    {
      kind: 'stepper',
      title: 'Divide by zero, safely',
      caption: 'Press play — the throw jumps straight out of the try block into catch, and main still finishes.',
      programs: [
        {
          file: 'divide.cpp',
          code: `#include <iostream>

int main() {
    int share = 10;
    int kids = 0;
    try {
        if (kids == 0) {
            throw kids;
        }
        std::cout << "Each: " << share / kids << "\\n";
    }
    catch (int e) {
        std::cout << "Oops: no candy\\n";
    }
    std::cout << "Done\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'share starts at 10 candies.', scope: 'main', vars: [{ name: 'share', value: '10' }] },
            {
              line: 5,
              explain: 'kids starts at 0 — that will be a problem for division.',
              scope: 'main',
              vars: [
                { name: 'share', value: '10' },
                { name: 'kids', value: '0' },
              ],
            },
            { line: 6, explain: 'try begins — the risky part is guarded now.', scope: 'main' },
            {
              line: 7,
              explain: 'kids == 0 is true — dividing by zero would be undefined. Time to throw.',
              scope: 'main',
            },
            {
              line: 8,
              explain: 'throw kids — an int (0) is thrown. Lines 9 to 11 are skipped entirely.',
              scope: 'main',
            },
            {
              line: 13,
              explain: 'catch (int e) matches the thrown int — e is 0. It prints a friendly message instead of crashing.',
              scope: 'catch',
              vars: [
                { name: 'share', value: '10' },
                { name: 'kids', value: '0' },
                { name: 'e', value: '0' },
              ],
              out: 'Oops: no candy',
            },
            {
              line: 15,
              explain: 'Execution resumes after the catch — the program survived.',
              scope: 'main',
              vars: [
                { name: 'share', value: '10' },
                { name: 'kids', value: '0' },
              ],
              out: 'Done',
            },
            { line: 16, explain: 'return 0 — success, despite the problem.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the safety terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'try { }', right: 'Guards risky code; a throw inside jumps to a matching catch' },
        { left: 'throw', right: 'Raises an error value immediately, skipping normal flow' },
        { left: 'catch (int e)', right: 'Handles a thrown int — e holds the value' },
        { left: 'std::thread t(f)', right: 'Runs function f on its own parallel thread' },
        { left: 't.join()', right: 'Waits until thread t finishes its work' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'try wraps risky code; throw raises an error; catch handles it.',
        'After a catch, the program continues — no crash.',
        'Code between the throw and the catch is skipped, not run.',
        'std::thread plus join() means parallel work with a clean wait at the end.',
        'Handle what you can, throw what you cannot.',
      ],
    },
  ],
};
