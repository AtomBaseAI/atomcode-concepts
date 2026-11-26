import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'polymorphism-in-java',
  title: 'Polymorphism',
  description:
    'One call, many bodies — watch dynamic dispatch pick the right override at runtime, not compile time.',
  sections: [
    {
      kind: 'intro',
      title: 'Same call, different behavior',
      lead: 'Polymorphism means one method call can run different bodies — the OBJECT, not the variable, decides at runtime.',
      points: [
        {
          heading: 'Overriding',
          text: 'A subclass rewrites an inherited method with the same signature — the new body wins.',
        },
        {
          heading: 'Dynamic dispatch',
          text: 'At runtime the JVM asks the real object which override to run. That choice is polymorphism.',
        },
        {
          heading: 'Parent variables, child objects',
          text: 'Shape s = new Circle() is legal: the variable type is the parent, the object is the child.',
        },
        {
          heading: 'Why it helps',
          text: 'One loop can drive a whole zoo of objects — each responds in its own way, no if-chains.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'A Shape variable holding a Circle',
      caption: 'The compiler checks the variable type; the JVM trusts the object type when the call runs.',
      programs: [
        {
          file: 'ShapeDemo.java',
          code: `public class ShapeDemo {
    public static void main(String[] args) {
        Shape s = new Circle();
        s.draw();
    }
}

class Shape {
    void draw() {
        System.out.println("A shape");
    }
}

class Circle extends Shape {
    void draw() {
        System.out.println("A circle");
    }
}`,
          steps: [
            { line: 1, explain: 'Two classes, one method name: Shape declares draw(), Circle overrides it with its own body.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'Shape s = new Circle() — the variable is typed Shape, but the object on the heap is a Circle. That gap is where polymorphism lives.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 's', value: 'a Circle object' }] },
            { line: 4, explain: 's.draw() — the compiler only checks that Shape offers draw(); the JVM will ask the OBJECT which body to run.', scope: 'main', vars: [{ name: 's', value: 'a Circle object' }] },
            { line: 15, explain: 'The object is a Circle, so Circle.draw() runs — the override beats the parent version.', scope: 'Circle.draw', vars: [{ name: 's', value: 'a Circle object' }] },
            { line: 16, explain: 'The overridden body prints — the Shape version never ran.', scope: 'Circle.draw', out: 'A circle' },
            { line: 17, explain: 'draw() returns to main.', scope: 'Circle.draw' },
            { line: 18, explain: 'main ends — one call site, two possible bodies, and the real object made the choice.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Dynamic dispatch, step by step',
      caption: 'Compile time picks what you may call; runtime picks which body actually runs.',
      nodes: [
        { id: 'call', label: 'a.speak()', shape: 'round', x: 70, y: 240 },
        { id: 'compile', label: 'Compiler checks a', shape: 'rect', x: 250, y: 240 },
        { id: 'd', label: 'Override exists?', shape: 'diamond', x: 450, y: 240 },
        { id: 'sub', label: 'Run the override', shape: 'rect', x: 660, y: 120 },
        { id: 'parent', label: 'Run parent body', shape: 'rect', x: 660, y: 360 },
        { id: 'ret', label: 'Return result', shape: 'round', x: 660, y: 240 },
      ],
      edges: [
        { from: 'call', to: 'compile' },
        { from: 'compile', to: 'd' },
        { from: 'd', to: 'sub', label: 'yes' },
        { from: 'd', to: 'parent', label: 'no' },
        { from: 'sub', to: 'ret' },
        { from: 'parent', to: 'ret' },
      ],
    },
    {
      kind: 'predict',
      title: 'A zoo of overrides',
      caption: 'Both variables are typed Animal — what actually comes out?',
      file: 'AnimalDemo.java',
      code: `public class AnimalDemo {
    public static void main(String[] args) {
        Animal a = new Dog();
        Animal b = new Cat();
        a.speak();
        b.speak();
    }
}
class Animal {
    void speak() { System.out.println("..."); }
}
class Dog extends Animal {
    void speak() { System.out.println("Woof"); }
}
class Cat extends Animal {
    void speak() { System.out.println("Meow"); }
}`,
      output: ['Woof', 'Meow'],
      hint: 'The variable type decides what you may call; the object type decides which override actually runs.',
    },
    {
      kind: 'match',
      title: 'Polymorphism vocabulary',
      caption: 'Click a term, then click its meaning.',
      pairs: [
        { left: 'overriding', right: 'A subclass replaces an inherited method with its own version' },
        { left: 'overloading', right: 'Same method name, different parameter lists, in one class' },
        { left: 'dynamic dispatch', right: 'The JVM picks the override of the real object at runtime' },
        { left: '@Override', right: 'An annotation asking the compiler to verify a real override' },
        { left: 'upcast', right: 'Animal a = new Dog() — the variable wears the parent type' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Overriding = same signature in the subclass; the new body replaces the old one.',
        'Dynamic dispatch chooses by object type, decided fresh on every single call.',
        'A parent-type variable can hold any child-type object.',
        '@Override is optional but catches typos at compile time — use it.',
        'Polymorphism lets one loop or one method handle a whole family of types.',
      ],
    },
  ],
};
