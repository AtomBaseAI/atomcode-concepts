import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'abstract-classes-and-virtual-functions',
  title: 'Abstract Classes and Virtual Functions',
  description:
    'Shapes that refuse to be built — pure virtual methods force every child class to earn its concrete form.',
  sections: [
    {
      kind: 'intro',
      title: 'Contracts, not objects',
      lead: 'An abstract class is a promise: "every child of mine will know how to do this." It never runs itself.',
      points: [
        {
          heading: 'Abstract class',
          text: 'Has at least one pure virtual method — you cannot create objects of it, only point at its children.',
        },
        {
          heading: 'Pure virtual: = 0',
          text: 'virtual void draw() = 0; has no body. It says: children must implement this, no exceptions.',
        },
        {
          heading: 'Concrete child',
          text: 'A child that implements every pure virtual becomes buildable — Circle can finally exist.',
        },
        {
          heading: 'Why bother?',
          text: 'The base defines WHAT every child must do; each child decides HOW. Mistakes fail at compile time.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'A Shape that cannot be built',
      caption: 'Press play — Shape stays on paper, while Circle and Square are concrete enough to draw.',
      programs: [
        {
          file: 'shapes.cpp',
          code: `#include <iostream>
class Shape {
public:
    virtual void draw() = 0;
};
class Circle : public Shape {
public:
    void draw() {
        std::cout << "Draw a circle\\n";
    }
};
class Square : public Shape {
public:
    void draw() {
        std::cout << "Draw a square\\n";
    }
};
int main() {
    Circle c;
    Square s;
    c.draw();
    s.draw();
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 18, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 19,
              explain: 'Circle c — Shape itself cannot be built, but Circle implements draw(), so it is concrete.',
              scope: 'main',
              vars: [{ name: 'c', value: 'Circle object' }],
            },
            {
              line: 20,
              explain: 'Square s — also concrete: it overrode draw() too.',
              scope: 'main',
              vars: [
                { name: 'c', value: 'Circle object' },
                { name: 's', value: 'Square object' },
              ],
            },
            {
              line: 21,
              explain: 'c.draw() — draw is virtual, so dispatch finds Circle::draw.',
              scope: 'Circle::draw',
              out: 'Draw a circle',
            },
            {
              line: 22,
              explain: 'The same call on s finds Square::draw — the pure virtual contract is being honoured.',
              scope: 'Square::draw',
              out: 'Draw a square',
            },
            {
              line: 23,
              explain: 'return 0. Writing "Shape x;" anywhere would refuse to compile — Shape is abstract.',
              scope: 'main',
            },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Who may be built?',
      caption: 'The compiler asks one question about every class in the chain: any pure virtual left?',
      nodes: [
        { id: 'base', label: 'class Shape', sub: 'draw() = 0', x: 450, y: 60, shape: 'rect' },
        { id: 'q', label: 'Pure virtual left?', sub: 'compiler asks', x: 450, y: 190, shape: 'diamond' },
        { id: 'abst', label: 'Abstract', sub: 'cannot build', x: 180, y: 330, shape: 'rect' },
        { id: 'conc', label: 'All overridden', sub: 'concrete', x: 720, y: 330, shape: 'rect' },
        { id: 'err', label: 'Shape s;', sub: 'compile error', x: 180, y: 460, shape: 'rect' },
        { id: 'ok', label: 'Circle c;', sub: 'works', x: 720, y: 460, shape: 'round' },
      ],
      edges: [
        { from: 'base', to: 'q' },
        { from: 'q', to: 'abst', label: 'yes' },
        { from: 'q', to: 'conc', label: 'no' },
        { from: 'abst', to: 'err' },
        { from: 'conc', to: 'ok' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A barn of Animal pointers — what does the loop print?',
      file: 'barn.cpp',
      hint: 'speak is pure virtual in Animal, so every child must supply its own; the loop dispatches on the real object.',
      code: `#include <iostream>
class Animal {
public:
    virtual void speak() = 0;
};
class Duck : public Animal {
public:
    void speak() { std::cout << "Quack\\n"; }
};
class Cow : public Animal {
public:
    void speak() { std::cout << "Moo\\n"; }
};
int main() {
    Duck d;
    Cow w;
    Animal* barn[2] = { &d, &w };
    for (int i = 0; i < 2; i = i + 1) {
        barn[i]->speak();
    }
    return 0;
}`,
      output: ['Quack', 'Moo'],
    },
    {
      kind: 'match',
      title: 'Match the contract terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'abstract class', right: 'Has a pure virtual method; you cannot create its objects' },
        { left: '= 0', right: 'Marks a pure virtual method — children must implement it' },
        { left: 'concrete class', right: 'Implements every inherited pure virtual — can be built' },
        { left: 'interface', right: 'An all-pure-virtual class: a pure contract of behaviour' },
        { left: 'virtual void draw()', right: 'The base promise: every shape must know how to draw' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'One pure virtual method (= 0) makes the whole class abstract.',
        'Abstract classes define WHAT; concrete children decide HOW.',
        'You cannot build an abstract object — only point at child objects.',
        'Forcing children to implement methods catches mistakes at compile time.',
        'Pure virtual + base pointers = pluggable, extensible design.',
      ],
    },
  ],
};
