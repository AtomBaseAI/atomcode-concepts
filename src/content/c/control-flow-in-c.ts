import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'control-flow-in-c',
  title: 'Control Flow (if-else, switch)',
  description: 'Teach your program to make choices — if, else, else-if ladders and switch, with every branch animated.',
  sections: [
    {
      kind: 'intro',
      title: 'Making decisions',
      lead: 'Programs get interesting when they choose. if/else picks a path, ladders pick among many, switch jumps straight to a match.',
      points: [
        { heading: 'if / else', text: 'Runs a block only when a condition is true. else catches every other case.' },
        { heading: 'else-if ladder', text: 'Chain tests top to bottom; the first true branch wins and the rest are skipped.' },
        { heading: 'switch', text: 'Compare one value against many cases — jump straight to the match, then break out.' },
        { heading: 'Conditions are numbers', text: 'Comparisons in C produce 1 for true and 0 for false. Any non-zero value counts as true.' },
      ],
    },
    {
      kind: 'flow',
      title: 'The grade decision',
      caption: 'if/else sends the program down exactly one of two paths — never both.',
      nodes: [
        { id: 'input', label: 'Enter score', x: 185, y: 80, shape: 'io' },
        { id: 'check', label: 'score >= 60 ?', x: 185, y: 210, shape: 'diamond' },
        { id: 'pass', label: 'print Pass', x: 80, y: 340, shape: 'rect' },
        { id: 'fail', label: 'print Fail', x: 300, y: 340, shape: 'rect' },
      ],
      edges: [
        { from: 'input', to: 'check' },
        { from: 'check', to: 'pass', label: 'yes' },
        { from: 'check', to: 'fail', label: 'no' },
      ],
    },
    {
      kind: 'flow',
      title: 'switch picks a branch',
      caption: 'The value is tested against each case from the top — the first match wins, then break ends the jump.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 50, shape: 'round' },
        { id: 'd1', label: 'value == 1 ?', x: 450, y: 160, shape: 'diamond' },
        { id: 'c1', label: 'case 1: Mon', x: 120, y: 285, shape: 'rect' },
        { id: 'd2', label: 'value == 3 ?', x: 450, y: 285, shape: 'diamond' },
        { id: 'c3', label: 'case 3: Wed', x: 780, y: 285, shape: 'rect' },
        { id: 'dflt', label: 'default: Other', x: 450, y: 420, shape: 'rect' },
      ],
      edges: [
        { from: 'start', to: 'd1' },
        { from: 'd1', to: 'c1', label: 'yes' },
        { from: 'd1', to: 'd2', label: 'no' },
        { from: 'd2', to: 'c3', label: 'yes' },
        { from: 'd2', to: 'dflt', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Run a decision and a switch',
      caption: 'Two programs, two tabs — watch the if branch skip the else, then watch switch jump straight into case 3.',
      programs: [
        {
          file: 'grades.c',
          code: `#include <stdio.h>

int main(void) {
    int score = 72;
    if (score >= 60) {
        printf("Pass\\n");
    } else {
        printf("Fail\\n");
    }
    printf("Done\\n");
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'score gets a box on the stack holding 72.', scope: 'main', vars: [{ name: 'score', value: '72' }] },
            { line: 5, explain: 'The condition 72 >= 60 is true, so the if branch is chosen.', scope: 'main', vars: [{ name: 'score', value: '72' }] },
            { line: 6, explain: 'Only the winning branch prints.', scope: 'main', out: 'Pass' },
            { line: 10, explain: 'The else block was skipped entirely — execution jumped straight past it.', scope: 'main', out: 'Done' },
            { line: 11, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'switchday.c',
          code: `#include <stdio.h>

int main(void) {
    int day = 3;
    switch (day) {
        case 1:
            printf("Mon\\n");
            break;
        case 3:
            printf("Wed\\n");
            break;
        default:
            printf("Other\\n");
    }
    printf("Done\\n");
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'day gets a box holding 3.', scope: 'main', vars: [{ name: 'day', value: '3' }] },
            { line: 5, explain: 'switch will compare day against each case, from the top down.', scope: 'main', vars: [{ name: 'day', value: '3' }] },
            { line: 6, explain: 'case 1: 3 == 1 is false — skip this case.', scope: 'main' },
            { line: 9, explain: 'case 3: 3 == 3 is true — execution jumps right here.', scope: 'main' },
            { line: 10, explain: 'The matching case prints.', scope: 'main', out: 'Wed' },
            { line: 11, explain: 'break leaps out of the switch — default never gets a chance.', scope: 'main' },
            { line: 15, explain: 'The program continues after the switch.', scope: 'main', out: 'Done' },
            { line: 16, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'In a ladder, only the first true branch runs — trace from the top.',
      file: 'ladder.c',
      hint: 'Check each condition from the top: 85 >= 90 fails, but 85 >= 80 passes — the rest are never tested.',
      code: `#include <stdio.h>

int main(void) {
    int score = 85;
    if (score >= 90) {
        printf("A\\n");
    } else if (score >= 80) {
        printf("B\\n");
    } else if (score >= 70) {
        printf("C\\n");
    } else {
        printf("F\\n");
    }
    return 0;
}`,
      output: ['B'],
    },
    {
      kind: 'match',
      title: 'Match the decision tools',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'if / else', right: 'Picks exactly one of two paths' },
        { left: 'else if', right: 'Chains a second test after a failed one' },
        { left: 'switch', right: 'Jumps to the case that matches a value' },
        { left: 'break', right: 'Leaves the switch so later cases never run' },
        { left: 'default', right: 'Runs when no case matched' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'if/else picks exactly one path — the skipped branch never runs.',
        'In an else-if ladder the first true condition wins.',
        'switch jumps to the matching case; break stops it from falling through.',
        'Conditions produce 1 (true) or 0 (false) in C.',
        'A condition that never turns false gives an infinite loop — usually a bug.',
      ],
    },
  ],
};
