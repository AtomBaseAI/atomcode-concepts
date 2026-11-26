import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'classes-and-objects',
  title: 'Classes and Objects',
  description:
    'From blueprint to living object — build a Car with new, start its engine and watch the call stack work.',
  sections: [
    {
      kind: 'intro',
      title: 'Blueprints and houses',
      lead: 'A class is a blueprint; an object is a house built from it. One blueprint, as many houses as you like.',
      points: [
        {
          heading: 'class = blueprint',
          text: 'It declares fields (data) and methods (behavior), but holds no live data itself.',
        },
        {
          heading: 'object = real thing',
          text: 'new Car("Civic") builds an instance that owns its own copy of every field.',
        },
        {
          heading: 'constructor',
          text: 'A special method, named after the class, that runs once and sets up the new object.',
        },
        {
          heading: 'methods act',
          text: 'drive() can change fields — each car changes only its own speed.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Build a Car and drive it',
      caption: 'Press play: the constructor fills the new object, then drive() changes its fields and prints.',
      programs: [
        {
          file: 'CarDemo.java',
          code: `public class CarDemo {
    public static void main(String[] args) {
        Car myCar = new Car("Civic");
        myCar.drive();
    }
}

class Car {
    String model;
    int speed;

    Car(String m) {
        model = m;
        speed = 0;
    }

    void drive() {
        speed = 60;
        System.out.println(model + " drives " + speed + " km/h");
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the file — two classes live here: CarDemo with main, and the Car blueprint.', scope: 'JVM' },
            { line: 2, explain: 'main begins. No object exists yet — only the blueprint.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'new Car("Civic") builds an object from the blueprint and calls the constructor.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'myCar', value: 'a new Car object' }] },
            { line: 12, explain: 'The constructor runs. Its parameter m receives "Civic".', scope: 'Car', vars: [{ name: 'args', value: 'String[0]' }, { name: 'myCar', value: 'a new Car object' }, { name: 'm', value: '"Civic"' }] },
            { line: 13, explain: 'model = m writes into the new object — this car gets its own model field.', scope: 'Car', vars: [{ name: 'myCar', value: 'a new Car object' }, { name: 'm', value: '"Civic"' }, { name: 'myCar.model', value: '"Civic"' }] },
            { line: 14, explain: 'speed starts at 0 — every fresh Car begins parked.', scope: 'Car', vars: [{ name: 'myCar', value: 'a new Car object' }, { name: 'myCar.model', value: '"Civic"' }, { name: 'myCar.speed', value: '0' }] },
            { line: 15, explain: 'The constructor finishes — the object on the heap is fully set up.', scope: 'Car', vars: [{ name: 'myCar', value: 'a new Car object' }, { name: 'myCar.model', value: '"Civic"' }, { name: 'myCar.speed', value: '0' }] },
            { line: 17, explain: 'Back in main, myCar.drive() is called — a new frame for drive() goes on the stack.', scope: 'Car.drive', vars: [{ name: 'myCar.model', value: '"Civic"' }, { name: 'myCar.speed', value: '0' }] },
            { line: 18, explain: 'speed = 60 changes THIS car only — other Cars would keep their own speed.', scope: 'Car.drive', vars: [{ name: 'myCar.model', value: '"Civic"' }, { name: 'myCar.speed', value: '60' }] },
            { line: 19, explain: 'The method reads its fields and concatenates them into the message.', scope: 'Car.drive', out: 'Civic drives 60 km/h', vars: [{ name: 'myCar.model', value: '"Civic"' }, { name: 'myCar.speed', value: '60' }] },
            { line: 20, explain: 'drive() ends — its frame is popped and control returns to main.', scope: 'Car.drive' },
            { line: 21, explain: 'main has nothing left to do — the JVM shuts down and the garbage collector cleans the heap later.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The call stack at work',
      caption: 'Every method call pushes a frame; every return pops one. Play the script to see main, the constructor and drive() come and go.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'main() starts — its frame becomes the bottom of the stack.' },
        { action: 'push', value: 'Car()', note: 'new Car(...) calls the constructor — a new frame is pushed on top.' },
        { action: 'pop', note: 'The constructor finishes — its frame is popped. The Car object itself lives on the heap.' },
        { action: 'push', value: 'drive()', note: 'myCar.drive() is called — another frame goes on top.' },
        { action: 'pop', note: 'drive() returns — its frame is popped, leaving main() again.' },
        { action: 'pop', note: 'main() ends — the stack is empty and the program exits.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the OOP words',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'class', right: 'The blueprint: declares fields and methods' },
        { left: 'object', right: 'A live instance built with new' },
        { left: 'constructor', right: 'Runs once when an object is created' },
        { left: 'method', right: 'A behavior the object can perform, like drive()' },
        { left: 'field', right: 'A variable each object carries, like speed' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the counters',
      caption: 'Two objects from one class — who owns what?',
      file: 'CounterDemo.java',
      code: `public class CounterDemo {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        a.up();
        a.up();
        b.up();
        System.out.println(a.count + " " + b.count);
    }
}

class Counter {
    int count = 0;

    void up() {
        count = count + 1;
    }
}`,
      output: ['2 1'],
      hint: 'Each object owns its own count — a.up() never touches b.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A class is a blueprint; objects are the things built from it.',
        'new creates the object on the heap and runs the constructor.',
        'Each object owns its fields — myCar.speed is independent of every other car.',
        'Method calls push a frame on the stack; returns pop it.',
        'Two objects from one class never share field values unless you make them.',
      ],
    },
  ],
};
