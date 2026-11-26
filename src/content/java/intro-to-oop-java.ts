import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'intro-to-oop-java',
  title: 'Introduction to OOP',
  description:
    'Meet the blueprint idea behind all of Java: classes define, objects live — build your very first one step by step.',
  sections: [
    {
      kind: 'intro',
      title: 'Blueprints and living objects',
      lead: 'Object-oriented programming mirrors the real world: classes describe things, objects are the things themselves.',
      points: [
        {
          heading: 'Why OOP?',
          text: 'Real problems are full of things — cars, users, accounts. Classes let your code mirror them.',
        },
        {
          heading: 'class = blueprint',
          text: 'A class declares fields (data) and methods (behavior). It holds no live data itself.',
        },
        {
          heading: 'object = real thing',
          text: 'new builds an instance that owns its own copy of every field.',
        },
        {
          heading: 'The big four ideas',
          text: 'Encapsulation, inheritance, polymorphism, abstraction — this course visits them one by one.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From class to object',
      caption: 'Press Run to follow one object from blueprint to a living thing with its own data.',
      stages: [
        {
          id: 'define',
          label: 'Define class',
          sub: 'class Pet',
          detail: 'Write the blueprint: fields like name, methods like bark(). No object exists yet.',
        },
        {
          id: 'new',
          label: 'Call new',
          sub: 'new Pet("Rex")',
          detail: 'new asks the JVM for memory shaped like the class — an object is born on the heap.',
        },
        {
          id: 'ctor',
          label: 'Run constructor',
          sub: 'sets starting values',
          detail: 'The constructor runs once, filling the new object\'s fields with starting values.',
        },
        {
          id: 'ref',
          label: 'Hold reference',
          sub: 'Pet p = ...',
          detail: 'The variable p stores a reference — a remote control pointed at the object.',
        },
        {
          id: 'use',
          label: 'Use object',
          sub: 'p.bark()',
          detail: 'Call methods through the reference; they read and update that object\'s own fields.',
        },
      ],
      finalLabel: 'a living object',
    },
    {
      kind: 'stepper',
      title: 'Build your first object',
      caption: 'Press play: new builds the Pet, the constructor names it, and bark() speaks with its own data.',
      programs: [
        {
          file: 'PetApp.java',
          code: `public class PetApp {
    public static void main(String[] args) {
        Pet p = new Pet("Rex");
        p.bark();
    }
}

class Pet {
    String name;

    Pet(String n) {
        name = n;
    }

    void bark() {
        System.out.println(name + " says Woof!");
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the file — PetApp runs the show; Pet is the blueprint.', scope: 'JVM' },
            { line: 2, explain: 'main begins — no object exists yet.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'new Pet("Rex") builds an object from the blueprint and calls the constructor.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 11, explain: 'The constructor runs — its parameter n receives "Rex".', scope: 'Pet', vars: [{ name: 'n', value: '"Rex"' }] },
            { line: 12, explain: 'name = n writes into the new object — this pet gets its own name field.', scope: 'Pet', vars: [{ name: 'n', value: '"Rex"' }, { name: 'p.name', value: '"Rex"' }] },
            { line: 13, explain: 'The constructor finishes — p on the stack now points to the finished object.', scope: 'Pet', vars: [{ name: 'n', value: '"Rex"' }, { name: 'p.name', value: '"Rex"' }] },
            { line: 15, explain: 'Back in main, p.bark() runs — bark is a behavior every Pet has.', scope: 'Pet.bark', vars: [{ name: 'p.name', value: '"Rex"' }] },
            { line: 16, explain: 'bark reads this pet\'s name and prints the message.', scope: 'Pet.bark', out: 'Rex says Woof!' },
            { line: 17, explain: 'bark ends — control returns to main.', scope: 'Pet.bark' },
            { line: 18, explain: 'main is done — the JVM exits and the garbage collector cleans the heap later.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'One blueprint, many objects',
      caption: 'Each new Pet builds an independent object — the blueprint is used twice, the objects never share fields.',
      nodes: [
        { id: 'bp', label: 'class Pet', sub: 'the blueprint', x: 90, y: 240, shape: 'rect' },
        { id: 'new1', label: 'new Pet("Rex")', x: 320, y: 130, shape: 'rect' },
        { id: 'new2', label: 'new Pet("Mia")', x: 320, y: 360, shape: 'rect' },
        { id: 'o1', label: 'Rex object', sub: 'name = "Rex"', x: 570, y: 130, shape: 'round' },
        { id: 'o2', label: 'Mia object', sub: 'name = "Mia"', x: 570, y: 360, shape: 'round' },
        { id: 'call', label: 'p.bark()', sub: 'method on a reference', x: 790, y: 240, shape: 'rect' },
      ],
      edges: [
        { from: 'bp', to: 'new1' },
        { from: 'bp', to: 'new2' },
        { from: 'new1', to: 'o1' },
        { from: 'new2', to: 'o2' },
        { from: 'o1', to: 'call' },
        { from: 'o2', to: 'call' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the OOP words',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'class', right: 'The blueprint: declares fields and methods' },
        { left: 'object', right: 'A live instance built with new' },
        { left: 'field', right: 'A variable each object carries, like name' },
        { left: 'constructor', right: 'Runs once when an object is created' },
        { left: 'reference', right: 'The variable that points to an object on the heap' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A class is a blueprint; objects are the things built from it.',
        'new creates the object on the heap and runs the constructor.',
        'Each object owns its fields — Rex never changes what Mia knows.',
        'A variable of object type holds a reference, not the object itself.',
        'OOP organizes code like the world: things with state and behavior.',
      ],
    },
  ],
};
