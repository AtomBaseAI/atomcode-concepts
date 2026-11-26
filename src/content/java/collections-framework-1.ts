import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'collections-framework-1',
  title: 'Collections Framework 1',
  description:
    'Meet ArrayList: a resizable array that grows as you add, with add, get, remove and size at your fingertips.',
  sections: [
    {
      kind: 'intro',
      title: 'An array that grows',
      lead: 'Plain arrays have a fixed length. ArrayList wraps one for you and quietly reshuffles memory so the list never runs out of room.',
      points: [
        {
          heading: 'import java.util',
          text: 'ArrayList lives in java.util — one import and plain arrays start looking clumsy.',
        },
        {
          heading: 'add to the end',
          text: 'add(x) appends and grows the list; there is no size to declare in advance.',
        },
        {
          heading: 'get by index',
          text: 'get(i) reads directly from the backing array — instant random access like arr[i].',
        },
        {
          heading: 'remove shifts',
          text: 'remove(i) deletes a slot and slides everything after it one cell to the left.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'A shopping list of strings',
      caption: 'Add, print, read one slot, remove the head — every call and the list state that follows it.',
      programs: [
        {
          file: 'ListDemo.java',
          code: `import java.util.ArrayList;

public class ListDemo {
    public static void main(String[] args) {
        ArrayList<String> fruits = new ArrayList<>();
        fruits.add("apple");
        fruits.add("banana");
        fruits.add("cherry");
        System.out.println(fruits);
        System.out.println(fruits.get(1));
        fruits.remove(0);
        System.out.println(fruits);
    }
}`,
          steps: [
            { line: 4, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 5, explain: 'new ArrayList<>() makes an empty list — the <String> type argument promises only Strings may enter.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'fruits', value: '[]' }] },
            { line: 6, explain: 'add("apple") appends at the end — it lands at index 0.', scope: 'main', vars: [{ name: 'fruits', value: '[apple]' }] },
            { line: 7, explain: 'add("banana") appends at index 1 — the list grows by one.', scope: 'main', vars: [{ name: 'fruits', value: '[apple, banana]' }] },
            { line: 8, explain: 'add("cherry") lands at index 2 — no fixed size was ever declared.', scope: 'main', vars: [{ name: 'fruits', value: '[apple, banana, cherry]' }] },
            { line: 9, explain: 'Printing the list shows every element in order, inside square brackets.', scope: 'main', out: '[apple, banana, cherry]', vars: [{ name: 'fruits', value: '[apple, banana, cherry]' }] },
            { line: 10, explain: 'get(1) reads index 1 straight from the backing array — random access.', scope: 'main', out: 'banana', vars: [{ name: 'fruits', value: '[apple, banana, cherry]' }] },
            { line: 11, explain: 'remove(0) deletes "apple" and shifts every element after it one cell left.', scope: 'main', vars: [{ name: 'fruits', value: '[banana, cherry]' }] },
            { line: 12, explain: 'Printing again — the list shrank and reordered itself.', scope: 'main', out: '[banana, cherry]', vars: [{ name: 'fruits', value: '[banana, cherry]' }] },
            { line: 13, explain: 'main ends.', scope: 'main' },
            { line: 14, explain: 'The JVM exits — the list is garbage-collected with the rest.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Inside remove(0)',
      caption: 'The backing array keeps its four cells; ArrayList just tracks a smaller size and slides the rest left.',
      preset: 'array',
      labels: ['apple', 'banana', 'cherry', 'date'],
      script: [
        { action: 'highlight', index: 0, note: 'remove(0) targets cell 0 — "apple" is about to leave the list.' },
        { action: 'write', index: 0, value: 'banana', note: 'Everything shifts one cell left: cell 0 now holds "banana".' },
        { action: 'write', index: 1, value: 'cherry', note: 'Cell 1 takes over "cherry".' },
        { action: 'write', index: 2, value: 'date', note: 'Cell 2 takes over "date".' },
        { action: 'write', index: 3, value: '·', note: 'Cell 3 is unused now — size() dropped from 4 to 3.' },
        { action: 'highlight', index: 3, note: 'The backing array keeps all 4 cells — ArrayList tracks size separately from capacity.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Insert, then remove',
      caption: 'add with an index slots IN, pushing the rest right.',
      file: 'NumDemo.java',
      code: `import java.util.ArrayList;

public class NumDemo {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(5);
        nums.add(7);
        nums.add(1, 6);
        nums.remove(0);
        System.out.println(nums);
        System.out.println(nums.size());
    }
}`,
      output: ['[6, 7]', '2'],
      hint: 'add(1, 6) inserts AT index 1, shifting 7 right; remove(0) then deletes the first element.',
    },
    {
      kind: 'match',
      title: 'ArrayList toolkit',
      caption: 'Match each call to what it does.',
      pairs: [
        { left: 'add(x)', right: 'Append x at the end of the list' },
        { left: 'get(i)', right: 'Return the element stored at index i' },
        { left: 'remove(i)', right: 'Delete the element at index i and shift left' },
        { left: 'set(i, x)', right: 'Replace the element at index i with x' },
        { left: 'size()', right: 'How many elements the list holds right now' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'ArrayList is an array in a trench coat — fixed capacity underneath, resizable behavior on top.',
        'add() appends in O(1); inserting in the middle shifts elements right.',
        'get(i) is instant because the backing array is contiguous.',
        'remove(i) shifts everything after i left by one cell.',
        'Always write the type argument: ArrayList<String>, not raw ArrayList.',
      ],
    },
  ],
};
