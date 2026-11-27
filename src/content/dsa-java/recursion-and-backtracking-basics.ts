import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'recursion-and-backtracking-basics',
  title: 'Recursion and Backtracking Basics',
  description:
    'Watch the call stack pile up and unwind digitSum frames — then follow fib(4) through every branch of its recursion tree.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'Recursion is a method that calls itself on a smaller piece of the problem. The base case stops the descent; the call stack assembles the answer on the way back up.',
      points: [
        {
          heading: 'A method that calls itself',
          text: 'digitSum(472) peels off one digit (472 % 10 = 2) and hands 47 to a fresh copy of itself — same method, smaller problem.',
        },
        {
          heading: 'The base case is the brakes',
          text: 'A single digit (n < 10) is answered directly with no further calls. Miss the base case and Java throws StackOverflowError, not an infinite loop.',
        },
        {
          heading: 'The JVM call stack pays',
          text: 'Every call pushes a frame holding its own n. digitSum(472) stacks 3 frames — depth grows with the input, one frame per level.',
        },
        {
          heading: 'The unwind',
          text: 'Answers are assembled on the way back up: 4 returns, then 7 + 4 = 11, then 2 + 11 = 13. Work after the call runs in reverse order.',
        },
        {
          heading: 'Backtracking = try, recurse, undo',
          text: 'Listing subsets of {4, 9} branches at every item — take it or skip it — 2 choices squared is 4 outcomes, and each choice is undone before trying the other branch.',
        },
        {
          heading: 'Naive recursion repeats work',
          text: 'fib(4) makes 9 calls and computes fib(2) twice. fib(30) would make over 2.6 million calls — memoization (a later topic) fixes that.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Call stack at work',
      caption: 'digitSum(472) in flight — frames pile up until the base case, then pop off one by one.',
      preset: 'stack',
      initial: {
        note: 'main() is running — the JVM call stack holds exactly one frame.',
        stack: ['main()'],
      },
      steps: [
        { note: 'main calls digitSum(472) — a frame lands with its own n = 472.', stack: ['main()', 'digitSum(472)'] },
        { note: '472 fails the n < 10 test — it calls digitSum(47). A second frame stacks on top.', stack: ['main()', 'digitSum(472)', 'digitSum(47)'] },
        { note: '47 fails too — digitSum(4) pushes. Three frames deep already.', stack: ['main()', 'digitSum(472)', 'digitSum(47)', 'digitSum(4)'] },
        { note: 'Deepest point reached: recursion depth 3, one frame per digit peeled. Nothing below ever moves.', stack: ['main()', 'digitSum(472)', 'digitSum(47)', 'digitSum(4)'] },
        { note: 'Base case! n < 10 is finally true for 4 — it returns 4 with no further calls and its frame pops.', stack: ['main()', 'digitSum(472)', 'digitSum(47)'] },
        { note: 'digitSum(47) resumes: 7 + 4 = 11 — returns the sum and pops.', stack: ['main()', 'digitSum(472)'] },
        { note: 'digitSum(472) resumes: 2 + 11 = 13 — the last frame pops.', stack: ['main()'] },
        { note: 'main receives 13. Notice the answers were assembled on the way UP — that is the unwind.', stack: ['main()'], output: ['digitSum(472) = 13'] },
      ],
    },
    {
      kind: 'flow',
      title: 'The recursion flow',
      caption: 'Every call enters at the top and asks the same question with a smaller n — the loop-back edge IS the recursion.',
      nodes: [
        { id: 'call', label: 'digitSum(n) is called', shape: 'round', x: 450, y: 45 },
        { id: 'base', label: 'n < 10 ?', shape: 'diamond', x: 450, y: 160 },
        { id: 'ret', label: 'return n', shape: 'rect', x: 780, y: 160 },
        { id: 'peel', label: 'digit = n % 10', shape: 'rect', x: 450, y: 285 },
        { id: 'rec', label: 'return digit + digitSum(n / 10)', shape: 'rect', x: 450, y: 400 },
      ],
      edges: [
        { from: 'call', to: 'base' },
        { from: 'base', to: 'ret', label: 'yes' },
        { from: 'base', to: 'peel', label: 'no' },
        { from: 'peel', to: 'rec' },
        { from: 'rec', to: 'base', label: 'call again with n / 10' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Two frames-of-mind programs: digitSum unwinding, then a subset picker trying and undoing choices.',
      programs: [
        {
          file: 'DigitSum.java',
          code: `public class DigitSum {
    static int digitSum(int n) {
        if (n < 10) return n;
        return n % 10 + digitSum(n / 10);
    }

    public static void main(String[] args) {
        System.out.println(digitSum(472));
        System.out.println(digitSum(9));
        System.out.println(digitSum(1000));
    }
}`,
          steps: [
            { line: 8, explain: 'First call: digitSum(472) — a frame opens with n = 472.', scope: 'main', vars: [{ name: 'n', value: '472' }] },
            { line: 3, explain: '472 < 10 is false — not the base case, so the method must call itself.', scope: 'digitSum(472)', vars: [{ name: 'n', value: '472' }] },
            { line: 4, explain: '472 % 10 peels off the last digit 2 — now digitSum(47) is called and a new frame opens.', scope: 'digitSum(472)', vars: [{ name: 'n', value: '472' }] },
            { line: 3, explain: '47 < 10 is false — one level deeper we go.', scope: 'digitSum(47)', vars: [{ name: 'n', value: '47' }] },
            { line: 4, explain: '47 % 10 = 7 — digitSum(4) is called, frame three.', scope: 'digitSum(47)', vars: [{ name: 'n', value: '47' }] },
            { line: 3, explain: '4 < 10 is TRUE — base case reached. Return 4 immediately, no further calls.', scope: 'digitSum(4)', vars: [{ name: 'n', value: '4' }] },
            { line: 4, explain: 'Back in digitSum(47) with 4 in hand: 7 + 4 = 11 returns to the caller.', scope: 'digitSum(47)', vars: [{ name: 'n', value: '47' }] },
            { line: 4, explain: 'Back in digitSum(472) with 11: 2 + 11 = 13 returns to main.', scope: 'digitSum(472)', vars: [{ name: 'n', value: '472' }] },
            { line: 8, explain: 'println receives 13 — the digits of 472 sum to 4 + 7 + 2.', scope: 'main', vars: [], out: '13' },
            { line: 9, explain: 'digitSum(9) never recurses — a single digit IS the base case.', scope: 'main', vars: [], out: '9' },
            { line: 10, explain: 'digitSum(1000) stacks four frames, then unwinds: 0 + 0 + 0 + 1 = 1.', scope: 'main', vars: [], out: '1' },
            { line: 11, explain: 'main ends — depth never exceeded 4 frames and the stack shrank back to one.', scope: 'main', vars: [] },
          ],
        },
        {
          file: 'SubsetPick.java',
          code: `public class SubsetPick {
    static void pick(int[] items, int i, String path) {
        if (i == items.length) {
            System.out.println("[" + path.trim() + "]");
            return;
        }
        pick(items, i + 1, path + items[i] + " ");
        pick(items, i + 1, path);
    }

    public static void main(String[] args) {
        pick(new int[]{4, 9}, 0, "");
    }
}`,
          steps: [
            { line: 12, explain: 'pick({4, 9}, 0, "") — the first frame opens: item index 0, empty path.', scope: 'main', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '0' }, { name: 'path', value: '""' }] },
            { line: 3, explain: '0 == 2 is false — two choices exist for item 4: take it or skip it.', scope: 'pick i=0', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '0' }, { name: 'path', value: '""' }] },
            { line: 7, explain: 'TAKE 4 — recurse with path "4 ". The left branch of the decision tree begins.', scope: 'pick i=0', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '0' }, { name: 'path', value: '"4 "' }] },
            { line: 3, explain: '1 == 2 is false — item 9 now gets the same two choices.', scope: 'pick i=1', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '1' }, { name: 'path', value: '"4 "' }] },
            { line: 7, explain: 'TAKE 9 — the path grows to "4 9 ".', scope: 'pick i=1', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '1' }, { name: 'path', value: '"4 9 "' }] },
            { line: 4, explain: '2 == 2 — base case! No items remain, so print what was taken.', scope: 'pick i=2', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '2' }, { name: 'path', value: '"4 9 "' }], out: '[4 9]' },
            { line: 8, explain: 'First branch is done — now SKIP 9: recurse with path "4 " unchanged. This re-call is the undo.', scope: 'pick i=1', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '1' }, { name: 'path', value: '"4 "' }] },
            { line: 4, explain: 'Base case again — only 4 was taken this time.', scope: 'pick i=2', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '2' }, { name: 'path', value: '"4 "' }], out: '[4]' },
            { line: 8, explain: 'Unwind to the top — SKIP 4: recurse with the empty path. The right half of the tree starts clean.', scope: 'pick i=0', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '0' }, { name: 'path', value: '""' }] },
            { line: 7, explain: 'TAKE 9 — path becomes "9 ".', scope: 'pick i=1', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '1' }, { name: 'path', value: '"9 "' }] },
            { line: 4, explain: 'Base case — the {9} subset is printed.', scope: 'pick i=2', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '2' }, { name: 'path', value: '"9 "' }], out: '[9]' },
            { line: 8, explain: 'SKIP 9 — recurse with the empty path, the last leaf.', scope: 'pick i=1', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '1' }, { name: 'path', value: '""' }] },
            { line: 4, explain: 'Base case — taking nothing prints an empty set.', scope: 'pick i=2', vars: [{ name: 'items', value: '{4, 9}' }, { name: 'i', value: '2' }, { name: 'path', value: '""' }], out: '[]' },
            { line: 13, explain: 'All four subsets of {4, 9} — 2 choices squared is 4 leaves on the decision tree.', scope: 'main', vars: [{ name: 'items', value: '{4, 9}' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Fibonacci tree',
      caption: 'fib(4) unfolds into a tree of calls — watch answers bubble back up the branches.',
      preset: 'tree',
      initial: {
        note: 'fib(4) is called. It is not 0 or 1, so it cannot answer alone — it must ask fib(3) and fib(2).',
        nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }],
        edges: [],
      },
      steps: [
        {
          note: 'fib(4) calls fib(3) first — a second frame pushes. The right-hand fib(2) call is still waiting.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }],
        },
        {
          note: 'fib(3) is not a base case either — it calls fib(2). Three frames deep now.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'active' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64 }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'active' }, { from: 'f3', to: 'f1a' }],
        },
        {
          note: 'fib(2) calls fib(1). Four frames — the stack is at its deepest here.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'active' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64 }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'active' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92 }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'active' }, { from: 'f3', to: 'f1a' }, { from: 'f2l', to: 'f1b', state: 'active' }, { from: 'f2l', to: 'f0a' }],
        },
        {
          note: 'Base case! fib(1) returns 1 instantly — no calls, no further frames.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'active' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64 }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92 }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'active' }, { from: 'f3', to: 'f1a' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a' }],
        },
        {
          note: 'fib(2) still needs a second operand — it calls fib(0).',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'active' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64 }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'active' }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'active' }, { from: 'f3', to: 'f1a' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'active' }],
        },
        {
          note: 'fib(0) is the other base case — it returns 0.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'active' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64 }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'active' }, { from: 'f3', to: 'f1a' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }],
        },
        {
          note: 'fib(2) adds its two answers: 1 + 0 = 1. Its frame pops.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64 }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }],
        },
        {
          note: 'Back inside fib(3): its fib(1) call is a base case too — 1 comes straight back.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'active' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64, state: 'done', sub: '→ 1' }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }],
          edges: [{ from: 'f4', to: 'f3', state: 'active' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a', state: 'done' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }],
        },
        {
          note: 'fib(3) = fib(2) + fib(1) = 1 + 1 = 2. The left half of the tree is finished.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'done', sub: '= 2' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36 }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64, state: 'done', sub: '→ 1' }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }],
          edges: [{ from: 'f4', to: 'f3', state: 'done' }, { from: 'f4', to: 'f2r' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a', state: 'done' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }],
        },
        {
          note: 'fib(4) finally calls its second operand — fib(2) on the right branch.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'done', sub: '= 2' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36, state: 'active' }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64, state: 'done', sub: '→ 1' }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }, { id: 'f1c', label: 'fib(1)', x: 66, y: 92 }, { id: 'f0b', label: 'fib(0)', x: 88, y: 92 }],
          edges: [{ from: 'f4', to: 'f3', state: 'done' }, { from: 'f4', to: 'f2r', state: 'active' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a', state: 'done' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }, { from: 'f2r', to: 'f1c' }, { from: 'f2r', to: 'f0b' }],
        },
        {
          note: 'Right-side fib(1): another instant base case — returns 1.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'done', sub: '= 2' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36, state: 'active' }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64, state: 'done', sub: '→ 1' }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }, { id: 'f1c', label: 'fib(1)', x: 66, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0b', label: 'fib(0)', x: 88, y: 92 }],
          edges: [{ from: 'f4', to: 'f3', state: 'done' }, { from: 'f4', to: 'f2r', state: 'active' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a', state: 'done' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }, { from: 'f2r', to: 'f1c', state: 'done' }, { from: 'f2r', to: 'f0b' }],
        },
        {
          note: 'Right-side fib(0) returns 0 — the exact computation the left side already performed.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'done', sub: '= 2' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36, state: 'active' }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64, state: 'done', sub: '→ 1' }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }, { id: 'f1c', label: 'fib(1)', x: 66, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0b', label: 'fib(0)', x: 88, y: 92, state: 'done', sub: '→ 0' }],
          edges: [{ from: 'f4', to: 'f3', state: 'done' }, { from: 'f4', to: 'f2r', state: 'active' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a', state: 'done' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }, { from: 'f2r', to: 'f1c', state: 'done' }, { from: 'f2r', to: 'f0b', state: 'done' }],
        },
        {
          note: 'Right fib(2) = 1 + 0 = 1 — the same answer as the left one. Naive recursion repeats itself.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'active' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'done', sub: '= 2' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36, state: 'done', sub: '= 1' }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64, state: 'done', sub: '→ 1' }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }, { id: 'f1c', label: 'fib(1)', x: 66, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0b', label: 'fib(0)', x: 88, y: 92, state: 'done', sub: '→ 0' }],
          edges: [{ from: 'f4', to: 'f3', state: 'done' }, { from: 'f4', to: 'f2r', state: 'done' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a', state: 'done' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }, { from: 'f2r', to: 'f1c', state: 'done' }, { from: 'f2r', to: 'f0b', state: 'done' }],
        },
        {
          note: 'fib(4) = fib(3) + fib(2) = 2 + 1 = 3. Nine calls for one small answer — the tree doubles with each n.',
          nodes: [{ id: 'f4', label: 'fib(4)', x: 50, y: 8, state: 'done', sub: '= 3' }, { id: 'f3', label: 'fib(3)', x: 26, y: 36, state: 'done', sub: '= 2' }, { id: 'f2r', label: 'fib(2)', x: 78, y: 36, state: 'done', sub: '= 1' }, { id: 'f2l', label: 'fib(2)', x: 12, y: 64, state: 'done', sub: '= 1' }, { id: 'f1a', label: 'fib(1)', x: 40, y: 64, state: 'done', sub: '→ 1' }, { id: 'f1b', label: 'fib(1)', x: 4, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0a', label: 'fib(0)', x: 22, y: 92, state: 'done', sub: '→ 0' }, { id: 'f1c', label: 'fib(1)', x: 66, y: 92, state: 'done', sub: '→ 1' }, { id: 'f0b', label: 'fib(0)', x: 88, y: 92, state: 'done', sub: '→ 0' }],
          edges: [{ from: 'f4', to: 'f3', state: 'done' }, { from: 'f4', to: 'f2r', state: 'done' }, { from: 'f3', to: 'f2l', state: 'done' }, { from: 'f3', to: 'f1a', state: 'done' }, { from: 'f2l', to: 'f1b', state: 'done' }, { from: 'f2l', to: 'f0a', state: 'done' }, { from: 'f2r', to: 'f1c', state: 'done' }, { from: 'f2r', to: 'f0b', state: 'done' }],
          output: ['fib(4) = 3'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Lines after the recursive call run on the way back up — trace the stack, not just the code.',
      file: 'Echo.java',
      hint: 'echo(0) hits the base case and prints first. Then each frame finishes its last line in reverse order — echo(1) before echo(2), each with its own n.',
      code: `public class Echo {
    static void echo(int n) {
        if (n == 0) {
            System.out.println("liftoff");
            return;
        }
        System.out.println("down " + n);
        echo(n - 1);
        System.out.println("up " + n);
    }

    public static void main(String[] args) {
        echo(2);
    }
}`,
      output: ['down 2', 'down 1', 'liftoff', 'up 1', 'up 2'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'base case', right: 'The branch that returns without calling again — the brakes' },
        { left: 'recursive case', right: 'Calls itself with a smaller input: digitSum(472) hands 47 down' },
        { left: 'frame', right: 'One method call\u2019s private slot of parameters and locals on the stack' },
        { left: 'StackOverflowError', right: 'What Java throws when the base case never arrives' },
        { left: 'fib(4)', right: 'fib(3) + fib(2) = 2 + 1 = 3 — after 9 total calls' },
        { left: 'digitSum(472)', right: 'Unwinds to 4 + 7 + 2 = 13' },
        { left: '{4, 9} subsets', right: '2 choices per item → 2² = 4 outcomes' },
        { left: 'undo step', right: 'Reverting a choice so the sibling branch starts clean' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every recursion needs a base case — it is the only thing that stops the calls.',
        'Each call pushes a frame with its own parameter copies; depth = how many frames stack up.',
        'Work placed after the recursive call runs on the way back UP, in reverse order.',
        'A missing base case means StackOverflowError — Java does not loop forever, it crashes.',
        'Backtracking is try → recurse → undo: revert the choice before exploring the next branch.',
        'Naive fib recomputes the same subtrees — fib(4) already calls fib(2) twice, and the cost grows as O(2ⁿ).',
      ],
    },
  ],
};
