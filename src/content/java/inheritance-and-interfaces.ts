import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'inheritance-and-interfaces',
  title: 'Inheritance and Interfaces',
  description:
    'Extend a class, implement an interface, and let one object wear two hats while the call stack climbs the family tree.',
  sections: [
    {
      kind: 'intro',
      title: 'Two kinds of promise',
      lead: 'extends copies a parent class into your child; implements makes the child promise to deliver methods an interface demands.',
      points: [
        {
          heading: 'extends = is-a',
          text: 'class Dog extends Animal — a Dog IS an Animal and inherits its fields and methods.',
        },
        {
          heading: 'implements = can-do',
          text: 'An interface is a list of method promises. A class that implements it must write every one of them.',
        },
        {
          heading: 'super calls up',
          text: 'super(...) runs the parent constructor first, so the inherited part of the object is ready.',
        },
        {
          heading: 'One parent only',
          text: 'Java allows one superclass, but a class can implement many interfaces at once.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Where does a method come from?',
      caption: 'Call d.speak() and Java hunts up the family tree until the body is found.',
      nodes: [
        { id: 'call', label: 'd.speak()', shape: 'round', x: 70, y: 230 },
        { id: 'dog', label: 'Look in Dog', shape: 'rect', x: 250, y: 230 },
        { id: 'd1', label: 'Found in Dog?', shape: 'diamond', x: 440, y: 230 },
        { id: 'useDog', label: 'Run Dog body', shape: 'rect', x: 660, y: 130 },
        { id: 'animal', label: 'Look in Animal', shape: 'rect', x: 440, y: 360 },
        { id: 'd2', label: 'Found there?', shape: 'diamond', x: 680, y: 360 },
        { id: 'useAnimal', label: 'Run inherited', shape: 'rect', x: 680, y: 470 },
        { id: 'error', label: 'Compile error', shape: 'rect', x: 250, y: 470 },
      ],
      edges: [
        { from: 'call', to: 'dog' },
        { from: 'dog', to: 'd1' },
        { from: 'd1', to: 'useDog', label: 'yes' },
        { from: 'd1', to: 'animal', label: 'no' },
        { from: 'animal', to: 'd2' },
        { from: 'd2', to: 'useAnimal', label: 'yes' },
        { from: 'd2', to: 'error', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'A Dog that is also a Pet',
      caption: 'super(n) lets the Animal constructor set the inherited name, then Dog fulfils the Pet promise.',
      programs: [
        {
          file: 'ZooDemo.java',
          code: `public class ZooDemo {
    public static void main(String[] args) {
        Dog d = new Dog("Rex");
        d.speak();
    }
}

interface Pet {
    void speak();
}

class Dog extends Animal implements Pet {
    Dog(String n) { super(n); }
    public void speak() {
        System.out.println(name + " says Woof");
    }
}

class Animal {
    String name;
    Animal(String n) { name = n; }
}`,
          steps: [
            { line: 1, explain: 'The file holds three players: the interface Pet, the subclass Dog and its superclass Animal.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'new Dog("Rex") — Dog extends Animal AND implements Pet, so this object is both an Animal and a Pet.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'd', value: 'a Dog object' }] },
            { line: 13, explain: 'The Dog constructor runs; its super(n) call hands "Rex" up to the Animal constructor, which stores it in the inherited name field.', scope: 'Dog', vars: [{ name: 'd', value: 'a Dog object' }, { name: 'n', value: '"Rex"' }, { name: 'd.name', value: '"Rex"' }] },
            { line: 14, explain: 'Back in main, d.speak() runs — Dog delivers the method the Pet interface promised.', scope: 'Dog.speak', vars: [{ name: 'd.name', value: '"Rex"' }] },
            { line: 15, explain: 'The body reads the inherited name field and prints.', scope: 'Dog.speak', out: 'Rex says Woof', vars: [{ name: 'd.name', value: '"Rex"' }] },
            { line: 16, explain: 'speak() ends and control returns to main.', scope: 'Dog.speak' },
            { line: 22, explain: 'main is done — the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Constructor frames stack up',
      caption: 'A constructor chain pushes frames bottom-up: main, then Dog, then Animal on top.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'main starts — frame one.' },
        { action: 'push', value: 'Dog()', note: 'new Dog("Rex") pushes the Dog constructor frame.' },
        { action: 'push', value: 'Animal()', note: 'super(n) pushes the Animal constructor frame on top.' },
        { action: 'pop', note: 'Animal finishes and pops — the inherited name field is set.' },
        { action: 'pop', note: 'Dog finishes and pops — the object is ready for main.' },
        { action: 'pop', note: 'main ends — the stack is empty and the program exits.' },
      ],
    },
    {
      kind: 'predict',
      title: 'What did Cat inherit?',
      caption: 'Cat never mentions eating — can it still do it?',
      file: 'PetDemo.java',
      code: `public class PetDemo {
    public static void main(String[] args) {
        Cat c = new Cat();
        c.eat();
        c.purr();
    }
}

class Animal {
    void eat() {
        System.out.println("nom nom");
    }
}

class Cat extends Animal {
    void purr() {
        System.out.println("purr...");
    }
}`,
      output: ['nom nom', 'purr...'],
      hint: 'A subclass inherits every method it does not override — Cat gets eat() for free from Animal.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'extends makes an is-a link: the child inherits fields and methods from the parent.',
        'implements is a promise: write a body for every method the interface declares.',
        'super(...) must run before the rest of the constructor — the parent part is built first.',
        'Method lookup goes child first, then up the tree; nothing found means a compile error.',
        'A class may extend only one class but implement many interfaces.',
      ],
    },
  ],
};
