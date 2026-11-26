import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-java',
  title: 'Introduction to Java',
  description:
    'Meet Java — the language running billions of devices — and follow your first program from source code to printed output.',
  sections: [
    {
      kind: 'intro',
      title: 'Why learn Java?',
      lead: 'Java powers everything from Android apps to giant bank systems. One language, billions of devices.',
      points: [
        {
          heading: 'Platform Independent',
          text: '"Write Once, Run Anywhere" — Java bytecode runs on any device with a JVM.',
        },
        {
          heading: 'Object-Oriented',
          text: 'Code is organized into classes and objects — like blueprints and houses.',
        },
        {
          heading: 'Memory Safe',
          text: 'Automatic garbage collection cleans up unused memory for you.',
        },
        {
          heading: 'Rich Ecosystem',
          text: 'A huge library ecosystem and community backs every Java project.',
        },
      ],
      timeline: [
        { tag: '1991', title: 'Project Green', text: 'James Gosling starts the Green Project at Sun Microsystems.' },
        { tag: '1995', title: 'Java 1.0', text: 'Java is released publicly with the famous "Write Once, Run Anywhere" promise.' },
        { tag: '2004', title: 'Java 5.0', text: 'Generics, enums and for-each loops modernize the language.' },
        { tag: '2014', title: 'Java 8', text: 'Lambda expressions and Streams change how Java code is written.' },
        { tag: '2017', title: 'Java 9+', text: 'The module system arrives and releases become twice a year.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How Java code runs',
      caption: 'Click "Run" to follow your code on its journey from source file to output — then click any stage to see what happens inside.',
      stages: [
        {
          id: 'source',
          label: 'Source Code',
          sub: 'HelloWorld.java',
          detail: 'You write human-readable Java code in a .java file. This is what programmers edit every day.',
        },
        {
          id: 'javac',
          label: 'Compiler (javac)',
          sub: 'checks syntax',
          detail: 'The javac compiler checks your syntax and translates the source into bytecode — a universal intermediate format.',
        },
        {
          id: 'bytecode',
          label: 'Bytecode',
          sub: 'HelloWorld.class',
          detail: 'The result is a .class file containing bytecode. This file is portable: it is the same on Windows, Linux or Mac.',
        },
        {
          id: 'jvm',
          label: 'JVM',
          sub: 'verifies + loads',
          detail: 'The Java Virtual Machine loads the bytecode, verifies it is safe, and prepares memory for execution.',
        },
        {
          id: 'jit',
          label: 'JIT Engine',
          sub: 'to machine code',
          detail: 'The Just-In-Time compiler converts hot bytecode into real machine code for the CPU — this is why Java is fast.',
        },
        {
          id: 'output',
          label: 'Output',
          sub: 'any OS',
          detail: 'The program runs and prints its output. The same .class file runs unchanged on any device that has a JVM.',
        },
      ],
      finalLabel: 'Runs on any device',
    },
    {
      kind: 'flow',
      title: 'Compile & execute flow',
      caption: 'Follow the journey of a Java program — including what happens when bytecode fails verification.',
      nodes: [
        { id: 'write', label: 'Write code', sub: 'HelloWorld.java', x: 70, y: 100, shape: 'io' },
        { id: 'compile', label: 'javac compile', sub: 'produces bytecode', x: 70, y: 240, shape: 'rect' },
        { id: 'load', label: 'Class loader', sub: 'JVM loads .class', x: 295, y: 240, shape: 'rect' },
        { id: 'verify', label: 'Valid bytecode?', x: 490, y: 240, shape: 'diamond' },
        { id: 'error', label: 'Security error', sub: 'program stops', x: 490, y: 395, shape: 'rect' },
        { id: 'jit', label: 'JIT execute', sub: 'machine code', x: 700, y: 240, shape: 'rect' },
        { id: 'out', label: 'Output printed', x: 700, y: 100, shape: 'round' },
      ],
      edges: [
        { from: 'write', to: 'compile' },
        { from: 'compile', to: 'load' },
        { from: 'load', to: 'verify' },
        { from: 'verify', to: 'jit', label: 'yes' },
        { from: 'verify', to: 'error', label: 'no' },
        { from: 'jit', to: 'out' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Run your first program',
      caption: 'Press play and watch every line execute — variables appear in memory and output builds in the console.',
      programs: [
        {
          file: 'HelloWorld.java',
          code: `public class HelloWorld {
    public static void main(String[] args) {
        String message = "Hello, Java World!";
        int version = 21;
        boolean isFun = true;

        System.out.println(message);
        System.out.println("Version: " + version);
        System.out.println("Java is fun: " + isFun);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the HelloWorld class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main is the entry point — every Java program starts here.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'A String variable "message" is created on the heap; the stack variable points to it.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'message', value: '"Hello, Java World!"' }] },
            { line: 4, explain: 'An int variable version stores the whole number 21.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'message', value: '"Hello, Java World!"' }, { name: 'version', value: '21' }] },
            { line: 5, explain: 'A boolean variable isFun stores true — only two values are possible.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'message', value: '"Hello, Java World!"' }, { name: 'version', value: '21' }, { name: 'isFun', value: 'true' }] },
            { line: 7, explain: 'println sends the value of message to the console.', scope: 'main', out: 'Hello, Java World!' },
            { line: 8, explain: 'The text "Version: " is joined (concatenated) with the number 21 before printing.', scope: 'main', out: 'Version: 21' },
            { line: 9, explain: 'Concatenation works for booleans too — true is printed as text.', scope: 'main', out: 'Java is fun: true' },
            { line: 10, explain: 'main finishes. The stack frame is removed and the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Read the code and type the output you expect — one line per line. Then check yourself.',
      file: 'Warmup.java',
      hint: 'The + sign joins text with numbers. Two texts are glued together too.',
      code: `public class Warmup {
    public static void main(String[] args) {
        int x = 5;
        x = x + 2;
        System.out.println("x = " + x);
        String s = "Ja" + "va";
        System.out.println(s + " rocks!");
    }
}`,
      output: ['x = 7', 'Java rocks!'],
    },
    {
      kind: 'match',
      title: 'Match the Java tools',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'JVM', right: 'Runs bytecode on any operating system' },
        { left: 'javac', right: 'Compiles .java files into .class bytecode' },
        { left: 'bytecode', right: 'Portable intermediate code understood by the JVM' },
        { left: 'JDK', right: 'The full toolkit developers use to build Java apps' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Java source (.java) is compiled by javac into bytecode (.class).',
        'The JVM makes bytecode portable across operating systems.',
        'Execution starts in the main method.',
        'Variables live in memory with types: String, int, boolean and more.',
      ],
    },
  ],
};
