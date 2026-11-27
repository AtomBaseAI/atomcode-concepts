import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'binary-search-trees-and-heaps',
  title: 'Binary Search Trees and Heaps',
  description:
    'Watch 47 and 12 walk the compare path into a BST, then see 9 sift to the root of a min-heap — PriorityQueue included.',
  sections: [
    {
      kind: 'intro',
      title: 'Why ordered trees',
      lead: 'Two structures promise order without sorting: the BST keeps values navigable, the heap keeps the minimum on tap. Both are just binary trees with a rule.',
      points: [
        {
          heading: 'The BST rule',
          text: 'Every node obeys left < node < right. One invariant, and inorder traversal prints the whole tree sorted.',
        },
        {
          heading: 'Insert = a search that lands',
          text: 'Walk down comparing; the first null slot is the new home. Cost is O(h) — the height, not n.',
        },
        {
          heading: 'Balance is money',
          text: 'Balanced height ≈ log₂ n: a million keys need about 20 levels. A skewed BST collapses into a linked list.',
        },
        {
          heading: 'Heaps live in arrays',
          text: 'Children of index i sit at 2i + 1 and 2i + 2; the parent is (i − 1) / 2. No pointers needed at all.',
        },
        {
          heading: 'Java ships both',
          text: 'TreeMap is a balanced BST under the hood; PriorityQueue is a min-heap — poll() always returns the smallest.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'BST insert live',
      caption: 'Two inserts, one rule: compare on the way down, attach at the first null slot.',
      preset: 'tree',
      initial: {
        note: 'This BST already holds 7 keys. Watch 47 find its home — the walk starts at the root, 60.',
        nodes: [
          { id: 'a', label: '60', x: 50, y: 12 },
          { id: 'b', label: '34', x: 28, y: 42 },
          { id: 'c', label: '78', x: 72, y: 42 },
          { id: 'd', label: '22', x: 14, y: 68 },
          { id: 'e', label: '45', x: 42, y: 68 },
          { id: 'f', label: '71', x: 58, y: 68 },
          { id: 'g', label: '90', x: 86, y: 68 },
        ],
        edges: [
          { from: 'a', to: 'b' },
          { from: 'a', to: 'c' },
          { from: 'b', to: 'd' },
          { from: 'b', to: 'e' },
          { from: 'c', to: 'f' },
          { from: 'c', to: 'g' },
        ],
      },
      steps: [
        { note: '47 vs 60: 47 < 60 — smaller values live left, so descend left.', nodes: [{ id: 'a', label: '60', x: 50, y: 12, state: 'compare' }, { id: 'b', label: '34', x: 28, y: 42 }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68 }, { id: 'e', label: '45', x: 42, y: 68 }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }] },
        { note: '47 vs 34: 47 > 34 — bigger values live right of 34, so branch right.', nodes: [{ id: 'a', label: '60', x: 50, y: 12 }, { id: 'b', label: '34', x: 28, y: 42, state: 'compare' }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68 }, { id: 'e', label: '45', x: 42, y: 68 }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }] },
        { note: '47 vs 45: 47 > 45 — right one more time.', nodes: [{ id: 'a', label: '60', x: 50, y: 12 }, { id: 'b', label: '34', x: 28, y: 42 }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68 }, { id: 'e', label: '45', x: 42, y: 68, state: 'compare' }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }] },
        { note: '45 has no right child — a null slot. That is exactly where 47 belongs.' },
        { note: '47 attaches as 45\u2019s right child — three comparisons, one per level. That is O(h).', nodes: [{ id: 'a', label: '60', x: 50, y: 12, state: 'done' }, { id: 'b', label: '34', x: 28, y: 42, state: 'done' }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68 }, { id: 'e', label: '45', x: 42, y: 68, state: 'done' }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }, { id: 'h', label: '47', x: 52, y: 86, state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g' }, { from: 'e', to: 'h', state: 'done' }] },
        { note: 'Now insert 12: 12 < 60 — left from the root again.', nodes: [{ id: 'a', label: '60', x: 50, y: 12, state: 'compare' }, { id: 'b', label: '34', x: 28, y: 42 }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68 }, { id: 'e', label: '45', x: 42, y: 68 }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }, { id: 'h', label: '47', x: 52, y: 86 }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g' }, { from: 'e', to: 'h' }] },
        { note: '12 vs 34: 12 < 34 — keep going left.', nodes: [{ id: 'a', label: '60', x: 50, y: 12 }, { id: 'b', label: '34', x: 28, y: 42, state: 'compare' }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68 }, { id: 'e', label: '45', x: 42, y: 68 }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }, { id: 'h', label: '47', x: 52, y: 86 }] },
        { note: '12 vs 22: 12 < 22 — left once more.', nodes: [{ id: 'a', label: '60', x: 50, y: 12 }, { id: 'b', label: '34', x: 28, y: 42 }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68, state: 'compare' }, { id: 'e', label: '45', x: 42, y: 68 }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }, { id: 'h', label: '47', x: 52, y: 86 }] },
        { note: '12 lands left of 22 — the leftmost slot of the tree. Every insert is just a search that never found its match.', nodes: [{ id: 'a', label: '60', x: 50, y: 12, state: 'done' }, { id: 'b', label: '34', x: 28, y: 42, state: 'done' }, { id: 'c', label: '78', x: 72, y: 42 }, { id: 'd', label: '22', x: 14, y: 68, state: 'done' }, { id: 'e', label: '45', x: 42, y: 68 }, { id: 'f', label: '71', x: 58, y: 68 }, { id: 'g', label: '90', x: 86, y: 68 }, { id: 'h', label: '47', x: 52, y: 86 }, { id: 'i', label: '12', x: 8, y: 86, state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g' }, { from: 'e', to: 'h' }, { from: 'd', to: 'i', state: 'done' }] },
        { note: 'Two inserts, both O(h). Inorder now reads 12 22 34 45 47 60 71 78 90 — sorted, as the BST rule guarantees.', nodes: [{ id: 'a', label: '60', x: 50, y: 12, state: 'done' }, { id: 'b', label: '34', x: 28, y: 42, state: 'done' }, { id: 'c', label: '78', x: 72, y: 42, state: 'done' }, { id: 'd', label: '22', x: 14, y: 68, state: 'done' }, { id: 'e', label: '45', x: 42, y: 68, state: 'done' }, { id: 'f', label: '71', x: 58, y: 68, state: 'done' }, { id: 'g', label: '90', x: 86, y: 68, state: 'done' }, { id: 'h', label: '47', x: 52, y: 86, state: 'done' }, { id: 'i', label: '12', x: 8, y: 86, state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f', state: 'done' }, { from: 'c', to: 'g', state: 'done' }, { from: 'e', to: 'h', state: 'done' }, { from: 'd', to: 'i', state: 'done' }], output: ['inorder: 12 22 34 45 47 60 71 78 90'] },
      ],
    },
    {
      kind: 'flow',
      title: 'Insert flow',
      caption: 'The whole BST insert is one loop: compare, branch, repeat — until the tree runs out of nodes.',
      nodes: [
        { id: 'start', label: 'insert(v): curr = root', shape: 'round', x: 450, y: 40 },
        { id: 'empty', label: 'curr == null?', shape: 'diamond', x: 450, y: 150 },
        { id: 'attach', label: 'hang Node(v) as child', shape: 'rect', x: 790, y: 150 },
        { id: 'cmp', label: 'v < curr.val?', shape: 'diamond', x: 450, y: 275 },
        { id: 'goleft', label: 'curr = curr.left', shape: 'rect', x: 160, y: 275 },
        { id: 'goright', label: 'curr = curr.right', shape: 'rect', x: 690, y: 275 },
        { id: 'done', label: 'inserted — O(h) steps', shape: 'round', x: 790, y: 400 },
      ],
      edges: [
        { from: 'start', to: 'empty' },
        { from: 'empty', to: 'attach', label: 'yes' },
        { from: 'attach', to: 'done' },
        { from: 'empty', to: 'cmp', label: 'no' },
        { from: 'cmp', to: 'goleft', label: 'yes' },
        { from: 'cmp', to: 'goright', label: 'no' },
        { from: 'goleft', to: 'empty' },
        { from: 'goright', to: 'empty' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Recursive BST insert with the full compare path — then a min-heap sift-up on a plain array.',
      programs: [
        {
          file: 'BstInsert.java',
          code: `public class BstInsert {
    static class Node {
        int val; Node left, right;
        Node(int v) { val = v; }
    }

    static Node insert(Node n, int v) {
        if (n == null) return new Node(v);
        if (v < n.val) n.left = insert(n.left, v);
        else n.right = insert(n.right, v);
        return n;
    }

    public static void main(String[] args) {
        Node root = null;
        int[] keys = {60, 34, 78, 22, 45, 47};
        for (int k : keys) root = insert(root, k);
        System.out.println("47 hangs under " + root.left.right.right.val);
    }
}`,
          steps: [
            { line: 15, explain: 'root = null — the tree starts empty.', scope: 'main', vars: [{ name: 'root', value: 'null' }] },
            { line: 16, explain: 'keys = {60, 34, 78, 22, 45, 47} — six values to insert in order.', scope: 'main', vars: [{ name: 'root', value: 'null' }, { name: 'keys', value: '{60, 34, 78, 22, 45, 47}' }] },
            { line: 17, explain: 'k = 60: insert(null, 60) hits the base case and 60 becomes the root.', scope: 'main', vars: [{ name: 'root', value: 'Node(60)' }, { name: 'k', value: '60' }] },
            { line: 17, explain: 'k = 34: 34 < 60 → hang it left of 60.', scope: 'main', vars: [{ name: 'root', value: 'Node(60, L=34)' }, { name: 'k', value: '34' }] },
            { line: 17, explain: 'k = 78: 78 ≥ 60 → right child.', scope: 'main', vars: [{ name: 'root', value: 'Node(60, L=34, R=78)' }, { name: 'k', value: '78' }] },
            { line: 17, explain: 'k = 22: 22 < 60, then 22 < 34 → lands left of 34.', scope: 'main', vars: [{ name: 'root', value: 'Node(60, L=34(L=22), R=78)' }, { name: 'k', value: '22' }] },
            { line: 17, explain: 'k = 45: 45 < 60, then 45 > 34 → right of 34.', scope: 'main', vars: [{ name: 'root', value: 'Node(60, L=34(L=22, R=45), R=78)' }, { name: 'k', value: '45' }] },
            { line: 17, explain: 'k = 47 — the interesting one. Call insert(60, 47): 47 < 60 → recurse left.', scope: 'insert(60)', vars: [{ name: 'n', value: 'Node(60)' }, { name: 'v', value: '47' }] },
            { line: 9, explain: 'In insert(34, 47): 47 < 34 is false → the else branch runs.', scope: 'insert(34)', vars: [{ name: 'n', value: 'Node(34)' }, { name: 'v', value: '47' }] },
            { line: 10, explain: '34\u2019s right side calls insert(45, 47) — one level deeper.', scope: 'insert(45)', vars: [{ name: 'n', value: 'Node(45)' }, { name: 'v', value: '47' }] },
            { line: 9, explain: 'In insert(45, 47): 47 < 45 is false again → right.', scope: 'insert(45)', vars: [{ name: 'n', value: 'Node(45)' }, { name: 'v', value: '47' }] },
            { line: 10, explain: '45\u2019s right is null → insert(null, 47).', scope: 'insert(null)', vars: [{ name: 'n', value: 'null' }, { name: 'v', value: '47' }] },
            { line: 8, explain: 'Base case: return new Node(47) — the compare path ends at a null slot, exactly like the animation.', scope: 'insert(null)', vars: [{ name: 'n', value: 'null' }, { name: 'v', value: '47' }] },
            { line: 10, explain: '45.right = Node(47) — the link snaps in as the frames unwind.', scope: 'insert(45)', vars: [{ name: 'n', value: 'Node(45, R=47)' }, { name: 'v', value: '47' }] },
            { line: 17, explain: 'Loop done — all six keys inserted.', scope: 'main', vars: [{ name: 'root', value: 'Node(60, L=34(L=22, R=45(R=47)), R=78)' }, { name: 'k', value: '47' }] },
            { line: 18, explain: 'root.left.right.right.val is 47 — printed proof it landed under 45.', scope: 'main', vars: [{ name: 'root', value: 'Node(60, L=34(L=22, R=45(R=47)), R=78)' }], out: '47 hangs under 45' },
          ],
        },
        {
          file: 'HeapSiftUp.java',
          code: `import java.util.Arrays;

public class HeapSiftUp {
    static void siftUp(int[] h, int i) {
        while (i > 0) {
            int parent = (i - 1) / 2;
            if (h[i] >= h[parent]) break;
            int tmp = h[i]; h[i] = h[parent]; h[parent] = tmp;
            i = parent;
        }
    }

    public static void main(String[] args) {
        int[] heap = {11, 24, 18, 31, 27, 40, 9};
        siftUp(heap, 6);
        System.out.println(Arrays.toString(heap));
    }
}`,
          steps: [
            { line: 14, explain: 'heap = {11, 24, 18, 31, 27, 40, 9} — a valid min-heap, except 9 was just appended at index 6.', scope: 'main', vars: [{ name: 'heap', value: '[11, 24, 18, 31, 27, 40, 9]' }] },
            { line: 15, explain: 'Call siftUp(heap, 6) — fix the heap from the new element upward.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 18, 31, 27, 40, 9]' }, { name: 'i', value: '6' }] },
            { line: 5, explain: 'i = 6 > 0 — index 6 still has a parent above it, keep climbing.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 18, 31, 27, 40, 9]' }, { name: 'i', value: '6' }] },
            { line: 6, explain: 'parent = (6 - 1) / 2 = 2 — integer division, always.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 18, 31, 27, 40, 9]' }, { name: 'i', value: '6' }, { name: 'parent', value: '2' }] },
            { line: 7, explain: 'h[6] = 9, h[2] = 18: 9 >= 18 is false — the min-heap order is broken, swap.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 18, 31, 27, 40, 9]' }, { name: 'i', value: '6' }, { name: 'parent', value: '2' }] },
            { line: 8, explain: 'Swap slots 6 and 2 — 9 rises, 18 drops. The array now reads [11, 24, 9, 31, 27, 40, 18].', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 9, 31, 27, 40, 18]' }, { name: 'i', value: '6' }, { name: 'parent', value: '2' }] },
            { line: 9, explain: 'i = parent = 2 — follow the climbed node.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 9, 31, 27, 40, 18]' }, { name: 'i', value: '2' }] },
            { line: 5, explain: 'i = 2 > 0 — one more parent to check.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 9, 31, 27, 40, 18]' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'parent = (2 - 1) / 2 = 0 — the root itself.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 9, 31, 27, 40, 18]' }, { name: 'i', value: '2' }, { name: 'parent', value: '0' }] },
            { line: 7, explain: 'h[2] = 9 vs h[0] = 11: 9 >= 11 false — 9 beats the root too.', scope: 'siftUp', vars: [{ name: 'h', value: '[11, 24, 9, 31, 27, 40, 18]' }, { name: 'i', value: '2' }, { name: 'parent', value: '0' }] },
            { line: 8, explain: 'Swap slots 2 and 0 — 9 takes the crown: [9, 24, 11, 31, 27, 40, 18].', scope: 'siftUp', vars: [{ name: 'h', value: '[9, 24, 11, 31, 27, 40, 18]' }, { name: 'i', value: '2' }, { name: 'parent', value: '0' }] },
            { line: 9, explain: 'i = 0 — the new element sits at the root.', scope: 'siftUp', vars: [{ name: 'h', value: '[9, 24, 11, 31, 27, 40, 18]' }, { name: 'i', value: '0' }] },
            { line: 5, explain: 'i > 0 is false — loop exits, sift-up done after exactly two swaps.', scope: 'siftUp', vars: [{ name: 'h', value: '[9, 24, 11, 31, 27, 40, 18]' }, { name: 'i', value: '0' }] },
            { line: 16, explain: 'Print the healed heap — Arrays.toString shows every slot.', scope: 'main', vars: [{ name: 'heap', value: '[9, 24, 11, 31, 27, 40, 18]' }], out: '[9, 24, 11, 31, 27, 40, 18]' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Heap sift-up live',
      caption: 'The same tree as an array: append 9 at index 6, then bubble it up while it beats its parent.',
      preset: 'tree',
      initial: {
        note: 'A valid min-heap — every parent ≤ its children. About to append 9.',
        nodes: [
          { id: 'a', label: '11', x: 50, y: 12, sub: 'i=0' },
          { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1' },
          { id: 'c', label: '18', x: 72, y: 42, sub: 'i=2' },
          { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3' },
          { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4' },
          { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5' },
        ],
        edges: [
          { from: 'a', to: 'b' },
          { from: 'a', to: 'c' },
          { from: 'b', to: 'd' },
          { from: 'b', to: 'e' },
          { from: 'c', to: 'f' },
        ],
      },
      steps: [
        { note: 'Append 9 at index 6 — the next open slot keeps the tree complete.', nodes: [{ id: 'a', label: '11', x: 50, y: 12, sub: 'i=0' }, { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1' }, { id: 'c', label: '18', x: 72, y: 42, sub: 'i=2' }, { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3' }, { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4' }, { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5' }, { id: 'g', label: '9', x: 86, y: 72, sub: 'i=6', state: 'active' }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g' }] },
        { note: 'Array view: 9 sits at index 6, so its parent is (6 − 1) / 2 = 2 — the node holding 18.' },
        { note: 'Compare 9 with parent 18: 9 < 18 — the min-heap order is broken. Swap them.', nodes: [{ id: 'a', label: '11', x: 50, y: 12, sub: 'i=0' }, { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1' }, { id: 'c', label: '18', x: 72, y: 42, sub: 'i=2', state: 'compare' }, { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3' }, { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4' }, { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5' }, { id: 'g', label: '9', x: 86, y: 72, sub: 'i=6', state: 'compare' }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g', state: 'active' }] },
        { note: 'Swapped — 9 rises to index 2, 18 drops to the leaf. Siblings 31, 27 and 40 never move.', nodes: [{ id: 'a', label: '11', x: 50, y: 12, sub: 'i=0' }, { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1' }, { id: 'c', label: '9', x: 72, y: 42, sub: 'i=2', state: 'active' }, { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3' }, { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4' }, { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5' }, { id: 'g', label: '18', x: 86, y: 72, sub: 'i=6' }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g', state: 'done' }] },
        { note: 'Climb again: parent of index 2 is (2 − 1) / 2 = 0 → the root, 11. Is 9 ≥ 11? No — swap once more.', nodes: [{ id: 'a', label: '11', x: 50, y: 12, sub: 'i=0', state: 'compare' }, { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1' }, { id: 'c', label: '9', x: 72, y: 42, sub: 'i=2', state: 'compare' }, { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3' }, { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4' }, { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5' }, { id: 'g', label: '18', x: 86, y: 72, sub: 'i=6' }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c', state: 'active' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g', state: 'done' }] },
        { note: 'Swapped — 9 is the root now. Index 0 has no parent, so sift-up stops after exactly two swaps.', nodes: [{ id: 'a', label: '9', x: 50, y: 12, sub: 'i=0', state: 'done' }, { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1' }, { id: 'c', label: '11', x: 72, y: 42, sub: 'i=2', state: 'done' }, { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3' }, { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4' }, { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5' }, { id: 'g', label: '18', x: 86, y: 72, sub: 'i=6' }], edges: [{ from: 'a', to: 'b' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g', state: 'done' }] },
        { note: 'Heap order restored: 9 ≤ 24 and 9 ≤ 11. The array reads [9, 24, 11, 31, 27, 40, 18].', nodes: [{ id: 'a', label: '9', x: 50, y: 12, sub: 'i=0', state: 'done' }, { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1', state: 'done' }, { id: 'c', label: '11', x: 72, y: 42, sub: 'i=2', state: 'done' }, { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3', state: 'done' }, { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4', state: 'done' }, { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5', state: 'done' }, { id: 'g', label: '18', x: 86, y: 72, sub: 'i=6', state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f', state: 'done' }, { from: 'c', to: 'g', state: 'done' }], output: ['heap array: [9, 24, 11, 31, 27, 40, 18]'] },
        { note: 'This is exactly what PriorityQueue.add does — poll() would now hand back 9 in O(log n).', nodes: [{ id: 'a', label: '9', x: 50, y: 12, sub: 'i=0', state: 'done' }, { id: 'b', label: '24', x: 28, y: 42, sub: 'i=1', state: 'done' }, { id: 'c', label: '11', x: 72, y: 42, sub: 'i=2', state: 'done' }, { id: 'd', label: '31', x: 14, y: 72, sub: 'i=3', state: 'done' }, { id: 'e', label: '27', x: 42, y: 72, sub: 'i=4', state: 'done' }, { id: 'f', label: '40', x: 58, y: 72, sub: 'i=5', state: 'done' }, { id: 'g', label: '18', x: 86, y: 72, sub: 'i=6', state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f', state: 'done' }, { from: 'c', to: 'g', state: 'done' }], output: ['heap array: [9, 24, 11, 31, 27, 40, 18]', 'poll() → 9'] },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'PriorityQueue defaults to a min-heap — and the parent formula never lies.',
      file: 'Predict.java',
      hint: 'PriorityQueue<Integer> orders smallest-first by default. In the array, 18 sits at index 6 and 31 at index 3 — apply (i − 1) / 2.',
      code: `import java.util.PriorityQueue;

public class Predict {
    public static void main(String[] args) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.add(24);
        pq.add(11);
        pq.add(40);
        System.out.println(pq.peek());
        System.out.println(pq.poll());
        System.out.println(pq.peek());
        int[] heap = {9, 24, 11, 31, 27, 40, 18};
        System.out.println("parent of 18: " + heap[(6 - 1) / 2]);
        System.out.println("parent of 31: " + heap[(3 - 1) / 2]);
    }
}`,
      output: ['11', '11', '24', 'parent of 18: 11', 'parent of 31: 24'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'left < node < right', right: 'The one BST rule that orders every node in the tree' },
        { left: 'inorder', right: 'left → node → right — prints a BST already sorted' },
        { left: 'O(h)', right: 'Cost of insert and search — h is the tree height' },
        { left: '(i - 1) / 2', right: 'Parent of heap index i — for i = 6 that is index 2' },
        { left: '2i + 1, 2i + 2', right: 'Children of heap index i — the heap hides inside an array' },
        { left: 'complete tree', right: 'The heap shape rule: fill left to right, no gaps' },
        { left: 'PriorityQueue', right: 'Java\u2019s built-in min-heap — poll() hands back the smallest' },
        { left: 'sift up', right: 'Append at the end, then swap upward while smaller than the parent' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A BST keeps left < node < right, so inorder prints sorted data for free.',
        'Insert and search walk one root-to-leaf path — O(h); balanced h ≈ log₂ n.',
        'A skewed BST degrades into a linked list: O(n). Balance is everything.',
        'A heap is a complete tree: append at the end, then sift up (or down).',
        'Parent of i is (i − 1) / 2; children are 2i + 1 and 2i + 2 — a heap is an array in disguise.',
        'PriorityQueue<Integer> is a min-heap by default — poll() returns the smallest.',
      ],
    },
  ],
};
