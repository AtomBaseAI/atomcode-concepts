import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'polymorphism-in-python',
  title: 'Polymorphism',
  description:
    'One loop, many shapes: duck typing and method overriding let different objects all answer the same call.',
  sections: [
    {
      kind: 'intro',
      title: 'Same call, different answers',
      lead: 'Polymorphism means many forms: one method name works across classes, and Python simply asks the object to do its thing.',
      points: [
        {
          heading: 'Same Name, Many Shapes',
          text: 'Different classes can define the same method — speak, sound, draw — each in its own way.',
        },
        {
          heading: 'Duck Typing',
          text: 'Python calls the method if it exists; the class name is never inspected first.',
        },
        {
          heading: 'Loops Stay Simple',
          text: 'Your loop code never changes when you add a new type to the list.',
        },
        {
          heading: 'Overriding',
          text: 'Subclasses can replace inherited methods — the child version wins for its objects.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'One loop, two very different objects',
      caption: 'Dog and Robot share nothing — except a method name. The loop cannot tell the difference.',
      programs: [
        {
          file: 'zoo.py',
          code: `class Dog:
    def speak(self):
        return "Woof!"

class Robot:
    def speak(self):
        return "Beep!"

zoo = [Dog(), Robot()]
for thing in zoo:
    print(thing.speak())`,
          steps: [
            { line: 1, explain: 'class Dog defines speak — one way to answer the same question.', scope: 'main', vars: [] },
            { line: 5, explain: 'class Robot is completely unrelated to Dog — but it also defines speak.', scope: 'main', vars: [] },
            { line: 9, explain: 'The zoo list holds a Dog and a Robot — different classes, one list, no problem.', scope: 'main', vars: [{ name: 'zoo', value: '[Dog, Robot]' }] },
            { line: 10, explain: 'The loop starts: thing points at the Dog.', scope: 'main', vars: [{ name: 'zoo', value: '[Dog, Robot]' }, { name: 'thing', value: 'Dog object' }] },
            { line: 11, explain: 'thing.speak() — Python never asks WHICH class it is; it just calls speak on the object. Woof!', scope: 'main', vars: [{ name: 'zoo', value: '[Dog, Robot]' }, { name: 'thing', value: 'Dog object' }], out: 'Woof!' },
            { line: 10, explain: 'Next turn: the very same name thing now points at the Robot.', scope: 'main', vars: [{ name: 'zoo', value: '[Dog, Robot]' }, { name: 'thing', value: 'Robot object' }] },
            { line: 11, explain: 'The identical line of code runs — and beeps this time.', scope: 'main', vars: [{ name: 'zoo', value: '[Dog, Robot]' }, { name: 'thing', value: 'Robot object' }], out: 'Beep!' },
            { line: 10, explain: 'The list is spent and the loop ends — one loop, two behaviors, zero type checks.', scope: 'main', vars: [{ name: 'zoo', value: '[Dog, Robot]' }, { name: 'thing', value: 'Robot object' }] },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'One name, different objects',
      caption: 'thing is just a reference — whichever object it points at decides how speak() answers.',
      preset: 'pointer',
      labels: ['Dog object', 'Robot object'],
      script: [
        { action: 'point', index: 0, note: 'Loop turn one: thing aims at the Dog object — speak() barks.' },
        { action: 'point', index: 1, note: 'Loop turn two: the same variable swings to the Robot — speak() beeps.' },
        { action: 'point', index: 0, note: 'Swing back to the Dog: the call site never changed, the object behind it did.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A parent and an overriding child walk into one loop.',
      file: 'farm.py',
      hint: 'Both objects answer .sound(). The Duck overrides the inherited version, so it quacks instead.',
      code: `class Animal:
    def sound(self):
        return "..."

class Duck(Animal):
    def sound(self):
        return "quack"

for a in [Animal(), Duck()]:
    print(a.sound())`,
      output: ['...', 'quack'],
    },
    {
      kind: 'match',
      title: 'Match the polymorphism terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'duck typing', right: 'If the method exists, the call works — no class check first' },
        { left: 'thing.speak()', right: 'One call site, behavior chosen by the object behind it' },
        { left: 'override', right: 'A subclass replaces an inherited method with its own version' },
        { left: '[Dog(), Robot()]', right: 'A list may mix objects of different classes freely' },
        { left: 'for thing in zoo', right: 'Treats every element identically — that IS polymorphism' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Polymorphism: one call like thing.speak() works across many different classes.',
        'Duck typing checks for the method, not the class — if it quacks, it counts.',
        'A list can hold Dog, Robot and Cat objects and loop over them uniformly.',
        'Overriding lets a subclass answer the same call its own way.',
        'New types slot into old loops with zero changes to the loop code.',
      ],
    },
  ],
};
