import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'arrays-and-arraylist',
  title: 'Arrays and ArrayList',
  description:
    'Fill an ArrayList until it bursts and watch it grow and copy — then compare fixed arrays against resizable lists.',
  sections: [
    {
      kind: 'intro',
      title: 'Arrays vs ArrayList',
      lead: 'Two ways to hold a row of values in Java: the raw array you size once, and the ArrayList that grows for you — each with a different bill.',
      points: [
        {
          heading: 'The raw array',
          text: 'int[] a = new int[5]; — fixed length forever, exposed via a.length. Contiguous memory makes a[i] a single jump: O(1).',
        },
        {
          heading: 'The ArrayList',
          text: 'From java.util.ArrayList: wraps an array it secretly doubles when full. size() tells the truth; capacity stays hidden.',
        },
        {
          heading: 'Amortized add',
          text: 'Most adds are one O(1) write. Every so often the list grows and copies everything — spread across all adds, still O(1) average.',
        },
        {
          heading: 'The costly ends',
          text: 'add(0, x) or remove(0) shift every element. Ends are cheap; middles and fronts are not.',
        },
        {
          heading: '2-D arrays',
          text: 'int[][] grid = new int[3][4]; — grid.length is the row count, grid[0].length the columns. Rows can even have different lengths.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Growing in motion',
      caption: 'The ArrayList\u2019s secret backing array: add until it\u2019s full, then watch the grow-and-copy moment.',
      preset: 'array',
      initial: {
        note: 'Behind every ArrayList sits a plain array. This one: size 4, capacity 4 — completely full.',
        cells: [
          { value: '10', sub: '0' },
          { value: '20', sub: '1' },
          { value: '30', sub: '2' },
          { value: '40', sub: '3' },
        ],
      },
      steps: [
        {
          note: 'add(50): no free slot — the list allocates a brand-new array with capacity 8.',
          cells: [
            { value: '10', state: 'compare', sub: '0' },
            { value: '20', state: 'compare', sub: '1' },
            { value: '30', state: 'compare', sub: '2' },
            { value: '40', state: 'compare', sub: '3' },
          ],
        },
        {
          note: 'The old four elements are copied across — that copy is the hidden price of growing.',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '30', state: 'done', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '—', state: 'dim', sub: '4' },
            { value: '—', state: 'dim', sub: '5' },
            { value: '—', state: 'dim', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'Now 50 lands at index 4. size = 5, capacity = 8.',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '30', state: 'done', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '50', state: 'active', sub: '4' },
            { value: '—', state: 'dim', sub: '5' },
            { value: '—', state: 'dim', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'add(60) — room exists, so it is a single O(1) write. No copying.',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '30', state: 'done', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '50', state: 'done', sub: '4' },
            { value: '60', state: 'active', sub: '5' },
            { value: '—', state: 'dim', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'add(70) — same story. size = 7.',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '30', state: 'done', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '50', state: 'done', sub: '4' },
            { value: '60', state: 'done', sub: '5' },
            { value: '70', state: 'active', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'get(2) jumps straight to index 2 → 30. Contiguous memory makes reads O(1).',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '20', state: 'done', sub: '1' },
            { value: '30', state: 'compare', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '50', state: 'done', sub: '4' },
            { value: '60', state: 'done', sub: '5' },
            { value: '70', state: 'done', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
          pointers: [{ index: 2, label: 'get', tone: 'good' }],
        },
        {
          note: 'set(1, 25) overwrites in place — nothing else moves.',
          cells: [
            { value: '10', state: 'done', sub: '0' },
            { value: '25', state: 'active', sub: '1' },
            { value: '30', state: 'done', sub: '2' },
            { value: '40', state: 'done', sub: '3' },
            { value: '50', state: 'done', sub: '4' },
            { value: '60', state: 'done', sub: '5' },
            { value: '70', state: 'done', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
          pointers: [],
        },
        {
          note: 'remove(0): all six survivors shift left one slot — the front is the expensive end.',
          cells: [
            { value: '25', state: 'active', sub: '0' },
            { value: '30', state: 'active', sub: '1' },
            { value: '40', state: 'active', sub: '2' },
            { value: '50', state: 'active', sub: '3' },
            { value: '60', state: 'active', sub: '4' },
            { value: '70', state: 'active', sub: '5' },
            { value: '—', state: 'dim', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'size 6, capacity 8 — one spare slot before the next copy. Spread over all adds, growth stays amortized O(1).',
          cells: [
            { value: '25', state: 'done', sub: '0' },
            { value: '30', state: 'done', sub: '1' },
            { value: '40', state: 'done', sub: '2' },
            { value: '50', state: 'done', sub: '3' },
            { value: '60', state: 'done', sub: '4' },
            { value: '70', state: 'done', sub: '5' },
            { value: '—', state: 'dim', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The grow decision',
      caption: 'Every add asks one question: is there room? The answer decides between a single write and a full copy.',
      nodes: [
        { id: 'start', label: 'list.add(v)', shape: 'round', x: 450, y: 35 },
        { id: 'full', label: 'size == capacity?', shape: 'diamond', x: 450, y: 130 },
        { id: 'grow', label: 'allocate 2x array', shape: 'rect', x: 750, y: 130 },
        { id: 'copy', label: 'copy all elements', shape: 'rect', x: 750, y: 240 },
        { id: 'place', label: 'write v at index size', shape: 'rect', x: 450, y: 240 },
        { id: 'inc', label: 'size++', shape: 'rect', x: 450, y: 340 },
        { id: 'done', label: 'done — amortized O(1)', shape: 'round', x: 450, y: 440 },
      ],
      edges: [
        { from: 'start', to: 'full' },
        { from: 'full', to: 'grow', label: 'yes' },
        { from: 'full', to: 'place', label: 'no' },
        { from: 'grow', to: 'copy' },
        { from: 'copy', to: 'place' },
        { from: 'place', to: 'inc' },
        { from: 'inc', to: 'done' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'An array scan for max and average, then an ArrayList doing indexed surgery.',
      programs: [
        {
          file: 'ArrayStats.java',
          code: `public class ArrayStats {
    public static void main(String[] args) {
        int[] temps = {21, 34, 29, 35, 26};
        int max = temps[0];
        for (int i = 1; i < temps.length; i++) {
            if (temps[i] > max) {
                max = temps[i];
            }
        }
        System.out.println("max: " + max);
        int sum = 0;
        for (int t : temps) {
            sum += t;
        }
        System.out.println("avg: " + (sum / temps.length));
    }
}`,
          steps: [
            { line: 3, explain: 'temps holds 5 readings — a.length is 5, fixed forever.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }] },
            { line: 4, explain: 'max starts at temps[0] = 21 — the first champion.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '21' }] },
            { line: 5, explain: 'i = 1 — scan the rest of the row.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '21' }, { name: 'i', value: '1' }] },
            { line: 6, explain: 'temps[1] = 34 > 21 — new champion needed.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '21' }, { name: 'i', value: '1' }] },
            { line: 7, explain: 'max = 34.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '34' }, { name: 'i', value: '1' }] },
            { line: 5, explain: 'i = 3 now — temps[2] = 29 lost to 34 on the way.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '34' }, { name: 'i', value: '3' }] },
            { line: 7, explain: 'temps[3] = 35 > 34 — max = 35.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '35' }, { name: 'i', value: '3' }] },
            { line: 5, explain: 'i = 5 — 26 lost too, and 5 < 5 is false: scan over.', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '35' }, { name: 'i', value: '5' }] },
            { line: 10, explain: 'One pass, one comparison per element — O(n).', scope: 'main', vars: [{ name: 'temps', value: '[21, 34, 29, 35, 26]' }, { name: 'max', value: '35' }], out: 'max: 35' },
            { line: 11, explain: 'sum = 0 for the fold.', scope: 'main', vars: [{ name: 'max', value: '35' }, { name: 'sum', value: '0' }] },
            { line: 12, explain: 'Enhanced for: t takes each value in turn — no index bookkeeping.', scope: 'main', vars: [{ name: 'max', value: '35' }, { name: 'sum', value: '0' }, { name: 't', value: '21' }] },
            { line: 13, explain: 'sum = 21.', scope: 'main', vars: [{ name: 'sum', value: '21' }, { name: 't', value: '21' }] },
            { line: 13, explain: 'The fold continues: 34 → 55, 29 → 84, 35 → 119, 26 → 145.', scope: 'main', vars: [{ name: 'sum', value: '145' }, { name: 't', value: '26' }] },
            { line: 15, explain: '145 / 5 = 29 — integer division, so the average is exact here by luck.', scope: 'main', vars: [{ name: 'sum', value: '145' }], out: 'avg: 29' },
          ],
        },
        {
          file: 'CartList.java',
          code: `import java.util.ArrayList;

public class CartList {
    public static void main(String[] args) {
        ArrayList<Integer> cart = new ArrayList<>();
        cart.add(250);
        cart.add(120);
        cart.add(90);
        cart.add(2, 60);
        System.out.println(cart);
        int mid = cart.get(cart.size() / 2);
        System.out.println("middle: " + mid);
        cart.remove(Integer.valueOf(120));
        System.out.println(cart);
    }
}`,
          steps: [
            { line: 5, explain: 'cart starts empty — size() is 0, capacity hidden.', scope: 'main', vars: [{ name: 'cart', value: '[]' }] },
            { line: 6, explain: 'add(250) appends at the end.', scope: 'main', vars: [{ name: 'cart', value: '[250]' }] },
            { line: 7, explain: 'add(120) — size 2.', scope: 'main', vars: [{ name: 'cart', value: '[250, 120]' }] },
            { line: 8, explain: 'add(90) — size 3.', scope: 'main', vars: [{ name: 'cart', value: '[250, 120, 90]' }] },
            { line: 9, explain: 'add(2, 60) inserts AT index 2: 90 shifts right to make room.', scope: 'main', vars: [{ name: 'cart', value: '[250, 120, 60, 90]' }] },
            { line: 10, explain: 'ArrayList prints just like an array: brackets and commas.', scope: 'main', vars: [{ name: 'cart', value: '[250, 120, 60, 90]' }], out: '[250, 120, 60, 90]' },
            { line: 11, explain: 'size()/2 = 4/2 = 2 → get(2) reads index 2 directly — O(1).', scope: 'main', vars: [{ name: 'cart', value: '[250, 120, 60, 90]' }, { name: 'mid', value: '60' }] },
            { line: 12, explain: 'The middle element is 60.', scope: 'main', vars: [{ name: 'mid', value: '60' }], out: 'middle: 60' },
            { line: 13, explain: 'Integer.valueOf(120) targets the VALUE 120 — plain remove(120) would mean index 120 and crash.', scope: 'main', vars: [{ name: 'cart', value: '[250, 60, 90]' }] },
            { line: 14, explain: 'Final cart — one removal, two survivors shift left.', scope: 'main', vars: [{ name: 'cart', value: '[250, 60, 90]' }], out: '[250, 60, 90]' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Memory: one block',
      caption: 'An int[] is one contiguous block — slot i sits at base + i × 4 bytes. That is why get is a single jump.',
      preset: 'array',
      labels: ['?', '?', '?', '?'],
      script: [
        { action: 'write', index: 0, value: '35', note: 'ages[0] = 35 — the JVM computes base + 0 × 4 bytes.' },
        { action: 'write', index: 1, value: '12', note: 'ages[1] = 12 — the very next slot, base + 4 bytes.' },
        { action: 'write', index: 2, value: '58', note: 'ages[2] = 58 — contiguity is why reads are O(1).' },
        { action: 'highlight', index: 2, note: 'Reading ages[2] is one jump — no walking, no searching.' },
        { action: 'write', index: 2, value: '60', note: 'ages[2] = 60 — overwrite in place, same address, new value.' },
        { action: 'write', index: 3, value: '44', note: 'ages[3] = 44 — the block fills front to back.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'remove(int) vs remove(Integer) — the most-tripped Java trap on one screen.',
      file: 'Predict.java',
      hint: 'remove(1) removes INDEX 1. remove(Integer.valueOf(30)) removes the VALUE 30. And get(0) reads whatever survived.',
      code: `import java.util.ArrayList;

public class Predict {
    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        list.add(10);
        list.add(20);
        list.add(30);
        list.remove(1);
        System.out.println(list);
        list.remove(Integer.valueOf(30));
        System.out.println(list);
        System.out.println(list.get(0) + 5);
    }
}`,
      output: ['[10, 30]', '[10]', '15'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'arr.length', right: 'Every array carries its length as a final field — no parentheses' },
        { left: 'new ArrayList<>()', right: 'The resizable list — starts empty, grows on demand' },
        { left: 'get(i)', right: 'One jump to index i — O(1) for arrays and ArrayList alike' },
        { left: 'add(x)', right: 'Appends at the end — amortized O(1)' },
        { left: 'add(0, x)', right: 'Insert at the front — every element shifts: the costly one' },
        { left: 'remove(Integer.valueOf(x))', right: 'Removes by VALUE — plain remove(1) removes index 1' },
        { left: 'grid.length', right: 'On an int[][] this is the number of rows' },
        { left: 'for (int t : arr)', right: 'The enhanced for — visits every element, no index needed' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Arrays are fixed-length and lightning-fast; ArrayList trades a little overhead for growth.',
        'a.length is a field (no parentheses); list.size() is a method — mixing them up is a compile error, thankfully.',
        'Growth = allocate 2× + copy everything, but amortized add stays O(1).',
        'Ends are cheap, middles shift: add(0, x) and remove(0) cost O(n).',
        'remove(1) is by index; remove(Integer.valueOf(1)) is by value — memorize both forms.',
        'Enhanced for walks any array or collection cleanly; use indexed for when you need the index.',
      ],
    },
  ],
};
