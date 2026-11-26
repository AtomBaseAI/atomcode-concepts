import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'exception-handling-in-java',
  title: 'Exception Handling',
  description:
    'When code goes wrong, Java throws an object — trace try, catch and finally as the program refuses to crash.',
  sections: [
    {
      kind: 'intro',
      title: 'Problems become objects',
      lead: 'A crash in Java is not a mystery: the JVM throws an exception object that your catch block can grab and handle.',
      points: [
        {
          heading: 'throw',
          text: 'When something impossible happens (10 / 0, a missing file), the JVM creates an exception and throws it.',
        },
        {
          heading: 'try = danger zone',
          text: 'Code inside try is watched. The moment an exception appears, the rest of the block is skipped.',
        },
        {
          heading: 'catch = safety net',
          text: 'catch (ArithmeticException e) runs only when that type is thrown — e carries the details.',
        },
        {
          heading: 'finally = always',
          text: 'finally runs whether an exception happened or not — the right place for cleanup.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The life of an exception',
      caption: 'From the broken line to recovery — follow one ArithmeticException on its journey.',
      stages: [
        {
          id: 'throw',
          label: 'throw',
          sub: 'the JVM reacts',
          detail: 'The JVM sees the impossible operation and creates an ArithmeticException object.',
        },
        {
          id: 'abort',
          label: 'abort try',
          sub: 'skip the rest',
          detail: 'Execution abandons the try block immediately — later statements there never run.',
        },
        {
          id: 'find',
          label: 'find catch',
          sub: 'match the type',
          detail: 'The JVM hunts for a catch clause whose exception type matches the thrown object.',
        },
        {
          id: 'handle',
          label: 'catch runs',
          sub: 'handle it',
          detail: 'The matching catch block receives the object and handles the problem.',
        },
        {
          id: 'finally',
          label: 'finally',
          sub: 'always',
          detail: 'The finally block runs no matter which path was taken — then the program carries on.',
        },
      ],
      finalLabel: 'program continues',
    },
    {
      kind: 'stepper',
      title: 'Divide by zero, survive anyway',
      caption: 'The throw happens on line 4 — watch the skip, the catch and the always-running finally.',
      programs: [
        {
          file: 'DivideDemo.java',
          code: `public class DivideDemo {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        } finally {
            System.out.println("Done");
        }
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads a tiny program with a try / catch / finally safety net.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'The try block opens — Java watches everything inside it for trouble.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 4, explain: '10 / 0 is impossible for ints — the JVM throws an ArithmeticException. Nothing after this line in the try will ever run.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 6, explain: 'The exception jumps straight to the catch clauses — ArithmeticException matches, so e now holds the thrown object.', scope: 'main', vars: [{ name: 'e', value: 'ArithmeticException: / by zero' }] },
            { line: 7, explain: 'The catch block handles the problem instead of letting the program crash.', scope: 'main', out: 'Cannot divide by zero', vars: [{ name: 'e', value: 'ArithmeticException: / by zero' }] },
            { line: 8, explain: 'The finally clause is next — it runs no matter which path was taken.', scope: 'main', vars: [{ name: 'e', value: 'ArithmeticException: / by zero' }] },
            { line: 9, explain: 'finally does its cleanup job.', scope: 'main', out: 'Done' },
            { line: 10, explain: 'finally ends.', scope: 'main' },
            { line: 11, explain: 'main finishes — the program carried on instead of crashing.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'try / catch / finally routes',
      caption: 'Whether or not a throw happens, both roads meet at finally.',
      nodes: [
        { id: 'go', label: 'try starts', shape: 'round', x: 60, y: 230 },
        { id: 'try', label: 'try code runs', shape: 'rect', x: 240, y: 230 },
        { id: 'd', label: 'Exception?', shape: 'diamond', x: 430, y: 230 },
        { id: 'catch', label: 'catch handles it', shape: 'rect', x: 640, y: 130 },
        { id: 'skip', label: 'skip catch', shape: 'rect', x: 640, y: 340 },
        { id: 'fin', label: 'finally runs', shape: 'rect', x: 800, y: 235 },
        { id: 'on', label: 'carry on', shape: 'round', x: 800, y: 380 },
      ],
      edges: [
        { from: 'go', to: 'try' },
        { from: 'try', to: 'd' },
        { from: 'd', to: 'catch', label: 'yes' },
        { from: 'd', to: 'skip', label: 'no' },
        { from: 'catch', to: 'fin' },
        { from: 'skip', to: 'fin' },
        { from: 'fin', to: 'on' },
      ],
    },
    {
      kind: 'predict',
      title: 'An out-of-bounds surprise',
      caption: 'The array has 3 slots — line 5 asks for slot 5.',
      file: 'TryDemo.java',
      code: `public class TryDemo {
    public static void main(String[] args) {
        try {
            int[] nums = {1, 2, 3};
            System.out.println(nums[5]);
            System.out.println("in try");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("caught");
        } finally {
            System.out.println("finally");
        }
    }
}`,
      output: ['caught', 'finally'],
      hint: 'The throw happens at nums[5] — everything after it inside try is skipped, and finally always runs.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Exceptions are objects the JVM throws when something impossible happens.',
        'The rest of the try block is abandoned the instant a throw occurs.',
        'A catch block runs only if its exception type matches the thrown one.',
        'finally runs on every path — exception or not — making it perfect for cleanup.',
        'Checked exceptions (like IOException) must be caught or declared with throws.',
      ],
    },
  ],
};
