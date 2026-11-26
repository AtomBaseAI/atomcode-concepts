import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'oop-in-python',
  title: 'Object-Oriented Programming',
  description:
    'Meet classes, objects, __init__ and self — build your first object step by step and see where its data lives.',
  sections: [
    {
      kind: 'intro',
      title: 'Blueprints and the things they build',
      lead: 'A class describes what every Dog is like; an object is one actual dog, built from the blueprint and carrying its own data.',
      points: [
        {
          heading: 'Blueprints, Not Things',
          text: 'class Dog: stores a description; Dog("Rex") builds one real object from it.',
        },
        {
          heading: '__init__ Sets Up',
          text: 'Creating an object automatically runs __init__, which stores the starting attributes.',
        },
        {
          heading: 'self = This Object',
          text: 'Inside methods, self is whichever object the call went through — rex or bella.',
        },
        {
          heading: 'Objects Hold State',
          text: 'Attributes live on the object, so two Dogs can carry different names side by side.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Build one object, step by step',
      caption: 'Watch Dog("Rex") trigger __init__, watch attributes attach to the object — then change one.',
      programs: [
        {
          file: 'dogs.py',
          code: `class Dog:
    def __init__(self, name):
        self.name = name
        self.sound = "woof"

rex = Dog("Rex")
print(rex.name)
print(rex.sound)
rex.sound = "WOOF"
print(rex.sound)`,
          steps: [
            { line: 1, explain: 'class Dog: stores the blueprint — nothing inside runs until an object is created.', scope: 'main', vars: [] },
            { line: 6, explain: 'Dog("Rex") makes a brand-new object and starts __init__ — self IS the new dog, and name is "Rex".', scope: 'Dog.__init__', vars: [{ name: 'name', value: "'Rex'" }] },
            { line: 4, explain: 'self.sound = "woof" writes the second attribute straight onto the object (self.name was set one line earlier).', scope: 'Dog.__init__', vars: [{ name: 'name', value: "'Rex'" }, { name: 'sound', value: "'woof'" }] },
            { line: 6, explain: 'Back in main: rex now points to a finished Dog carrying two attributes.', scope: 'main', vars: [{ name: 'rex', value: 'Dog object' }, { name: 'name', value: "'Rex'" }, { name: 'sound', value: "'woof'" }] },
            { line: 7, explain: 'rex.name reads the attribute stored on THIS object.', scope: 'main', vars: [{ name: 'rex', value: 'Dog object' }, { name: 'name', value: "'Rex'" }, { name: 'sound', value: "'woof'" }], out: 'Rex' },
            { line: 8, explain: 'rex.sound reads the second attribute the same way.', scope: 'main', vars: [{ name: 'rex', value: 'Dog object' }, { name: 'name', value: "'Rex'" }, { name: 'sound', value: "'woof'" }], out: 'woof' },
            { line: 9, explain: 'rex.sound = "WOOF" overwrites the attribute on rex only — other dogs never notice.', scope: 'main', vars: [{ name: 'rex', value: 'Dog object' }, { name: 'name', value: "'Rex'" }, { name: 'sound', value: "'WOOF'" }] },
            { line: 10, explain: 'print shows the new value — objects are living, changeable bags of attributes.', scope: 'main', vars: [{ name: 'rex', value: 'Dog object' }, { name: 'name', value: "'Rex'" }, { name: 'sound', value: "'WOOF'" }], out: 'WOOF' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'One object, its own slots',
      caption: 'Each Dog object carries its attributes in its own slots — changing rex leaves every other dog alone.',
      preset: 'array',
      labels: ['name: ?', 'sound: ?'],
      script: [
        { action: 'highlight', index: 0, note: 'rex = Dog("Rex") — a fresh object is born with empty attribute slots.' },
        { action: 'write', index: 0, value: 'name: Rex', note: '__init__ runs and stores name = "Rex" on the object.' },
        { action: 'write', index: 1, value: 'sound: woof', note: 'The default sound is stored the same way: self.sound = "woof".' },
        { action: 'highlight', index: 1, note: 'rex.sound reads straight out of this slot on the object.' },
        { action: 'write', index: 1, value: 'sound: WOOF', note: 'rex.sound = "WOOF" overwrites the slot — rex changed, no other Dog did.' },
      ],
    },
    {
      kind: 'flow',
      title: 'Creating one object',
      caption: 'From the line rex = Dog("Rex") to a ready object: look up the class, make it, set it up.',
      nodes: [
        { id: 'start', label: 'rex = Dog("Rex")', x: 450, y: 60, shape: 'round' },
        { id: 'lookup', label: 'find class Dog', x: 450, y: 190, shape: 'rect' },
        { id: 'alloc', label: 'make empty object', x: 180, y: 330, shape: 'rect' },
        { id: 'init', label: 'run __init__', sub: 'self.name = name', x: 450, y: 330, shape: 'rect' },
        { id: 'ready', label: 'rex is ready', x: 450, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'lookup' },
        { from: 'lookup', to: 'alloc' },
        { from: 'alloc', to: 'init' },
        { from: 'init', to: 'ready' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the class vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'class Dog:', right: 'Defines a blueprint; its body runs only when methods are called' },
        { left: '__init__(self, ...)', right: 'Runs automatically on every Dog(...) call to set the object up' },
        { left: 'self', right: 'The object the method works on — rex inside rex.speak()' },
        { left: 'rex.name', right: 'Reads or writes one attribute stored on that object' },
        { left: 'Dog("Rex")', right: 'Creates a new object from the blueprint, then runs __init__' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two robots, one drained battery — which one changes?',
      file: 'robots.py',
      hint: 'Each Robot(...) call runs __init__ fresh, so bot2 starts with battery 3 — draining bot changed only bot.',
      code: `class Robot:
    def __init__(self, name):
        self.name = name
        self.battery = 3

bot = Robot("Bo")
bot.battery = bot.battery - 1
print(bot.name)
print(bot.battery)

bot2 = Robot("Cy")
print(bot2.battery)`,
      output: ['Bo', '2', '3'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'class Dog: defines a blueprint; Dog("Rex") builds one object from it.',
        '__init__ runs automatically at creation and stores starting attributes via self.',
        'self is the object itself — every method receives it as the first parameter.',
        'Attributes live on the object: rex.name and rex.sound belong to rex alone.',
        'Objects are mutable — rex.sound = "WOOF" updates that one object only.',
      ],
    },
  ],
};
