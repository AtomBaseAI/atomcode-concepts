import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'polymorphism-in-cpp',
  title: 'Polymorphism',
  description:
    'One call, many behaviours: Animal* pointers, the virtual keyword and the famous zoo loop, animated live.',
  sections: [
    {
      kind: 'intro',
      title: 'One call, many forms',
      lead: 'Poly = many, morph = form. The same line of code behaves differently for different objects.',
      points: [
        {
          heading: 'The virtual keyword',
          text: 'Mark a method virtual in the base class to switch on runtime dispatch for it.',
        },
        {
          heading: 'Override',
          text: 'A child class replaces the inherited version with its own — Dog rewrites speak().',
        },
        {
          heading: 'Base pointers',
          text: 'An Animal* may point at a Dog or a Cat — any child fits behind one pointer type.',
        },
        {
          heading: 'The object decides',
          text: 'At call time C++ checks what the pointer really aims at, then runs that version.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'How virtual dispatch flows',
      caption: 'One pointer, two possible targets — the call checks which object is really there.',
      nodes: [
        { id: 'animal', label: 'class Animal', sub: 'virtual speak()', x: 450, y: 70, shape: 'rect' },
        { id: 'dog', label: 'class Dog', sub: 'speak: Woof!', x: 220, y: 210, shape: 'rect' },
        { id: 'cat', label: 'class Cat', sub: 'speak: Meow!', x: 680, y: 210, shape: 'rect' },
        { id: 'pdog', label: 'p = &dog', sub: 'Animal* pointer', x: 220, y: 350, shape: 'rect' },
        { id: 'pcat', label: 'p = &cat', sub: 'Animal* pointer', x: 680, y: 350, shape: 'rect' },
        { id: 'call', label: 'p->speak()', sub: 'virtual dispatch', x: 450, y: 460, shape: 'rect' },
      ],
      edges: [
        { from: 'animal', to: 'dog', label: 'inherits' },
        { from: 'animal', to: 'cat', label: 'inherits' },
        { from: 'pdog', to: 'dog', label: 'points to' },
        { from: 'pcat', to: 'cat', label: 'points to' },
        { from: 'pdog', to: 'call', label: 'Woof!' },
        { from: 'pcat', to: 'call', label: 'Meow!' },
      ],
    },
    {
      kind: 'stepper',
      title: 'One loop, two animals',
      caption: 'Press play — the same line zoo[i]->speak() prints Woof! first, then Meow!. That is polymorphism.',
      programs: [
        {
          file: 'zoo.cpp',
          code: `#include <iostream>
class Animal {
public:
    virtual void speak() { std::cout << "...\\n"; }
};
class Dog : public Animal {
public:
    void speak() { std::cout << "Woof!\\n"; }
};
class Cat : public Animal {
public:
    void speak() { std::cout << "Meow!\\n"; }
};
int main() {
    Dog d;
    Cat c;
    Animal* zoo[2] = { &d, &c };
    for (int i = 0; i < 2; i = i + 1) {
        zoo[i]->speak();
    }
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 14, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 15,
              explain: 'd is created — a Dog object with Dog::speak wired in.',
              scope: 'main',
              vars: [{ name: 'd', value: 'Dog object' }],
            },
            {
              line: 16,
              explain: 'c is created — a Cat object with Cat::speak wired in.',
              scope: 'main',
              vars: [
                { name: 'd', value: 'Dog object' },
                { name: 'c', value: 'Cat object' },
              ],
            },
            {
              line: 17,
              explain: 'zoo is an array of two Animal pointers holding the addresses of d and c.',
              scope: 'main',
              vars: [
                { name: 'd', value: 'Dog object' },
                { name: 'c', value: 'Cat object' },
                { name: 'zoo', value: '[&d, &c]' },
              ],
            },
            {
              line: 18,
              explain: 'The loop starts: i = 0, and 0 < 2 is true.',
              scope: 'main',
              vars: [
                { name: 'd', value: 'Dog object' },
                { name: 'c', value: 'Cat object' },
                { name: 'zoo', value: '[&d, &c]' },
                { name: 'i', value: '0' },
              ],
            },
            {
              line: 19,
              explain: 'zoo[0] is &d — speak() is virtual, so the real type decides: Dog::speak runs.',
              scope: 'main',
              out: 'Woof!',
            },
            {
              line: 18,
              explain: 'i is updated to 1; 1 < 2 is true — loop again.',
              scope: 'main',
              vars: [
                { name: 'd', value: 'Dog object' },
                { name: 'c', value: 'Cat object' },
                { name: 'zoo', value: '[&d, &c]' },
                { name: 'i', value: '1' },
              ],
            },
            {
              line: 19,
              explain: 'zoo[1] is &c — the same call now finds a Cat, so Cat::speak runs.',
              scope: 'main',
              out: 'Meow!',
            },
            {
              line: 18,
              explain: 'i is updated to 2; 2 < 2 is false — the loop ends.',
              scope: 'main',
              vars: [
                { name: 'd', value: 'Dog object' },
                { name: 'c', value: 'Cat object' },
                { name: 'zoo', value: '[&d, &c]' },
                { name: 'i', value: '2' },
              ],
            },
            { line: 21, explain: 'return 0. One call site produced two different outputs — polymorphism!', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'An Animal pointer aimed at a Cat — which speak() runs?',
      file: 'shelter.cpp',
      hint: 'The pointer type is Animal*, but the real object is a Cat — virtual dispatch checks the object, not the pointer.',
      code: `#include <iostream>

class Animal {
public:
    virtual void speak() { std::cout << "...\\n"; }
};

class Cat : public Animal {
public:
    void speak() { std::cout << "Meow!\\n"; }
};

int main() {
    Cat c;
    Animal* p = &c;
    p->speak();
    return 0;
}`,
      output: ['Meow!'],
    },
    {
      kind: 'match',
      title: 'Match the polymorphism terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'virtual', right: 'Marks the base method so the real object picks the version' },
        { left: 'override', right: 'A child\u2019s replacement for an inherited virtual method' },
        { left: 'Animal* p', right: 'A base pointer — may aim at Dog, Cat or any child object' },
        { left: 'p->speak()', right: 'One call site — behaviour depends on the object behind p' },
        { left: 'polymorphism', right: 'Many forms: one call, many possible behaviours' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'virtual on the base method switches on runtime dispatch.',
        'The pointer type is Animal*, but the object\u2019s real type decides what runs.',
        'One loop, one call site, many behaviours — that is polymorphism.',
        'Without virtual, the pointer type alone picks the method.',
        'New child classes plug into old loops with zero changes.',
      ],
    },
  ],
};
