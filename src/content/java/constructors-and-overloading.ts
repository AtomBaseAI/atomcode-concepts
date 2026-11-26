import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'constructors-and-overloading',
  title: 'Constructors and Overloading',
  description:
    'Give your objects a head start: constructors set fields up, and overloading lets one name wear many signatures.',
  sections: [
    {
      kind: 'intro',
      title: 'Born ready',
      lead: 'A constructor is the first code an object ever runs. Overloading means several constructors compete for the call — Java picks the one whose parameter list fits.',
      points: [
        {
          heading: 'Constructor = setup',
          text: 'Same name as the class, no return type. It runs exactly once, right after new.',
        },
        {
          heading: 'Overloading',
          text: 'Several methods (or constructors) with one name but different parameter lists live side by side.',
        },
        {
          heading: 'Java picks by args',
          text: 'new Box() matches the no-arg constructor; new Box(5) matches Box(int). No guessing.',
        },
        {
          heading: 'Default fields first',
          text: 'Before any constructor line runs, every field starts at its default: 0, false or null.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The life of an object',
      caption: 'Follow one new Box(5) from keyword to living reference.',
      stages: [
        {
          id: 'allocate',
          label: 'allocate',
          sub: 'on the heap',
          detail: 'new asks the JVM for space on the heap big enough for one Box object.',
        },
        {
          id: 'defaults',
          label: 'defaults',
          sub: '0 / null / false',
          detail: 'Every field gets its default value: size starts at 0 before any constructor line runs.',
        },
        {
          id: 'match',
          label: 'pick ctor',
          sub: 'by arguments',
          detail: 'Java compares the argument list with every constructor and selects the matching overload.',
        },
        {
          id: 'run-ctor',
          label: 'run ctor',
          sub: 'size = 5',
          detail: 'The constructor body executes and usually overwrites the defaults with real values.',
        },
        {
          id: 'reference',
          label: 'reference',
          sub: 'Box a = ...',
          detail: 'new hands back the address of the finished object; the variable stores that reference.',
        },
      ],
      finalLabel: 'a live Box',
    },
    {
      kind: 'stepper',
      title: 'Two constructors, one choice',
      caption: 'Watch Java resolve the overload: the int argument in new Box(5) selects Box(int), not Box().',
      programs: [
        {
          file: 'BoxDemo.java',
          code: `public class BoxDemo {
    public static void main(String[] args) {
        Box a = new Box(5);
        System.out.println("a = " + a.size);
    }
}

class Box {
    int size;

    Box() {
        size = 1;
    }

    Box(int s) {
        size = s;
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads BoxDemo plus the Box blueprint — which carries TWO constructors with the same name but different parameter lists.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'new Box(5) carries one int argument, so Java picks the Box(int) overload — the no-arg Box() would only match new Box().', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'a', value: 'a Box object' }] },
            { line: 15, explain: 'The chosen constructor starts — its parameter s receives 5.', scope: 'Box(int)', vars: [{ name: 's', value: '5' }] },
            { line: 16, explain: 'size = s overwrites the default 0 inside THIS object.', scope: 'Box(int)', vars: [{ name: 's', value: '5' }, { name: 'a.size', value: '5' }] },
            { line: 17, explain: 'The constructor ends — a now points to a Box with size 5.', scope: 'Box(int)', vars: [{ name: 's', value: '5' }, { name: 'a.size', value: '5' }] },
            { line: 18, explain: 'Back in main, the println reads a.size and prints — then the program ends.', scope: 'JVM', out: 'a = 5' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the call to the constructor',
      caption: 'Which overload answers each call?',
      pairs: [
        { left: 'new Box()', right: 'No arguments — matches the no-arg constructor' },
        { left: 'new Box(5)', right: 'One int — matches Box(int)' },
        { left: 'constructor name', right: 'Must be exactly the class name, with no return type' },
        { left: 'default constructor', right: 'The invisible no-arg constructor Java adds when you write none' },
        { left: 'overloading', right: 'Same name, different parameter lists, in one class' },
      ],
    },
    {
      kind: 'predict',
      title: 'Two greeters, two constructors',
      caption: 'Which overload runs for each creation?',
      file: 'GreetDemo.java',
      code: `public class GreetDemo {
    public static void main(String[] args) {
        Greeter g1 = new Greeter();
        Greeter g2 = new Greeter("Bo");
        System.out.println(g1.name + " " + g2.name);
    }
}

class Greeter {
    String name;

    Greeter() {
        name = "Anon";
    }

    Greeter(String n) {
        name = n;
    }
}`,
      output: ['Anon Bo'],
      hint: 'No arguments pick the no-arg constructor; a String argument picks Greeter(String).',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A constructor runs once, immediately after new, to set the object up.',
        'Overloading = one name, several parameter lists; Java picks the best match.',
        'Fields hold default values (0, false, null) until the constructor assigns them.',
        'If you write no constructor at all, Java silently provides an empty no-arg one.',
        'The argument list — not the name, not the return type — decides which overload runs.',
      ],
    },
  ],
};
