import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'generics-and-lambdas',
  title: 'Generics and Lambda Expressions',
  description:
    'Write code once for every type: angle-bracket generics checked at compile time, lambdas that shrink boilerplate to one line.',
  sections: [
    {
      kind: 'intro',
      title: 'Angle brackets and arrows',
      lead: 'Generics let one class work for every type — safely, at compile time. Lambdas let you pass behavior itself, with no ceremony.',
      points: [
        {
          heading: 'T is a placeholder',
          text: 'List<String> fills the T slot with String; the compiler then rejects every wrong-type attempt.',
        },
        {
          heading: 'No more casts',
          text: 'get(0) on a List<String> returns a String — no (String) cast, no ClassCastException risk.',
        },
        {
          heading: 'Lambda = tiny function',
          text: 'n -> System.out.println(n) is a method compressed to its input and its body.',
        },
        {
          heading: 'Where lambdas shine',
          text: 'forEach, sort and filters accept them — behavior travels like data.',
        },
      ],
      timeline: [
        { tag: '2004', title: 'Java 5', text: 'Generics arrive: collections finally know what they hold.' },
        { tag: '2014', title: 'Java 8', text: 'Lambda expressions and Streams change how behavior is passed around.' },
        { tag: 'today', title: 'Everywhere', text: 'List<T>, Map<K,V> and lambdas are the everyday Java style.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'What happens to generics',
      caption: 'Checked hard at compile time — then quietly erased before runtime.',
      stages: [
        {
          id: 'write',
          label: 'you write',
          sub: 'List<String>',
          detail: 'The type argument is right there in your source, visible to reader and compiler alike.',
        },
        {
          id: 'check',
          label: 'compile check',
          sub: 'errors early',
          detail: 'The compiler rejects add(42) on a List<String> before the program ever runs.',
        },
        {
          id: 'erasure',
          label: 'erasure',
          sub: 'strip the T',
          detail: 'After checking, type arguments are erased from the bytecode the JVM receives.',
        },
        {
          id: 'runtime',
          label: 'runtime',
          sub: 'casts inserted',
          detail: 'At runtime it is just List — compiler-inserted casts keep every read type-safe.',
        },
      ],
      finalLabel: 'same fast bytecode',
    },
    {
      kind: 'stepper',
      title: 'A typed list meets a lambda',
      caption: 'The <String> promise guards every add; the lambda runs once per element, in list order.',
      programs: [
        {
          file: 'TeamDemo.java',
          code: `import java.util.ArrayList;
import java.util.List;

public class TeamDemo {
    public static void main(String[] args) {
        List<String> team = new ArrayList<>();
        team.add("Ada");
        team.add("Bo");
        team.forEach(n -> System.out.println("Hi " + n));
    }
}`,
          steps: [
            { line: 5, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 6, explain: 'List<String> — the angle brackets are a promise: this list holds Strings and nothing else. The compiler will enforce it.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'team', value: '[]' }] },
            { line: 7, explain: 'add("Ada") — no cast, and get() later is guaranteed to return a String.', scope: 'main', vars: [{ name: 'team', value: '[Ada]' }] },
            { line: 8, explain: 'add("Bo") — the list keeps its element type at compile time.', scope: 'main', vars: [{ name: 'team', value: '[Ada, Bo]' }] },
            { line: 9, explain: 'forEach hands each element to the lambda n -> ... — first n is "Ada".', scope: 'main', out: 'Hi Ada', vars: [{ name: 'team', value: '[Ada, Bo]' }, { name: 'n', value: '"Ada"' }] },
            { line: 9, explain: 'The lambda runs again with n = "Bo" — one short arrow instead of a whole anonymous class.', scope: 'main', out: 'Hi Bo', vars: [{ name: 'team', value: '[Ada, Bo]' }, { name: 'n', value: '"Bo"' }] },
            { line: 10, explain: 'main ends.', scope: 'main' },
            { line: 11, explain: 'The JVM exits. Had we written team.add(42), the compiler would have refused before any run.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Lambda per element',
      caption: 'How many times does the arrow fire, and with what?',
      file: 'GreetDemo.java',
      code: `import java.util.ArrayList;

public class GreetDemo {
    public static void main(String[] args) {
        ArrayList<String> team = new ArrayList<>();
        team.add("Ada");
        team.add("Bo");
        team.forEach(n -> System.out.println("=> " + n));
    }
}`,
      output: ['=> Ada', '=> Bo'],
      hint: 'The lambda runs once per element, in list order — n is "Ada" first, then "Bo", each getting the "=> " prefix.',
    },
    {
      kind: 'match',
      title: 'Modern Java shorthand',
      caption: 'Click a term, then click its meaning.',
      pairs: [
        { left: 'T', right: 'A type parameter — a placeholder filled with a real type' },
        { left: 'ArrayList<String>', right: 'A list allowed to hold only Strings' },
        { left: 'n -> n * 2', right: 'A lambda: takes n, returns double the value' },
        { left: 'type erasure', right: 'Generics are checked at compile time, then erased from bytecode' },
        { left: 'Comparator lambda', right: 'A lambda that decides the sort order of two values' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Generics move type errors from runtime to compile time — that is the whole win.',
        'List<String> means get() returns String: no casts, no surprises.',
        'Type arguments are erased after checking; runtime bytecode is unchanged.',
        'A lambda is a method shrunk to parameters and body: n -> ...',
        'APIs that take lambdas (forEach, sort, Streams) let you pass behavior like data.',
      ],
    },
  ],
};
