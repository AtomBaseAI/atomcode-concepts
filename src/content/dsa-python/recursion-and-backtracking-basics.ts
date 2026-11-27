import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'recursion-and-backtracking-basics',
  title: 'Recursion and Backtracking Basics',
  description:
    'Four factorial frames stack up and pop off in reverse, while fib(4) branches into a tree of repeat calls.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet recursion',
      lead: 'A function that calls itself sounds like a trap \u2014 with a base case it becomes the cleanest tool in the box, powering everything from file trees to maze solvers.',
      points: [
        {
          heading: 'A function calls itself',
          text: 'factorial(4) waits on factorial(3), which waits on factorial(2) \u2014 each call shrinks n by 1.',
        },
        {
          heading: 'Base case first',
          text: 'The exit ramp: factorial stops at n == 1. Without it the calls never end.',
        },
        {
          heading: 'The call stack',
          text: 'Every call pushes a frame; every return pops one. Python allows ~1000 frames before RecursionError.',
        },
        {
          heading: 'Backtracking',
          text: 'Recurse on a choice, then undo it \u2014 picked.append(x) explores, picked.pop() backtracks.',
        },
        {
          heading: 'The hidden bill',
          text: 'Naive fib(4) calls itself 9 times because fib(2) is computed twice \u2014 overlapping subproblems.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Call stack live',
      caption: 'factorial(4) \u2014 watch four frames stack up, then pop off in exactly reverse order.',
      preset: 'stack',
      initial: {
        note: 'main() owns the first frame. It calls factorial(4) \u2014 watch frames stack up, then pop off in reverse.',
        stack: ['main()'],
      },
      steps: [
        { note: 'factorial(4) opens a frame with n = 4. It cannot finish \u2014 it needs factorial(3) first.', stack: ['main()', 'factorial(4)'] },
        { note: 'factorial(3) opens on top. n = 3 \u2192 still needs factorial(2).', stack: ['main()', 'factorial(4)', 'factorial(3)'] },
        { note: 'factorial(2) opens. n = 2 \u2192 needs factorial(1). The pile grows downward by shrinking n.', stack: ['main()', 'factorial(4)', 'factorial(3)', 'factorial(2)'] },
        { note: 'factorial(1) \u2014 base case! n = 1 returns 1 immediately, no deeper call, no more frames.', stack: ['main()', 'factorial(4)', 'factorial(3)', 'factorial(2)', 'factorial(1)'] },
        { note: 'factorial(1) pops, handing 1 back. The unwind begins \u2014 frames leave in LIFO order.', stack: ['main()', 'factorial(4)', 'factorial(3)', 'factorial(2)'], output: ['factorial(1) \u2192 1'] },
        { note: 'factorial(2) resumes with smaller = 1: 2 \u00d7 1 = 2. Its frame pops.', stack: ['main()', 'factorial(4)', 'factorial(3)'], output: ['factorial(1) \u2192 1', 'factorial(2) \u2192 2'] },
        { note: 'factorial(3) resumes: 3 \u00d7 2 = 6. Pop.', stack: ['main()', 'factorial(4)'], output: ['factorial(1) \u2192 1', 'factorial(2) \u2192 2', 'factorial(3) \u2192 6'] },
        { note: 'factorial(4): 4 \u00d7 6 = 24. The deepest frame was the last to finish \u2014 that is LIFO at work.', stack: ['main()'], output: ['factorial(1) \u2192 1', 'factorial(2) \u2192 2', 'factorial(3) \u2192 6', 'factorial(4) \u2192 24'] },
        { note: 'main() receives 24. Five frames up, five frames down \u2014 the stack is empty again.', stack: ['main()'], output: ['factorial(1) \u2192 1', 'factorial(2) \u2192 2', 'factorial(3) \u2192 6', 'factorial(4) \u2192 24', 'answer = 24'] },
      ],
    },
    {
      kind: 'flow',
      title: 'Backtrack loop',
      caption: 'Every backtracking search is this loop: choose, explore, undo \u2014 until the goal or the dead end.',
      nodes: [
        { id: 'start', label: 'stand at a choice', shape: 'round', x: 450, y: 40 },
        { id: 'more', label: 'choices left?', shape: 'diamond', x: 450, y: 140 },
        { id: 'dead', label: 'dead end \u2014 return', shape: 'rect', x: 780, y: 140 },
        { id: 'pick', label: 'commit a choice', shape: 'rect', x: 450, y: 250 },
        { id: 'goal', label: 'goal reached?', shape: 'diamond', x: 450, y: 355 },
        { id: 'win', label: 'record the solution', shape: 'rect', x: 780, y: 355 },
        { id: 'undo', label: 'undo the choice', shape: 'rect', x: 450, y: 460 },
      ],
      edges: [
        { from: 'start', to: 'more' },
        { from: 'more', to: 'dead', label: 'no' },
        { from: 'more', to: 'pick', label: 'yes' },
        { from: 'pick', to: 'goal' },
        { from: 'goal', to: 'win', label: 'yes' },
        { from: 'goal', to: 'undo', label: 'no' },
        { from: 'undo', to: 'more', label: 'try next' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'factorial prints as the stack unwinds \u2014 then subsets() shows the append / recurse / pop backtrack rhythm.',
      programs: [
        {
          file: 'factorial_trace.py',
          code: `def factorial(n):
    print(f"enter factorial({n})")
    if n == 1:
        print("base case: 1! is 1")
        return 1
    smaller = factorial(n - 1)
    result = n * smaller
    print(f"factorial({n}) = {n} x {smaller} = {result}")
    return result

answer = factorial(4)
print(f"4! = {answer}")`,
          steps: [
            { line: 11, explain: 'answer = factorial(4) \u2014 a frame opens with n = 4.', scope: 'factorial(4)', vars: [{ name: 'n', value: '4' }] },
            { line: 2, explain: 'Print on the way DOWN \u2014 each entry announces itself.', scope: 'factorial(4)', vars: [{ name: 'n', value: '4' }], out: 'enter factorial(4)' },
            { line: 3, explain: 'n == 1? No \u2014 4 still needs the answer from below.', scope: 'factorial(4)', vars: [{ name: 'n', value: '4' }] },
            { line: 5, explain: 'factorial(4) calls factorial(3) \u2014 a new frame opens, n = 3.', scope: 'factorial(3)', vars: [{ name: 'n', value: '3' }], out: 'enter factorial(3)' },
            { line: 5, explain: 'factorial(3) calls factorial(2) \u2014 deeper still.', scope: 'factorial(2)', vars: [{ name: 'n', value: '2' }], out: 'enter factorial(2)' },
            { line: 5, explain: 'factorial(2) calls factorial(1) \u2014 the descent bottoms out.', scope: 'factorial(1)', vars: [{ name: 'n', value: '1' }], out: 'enter factorial(1)' },
            { line: 4, explain: 'n == 1 \u2014 base case prints and the frame returns 1.', scope: 'factorial(1)', vars: [{ name: 'n', value: '1' }], out: 'base case: 1! is 1' },
            { line: 6, explain: 'Back in factorial(2): smaller = 1.', scope: 'factorial(2)', vars: [{ name: 'n', value: '2' }, { name: 'smaller', value: '1' }] },
            { line: 7, explain: 'result = 2 x 1 = 2 \u2014 the frame can finish now.', scope: 'factorial(2)', vars: [{ name: 'n', value: '2' }, { name: 'smaller', value: '1' }, { name: 'result', value: '2' }] },
            { line: 9, explain: 'factorial(2) returns 2 \u2014 its frame pops off the stack.', scope: 'factorial(3)', vars: [{ name: 'n', value: '3' }], out: 'factorial(2) = 2 x 1 = 2' },
            { line: 7, explain: 'factorial(3): result = 3 x 2 = 6.', scope: 'factorial(3)', vars: [{ name: 'n', value: '3' }, { name: 'smaller', value: '2' }, { name: 'result', value: '6' }] },
            { line: 9, explain: 'factorial(3) returns 6 \u2014 pop. The unwind accelerates.', scope: 'factorial(4)', vars: [{ name: 'n', value: '4' }], out: 'factorial(3) = 3 x 2 = 6' },
            { line: 7, explain: 'factorial(4): result = 4 x 6 = 24.', scope: 'factorial(4)', vars: [{ name: 'n', value: '4' }, { name: 'smaller', value: '6' }, { name: 'result', value: '24' }] },
            { line: 9, explain: 'factorial(4) returns 24 \u2014 the last frame pops and main() resumes.', scope: 'factorial(4)', vars: [{ name: 'n', value: '4' }], out: 'factorial(4) = 4 x 6 = 24' },
            { line: 12, explain: 'Four frames up, four frames down \u2014 the answer assembled on the way UP.', scope: 'module', vars: [{ name: 'answer', value: '24' }], out: '4! = 24' },
          ],
        },
        {
          file: 'subsets_backtrack.py',
          code: `def subsets(items, i, picked):
    if i == len(items):
        print(picked)
        return
    # choice 1: include items[i]
    picked.append(items[i])
    subsets(items, i + 1, picked)
    # undo it, then choice 2: skip items[i]
    picked.pop()
    subsets(items, i + 1, picked)

print("all subsets of ['x', 'y']:")
subsets(['x', 'y'], 0, [])`,
          steps: [
            { line: 13, explain: 'Call subsets \u2014 a frame opens with i = 0 and an empty picked list.', scope: 'i=0', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '0' }, { name: 'picked', value: '[]' }] },
            { line: 6, explain: 'Choice 1: include items[0] \u2014 picked = [\u2018x\u2019].', scope: 'i=0', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '0' }, { name: 'picked', value: "['x']" }] },
            { line: 7, explain: 'Recurse with the \u2018x\u2019 kept \u2014 a frame opens at i = 1.', scope: 'i=1', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '1' }, { name: 'picked', value: "['x']" }] },
            { line: 6, explain: 'Include items[1] too \u2014 picked = [\u2018x\u2019, \u2018y\u2019].', scope: 'i=1', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '1' }, { name: 'picked', value: "['x', 'y']" }] },
            { line: 7, explain: 'Recurse \u2014 a frame opens at i = 2.', scope: 'i=2', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '2' }, { name: 'picked', value: "['x', 'y']" }] },
            { line: 3, explain: 'i == 2 == len(items) \u2014 base case: print what we picked.', scope: 'i=2', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '2' }, { name: 'picked', value: "['x', 'y']" }], out: "['x', 'y']" },
            { line: 9, explain: 'Back in frame i=1: pop \u2018y\u2019 \u2192 picked = [\u2018x\u2019]. THE undo step \u2014 that is backtracking.', scope: 'i=1', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '1' }, { name: 'picked', value: "['x']" }] },
            { line: 10, explain: 'Recurse down the skip-branch \u2014 frame i=2 with the same picked.', scope: 'i=2', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '2' }, { name: 'picked', value: "['x']" }] },
            { line: 3, explain: 'Base case again \u2014 the subset that skips \u2018y\u2019 prints.', scope: 'i=2', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '2' }, { name: 'picked', value: "['x']" }], out: "['x']" },
            { line: 9, explain: 'Frame i=1 is finished (both choices explored), so frame i=0 resumes at its pop \u2014 undo \u2018x\u2019 \u2192 picked = [].', scope: 'i=0', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '0' }, { name: 'picked', value: '[]' }] },
            { line: 10, explain: 'Recurse down the skip-\u2018x\u2019 branch \u2014 frame i=1.', scope: 'i=1', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '1' }, { name: 'picked', value: '[]' }] },
            { line: 6, explain: 'Include \u2018y\u2019 this time \u2014 picked = [\u2018y\u2019].', scope: 'i=1', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '1' }, { name: 'picked', value: "['y']" }] },
            { line: 7, explain: 'Recurse \u2014 frame i=2 lands straight in the base case and prints [\u2018y\u2019].', scope: 'i=2', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '2' }, { name: 'picked', value: "['y']" }], out: "['y']" },
            { line: 9, explain: 'Pop \u2018y\u2019 \u2192 picked = [] \u2014 undo once more.', scope: 'i=1', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '1' }, { name: 'picked', value: '[]' }] },
            { line: 10, explain: 'Skip-branch recurses \u2014 frame i=2 with picked = [] prints the empty subset.', scope: 'i=2', vars: [{ name: 'items', value: "['x', 'y']" }, { name: 'i', value: '2' }, { name: 'picked', value: '[]' }], out: '[]' },
            { line: 13, explain: 'All frames closed: 2\u00b2 = 4 subsets, each visited by choose \u2192 explore \u2192 undo.', scope: 'module', vars: [{ name: 'items', value: "['x', 'y']" }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Fibonacci fan-out',
      caption: 'fib(4) \u2014 one boss call fans into nine calls, and fib(2) does all its work twice.',
      preset: 'tree',
      initial: {
        note: 'fib(4) = fib(3) + fib(2) \u2014 the boss call fans out, left child first. Watch the same subtrees re-run.',
        nodes: [{ id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' }],
        edges: [],
      },
      steps: [
        {
          note: 'First term: call fib(3) \u2014 it dives before fib(4) can finish anything.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'active' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40 },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'active' },
            { from: 'n4', to: 'n2b' },
          ],
        },
        {
          note: 'fib(3) calls its first term: fib(2) \u2014 the dive continues.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'active' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40 },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'active' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66 },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'active' },
            { from: 'n4', to: 'n2b' },
            { from: 'n3', to: 'n2', state: 'active' },
            { from: 'n3', to: 'n1a' },
          ],
        },
        {
          note: 'fib(2) calls fib(1) \u2014 n \u2264 1 is the base case: return 1 on the spot.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'active' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40 },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'active' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66 },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90 },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'active' },
            { from: 'n4', to: 'n2b' },
            { from: 'n3', to: 'n2', state: 'active' },
            { from: 'n3', to: 'n1a' },
            { from: 'n2', to: 'n1b', state: 'active' },
            { from: 'n2', to: 'n0b' },
          ],
        },
        {
          note: 'Then fib(0) \u2014 the other base case: return 0 instantly.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'active' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40 },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'active' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66 },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'active' },
            { from: 'n4', to: 'n2b' },
            { from: 'n3', to: 'n2', state: 'active' },
            { from: 'n3', to: 'n1a' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
          ],
        },
        {
          note: 'fib(2) = 1 + 0 = 1 \u2014 its frame closes and hands 1 up to fib(3).',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'active' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40 },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66 },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'active' },
            { from: 'n4', to: 'n2b' },
            { from: 'n3', to: 'n2', state: 'done' },
            { from: 'n3', to: 'n1a' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
          ],
        },
        {
          note: 'fib(3)\u2019s second term: fib(1) \u2014 base case again, returns 1 at once.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'active' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40 },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'active' },
            { from: 'n4', to: 'n2b' },
            { from: 'n3', to: 'n2', state: 'done' },
            { from: 'n3', to: 'n1a', state: 'done' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
          ],
        },
        {
          note: 'fib(3) = 1 + 1 = 2 \u2014 half the tree is home.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'done', sub: '\u2192 2' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40 },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'done' },
            { from: 'n4', to: 'n2b' },
            { from: 'n3', to: 'n2', state: 'done' },
            { from: 'n3', to: 'n1a', state: 'done' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
          ],
        },
        {
          note: 'Now fib(4)\u2019s right term: fib(2) \u2014 the SAME subtree as before re-runs from scratch.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'done', sub: '\u2192 2' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40, state: 'active' },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
            { id: 'n1c', label: 'fib(1)', x: 62, y: 66 },
            { id: 'n0c', label: 'fib(0)', x: 86, y: 66 },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'done' },
            { from: 'n4', to: 'n2b', state: 'active' },
            { from: 'n3', to: 'n2', state: 'done' },
            { from: 'n3', to: 'n1a', state: 'done' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
            { from: 'n2b', to: 'n1c', state: 'active' },
            { from: 'n2b', to: 'n0c' },
          ],
        },
        {
          note: 'Inside the repeat: fib(1) \u2192 1.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'done', sub: '\u2192 2' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40, state: 'active' },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
            { id: 'n1c', label: 'fib(1)', x: 62, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n0c', label: 'fib(0)', x: 86, y: 66 },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'done' },
            { from: 'n4', to: 'n2b', state: 'active' },
            { from: 'n3', to: 'n2', state: 'done' },
            { from: 'n3', to: 'n1a', state: 'done' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
            { from: 'n2b', to: 'n1c', state: 'done' },
            { from: 'n2b', to: 'n0c', state: 'active' },
          ],
        },
        {
          note: 'and fib(0) \u2192 0 \u2014 so fib(2) = 1 again, recomputed at the cost of two more calls.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'active' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'done', sub: '\u2192 2' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40, state: 'done', sub: '\u2192 1' },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
            { id: 'n1c', label: 'fib(1)', x: 62, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n0c', label: 'fib(0)', x: 86, y: 66, state: 'done', sub: '\u2192 0' },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'done' },
            { from: 'n4', to: 'n2b', state: 'done' },
            { from: 'n3', to: 'n2', state: 'done' },
            { from: 'n3', to: 'n1a', state: 'done' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
            { from: 'n2b', to: 'n1c', state: 'done' },
            { from: 'n2b', to: 'n0c', state: 'done' },
          ],
        },
        {
          note: 'fib(4) = 2 + 1 = 3 \u2014 nine calls for one small answer: fib(2) twice, fib(1) three times.',
          nodes: [
            { id: 'n4', label: 'fib(4)', x: 50, y: 10, state: 'done', sub: '\u2192 3' },
            { id: 'n3', label: 'fib(3)', x: 28, y: 40, state: 'done', sub: '\u2192 2' },
            { id: 'n2b', label: 'fib(2)', x: 72, y: 40, state: 'done', sub: '\u2192 1' },
            { id: 'n2', label: 'fib(2)', x: 14, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1a', label: 'fib(1)', x: 42, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n1b', label: 'fib(1)', x: 8, y: 90, state: 'done', sub: '\u2192 1' },
            { id: 'n0b', label: 'fib(0)', x: 21, y: 90, state: 'done', sub: '\u2192 0' },
            { id: 'n1c', label: 'fib(1)', x: 62, y: 66, state: 'done', sub: '\u2192 1' },
            { id: 'n0c', label: 'fib(0)', x: 86, y: 66, state: 'done', sub: '\u2192 0' },
          ],
          edges: [
            { from: 'n4', to: 'n3', state: 'done' },
            { from: 'n4', to: 'n2b', state: 'done' },
            { from: 'n3', to: 'n2', state: 'done' },
            { from: 'n3', to: 'n1a', state: 'done' },
            { from: 'n2', to: 'n1b', state: 'done' },
            { from: 'n2', to: 'n0b', state: 'done' },
            { from: 'n2b', to: 'n1c', state: 'done' },
            { from: 'n2b', to: 'n0c', state: 'done' },
          ],
          output: ['fib(4) \u2192 3'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Same recursion, but the print sits on the other side of the call.',
      file: 'predict.py',
      hint: 'The print happens AFTER the recursive call returns \u2014 each frame only prints once the one below it is done, so the smallest n comes first.',
      code: `def mystery(n):
    if n == 0:
        return
    mystery(n - 1)
    print(n)

mystery(3)`,
      output: ['1', '2', '3'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'base case', right: 'The exit ramp \u2014 n == 1 or n == 0 stops the calls' },
        { left: 'call stack frame', right: 'One call\u2019s private scratchpad \u2014 pushed on entry, popped on return' },
        { left: 'RecursionError', right: 'Python\u2019s response to ~1000 nested frames with no base case in sight' },
        { left: 'backtracking', right: 'Recurse on a choice, then picked.pop() to undo it and try the next' },
        { left: 'fib(2) twice', right: 'fib(4)\u2019s hidden bill \u2014 overlapping subproblems recomputed' },
        { left: 'unwind', right: 'The return trip: frames pop in LIFO order, answers combine on the way up' },
        { left: 'infinite recursion', right: 'Missing or unreachable base case \u2014 the stack grows until it bursts' },
        { left: '2\u207f subsets', right: 'n items give 2\u00b2 = 4 subsets for n = 2 \u2014 each reached by choose \u2192 explore \u2192 undo' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Every recursive function needs a base case \u2014 it is the only thing that stops the calls.',
        'Each call pushes a frame on the call stack; each return pops one \u2014 LIFO, like everything recursive.',
        'Python caps the stack near 1000 frames: deeper recursion raises RecursionError.',
        'Print before the recursive call and output descends; print after it and output ascends.',
        'Backtracking = recursion plus an undo step: append, explore, pop, try the next choice.',
        'Naive fib recomputes fib(2) twice \u2014 overlapping subproblems are why memoization exists.',
      ],
    },
  ],
};
