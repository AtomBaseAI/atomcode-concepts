import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'stacks',
  title: 'Stacks',
  description:
    'Push, pop and peek through an ArrayDeque — then watch brackets balance and the next-greater scan unfold.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the stack',
      lead: 'A stack is a pile where only the top is ever touched. Whatever went in last comes out first — that rule powers undo history, bracket matching and every method call the JVM makes.',
      points: [
        {
          heading: 'LIFO rule',
          text: 'Last In, First Out. Push 12 then 7, and the first pop hands you back 7 — the newest value always leaves first.',
        },
        {
          heading: 'Three O(1) moves',
          text: 'push places a value on top, pop removes it, peek just reads it. None of them ever shift the other elements.',
        },
        {
          heading: 'The Java toolbox',
          text: 'Use ArrayDeque from java.util: push, pop and peek map to addFirst, removeFirst and peekFirst. The legacy Stack class still works but ArrayDeque is faster.',
        },
        {
          heading: 'Where you meet it',
          text: 'Ctrl+Z, the browser back button, matching brackets in your IDE and the JVM call stack are all stacks doing their thing.',
        },
        {
          heading: 'Overflow is literal',
          text: 'Push onto a full array-backed stack and you get the error that gave this website its name: stack overflow.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Push & pop live',
      caption: 'One slot of contact — watch values stack up and leave in reverse order.',
      preset: 'stack',
      initial: {
        note: 'An empty ArrayDeque used as a stack — nothing in it yet.',
        stack: [],
      },
      steps: [
        { note: 'push(5) — 5 lands on the floor of the stack. It is the only value, so it is also the top.', stack: ['5'] },
        { note: 'push(15) — 15 stacks on top of 5.', stack: ['5', '15'] },
        { note: 'push(25) — the top is now 25. Nothing below ever moves.', stack: ['5', '15', '25'] },
        { note: 'push(40) — one more O(1) landing: compare nothing, shift nothing.', stack: ['5', '15', '25', '40'] },
        { note: 'peek() reads 40 without removing it — the top stays intact.', stack: ['5', '15', '25', '40'] },
        { note: 'pop() removes 40 — the most recent value leaves first. LIFO in action.', stack: ['5', '15', '25'] },
        { note: 'pop() removes 25. Newest out, oldest waits at the bottom.', stack: ['5', '15'] },
        { note: 'push(99) — the slot 25 vacated is reused instantly.', stack: ['5', '15', '99'] },
        { note: 'pop() removes 99 — pushed and popped within moments.', stack: ['5', '15'] },
        { note: 'pop() removes 15.', stack: ['5'] },
        { note: 'pop() removes 5 — the stack is empty again. Five pushes, five pops, zero shifts.', stack: [] },
      ],
    },
    {
      kind: 'flow',
      title: 'Bracket checker flow',
      caption: 'The classic interview question: is "{[()]}" balanced? An ArrayDeque decides.',
      nodes: [
        { id: 'read', label: 'read next char', shape: 'io', x: 450, y: 50 },
        { id: 'open', label: 'opening { [ ( ?', shape: 'diamond', x: 450, y: 150 },
        { id: 'pushn', label: 'st.push(c)', shape: 'rect', x: 150, y: 150 },
        { id: 'emptyd', label: 'st.isEmpty()?', shape: 'diamond', x: 450, y: 265 },
        { id: 'matchd', label: 'top pairs with c?', shape: 'diamond', x: 450, y: 380 },
        { id: 'popn', label: 'st.pop()', shape: 'rect', x: 150, y: 380 },
        { id: 'fail', label: 'unbalanced', shape: 'rect', x: 760, y: 265 },
        { id: 'done', label: 'empty stack → balanced', shape: 'round', x: 450, y: 480 },
      ],
      edges: [
        { from: 'read', to: 'open', label: 'char' },
        { from: 'read', to: 'done', label: 'end of input' },
        { from: 'open', to: 'pushn', label: 'yes' },
        { from: 'pushn', to: 'read' },
        { from: 'open', to: 'emptyd', label: 'no' },
        { from: 'emptyd', to: 'fail', label: 'yes' },
        { from: 'emptyd', to: 'matchd', label: 'no' },
        { from: 'matchd', to: 'popn', label: 'yes' },
        { from: 'matchd', to: 'fail', label: 'no' },
        { from: 'popn', to: 'read' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'An array-backed stack with push and pop — plus the next-greater scan on an ArrayDeque.',
      programs: [
        {
          file: 'ArrayStack.java',
          code: `public class ArrayStack {
    static int[] stk = new int[5];
    static int top = -1;

    static void push(int v) {
        if (top == 4) { System.out.println("full"); return; }
        stk[++top] = v;
    }

    static int pop() {
        if (top == -1) return -1;
        return stk[top--];
    }

    public static void main(String[] args) {
        push(12);
        push(7);
        push(21);
        System.out.println(pop());
        System.out.println(pop());
    }
}`,
          steps: [
            { line: 2, explain: 'stk reserves 5 int slots — the body of the stack.', scope: 'static init', vars: [{ name: 'stk', value: '[_, _, _, _, _]' }] },
            { line: 3, explain: 'top = -1 is the universal sign of an empty stack.', scope: 'static init', vars: [{ name: 'stk', value: '[_, _, _, _, _]' }, { name: 'top', value: '-1' }] },
            { line: 16, explain: 'main calls push(12) — a frame opens with v = 12.', scope: 'main', vars: [{ name: 'stk', value: '[_, _, _, _, _]' }, { name: 'top', value: '-1' }] },
            { line: 6, explain: 'Inside push: top is -1, not 4 — there is room.', scope: 'push', vars: [{ name: 'v', value: '12' }, { name: 'top', value: '-1' }] },
            { line: 7, explain: '++top makes top = 0, then stk[0] = 12 lands.', scope: 'push', vars: [{ name: 'v', value: '12' }, { name: 'top', value: '0' }, { name: 'stk', value: '[12, _, _, _, _]' }] },
            { line: 17, explain: 'push(7) — a fresh frame with v = 7.', scope: 'main', vars: [{ name: 'stk', value: '[12, _, _, _, _]' }, { name: 'top', value: '0' }] },
            { line: 7, explain: 'top becomes 1; stk[1] = 7.', scope: 'push', vars: [{ name: 'v', value: '7' }, { name: 'top', value: '1' }, { name: 'stk', value: '[12, 7, _, _, _]' }] },
            { line: 18, explain: 'push(21) — v = 21.', scope: 'main', vars: [{ name: 'stk', value: '[12, 7, _, _, _]' }, { name: 'top', value: '1' }] },
            { line: 7, explain: 'top becomes 2; stk[2] = 21.', scope: 'push', vars: [{ name: 'v', value: '21' }, { name: 'top', value: '2' }, { name: 'stk', value: '[12, 7, 21, _, _]' }] },
            { line: 19, explain: 'System.out.println(pop()) — pop fetches the newest value.', scope: 'main', vars: [{ name: 'stk', value: '[12, 7, 21, _, _]' }, { name: 'top', value: '2' }] },
            { line: 12, explain: 'return stk[2] = 21 — and top-- drops to 1 in one move.', scope: 'pop', vars: [{ name: 'top', value: '1' }, { name: 'stk', value: '[12, 7, 21, _, _]' }], out: '21' },
            { line: 20, explain: 'println(pop()) again — now the top is 7.', scope: 'main', vars: [{ name: 'stk', value: '[12, 7, 21, _, _]' }, { name: 'top', value: '1' }] },
            { line: 12, explain: 'return stk[1] = 7; top falls to 0.', scope: 'pop', vars: [{ name: 'top', value: '0' }, { name: 'stk', value: '[12, 7, 21, _, _]' }], out: '7' },
            { line: 21, explain: 'main ends — popped 21 then 7: the exact reverse of the push order.', scope: 'main', vars: [{ name: 'top', value: '0' }, { name: 'stk', value: '[12, 7, 21, _, _]' }] },
          ],
        },
        {
          file: 'NextGreater.java',
          code: `import java.util.ArrayDeque;
import java.util.Deque;

public class NextGreater {
    public static void main(String[] args) {
        int[] a = {3, 9, 5, 12};
        Deque<Integer> st = new ArrayDeque<>();

        for (int x : a) {
            while (!st.isEmpty() && st.peek() < x) {
                System.out.println(st.pop() + " -> " + x);
            }
            st.push(x);
        }
        while (!st.isEmpty()) {
            System.out.println(st.pop() + " -> -1");
        }
    }
}`,
          steps: [
            { line: 6, explain: 'a = {3, 9, 5, 12} — for each element we want the next greater value to its right.', scope: 'main', vars: [{ name: 'a', value: '{3, 9, 5, 12}' }] },
            { line: 7, explain: 'st starts empty — it holds elements still waiting for a greater neighbor.', scope: 'main', vars: [{ name: 'a', value: '{3, 9, 5, 12}' }, { name: 'st', value: '[]' }] },
            { line: 9, explain: 'x = 3 — first element.', scope: 'main', vars: [{ name: 'x', value: '3' }, { name: 'st', value: '[]' }] },
            { line: 13, explain: 'st is empty so the while is skipped — 3 joins the stack (top = 3).', scope: 'main', vars: [{ name: 'x', value: '3' }, { name: 'st', value: '[3]' }] },
            { line: 9, explain: 'x = 9.', scope: 'main', vars: [{ name: 'x', value: '9' }, { name: 'st', value: '[3]' }] },
            { line: 10, explain: 'peek is 3 — 3 < 9, so the while body will pop it.', scope: 'main', vars: [{ name: 'x', value: '9' }, { name: 'st', value: '[3]' }] },
            { line: 11, explain: 'pop 3 and print: the next greater value after 3 is 9.', scope: 'main', vars: [{ name: 'x', value: '9' }, { name: 'st', value: '[]' }], out: '3 -> 9' },
            { line: 13, explain: 'push(9) — 9 now waits for its own greater neighbor.', scope: 'main', vars: [{ name: 'x', value: '9' }, { name: 'st', value: '[9]' }] },
            { line: 9, explain: 'x = 5.', scope: 'main', vars: [{ name: 'x', value: '5' }, { name: 'st', value: '[9]' }] },
            { line: 13, explain: '9 is not less than 5 → the while is skipped and 5 lands on top of 9.', scope: 'main', vars: [{ name: 'x', value: '5' }, { name: 'st', value: '[9, 5]' }] },
            { line: 9, explain: 'x = 12 — the big one.', scope: 'main', vars: [{ name: 'x', value: '12' }, { name: 'st', value: '[9, 5]' }] },
            { line: 11, explain: 'peek 5 < 12 → pop it: 5 found its next greater value.', scope: 'main', vars: [{ name: 'x', value: '12' }, { name: 'st', value: '[9]' }], out: '5 -> 12' },
            { line: 11, explain: 'peek 9 < 12 → pop it too.', scope: 'main', vars: [{ name: 'x', value: '12' }, { name: 'st', value: '[]' }], out: '9 -> 12' },
            { line: 13, explain: 'push(12) — 12 waits, nothing bigger has appeared yet.', scope: 'main', vars: [{ name: 'x', value: '12' }, { name: 'st', value: '[12]' }] },
            { line: 16, explain: 'Input over — drain the stack: 12 has no greater element to its right.', scope: 'main', vars: [{ name: 'st', value: '[]' }], out: '12 -> -1' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Stack in array memory',
      caption: 'The array under the stack — pushes write slots in place, pops just move top back.',
      preset: 'array',
      labels: ['·', '·', '·', '·', '·'],
      script: [
        { action: 'write', index: 0, value: '12', note: 'push(12): top was -1, ++top makes 0 — stk[0] = 12.' },
        { action: 'write', index: 1, value: '7', note: 'push(7): top moves to 1 — stk[1] = 7. Nothing else is touched.' },
        { action: 'write', index: 2, value: '21', note: 'push(21): top = 2. Three pushes, three single-slot writes — all O(1).' },
        { action: 'highlight', index: 2, note: 'peek() reads stk[2] = 21 without removing it — top stays at 2.' },
        { action: 'write', index: 2, value: '90', note: 'pop() frees slot 2; push(90) reuses it at once — memory is never wasted.' },
        { action: 'highlight', index: 2, note: 'top is 90 now. Slots 0 and 1 still hold 12 and 7, untouched underneath.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'ArrayDeque push/pop/peek — trace the head of the deque by hand.',
      file: 'Predict.java',
      hint: 'ArrayDeque push adds at the head and pop removes the head — the last value pushed leaves first. peek only reads.',
      code: `import java.util.ArrayDeque;
import java.util.Deque;

public class Predict {
    public static void main(String[] args) {
        Deque<Integer> st = new ArrayDeque<>();
        st.push(4);
        st.push(9);
        st.push(2);
        System.out.println(st.pop());
        System.out.println(st.peek());
        System.out.println(st.pop());
        System.out.println(st.size());
    }
}`,
      output: ['2', '9', '9', '1'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'LIFO', right: 'Last In, First Out — the newest value always leaves first' },
        { left: 'push', right: 'addFirst on ArrayDeque — lands on top in O(1)' },
        { left: 'pop', right: 'Removes and returns the top — throws NoSuchElementException when empty' },
        { left: 'peek', right: 'Reads the top value without removing it' },
        { left: 'top = -1', right: 'The classic sign of an empty array-backed stack' },
        { left: 'balanced brackets', right: 'Push openers, pop on closers — the interview classic' },
        { left: 'call stack', right: 'Every method call pushes a frame; every return pops one' },
        { left: 'next greater', right: 'For each element, the first value to its right that beats it' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A stack touches only the top: push, pop and peek are all O(1).',
        'LIFO order — the last value pushed is the first one popped.',
        'In Java prefer ArrayDeque over the legacy Stack class: push, pop, peek.',
        'Check isEmpty() before pop or peek — empty containers throw.',
        'Balanced brackets and next-greater-element are the two interview classics.',
        'The JVM call stack pushes a frame per method call — recursion depth lives here.',
      ],
    },
  ],
};
