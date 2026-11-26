import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'enums-and-typedef-in-c',
  title: 'Enumerations and Typedef',
  description: 'Turn magic numbers into readable names with enum, then give every type a tidy nickname with typedef.',
  sections: [
    {
      kind: 'intro',
      title: 'Names for numbers, nicknames for types',
      lead: 'Two small features that make C readable: enum gives numbers names, typedef gives types nicknames.',
      points: [
        { heading: 'Named numbers', text: 'An enum gives small integer constants readable names — RED is really 0.' },
        { heading: 'Auto-numbering', text: 'Members count up from 0 automatically unless you assign a value yourself.' },
        { heading: 'typedef = nickname', text: 'typedef creates an alias so you can write Count instead of unsigned long long.' },
        { heading: 'Better together', text: 'typedef enum turns enum TrafficLight into just TrafficLight in declarations.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'An enum under the hood',
      caption: 'Press play — GREEN hides the number 2, and the comparison works exactly like plain ints.',
      programs: [
        {
          file: 'light.c',
          code: `#include <stdio.h>

enum Light { RED, YELLOW, GREEN };

int main(void) {
    enum Light go = GREEN;
    int n = go;
    if (n == 2) {
        printf("Green means GO!\\n");
    }
    printf("Value: %d\\n", n);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 3, explain: 'The compiler learns three names: RED = 0, YELLOW = 1, GREEN = 2 — just constants, no memory used.', scope: 'main', vars: [] },
            { line: 5, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 6, explain: 'go = GREEN — the name hides the number 2.', scope: 'main', vars: [{ name: 'go', value: '2 (GREEN)' }] },
            { line: 7, explain: 'n copies the raw number out of the enum.', scope: 'main', vars: [{ name: 'go', value: '2 (GREEN)' }, { name: 'n', value: '2' }] },
            { line: 8, explain: 'n == 2 is true — enums compare like ordinary ints.', scope: 'main', vars: [{ name: 'go', value: '2 (GREEN)' }, { name: 'n', value: '2' }] },
            { line: 9, explain: 'The green branch prints.', scope: 'main', out: 'Green means GO!' },
            { line: 11, explain: 'Printing n shows the raw value: 2.', scope: 'main', vars: [{ name: 'go', value: '2 (GREEN)' }, { name: 'n', value: '2' }], out: 'Value: 2' },
            { line: 12, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the naming tools',
      caption: 'Click a term, then click what it does to lock the pair.',
      pairs: [
        { left: 'enum', right: 'Names a small set of integer constants' },
        { left: 'typedef', right: 'Creates an alias — a new name for an existing type' },
        { left: 'RED, YELLOW, GREEN', right: 'Members count up automatically: 0, 1, 2' },
        { left: 'SMALL = 1', right: 'Explicit values override the auto-numbering' },
        { left: 'typedef struct Player Player;', right: 'Lets you write Player p; without the struct keyword' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Explicit values are in play — what lands in x?',
      file: 'sizes.c',
      hint: 'Explicit values override auto-numbering — MID is 5 and BIG is 9, so s + BIG is 5 + 9.',
      code: `#include <stdio.h>

typedef enum { SMALL = 1, MID = 5, BIG = 9 } Size;

int main(void) {
    Size s = MID;
    int x = s + BIG;
    printf("x = %d\\n", x);
    return 0;
}`,
      output: ['x = 14'],
    },
    {
      kind: 'flow',
      title: 'A traffic light decision',
      caption: 'Enums make each branch readable — no magic numbers in the conditions.',
      nodes: [
        { id: 'light', label: 'Read light', x: 450, y: 60, shape: 'io' },
        { id: 'red', label: 'light == RED ?', x: 450, y: 190, shape: 'diamond' },
        { id: 'stop', label: 'Cars stop', x: 160, y: 330, shape: 'rect' },
        { id: 'other', label: 'light == YELLOW ?', x: 740, y: 330, shape: 'diamond' },
        { id: 'slow', label: 'Slow down', x: 520, y: 470, shape: 'rect' },
        { id: 'go', label: 'Cars go', x: 840, y: 470, shape: 'rect' },
      ],
      edges: [
        { from: 'light', to: 'red' },
        { from: 'red', to: 'stop', label: 'yes' },
        { from: 'red', to: 'other', label: 'no' },
        { from: 'other', to: 'slow', label: 'yes' },
        { from: 'other', to: 'go', label: 'no' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Enums turn magic numbers like 2 into readable names like GREEN.',
        'Members auto-count from 0 unless you assign values yourself.',
        'typedef is just an alias — the real type never changes.',
        'typedef enum pairs give you clean names without repeating the keyword.',
        'Enums in switch statements make every case label self-explanatory.',
      ],
    },
  ],
};
