import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'looping-statements-in-java',
  title: 'Looping Statements',
  description:
    'Loops do the boring parts for you — trace while, do-while and for round by round until the condition says stop.',
  sections: [
    {
      kind: 'intro',
      title: 'Decisions and repetition',
      lead: 'A loop repeats work for you. while checks first, do-while runs once before checking, and for packs the counter on one line.',
      points: [
        {
          heading: 'while loop',
          text: 'Repeats its block while the condition stays true — check first, run after.',
        },
        {
          heading: 'do-while loop',
          text: 'Runs the body once before any check — guaranteed at least one round.',
        },
        {
          heading: 'for loop',
          text: 'A while loop with a built-in counter: start, condition and step sit on one line.',
        },
        {
          heading: 'The exit rule',
          text: 'Something inside must push the condition toward false — or the loop never ends.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'A countdown with a decision inside',
      caption: 'This flowchart matches a countdown program: while count > 0, print something, then count down.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 55, shape: 'round' },
        { id: 'init', label: 'count = 3', x: 450, y: 150, shape: 'rect' },
        { id: 'wcheck', label: 'count > 0?', x: 450, y: 270, shape: 'diamond' },
        { id: 'icheck', label: 'count == 1?', x: 240, y: 390, shape: 'diamond' },
        { id: 'lift', label: 'Print Liftoff!', x: 100, y: 475, shape: 'rect' },
        { id: 'num', label: 'Print count', x: 350, y: 475, shape: 'rect' },
        { id: 'dec', label: 'count = count - 1', x: 550, y: 390, shape: 'rect' },
        { id: 'done', label: 'Done', x: 700, y: 270, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'init' },
        { from: 'init', to: 'wcheck' },
        { from: 'wcheck', to: 'icheck', label: 'yes' },
        { from: 'wcheck', to: 'done', label: 'no' },
        { from: 'icheck', to: 'lift', label: 'yes' },
        { from: 'icheck', to: 'num', label: 'no' },
        { from: 'lift', to: 'dec' },
        { from: 'num', to: 'dec' },
        { from: 'dec', to: 'wcheck' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Run for and while side by side',
      caption: 'Two tabs, two loops: a for loop that sums 1..3 and a while loop that counts down to liftoff.',
      programs: [
        {
          file: 'LoopDemo.java',
          code: `public class LoopDemo {
    public static void main(String[] args) {
        int total = 0;
        for (int i = 1; i <= 3; i++) {
            total = total + i;
            System.out.println("i = " + i + ", total = " + total);
        }
        System.out.println("Sum: " + total);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the LoopDemo class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main begins — no loop variables exist yet.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'total starts at 0 — the running sum.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '0' }] },
            { line: 4, explain: 'The loop starts: i = 1, and the check 1 <= 3 is true, so the body runs.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '0' }, { name: 'i', value: '1' }] },
            { line: 5, explain: 'total = 0 + 1 — the first round is counted.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '1' }, { name: 'i', value: '1' }] },
            { line: 6, explain: 'Concatenation builds the round report and prints it.', scope: 'main', out: 'i = 1, total = 1' },
            { line: 4, explain: 'Back to the loop header: i++ makes i = 2, and 2 <= 3 is still true.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '1' }, { name: 'i', value: '2' }] },
            { line: 5, explain: 'total = 1 + 2 = 3.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '3' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'The second report prints.', scope: 'main', out: 'i = 2, total = 3' },
            { line: 4, explain: 'Jump back again: i becomes 3, and 3 <= 3 is true — one more round.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '3' }, { name: 'i', value: '3' }] },
            { line: 5, explain: 'total = 3 + 3 = 6.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '6' }, { name: 'i', value: '3' }] },
            { line: 6, explain: 'The third report prints.', scope: 'main', out: 'i = 3, total = 6' },
            { line: 4, explain: 'i becomes 4 — but 4 <= 3 is false, so the loop ends at last.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'total', value: '6' }, { name: 'i', value: '4' }] },
            { line: 8, explain: 'After the loop, the final sum is printed once.', scope: 'main', out: 'Sum: 6' },
            { line: 9, explain: 'main finishes and the JVM exits.', scope: 'JVM' },
          ],
        },
        {
          file: 'WhileDemo.java',
          code: `public class WhileDemo {
    public static void main(String[] args) {
        int count = 3;
        while (count > 0) {
            System.out.println(count);
            count = count - 1;
        }
        System.out.println("Liftoff!");
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the WhileDemo class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'count starts at 3.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '3' }] },
            { line: 4, explain: 'Check: 3 > 0 is true — enter the body.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '3' }] },
            { line: 5, explain: 'println prints the current count.', scope: 'main', out: '3' },
            { line: 6, explain: 'count = 3 - 1 = 2 — one step closer to the exit.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '2' }] },
            { line: 4, explain: 'Back to the check: 2 > 0 is true — repeat.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '2' }] },
            { line: 5, explain: 'print 2.', scope: 'main', out: '2' },
            { line: 6, explain: 'count becomes 1.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '1' }] },
            { line: 4, explain: 'Check: 1 > 0 is true — again.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '1' }] },
            { line: 5, explain: 'print 1.', scope: 'main', out: '1' },
            { line: 6, explain: 'count becomes 0.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '0' }] },
            { line: 4, explain: 'Check: 0 > 0 is false — the loop finally ends.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'count', value: '0' }] },
            { line: 8, explain: 'The loop is over, so Liftoff! prints once.', scope: 'main', out: 'Liftoff!' },
            { line: 9, explain: 'main finishes and the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A while loop with an if/else inside — trace it round by round before you guess.',
      file: 'Countup.java',
      hint: 'n % 2 is the remainder after dividing by 2 — a remainder of 0 means even. The loop stops once n reaches 5.',
      code: `public class Countup {
    public static void main(String[] args) {
        int n = 1;
        while (n <= 4) {
            if (n % 2 == 0) {
                System.out.println(n + " is even");
            } else {
                System.out.println(n + " is odd");
            }
            n = n + 1;
        }
    }
}`,
      output: ['1 is odd', '2 is even', '3 is odd', '4 is even'],
    },
    {
      kind: 'match',
      title: 'Match the loop tools',
      caption: 'Click a term, then click its job to lock the pair.',
      pairs: [
        { left: 'while', right: 'Checks the condition first; may run zero times' },
        { left: 'do-while', right: 'Runs the body once before any check' },
        { left: 'for', right: 'Counter, condition and step packed on one line' },
        { left: 'break', right: 'Leaves the loop immediately' },
        { left: 'continue', right: 'Skips to the next round of the loop' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'while checks first — its body may never run.',
        'do-while runs the body at least once, then checks.',
        'for packs start, condition and step into one line.',
        '% gives the remainder: n % 2 == 0 detects even numbers.',
        'break exits a loop early; continue skips to the next round.',
      ],
    },
  ],
};
