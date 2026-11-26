import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'recursion-in-java',
  title: 'Recursion',
  description:
    'Watch a method call itself: follow factorial down to its base case and back up as each stack frame unwinds.',
  sections: [
    {
      kind: 'intro',
      title: 'Shrink the problem',
      lead: 'Recursion solves a big problem by calling itself on a smaller one — until the trivial case answers directly.',
      points: [
        {
          heading: 'A method calls itself',
          text: 'factorial(n) is defined as n * factorial(n - 1): each call works on a smaller copy of the same problem.',
        },
        {
          heading: 'Base case',
          text: 'The stop condition — the smallest input answered directly. Without it, the calls never end.',
        },
        {
          heading: 'Recursive case',
          text: 'The method calls itself with input one step closer to the base case, like n - 1.',
        },
        {
          heading: 'The stack remembers',
          text: 'Every pending call waits in its stack frame until the innermost call returns.',
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The recursion stack',
      caption: 'Play the script: frames pile up as factorial calls itself, then pop off as the answers come back.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'main starts and calls factorial(3) — its own frame sits at the bottom.' },
        { action: 'push', value: 'factorial(3)', note: 'factorial(3) needs factorial(2) — a new frame waits on top.' },
        { action: 'push', value: 'factorial(2)', note: 'factorial(2) needs factorial(1) — the stack grows again.' },
        { action: 'push', value: 'factorial(1)', note: 'factorial(1) hits the base case: it returns 1 immediately.' },
        { action: 'pop', note: 'factorial(2) resumes: 2 * 1 = 2 — done, it returns 2.' },
        { action: 'pop', note: 'factorial(3) resumes: 3 * 2 = 6 — done, it returns 6.' },
        { action: 'pop', note: 'main receives 6 — the stack is back to a single frame.' },
      ],
    },
    {
      kind: 'stepper',
      title: 'factorial(3) call by call',
      caption: 'Press play: three frames pile up on the way down, then the answers unwind 1 → 2 → 6.',
      programs: [
        {
          file: 'FactDemo.java',
          code: `public class FactDemo {
    public static void main(String[] args) {
        System.out.println("3! = " + factorial(3));
    }

    static int factorial(int n) {
        if (n == 1) return 1;
        return n * factorial(n - 1);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads FactDemo — one main plus one recursive helper.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'println needs factorial(3) first — the call pushes frame #1 onto the stack.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 6, explain: 'factorial(3) starts: its parameter n receives 3.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '3' }] },
            { line: 7, explain: 'Base check: 3 == 1 is false — this is not small enough to answer directly.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '3' }] },
            { line: 8, explain: 'return 3 * factorial(2) — the multiply waits while frame #2 starts with n = 2.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '3' }] },
            { line: 7, explain: 'New frame: factorial(2). Base check: 2 == 1 is false.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '2' }] },
            { line: 8, explain: 'return 2 * factorial(1) — frame #2 waits on frame #3 with n = 1.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '2' }] },
            { line: 7, explain: 'New frame: factorial(1). Base check: 1 == 1 is TRUE — the base case!', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '1' }] },
            { line: 7, explain: 'The base case returns 1 with no further calls — the stack starts unwinding.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '1' }] },
            { line: 8, explain: 'factorial(2) resumes: 2 * 1 = 2 — it returns 2 to frame #1.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '2' }] },
            { line: 8, explain: 'factorial(3) resumes: 3 * 2 = 6 — it returns 6 to main.', scope: 'FactDemo.factorial', vars: [{ name: 'n', value: '3' }] },
            { line: 9, explain: 'The last frame pops; println finally gets its value and prints it.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }], out: '3! = 6' },
            { line: 10, explain: 'main is done — the stack is empty and the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A recursive countdown with a step of 2 — trace every call before you guess.',
      file: 'Countdown.java',
      hint: 'Each call prints n, then calls itself with n - 2. When n reaches 0 it prints Go! and stops.',
      code: `public class Countdown {
    static void blast(int n) {
        if (n == 0) {
            System.out.println("Go!");
            return;
        }
        System.out.println(n);
        blast(n - 2);
    }

    public static void main(String[] args) {
        blast(6);
    }
}`,
      output: ['6', '4', '2', 'Go!'],
    },
    {
      kind: 'match',
      title: 'Match the recursion words',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'base case', right: 'The tiny input answered directly — it stops the recursion' },
        { left: 'recursive case', right: 'The method calling itself with a smaller input' },
        { left: 'stack frame', right: 'One pending call waiting for the calls above it' },
        { left: 'StackOverflowError', right: 'What happens when calls pile up with no base case' },
        { left: 'unwinding', right: 'Answers flowing back as frames pop after the base case' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every recursion needs a base case — the smallest input answered directly.',
        'The recursive case must move toward the base case (n - 1, n - 2, ...).',
        'Each call waits on the stack until the call above it returns.',
        'factorial(n) = n * factorial(n - 1): shrink on the way down, multiply on the way back.',
        'No base case? Frames pile up until StackOverflowError.',
      ],
    },
  ],
};
