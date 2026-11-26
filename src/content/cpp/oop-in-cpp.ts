import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'oop-in-cpp',
  title: 'Introduction to Object-Oriented Programming',
  description:
    'Classes are blueprints and objects are the houses — build your first Dog, then make it speak for itself.',
  sections: [
    {
      kind: 'intro',
      title: 'Blueprints and houses',
      lead: 'A class is a blueprint; an object is a house built from it. One blueprint, many houses.',
      points: [
        {
          heading: 'class = blueprint',
          text: 'Defines which data (members) and behaviour (methods) every object of that type will have.',
        },
        {
          heading: 'object = house',
          text: 'One concrete instance built from the blueprint. Rex and Buddy are two Dogs from one class.',
        },
        {
          heading: 'Data + behaviour together',
          text: 'An object carries its own fields (name, age) and its own actions (speak) — one tidy bundle.',
        },
        {
          heading: 'public:',
          text: 'A label inside the class: everything below it may be used from outside, like myDog.name.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Build your first object',
      caption: 'Press play — the constructor fills the fields, then the method speaks for the object.',
      programs: [
        {
          file: 'dog.cpp',
          code: `#include <iostream>
#include <string>

class Dog {
public:
    std::string name;
    int age;
    Dog(std::string n, int a) {
        name = n;
        age = a;
    }
    void speak() {
        std::cout << name << " says Woof!\\n";
    }
};

int main() {
    Dog myDog("Rex", 3);
    myDog.speak();
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 2, explain: 'string brings std::string for the name member.', scope: 'preprocess' },
            { line: 17, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 18,
              explain: 'Dog myDog("Rex", 3) reserves memory for the object and calls the constructor with n = "Rex", a = 3.',
              scope: 'Dog::Dog',
              vars: [
                { name: 'n', value: '"Rex"' },
                { name: 'a', value: '3' },
              ],
            },
            {
              line: 18,
              explain: 'Inside the constructor, n is copied into the member name.',
              scope: 'Dog::Dog',
              vars: [
                { name: 'n', value: '"Rex"' },
                { name: 'a', value: '3' },
                { name: 'myDog.name', value: '"Rex"' },
              ],
            },
            {
              line: 18,
              explain: 'Then a is copied into age — the constructor returns and myDog is ready.',
              scope: 'Dog::Dog',
              vars: [
                { name: 'n', value: '"Rex"' },
                { name: 'a', value: '3' },
                { name: 'myDog.name', value: '"Rex"' },
                { name: 'myDog.age', value: '3' },
              ],
            },
            {
              line: 19,
              explain: 'myDog.speak() runs — inside the method, name means myDog.name.',
              scope: 'Dog::speak',
              vars: [
                { name: 'myDog.name', value: '"Rex"' },
                { name: 'myDog.age', value: '3' },
              ],
            },
            {
              line: 19,
              explain: 'cout receives the name, then the rest of the message.',
              scope: 'Dog::speak',
              vars: [
                { name: 'myDog.name', value: '"Rex"' },
                { name: 'myDog.age', value: '3' },
              ],
              out: 'Rex says Woof!',
            },
            { line: 20, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'From one blueprint to many objects',
      caption: 'The class is written once; the constructor stamps out independent objects, each with its own data.',
      nodes: [
        { id: 'classdef', label: 'class Dog', sub: 'name, age, speak()', x: 450, y: 60, shape: 'rect' },
        { id: 'ctor1', label: 'Dog d("Rex", 3)', sub: 'constructor runs', x: 220, y: 200, shape: 'rect' },
        { id: 'ctor2', label: 'Dog b("Buddy", 5)', sub: 'constructor runs', x: 680, y: 200, shape: 'rect' },
        { id: 'obj1', label: 'myDog', sub: 'name "Rex"', x: 220, y: 340, shape: 'round' },
        { id: 'obj2', label: 'buddy', sub: 'name "Buddy"', x: 680, y: 340, shape: 'round' },
        { id: 'call', label: 'myDog.speak()', sub: 'uses myDog only', x: 450, y: 460, shape: 'round' },
      ],
      edges: [
        { from: 'classdef', to: 'ctor1', label: 'builds' },
        { from: 'classdef', to: 'ctor2', label: 'builds' },
        { from: 'ctor1', to: 'obj1', label: 'ready' },
        { from: 'ctor2', to: 'obj2', label: 'ready' },
        { from: 'obj1', to: 'call', label: 'runs on' },
        { from: 'obj2', to: 'call', label: 'untouched' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the OOP pieces',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'class', right: 'The blueprint: defines members and methods' },
        { left: 'object', right: 'A living instance built from the blueprint' },
        { left: 'constructor', right: 'Runs automatically when an object is created' },
        { left: 'method', right: 'A function that belongs to a class or object' },
        { left: 'public:', right: 'Access label: outsiders may use these members' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A constructor and three method calls — what prints?',
      file: 'counter.cpp',
      hint: 'The constructor sets count to 0, then bump() runs three times — each call adds 1.',
      code: `#include <iostream>

class Counter {
public:
    int count;
    Counter() { count = 0; }
    void bump() { count = count + 1; }
};

int main() {
    Counter c;
    c.bump();
    c.bump();
    c.bump();
    std::cout << "Count: " << c.count << "\\n";
    return 0;
}`,
      output: ['Count: 3'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A class is a blueprint; objects are instances built from it.',
        'The constructor runs automatically on creation — perfect for setup.',
        'Methods are functions that belong to an object.',
        'public: members (like myDog.name) are reachable from outside the class.',
        'One class can build many independent objects — each keeps its own data.',
      ],
    },
  ],
};
