import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'control-statements-in-cpp',
  title: 'Control Statements',
  description:
    'Give your code a brain: if, else and switch pick paths — watch marks become grades and a menu choose a drink.',
  sections: [
    {
      kind: 'intro',
      title: 'Let the code decide',
      lead: 'So far every program ran top to bottom. Control statements let the data choose which lines run.',
      points: [
        { heading: 'if', text: 'Runs its block only when the condition in ( ) is true — otherwise it is skipped.' },
        { heading: 'else', text: 'The other path — runs when the if condition above it failed.' },
        { heading: 'else if', text: 'Chain checks in a ladder: the first true condition wins, the rest are skipped.' },
        { heading: 'switch', text: 'Compares one value against many case labels — tidy for menus and choices.' },
        { heading: 'break & default', text: 'break exits the switch; default runs when no case label matched.' },
      ],
    },
    {
      kind: 'flow',
      title: 'An if-else ladder in action',
      caption: 'A waterfall of checks: the first yes wins, and every later check is skipped.',
      nodes: [
        { id: 'start', label: 'read marks', shape: 'io', x: 450, y: 55 },
        { id: 'd1', label: 'marks >= 90?', shape: 'diamond', x: 450, y: 185 },
        { id: 'a', label: 'print "A"', shape: 'rect', x: 170, y: 320 },
        { id: 'd2', label: 'marks >= 60?', shape: 'diamond', x: 450, y: 320 },
        { id: 'b', label: 'print "B"', shape: 'rect', x: 730, y: 450 },
        { id: 'c', label: 'print "C"', shape: 'rect', x: 170, y: 450 },
      ],
      edges: [
        { from: 'start', to: 'd1' },
        { from: 'd1', to: 'a', label: 'yes' },
        { from: 'd1', to: 'd2', label: 'no' },
        { from: 'd2', to: 'b', label: 'yes' },
        { from: 'd2', to: 'c', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Two ways to choose',
      caption: 'Two tabs: the if-else ladder grades marks, the switch runs a drinks menu.',
      programs: [
        {
          file: 'grades.cpp',
          code: `#include <iostream>

int main() {
    int marks = 72;
    if (marks >= 90) {
        std::cout << "A\\n";
    } else if (marks >= 60) {
        std::cout << "B\\n";
    } else {
        std::cout << "C\\n";
    }
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'marks holds 72.', scope: 'main', vars: [{ name: 'marks', value: '72' }] },
            { line: 5, explain: 'First check: 72 >= 90 is false — skip the A branch.', scope: 'main', vars: [{ name: 'marks', value: '72' }] },
            { line: 7, explain: 'Second check: 72 >= 60 is true — take this branch.', scope: 'main', vars: [{ name: 'marks', value: '72' }] },
            { line: 8, explain: 'The B branch body runs.', scope: 'main', out: 'B' },
            { line: 12, explain: 'return 0 — the C branch was never reached.', scope: 'main' },
          ],
        },
        {
          file: 'menu.cpp',
          code: `#include <iostream>

int main() {
    int choice = 2;
    switch (choice) {
        case 1:
            std::cout << "Tea\\n";
            break;
        case 2:
            std::cout << "Coffee\\n";
            break;
        default:
            std::cout << "Water\\n";
    }
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'choice holds 2 — the value the switch will compare.', scope: 'main', vars: [{ name: 'choice', value: '2' }] },
            { line: 5, explain: 'switch compares choice against each case label, top to bottom.', scope: 'main', vars: [{ name: 'choice', value: '2' }] },
            { line: 6, explain: 'case 1: 2 == 1 is false — keep looking below.', scope: 'main', vars: [{ name: 'choice', value: '2' }] },
            { line: 9, explain: 'case 2: 2 == 2 is true — jump into this branch.', scope: 'main', vars: [{ name: 'choice', value: '2' }] },
            { line: 10, explain: 'The matched branch body runs.', scope: 'main', out: 'Coffee' },
            { line: 11, explain: 'break exits the switch — default is never reached.', scope: 'main', vars: [{ name: 'choice', value: '2' }] },
            { line: 15, explain: 'return 0 — one path chosen, one drink poured.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the control keyword',
      caption: 'Click a keyword, then click the job it does.',
      pairs: [
        { left: 'if', right: 'Runs its block only when the condition is true' },
        { left: 'else', right: 'The fallback path when the if condition failed' },
        { left: 'switch', right: 'Compares one value against many case labels' },
        { left: 'break', right: 'Leaves the switch — stops fall-through into the next case' },
        { left: 'default', right: 'Runs when no case label matched the value' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One even/odd check, one skipped branch — trace it before you guess.',
      file: 'checker.cpp',
      hint: '4 % 2 is 0, so even prints. n > 10 is false, so big is skipped — but done has no if, it always prints.',
      code: `#include <iostream>

int main() {
    int n = 4;
    if (n % 2 == 0) {
        std::cout << "even\\n";
    } else {
        std::cout << "odd\\n";
    }
    if (n > 10)
        std::cout << "big\\n";
    std::cout << "done\\n";
    return 0;
}`,
      output: ['even', 'done'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'if / else picks between paths; in a ladder the first true condition wins.',
        'switch compares one value to many cases — break stops fall-through.',
        'A condition is just an expression: true runs the block, false skips it.',
        'Without break, a matching case falls into the next one — usually a bug.',
      ],
    },
  ],
};
