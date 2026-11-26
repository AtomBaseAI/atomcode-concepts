import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'structures-and-unions',
  title: 'Structures and Unions',
  description: 'Group related values into one record — and see why a union makes all its members share a single block of memory.',
  sections: [
    {
      kind: 'intro',
      title: 'One name, many values',
      lead: 'A struct bundles related values into one named record; a union lets several members share the same bytes.',
      points: [
        { heading: 'One box, many types', text: 'A struct groups values of different types — name, score, health — under a single variable name.' },
        { heading: 'Members live side by side', text: 'Each struct member gets its own memory; changing one never touches the others.' },
        { heading: 'Dot and arrow', text: 'Use p.score for a struct variable, and p->score when p is a pointer to a struct.' },
        { heading: 'Union = shared memory', text: 'A union keeps all members at one address — writing one member overwrites the others.' },
      ],
    },
    {
      kind: 'flow',
      title: 'struct or union?',
      caption: 'The choice is about memory: keep everything together, or reuse one block for different views.',
      nodes: [
        { id: 'need', label: 'Need a record', x: 450, y: 60, shape: 'round' },
        { id: 'check', label: 'All fields together?', x: 450, y: 190, shape: 'diamond' },
        { id: 'useStruct', label: 'struct', sub: 'members stack up', x: 200, y: 320, shape: 'rect' },
        { id: 'useUnion', label: 'union', sub: 'members share one block', x: 700, y: 320, shape: 'rect' },
        { id: 'done', label: 'Declare it', x: 450, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'need', to: 'check' },
        { from: 'check', to: 'useStruct', label: 'yes' },
        { from: 'check', to: 'useUnion', label: 'no' },
        { from: 'useStruct', to: 'done' },
        { from: 'useUnion', to: 'done' },
      ],
    },
    {
      kind: 'stepper',
      title: 'A struct and a union side by side',
      caption: 'Tabs switch programs — watch struct members update independently, then watch a union overwrite itself.',
      programs: [
        {
          file: 'struct.c',
          code: `#include <stdio.h>

struct Player {
    char name[8];
    int score;
};

int main(void) {
    struct Player p = {"Ada", 7};
    p.score = p.score + 3;
    printf("%s: %d\\n", p.name, p.score);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h — printf comes from there.', scope: 'preprocess' },
            { line: 3, explain: 'The compiler records the blueprint: a Player packs a name and a score together.', scope: 'main', vars: [] },
            { line: 8, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 9, explain: 'p is created from the blueprint: name gets "Ada", score gets 7.', scope: 'main', vars: [{ name: 'p.name', value: '"Ada"' }, { name: 'p.score', value: '7' }] },
            { line: 10, explain: 'p.score changes on its own — the name member is untouched.', scope: 'main', vars: [{ name: 'p.name', value: '"Ada"' }, { name: 'p.score', value: '10' }] },
            { line: 11, explain: 'The dot reads both members for printing.', scope: 'main', vars: [{ name: 'p.name', value: '"Ada"' }, { name: 'p.score', value: '10' }], out: 'Ada: 10' },
            { line: 12, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'union.c',
          code: `#include <stdio.h>

union Value {
    int i;
    float f;
};

int main(void) {
    union Value v;
    v.i = 42;
    printf("i: %d\\n", v.i);
    v.f = 2.5f;
    printf("f: %.1f\\n", v.f);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in stdio.h.', scope: 'preprocess' },
            { line: 3, explain: 'The blueprint says: i and f will SHARE one block of memory.', scope: 'main', vars: [] },
            { line: 8, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 9, explain: 'v reserves one block, big enough for the largest member.', scope: 'main', vars: [{ name: 'v', value: 'shared block' }] },
            { line: 10, explain: 'v.i = 42 — the integer fills the block.', scope: 'main', vars: [{ name: 'v.i', value: '42' }] },
            { line: 11, explain: 'Reading v.i right after writing it works fine.', scope: 'main', vars: [{ name: 'v.i', value: '42' }], out: 'i: 42' },
            { line: 12, explain: 'v.f = 2.5 writes the SAME bytes — the integer 42 is now gone.', scope: 'main', vars: [{ name: 'v.f', value: '2.5' }] },
            { line: 13, explain: 'The union shows the float — only one member is meaningful at a time.', scope: 'main', vars: [{ name: 'v.f', value: '2.5' }], out: 'f: 2.5' },
            { line: 14, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the record vocabulary',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'struct', right: 'Groups members that each keep their own memory' },
        { left: 'union', right: 'Members share one block — writing one overwrites the rest' },
        { left: 'p.score', right: 'Reads or writes member score of the struct variable p' },
        { left: 'p->score', right: 'Accesses member score through a pointer p to a struct' },
        { left: 'struct Player p', right: 'Declares p using the Player blueprint' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two members, two updates — one depends on the other.',
      file: 'point.c',
      hint: 'Members update in order — p.y reads the NEW value of p.x because p.x changed first.',
      code: `#include <stdio.h>

struct Point {
    int x;
    int y;
};

int main(void) {
    struct Point p = {2, 5};
    p.x = p.x * 2;
    p.y = p.y + p.x;
    printf("(%d, %d)\\n", p.x, p.y);
    return 0;
}`,
      output: ['(4, 9)'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A struct is a record: members keep separate memory and can change independently.',
        'A union is one shared block — only the most recently written member makes sense.',
        'Unions save memory when you need one of several views, never all at once.',
        'Use . for struct variables and -> for pointers to structs.',
        'Initialize structs with { ... } lists — members fill in order.',
      ],
    },
  ],
};
