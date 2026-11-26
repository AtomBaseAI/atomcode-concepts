import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'inheritance-in-cpp',
  title: 'Inheritance',
  description:
    'class Dog : public Animal — children inherit everything the parent has, then add their own twist on top.',
  sections: [
    {
      kind: 'intro',
      title: 'Reuse and extend',
      lead: 'Inheritance lets a class start from another class: keep what exists, add what is new.',
      points: [
        {
          heading: 'Base class',
          text: 'The parent (Animal) — it holds the members every child should share, like name and eat().',
        },
        {
          heading: 'Derived class',
          text: 'class Dog : public Animal — Dog begins with all of Animal\u2019s public members, already written.',
        },
        {
          heading: 'The is-a rule',
          text: 'Every Dog is an Animal. Inheritance models "is-a"; a Dog can go anywhere an Animal is expected.',
        },
        {
          heading: 'protected:',
          text: 'Members marked protected are visible to child classes but hidden from outside code.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Build a derived class',
      caption: 'Four moves turn a base class into a working child — click each stage.',
      stages: [
        {
          id: 'base',
          label: 'Base class',
          sub: 'Animal',
          detail: 'Start with a class holding shared members — name and eat() — ready to be reused.',
        },
        {
          id: 'derive',
          label: 'Derive',
          sub: ': public Animal',
          detail: 'class Dog : public Animal — Dog starts with every public member Animal has.',
        },
        {
          id: 'add',
          label: 'Add extras',
          sub: 'bark()',
          detail: 'The child adds new members only it needs — Dog gains bark().',
        },
        {
          id: 'use',
          label: 'Use the child',
          sub: 'd.eat()',
          detail: 'A Dog object calls eat() from Animal and bark() from Dog — both just work.',
        },
      ],
      finalLabel: 'Dog ready',
    },
    {
      kind: 'stepper',
      title: 'One object, two sources',
      caption: 'Press play — eat() arrives from Animal, bark() is Dog\u2019s own. Both run on the same object.',
      programs: [
        {
          file: 'pets.cpp',
          code: `#include <iostream>
#include <string>

class Animal {
public:
    std::string name;
    void eat() {
        std::cout << name << " eats food\\n";
    }
};

class Dog : public Animal {
public:
    void bark() {
        std::cout << name << " says Woof\\n";
    }
};

int main() {
    Dog d;
    d.name = "Rex";
    d.eat();
    d.bark();
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 2, explain: 'string brings std::string for the inherited name member.', scope: 'preprocess' },
            { line: 19, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 20,
              explain: 'Dog d — memory is reserved for a Dog: Animal\u2019s members plus Dog\u2019s own.',
              scope: 'main',
              vars: [{ name: 'd.name', value: '""' }],
            },
            {
              line: 21,
              explain: 'd.name = "Rex" — name was inherited from Animal, so Dog uses it directly.',
              scope: 'main',
              vars: [{ name: 'd.name', value: '"Rex"' }],
            },
            {
              line: 22,
              explain: 'd.eat() — Dog never defined eat(); the inherited Animal version runs.',
              scope: 'Animal::eat',
              vars: [{ name: 'd.name', value: '"Rex"' }],
              out: 'Rex eats food',
            },
            {
              line: 23,
              explain: 'd.bark() — this one is Dog\u2019s own addition.',
              scope: 'Dog::bark',
              vars: [{ name: 'd.name', value: '"Rex"' }],
              out: 'Rex says Woof',
            },
            { line: 24, explain: 'return 0 — one object, two sources of behaviour.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the inheritance terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'class Dog : public Animal', right: 'Dog inherits from Animal — it gets its public members' },
        { left: 'base class', right: 'The parent that passes members down (Animal)' },
        { left: 'derived class', right: 'The child that receives and extends (Dog)' },
        { left: 'protected:', right: 'Open to child classes, closed to outsiders' },
        { left: 'is-a', right: 'Every Dog is an Animal — that is what inheritance models' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A Robot built from a Machine — which calls work, and what prints?',
      file: 'robots.cpp',
      hint: 'Robot inherits start() from Machine — r.kind works too, because kind is inherited as well.',
      code: `#include <iostream>
#include <string>
class Machine {
public:
    std::string kind;
    void start() {
        std::cout << kind << " starts\\n";
    }
};
class Robot : public Machine {
public:
    void greet() {
        std::cout << kind << " beeps\\n";
    }
};
int main() {
    Robot r;
    r.kind = "R2";
    r.start();
    r.greet();
    return 0;
}`,
      output: ['R2 starts', 'R2 beeps'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'class Child : public Parent — the child starts with the parent\u2019s members.',
        'Every derived object is-a base object: Dog is an Animal.',
        'Add new members in the child; inherited ones come for free.',
        'protected: members are visible to child classes, hidden from outsiders.',
        'Reuse beats copy-paste: fix a bug in the base and every child benefits.',
      ],
    },
  ],
};
