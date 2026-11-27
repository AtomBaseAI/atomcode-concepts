import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-dsa-and-java-setup',
  title: 'Introduction to DSA and Java Setup',
  description:
    'Watch one algorithm scan an array for an answer, then follow your first .java file through javac into the JVM.',
  sections: [
    {
      kind: 'intro',
      title: 'Why DSA + Java',
      lead: 'A data structure organizes data, an algorithm transforms it — and Java is the vehicle we will drive for the next 20 days.',
      points: [
        {
          heading: 'Data structures',
          text: 'Containers that organize data for fast access: arrays, lists, stacks, trees. The container you pick shapes every cost that follows.',
        },
        {
          heading: 'Algorithms',
          text: 'Step-by-step recipes that turn input into output. Same data, different recipe = wildly different speed, as today\u2019s scan shows.',
        },
        {
          heading: 'Why Java',
          text: 'Write once, run anywhere: javac compiles source to bytecode, and the JVM executes that bytecode on Windows, macOS or Linux.',
        },
        {
          heading: 'JDK vs JRE',
          text: 'The JDK is the developer kit — compiler plus tools. The JRE runs bytecode. The JVM is the engine inside both.',
        },
        {
          heading: 'The entry point',
          text: 'Every program starts at public static void main(String[] args) — the one method the JVM calls first, every time.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'An algorithm in motion',
      caption: 'One algorithm, eight boxes: walk left to right, compare each value with 78, stop at the first match.',
      preset: 'array',
      initial: {
        note: 'We want the index of 78 in this array. The algorithm: read a[0], compare, step right, repeat.',
        cells: [
          { value: '64', sub: '0' },
          { value: '87', sub: '1' },
          { value: '52', sub: '2' },
          { value: '91', sub: '3' },
          { value: '23', sub: '4' },
          { value: '78', sub: '5' },
          { value: '10', sub: '6' },
          { value: '45', sub: '7' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'a[0] = 64 — not 78. Step right.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', sub: '1' },
            { value: '52', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'a[1] = 87 — still no match.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'a[2] = 52 — no.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 3, label: 'i' }],
        },
        {
          note: 'a[3] = 91 — no.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 4, label: 'i' }],
        },
        {
          note: 'a[4] = 23 — no.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 5, label: 'i' }],
        },
        {
          note: 'a[5] = 78 — match!',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', state: 'compare', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 5, label: 'i' }],
        },
        {
          note: 'Six reads to answer one question — the answer\u2019s position set the price.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', state: 'done', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 5, label: 'found', tone: 'good' }],
          output: ['78 found at index 5'],
        },
        {
          note: 'If 78 sat at index 0, one read would do — the input decides the cost, not the algorithm.',
          cells: [
            { value: '64', sub: '0' },
            { value: '87', sub: '1' },
            { value: '52', sub: '2' },
            { value: '91', sub: '3' },
            { value: '23', sub: '4' },
            { value: '78', sub: '5' },
            { value: '10', sub: '6' },
            { value: '45', sub: '7' },
          ],
          pointers: [{ index: 0, label: 'i' }],
        },
        {
          note: 'If 78 were missing, all 8 boxes get checked. That worst case is what we will call O(n) in the next topic.',
          cells: [
            { value: '64', state: 'dim', sub: '0' },
            { value: '87', state: 'dim', sub: '1' },
            { value: '52', state: 'dim', sub: '2' },
            { value: '91', state: 'dim', sub: '3' },
            { value: '23', state: 'dim', sub: '4' },
            { value: '78', state: 'dim', sub: '5' },
            { value: '10', state: 'dim', sub: '6' },
            { value: '45', state: 'dim', sub: '7' },
          ],
          pointers: [{ index: 7, label: 'i' }],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From source to output',
      caption: 'Click each stage: plain text becomes bytecode, bytecode becomes a running program.',
      stages: [
        {
          id: 'write',
          label: 'Write source',
          sub: 'FirstProgram.java',
          detail: 'You type plain Java text — classes, methods, statements. The JVM cannot run this yet; it only understands bytecode.',
        },
        {
          id: 'compile',
          label: 'javac compiles',
          sub: 'javac FirstProgram.java',
          detail: 'The compiler checks syntax and types. If you wrote int a = "hi"; javac refuses — errors surface before any run.',
        },
        {
          id: 'bytecode',
          label: 'Bytecode',
          sub: 'FirstProgram.class',
          detail: 'The compiler emits a .class file: a portable instruction set. The same file runs unchanged on Windows, macOS or Linux.',
        },
        {
          id: 'load',
          label: 'JVM loads',
          sub: 'class loader',
          detail: 'The Java Virtual Machine verifies and loads the class, then hunts for one special method: main(String[] args).',
        },
        {
          id: 'run',
          label: 'main() runs',
          sub: 'statements execute',
          detail: 'Statements run top to bottom. Every System.out.println writes one line to the console, in order.',
        },
      ],
      finalLabel: 'output printed',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Two real programs: first arithmetic and printing, then a branching taxi-fare calculator.',
      programs: [
        {
          file: 'FirstProgram.java',
          code: `public class FirstProgram {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;
        int sum = a + b;
        int diff = a - b;
        int prod = a * b;
        System.out.println("sum=" + sum);
        System.out.println("diff=" + diff);
        System.out.println("prod=" + prod);
    }
}`,
          steps: [
            { line: 3, explain: 'a = 17 — a local variable inside main\u2019s frame.', scope: 'main', vars: [{ name: 'a', value: '17' }] },
            { line: 4, explain: 'b = 5.', scope: 'main', vars: [{ name: 'a', value: '17' }, { name: 'b', value: '5' }] },
            { line: 5, explain: 'sum = 17 + 5 = 22.', scope: 'main', vars: [{ name: 'a', value: '17' }, { name: 'b', value: '5' }, { name: 'sum', value: '22' }] },
            { line: 6, explain: 'diff = 17 - 5 = 12.', scope: 'main', vars: [{ name: 'a', value: '17' }, { name: 'b', value: '5' }, { name: 'sum', value: '22' }, { name: 'diff', value: '12' }] },
            { line: 7, explain: 'prod = 17 * 5 = 85.', scope: 'main', vars: [{ name: 'a', value: '17' }, { name: 'b', value: '5' }, { name: 'sum', value: '22' }, { name: 'diff', value: '12' }, { name: 'prod', value: '85' }] },
            { line: 8, explain: '"sum=" + 22 glues the text and the number into one string.', scope: 'main', vars: [{ name: 'sum', value: '22' }], out: 'sum=22' },
            { line: 9, explain: 'Print the difference.', scope: 'main', vars: [{ name: 'diff', value: '12' }], out: 'diff=12' },
            { line: 10, explain: 'Print the product.', scope: 'main', vars: [{ name: 'prod', value: '85' }], out: 'prod=85' },
            { line: 11, explain: 'main returns — the JVM shuts down and the process exits.', scope: 'main', vars: [] },
          ],
        },
        {
          file: 'TaxiFare.java',
          code: `public class TaxiFare {
    public static void main(String[] args) {
        int km = 12;
        int fare;
        if (km <= 2) {
            fare = 50;
        } else if (km <= 10) {
            fare = 50 + (km - 2) * 12;
        } else {
            fare = 50 + 8 * 12 + (km - 10) * 9;
        }
        System.out.println("fare=" + fare);
    }
}`,
          steps: [
            { line: 3, explain: 'km = 12 — the ride length.', scope: 'main', vars: [{ name: 'km', value: '12' }] },
            { line: 4, explain: 'fare is declared but not set yet — Java locals have no default.', scope: 'main', vars: [{ name: 'km', value: '12' }, { name: 'fare', value: 'not set yet' }] },
            { line: 5, explain: '12 <= 2? False — skip the base tier.', scope: 'main', vars: [{ name: 'km', value: '12' }, { name: 'fare', value: 'not set yet' }] },
            { line: 7, explain: '12 <= 10? False — skip the middle tier too.', scope: 'main', vars: [{ name: 'km', value: '12' }, { name: 'fare', value: 'not set yet' }] },
            { line: 10, explain: 'The else branch: 50 + 8*12 + 2*9 = 50 + 96 + 18 = 164.', scope: 'main', vars: [{ name: 'km', value: '12' }, { name: 'fare', value: '164' }] },
            { line: 12, explain: 'One println prints the computed fare.', scope: 'main', vars: [{ name: 'fare', value: '164' }], out: 'fare=164' },
            { line: 13, explain: 'main returns — exactly one branch of the if-chain ever ran.', scope: 'main', vars: [{ name: 'fare', value: '164' }] },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Inside the JVM',
      caption: 'Every method call gets a frame on the call stack — spin it around and watch frames come and go.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'The JVM gives main() the first stack frame — its locals (km, fare) live here.' },
        { action: 'highlight', index: 0, note: 'Statements run inside main\u2019s frame, one line at a time.' },
        { action: 'push', value: 'square(9)', note: 'main calls square(9) — a new frame stacks on top with its own copy of the parameters.' },
        { action: 'highlight', index: 1, note: 'square computes 9 * 9 = 81 inside its private frame.' },
        { action: 'pop', note: 'square returns 81 — its frame pops instantly and control lands back in main().' },
        { action: 'push', value: 'println(81)', note: 'Printing is a method call too — println gets its own brief frame.' },
        { action: 'pop', note: 'println writes the line and pops — main() is on top again.' },
        { action: 'pop', note: 'main returns — the last frame pops and the JVM exits.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Integer division and one sneaky double — trace each line before you guess.',
      file: 'Predict.java',
      hint: 'Two ints divided stay int — the fraction is chopped, not rounded. One 2.0 anywhere promotes the whole expression to double.',
      code: `public class Predict {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;
        System.out.println(a / b);
        System.out.println(a % b);
        double avg = (a + b) / 2.0;
        System.out.println(avg);
        System.out.println("sum=" + (a + b));
    }
}`,
      output: ['3', '2', '11.0', 'sum=22'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'JDK', right: 'The developer kit: javac compiler, tools and the JRE — what you install' },
        { left: 'JVM', right: 'The engine that executes bytecode on any operating system' },
        { left: '.class', right: 'The bytecode file javac produces from your .java source' },
        { left: 'main()', right: 'The entry point the JVM calls first in every program' },
        { left: 'algorithm', right: 'A step-by-step recipe that transforms input into output' },
        { left: 'data structure', right: 'A way of organizing data so it can be used efficiently' },
        { left: 'javac', right: 'The compiler: turns readable source into portable bytecode' },
        { left: 'println', right: 'Prints one line to the console — your first debugging tool' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A data structure organizes data; an algorithm transforms it — DSA is picking the right pair for the job.',
        'javac turns .java source into .class bytecode; the JVM runs that bytecode on any OS.',
        'JDK = compiler + tools, JRE = runtime, JVM = the engine. You need the JDK to build, the JVM to run.',
        'Every program starts at main(String[] args) — misspell it and the JVM has nowhere to begin.',
        'int division chops the fraction: 17 / 5 is 3, and % keeps the leftover 2.',
        'The same algorithm can cost 1 read or 8 — the input decides, and Big-O (next topic) measures the worst promise.',
      ],
    },
  ],
};
