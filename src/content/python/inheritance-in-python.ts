import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'inheritance-in-python',
  title: 'Inheritance',
  description:
    'Let classes stand on each other: subclasses inherit everything, super() reuses the setup, overrides take over.',
  sections: [
    {
      kind: 'intro',
      title: 'Classes that stand on classes',
      lead: 'Inheritance lets one class start from another: write the general Animal once, and every Dog gets it all for free.',
      points: [
        {
          heading: 'IS-A Relationships',
          text: 'class Dog(Animal) reads like a sentence: a dog IS an animal — it starts with everything Animal has.',
        },
        {
          heading: 'Reuse the Setup',
          text: 'The parent __init__ still works for children; call it with super() and add only what is new.',
        },
        {
          heading: 'Override Wisely',
          text: 'A child can redefine a method — its version wins without touching the parent.',
        },
        {
          heading: 'One Family Tree',
          text: 'isinstance checks follow the family tree — a Dog counts as an Animal too.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'A Dog inherits from an Animal',
      caption: 'Dog defines no __init__ — so the inherited one runs. Dog DOES define speak — so its own runs.',
      programs: [
        {
          file: 'zoo.py',
          code: `class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def speak(self):
        return self.name + " says woof"

rex = Dog("Rex")
print(rex.speak())`,
          steps: [
            { line: 1, explain: 'class Animal — the base blueprint: every animal gets a name in __init__.', scope: 'main', vars: [] },
            { line: 5, explain: 'class Dog(Animal): — the parentheses mean: Dog is an Animal and inherits everything.', scope: 'main', vars: [] },
            { line: 9, explain: 'Dog("Rex") — Dog defines no __init__, so the one inherited from Animal runs with name = "Rex".', scope: 'Animal.__init__', vars: [{ name: 'name', value: "'Rex'" }] },
            { line: 9, explain: 'The object is complete: a Dog that carries name = "Rex" AND the speak method from its own class.', scope: 'main', vars: [{ name: 'rex', value: 'Dog: name=Rex' }] },
            { line: 10, explain: 'rex.speak() — Python finds speak on Dog itself and calls it with self = rex.', scope: 'Dog.speak', vars: [{ name: 'rex', value: 'Dog: name=Rex' }] },
            { line: 10, explain: 'self.name reads the attribute that inheritance provided; speak builds "Rex says woof".', scope: 'Dog.speak', vars: [{ name: 'rex', value: 'Dog: name=Rex' }] },
            { line: 10, explain: 'print shows it: Animal contributed the name, Dog contributed the voice.', scope: 'main', vars: [{ name: 'rex', value: 'Dog: name=Rex' }], out: 'Rex says woof' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Which method runs?',
      caption: 'Python looks on the actual class first, then walks up the family tree — first definition found wins.',
      nodes: [
        { id: 'start', label: 'rex.speak()', x: 450, y: 60, shape: 'round' },
        { id: 'check1', label: 'defined in Dog?', x: 450, y: 190, shape: 'diamond' },
        { id: 'own', label: 'run Dog.speak', x: 740, y: 190, shape: 'rect' },
        { id: 'parent', label: 'check Animal next', x: 450, y: 330, shape: 'rect' },
        { id: 'inherited', label: 'run inherited one', x: 740, y: 330, shape: 'rect' },
        { id: 'end', label: 'method runs', x: 450, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'check1' },
        { from: 'check1', to: 'own', label: 'yes' },
        { from: 'check1', to: 'parent', label: 'no' },
        { from: 'parent', to: 'inherited' },
        { from: 'own', to: 'end' },
        { from: 'inherited', to: 'end' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the inheritance tools',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'class Dog(Animal):', right: 'Dog subclasses Animal and inherits everything Animal defines' },
        { left: 'super().__init__(name)', right: 'Calls the parent setup from inside the child __init__' },
        { left: 'override', right: 'Child redefines a method — its version wins over the parent one' },
        { left: 'isinstance(rex, Dog)', right: 'True — rex was built from the Dog class' },
        { left: 'isinstance(rex, Animal)', right: 'Also true — every Dog is an Animal too' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'super() in action: the child adds ears but still uses the parent setup.',
      file: 'cats.py',
      hint: 'Cat.__init__ first delegates to super() so the name is stored, then adds ears. A Cat is still an Animal.',
      code: `class Animal:
    def __init__(self, name):
        self.name = name

class Cat(Animal):
    def __init__(self, name):
        super().__init__(name)
        self.ears = 2

pet = Cat("Mia")
print(pet.name)
print(pet.ears)
print(isinstance(pet, Animal))`,
      output: ['Mia', '2', 'True'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'class Dog(Animal): makes Dog a subclass; Animal is the base class.',
        'Anything the parent defines, the child inherits — including __init__.',
        'super().__init__(name) runs the parent setup before adding child extras.',
        'A child may override a method; Python uses the child version for its objects.',
        'isinstance(obj, Base) is True for the whole family tree, not just the exact class.',
      ],
    },
  ],
};
