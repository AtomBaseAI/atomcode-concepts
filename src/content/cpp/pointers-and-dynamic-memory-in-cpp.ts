import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'pointers-and-dynamic-memory-in-cpp',
  title: 'Pointers and Dynamic Memory',
  description:
    'Meet the heap: new hands you memory by address, delete takes it back, and every hop is visible in 3D.',
  sections: [
    {
      kind: 'intro',
      title: 'Why pointers?',
      lead: 'A pointer does not hold data — it holds the address of data. That one twist unlocks the heap.',
      points: [
        {
          heading: 'Pointer = address',
          text: 'A pointer variable stores the location of another variable, not a value itself.',
        },
        {
          heading: '& reads an address',
          text: '&box asks "where does box live?" — the answer is what a pointer stores.',
        },
        {
          heading: '* follows the address',
          text: '*p travels to wherever p points and reads or writes the value there.',
        },
        {
          heading: 'new and delete',
          text: 'new reserves memory on the heap at runtime; delete hands it back. You are the cleanup crew.',
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Watch a pointer aim',
      caption: 'Drag to orbit. Play the script: p learns where age lives, then writes through the arrow.',
      preset: 'pointer',
      labels: ['age', 'p'],
      script: [
        {
          action: 'write',
          index: 0,
          value: '42',
          note: 'int age = 42 — the first box holds the value.',
        },
        {
          action: 'point',
          index: 0,
          note: 'p = &age — the pointer now aims at age; it stores its address.',
        },
        {
          action: 'write',
          index: 0,
          value: '43',
          note: '*p = 43 writes through the pointer — age itself becomes 43.',
        },
        {
          action: 'highlight',
          index: 1,
          note: 'p is its own variable — its value is an address, not the data.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The life of heap memory',
      caption: 'Heap memory is rented, not owned — follow one int through the whole cycle.',
      stages: [
        {
          id: 'ask',
          label: 'new int(5)',
          sub: 'request',
          detail: 'new asks the heap for enough bytes for an int and constructs it with the value 5.',
        },
        {
          id: 'addr',
          label: 'Get address',
          sub: 'p = ...',
          detail: 'The heap picks a free spot and hands back its address — you store it in a pointer.',
        },
        {
          id: 'use',
          label: 'Use it',
          sub: '*p',
          detail: 'Read and write through the pointer — the memory behaves like a normal variable.',
        },
        {
          id: 'free',
          label: 'delete p',
          sub: 'return it',
          detail: 'delete hands the memory back to the heap. Forgetting it is a memory leak.',
        },
        {
          id: 'null',
          label: 'p = nullptr',
          sub: 'safety',
          detail: 'Point p nowhere so it can never be used by accident after the delete.',
        },
      ],
      finalLabel: 'no leaks',
    },
    {
      kind: 'stepper',
      title: 'Rent, use, return',
      caption: 'Press play — new builds an int on the heap, the pointer works on it, delete releases it.',
      programs: [
        {
          file: 'heap.cpp',
          code: `#include <iostream>

int main() {
    int* p = new int(7);
    std::cout << "Value: " << *p << "\\n";
    *p = *p + 3;
    std::cout << "Now: " << *p << "\\n";
    delete p;
    p = nullptr;
    std::cout << "Freed.\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 4,
              explain: 'new int(7) — the heap reserves memory for an int, stores 7, and hands back its address. p holds that address.',
              scope: 'main',
              vars: [
                { name: 'p', value: 'heap addr' },
                { name: '*p', value: '7' },
              ],
            },
            { line: 5, explain: '*p follows the address — the value behind p is 7.', scope: 'main', out: 'Value: 7' },
            {
              line: 6,
              explain: '*p = *p + 3 — write through the pointer: the heap int becomes 10.',
              scope: 'main',
              vars: [
                { name: 'p', value: 'heap addr' },
                { name: '*p', value: '10' },
              ],
            },
            { line: 7, explain: 'The same *p read — now it sees 10.', scope: 'main', out: 'Now: 10' },
            {
              line: 8,
              explain: 'delete p — the memory goes back to the heap. Using *p now would be a bug.',
              scope: 'main',
              vars: [{ name: 'p', value: 'freed' }],
            },
            {
              line: 9,
              explain: 'p = nullptr — the pointer now aims nowhere, safe from accidents.',
              scope: 'main',
              vars: [{ name: 'p', value: 'nullptr' }],
            },
            { line: 10, explain: 'The program confirms it survived the whole cycle.', scope: 'main', out: 'Freed.' },
            { line: 11, explain: 'return 0 — done. One new, one delete: balanced.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A pointer aims at box — what do the two lines print?',
      file: 'alias.cpp',
      hint: 'p stores the address of box — writing through *p changes box itself, so the second read sees the new value.',
      code: `#include <iostream>

int main() {
    int box = 10;
    int* p = &box;
    *p = 25;
    std::cout << "box: " << box << "\\n";
    box = box + 5;
    std::cout << "*p: " << *p << "\\n";
    return 0;
}`,
      output: ['box: 25', '*p: 30'],
    },
    {
      kind: 'match',
      title: 'Match the pointer toolkit',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'int* p', right: 'A pointer: stores the address of an int' },
        { left: '&box', right: 'Address-of: reads where box lives in memory' },
        { left: '*p', right: 'Dereference: follows the address to the value' },
        { left: 'new int(7)', right: 'Reserves heap memory at runtime and returns its address' },
        { left: 'delete p', right: 'Returns heap memory to the system — prevents leaks' },
        { left: 'nullptr', right: 'Points nowhere: the safe value for an empty pointer' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A pointer stores an address; * follows it and & reads one.',
        'new reserves memory on the heap at runtime; delete returns it.',
        'Every new deserves one delete — miss it and memory leaks.',
        'After delete, set p = nullptr so it cannot be used by accident.',
        'Stack variables clean themselves up; heap memory is your job.',
      ],
    },
  ],
};
