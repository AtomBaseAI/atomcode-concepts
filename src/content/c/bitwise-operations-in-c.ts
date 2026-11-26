import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'bitwise-operations-in-c',
  title: 'Bitwise Operations',
  description: 'Flip, mask and shift the 1s and 0s inside an int — the operators that talk directly to the hardware.',
  sections: [
    {
      kind: 'intro',
      title: 'Numbers are bits',
      lead: 'Every int is 32 bits of 0s and 1s — bitwise operators let you edit those bits directly and in parallel.',
      points: [
        { heading: 'Numbers are bits', text: '5 is binary 101; 6 is 110. Bitwise operators work on those columns all at once.' },
        { heading: '&, | and ^', text: 'AND keeps bits where both are 1; OR where at least one is; XOR where they differ.' },
        { heading: 'Shifts move bits', text: 'x << n slides bits left (multiplying by 2 each step); x >> n slides them right.' },
        { heading: 'Masks test bits', text: 'ANDing with a mask like 1 (binary 001) checks whether one specific bit is switched on.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Test a bit, then shift it',
      caption: 'Press play — a mask checks bit 0 of flags, then a left shift doubles the value in one move.',
      programs: [
        {
          file: 'bits.c',
          code: `#include <stdio.h>

int main(void) {
    int flags = 5;
    int mask = 1;
    if ((flags & mask) != 0) {
        printf("Bit 0 is ON\\n");
    } else {
        printf("Bit 0 is OFF\\n");
    }
    int doubled = flags << 1;
    printf("Shifted: %d\\n", doubled);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 4, explain: 'flags holds 5 — in binary that is 101.', scope: 'main', vars: [{ name: 'flags', value: '5 (101)' }] },
            { line: 5, explain: 'mask holds 1 — in binary that is 001.', scope: 'main', vars: [{ name: 'flags', value: '5 (101)' }, { name: 'mask', value: '1 (001)' }] },
            { line: 6, explain: '5 & 1 compares column by column: 1&1=1, 0&0=0, 1&0=0 — the result is 1, not zero, so the condition is true.', scope: 'main', vars: [{ name: 'flags', value: '5 (101)' }, { name: 'mask', value: '1 (001)' }] },
            { line: 7, explain: 'The AND found a 1 in bit 0 — the flag is set.', scope: 'main', out: 'Bit 0 is ON' },
            { line: 11, explain: 'flags << 1 slides every bit left: 101 becomes 1010 — which is 10.', scope: 'main', vars: [{ name: 'flags', value: '5 (101)' }, { name: 'mask', value: '1 (001)' }, { name: 'doubled', value: '10' }] },
            { line: 12, explain: 'The shifted value prints — shifting left multiplied by 2.', scope: 'main', vars: [{ name: 'flags', value: '5 (101)' }, { name: 'mask', value: '1 (001)' }, { name: 'doubled', value: '10' }], out: 'Shifted: 10' },
            { line: 13, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the bit operators',
      caption: 'Click an operator, then click what it does to lock the pair.',
      pairs: [
        { left: 'a & b', right: '1 only where BOTH bits are 1 (bitwise AND)' },
        { left: 'a | b', right: '1 where AT LEAST one bit is 1 (bitwise OR)' },
        { left: 'a ^ b', right: '1 where the bits DIFFER (XOR — toggles bits)' },
        { left: 'a << n', right: 'Slides bits left n places — multiplies by 2^n' },
        { left: 'a >> n', right: 'Slides bits right n places — divides by 2^n' },
        { left: '~a', right: 'Flips every single bit (NOT)' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Work column by column in binary before you guess.',
      file: 'combine.c',
      hint: 'Write 6 = 110 and 3 = 011, then combine column by column: & = 010, | = 111, ^ = 101.',
      code: `#include <stdio.h>

int main(void) {
    int a = 6;
    int b = 3;
    printf("%d\\n", a & b);
    printf("%d\\n", a | b);
    printf("%d\\n", a ^ b);
    printf("%d\\n", 1 << 4);
    return 0;
}`,
      output: ['2', '7', '5', '16'],
    },
    {
      kind: 'flow',
      title: 'Testing one bit with a mask',
      caption: 'Build a mask with a shift, AND it in, then let the result decide.',
      nodes: [
        { id: 'num', label: 'flags value', x: 450, y: 50, shape: 'io' },
        { id: 'build', label: 'mask = 1 << n', x: 450, y: 160, shape: 'rect' },
        { id: 'and', label: 'flags & mask', x: 450, y: 270, shape: 'rect' },
        { id: 'check', label: 'Result != 0 ?', x: 450, y: 380, shape: 'diamond' },
        { id: 'on', label: 'bit is 1', x: 200, y: 480, shape: 'round' },
        { id: 'off', label: 'bit is 0', x: 700, y: 480, shape: 'round' },
      ],
      edges: [
        { from: 'num', to: 'build' },
        { from: 'build', to: 'and' },
        { from: 'and', to: 'check' },
        { from: 'check', to: 'on', label: 'yes' },
        { from: 'check', to: 'off', label: 'no' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Bitwise operators act on every bit of an int in parallel.',
        '& with a mask tests bits; | with a mask sets them; ^ toggles them.',
        'x << n multiplies by 2^n; x >> n divides by 2^n for unsigned ints.',
        'Masks like (1 << n) isolate bit n — the pattern behind flags and permissions.',
        'Hex (0x) notation and binary thinking go hand in hand with bit tricks.',
      ],
    },
  ],
};
