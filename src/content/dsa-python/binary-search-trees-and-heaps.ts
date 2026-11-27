import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'binary-search-trees-and-heaps',
  title: 'Binary Search Trees and Heaps',
  description:
    'Follow 40 down a BST comparing at every level, then watch heapq heapify a jumbled list and pop the minimum for free.',
  sections: [
    {
      kind: 'intro',
      title: 'Two ordered cousins',
      lead: 'Both structures put their keys in order — but a BST spreads them out for searching, while a heap crowds the minimum at the very top.',
      points: [
        {
          heading: 'The BST rule',
          text: 'At every node: everything in the left subtree is smaller, everything right is bigger. One rule, applied recursively.',
        },
        {
          heading: 'Search = descend',
          text: 'Compare and go left or right. A balanced 1,000-key BST finds any key in about 10 comparisons — one per level.',
        },
        {
          heading: 'Insert = same walk',
          text: 'Follow the compares until you hit an empty slot, then link the new node in. Nothing else ever moves.',
        },
        {
          heading: 'Heap = tree in a list',
          text: 'A complete binary tree stored flat in an array: children of slot i live at 2i+1 and 2i+2, the parent at (i-1)//2.',
        },
        {
          heading: 'The heap deal',
          text: 'heap[0] is always the minimum. heapify costs O(n); push and pop cost O(log n) — priority-queue fuel.',
        },
        {
          heading: 'heapq built in',
          text: 'Python ships heapq: heapify, heappush and heappop work on a plain list. One import, zero classes.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'BST insert path',
      caption: 'Four keys join the tree, one compare at a time — every insert is a walk from the root to an empty slot.',
      preset: 'tree',
      initial: {
        note: 'First key 50 arrives — it becomes the root. Every insert that follows starts comparing right here.',
        nodes: [
          { id: 'n50', label: '50', x: 50, y: 12, state: 'active' },
        ],
      },
      steps: [
        {
          note: 'Insert 30: 30 < 50 → the left subtree owns it.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' },
          ],
        },
        {
          note: '50 has no left child — 30 lands there and BST order already holds.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'done' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'active' },
          ],
          edges: [{ from: 'n50', to: 'n30', state: 'done' }],
          output: ['30 → left of 50'],
        },
        {
          note: 'Insert 70: 70 > 50 → the right subtree this time.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'done' },
          ],
          edges: [{ from: 'n50', to: 'n30', state: 'done' }],
          output: ['30 → left of 50'],
        },
        {
          note: '50.right is empty — 70 lands as the right child.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'done' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'done' },
            { id: 'n70', label: '70', x: 72, y: 45, state: 'active' },
          ],
          edges: [
            { from: 'n50', to: 'n30', state: 'done' },
            { from: 'n50', to: 'n70', state: 'done' },
          ],
          output: ['30 → left of 50', '70 → right of 50'],
        },
        {
          note: 'Insert 20: 20 < 50 → left; 20 < 30 → left again. Two compares on the way down.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'compare' },
            { id: 'n70', label: '70', x: 72, y: 45, state: 'done' },
          ],
          edges: [
            { from: 'n50', to: 'n30', state: 'active' },
            { from: 'n50', to: 'n70', state: 'done' },
          ],
          output: ['30 → left of 50', '70 → right of 50'],
        },
        {
          note: '30.left is empty — 20 lands as 30\u2019s left child.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'done' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'done' },
            { id: 'n70', label: '70', x: 72, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 14, y: 80, state: 'active' },
          ],
          edges: [
            { from: 'n50', to: 'n30', state: 'done' },
            { from: 'n50', to: 'n70', state: 'done' },
            { from: 'n30', to: 'n20', state: 'done' },
          ],
          output: ['30 → left of 50', '70 → right of 50', '20 → left of 30'],
        },
        {
          note: 'Insert 40: 40 < 50 → left to 30; then 40 > 30 → go RIGHT. The path bends.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'compare' },
            { id: 'n70', label: '70', x: 72, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 14, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'n50', to: 'n30', state: 'active' },
            { from: 'n50', to: 'n70', state: 'done' },
            { from: 'n30', to: 'n20', state: 'done' },
          ],
          output: ['30 → left of 50', '70 → right of 50', '20 → left of 30'],
        },
        {
          note: '30.right is empty — 40 lands as 30\u2019s right child.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'done' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'done' },
            { id: 'n70', label: '70', x: 72, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 14, y: 80, state: 'done' },
            { id: 'n40', label: '40', x: 42, y: 80, state: 'active' },
          ],
          edges: [
            { from: 'n50', to: 'n30', state: 'done' },
            { from: 'n50', to: 'n70', state: 'done' },
            { from: 'n30', to: 'n20', state: 'done' },
            { from: 'n30', to: 'n40', state: 'done' },
          ],
          output: ['30 → left of 50', '70 → right of 50', '20 → left of 30', '40 → right of 30'],
        },
        {
          note: 'Four inserts, each a root-to-leaf compare walk — and searching is the same loop: finding 40 takes 3 compares (50, 30, hit). Cost = depth, not size.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'done' },
            { id: 'n30', label: '30', x: 28, y: 45, state: 'done' },
            { id: 'n70', label: '70', x: 72, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 14, y: 80, state: 'done' },
            { id: 'n40', label: '40', x: 42, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'n50', to: 'n30', state: 'done' },
            { from: 'n50', to: 'n70', state: 'done' },
            { from: 'n30', to: 'n20', state: 'done' },
            { from: 'n30', to: 'n40', state: 'done' },
          ],
          output: ['30 → left of 50', '70 → right of 50', '20 → left of 30', '40 → right of 30'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Insert journey',
      caption: 'Inserting 40 into the tree from the viz — one comparison per level, left or right, then link it in.',
      stages: [
        {
          id: 'arrive',
          label: 'Arrive at root',
          sub: 'compare 40 vs 50',
          detail: 'Every insert starts at the root. 40 < 50, so the left subtree owns 40 — the right side is already ruled out.',
        },
        {
          id: 'left',
          label: 'Descend left',
          sub: 'now at 30',
          detail: 'The same rule repeats one level down. One comparison per level — that is the whole cost model.',
        },
        {
          id: 'flip',
          label: '40 > 30 → right',
          sub: 'rule flips',
          detail: 'At 30 the comparison flips: 40 is larger, so 40 belongs in 30\u2019s RIGHT subtree.',
        },
        {
          id: 'slot',
          label: 'Empty slot',
          sub: '30.right is None',
          detail: 'The walk stops at a None child. That empty slot is exactly where 40 belongs.',
        },
        {
          id: 'attach',
          label: 'Attach Node(40)',
          sub: 'one new node',
          detail: 'A node is created and linked in. Nothing else moves — inserts never reshape the tree.',
        },
        {
          id: 'done',
          label: 'Done in O(h)',
          sub: '3 comparisons',
          detail: 'Cost is the path length, not the tree size — a balanced 1,000-key tree needs about 10 compares.',
        },
      ],
      finalLabel: '40 → 30.right',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Insert by compare-and-descend, then let heapq do the heap heavy lifting on a plain list.',
      programs: [
        {
          file: 'bst_insert.py',
          code: `class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root

root = Node(50)
root.left = Node(30)
root.right = Node(70)
root.left.left = Node(20)
insert(root, 40)`,
          steps: [
            { line: 16, scope: 'module', explain: 'root = Node(50) — the first key claims the root slot.', vars: [{ name: 'root', value: 'key=50, left=None, right=None' }] },
            { line: 17, scope: 'module', explain: 'root.left = Node(30) — 30 hangs left; 30 < 50 keeps the rule.', vars: [{ name: 'root', value: 'key=50, left=30, right=None' }] },
            { line: 18, scope: 'module', explain: 'root.right = Node(70) — 70 > 50 hangs right.', vars: [{ name: 'root', value: 'key=50, left=30, right=70' }] },
            { line: 19, scope: 'module', explain: 'root.left.left = Node(20) — 20 < 30 lands left of 30. A four-node BST.', vars: [{ name: 'root', value: '50 → (30 → (20, —), 70)' }] },
            { line: 20, scope: 'insert root=50', explain: 'Call insert(root, 40) — where does 40 belong?', vars: [{ name: 'root', value: 'key=50' }, { name: 'key', value: '40' }] },
            { line: 10, scope: 'insert root=50', explain: '40 < 50 → True: the left subtree owns 40.', vars: [{ name: 'root', value: 'key=50' }, { name: 'key', value: '40' }] },
            { line: 11, scope: 'insert root=50', explain: 'Recurse: insert(root.left, 40) — a frame opens at the 30 node.', vars: [{ name: 'root', value: 'key=50' }, { name: 'key', value: '40' }] },
            { line: 10, scope: 'insert root=30', explain: '40 < 30 → False — not the left side this time.', vars: [{ name: 'root', value: 'key=30' }, { name: 'key', value: '40' }] },
            { line: 12, scope: 'insert root=30', explain: 'elif 40 > 30 → True: go RIGHT.', vars: [{ name: 'root', value: 'key=30' }, { name: 'key', value: '40' }] },
            { line: 13, scope: 'insert root=30', explain: 'Recurse: insert(root.right, 40) — but root.right is None.', vars: [{ name: 'root', value: 'key=30' }, { name: 'key', value: '40' }] },
            { line: 9, scope: 'insert root=None', explain: 'Empty slot found — return a brand-new Node(40).', vars: [{ name: 'root', value: 'None' }, { name: 'key', value: '40' }] },
            { line: 13, scope: 'insert root=30', explain: 'Back at 30: root.right = the fresh node — 40 links in.', vars: [{ name: 'root', value: 'key=30, right=40' }, { name: 'key', value: '40' }] },
            { line: 14, scope: 'insert root=30', explain: 'return root — the 30 subtree goes back up unchanged.', vars: [{ name: 'root', value: 'key=30, right=40' }, { name: 'key', value: '40' }] },
            { line: 11, scope: 'insert root=50', explain: 'Back at 50: root.left = the same 30 subtree — nothing above the attachment moved.', vars: [{ name: 'root', value: 'key=50, left=30' }, { name: 'key', value: '40' }] },
            { line: 14, scope: 'insert root=50', explain: 'return root — the insert cost 3 comparisons, one per level.', vars: [{ name: 'root', value: 'key=50' }, { name: 'key', value: '40' }] },
            { line: 20, scope: 'module', explain: '40 now sits at 30.right — the left branch reads 20 < 30 < 40, still perfectly ordered.', vars: [{ name: 'root', value: '50 → (30 → (20, 40), 70)' }] },
          ],
        },
        {
          file: 'heapq_demo.py',
          code: `import heapq

pq = [9, 5, 6, 2, 3]
heapq.heapify(pq)
print(pq)

heapq.heappop(pq)
print(pq)

heapq.heappush(pq, 1)
print(pq[0])
print(pq)`,
          steps: [
            { line: 1, scope: 'module', explain: 'import heapq — Python\u2019s built-in min-heap toolbox, working on a plain list.', vars: [{ name: 'heapq', value: 'module imported' }] },
            { line: 3, scope: 'module', explain: 'pq starts as an ordinary list — no heap rules yet.', vars: [{ name: 'pq', value: '[9, 5, 6, 2, 3]' }] },
            { line: 4, scope: 'module', explain: 'heapify rearranges pq IN PLACE into a min-heap — O(n), no new list.', vars: [{ name: 'pq', value: '[2, 3, 6, 5, 9]' }] },
            { line: 5, scope: 'module', explain: 'print(pq) — parents 2 ≤ 3 and 6; parent 3 ≤ 5 and 9. Heap property everywhere.', vars: [{ name: 'pq', value: '[2, 3, 6, 5, 9]' }], out: '[2, 3, 6, 5, 9]' },
            { line: 7, scope: 'module', explain: 'heappop() removes the root — the minimum 2 — then repairs the heap by sifting down.', vars: [{ name: 'pq', value: '[3, 5, 6, 9]' }] },
            { line: 8, scope: 'module', explain: 'print(pq) — one slot smaller, still a valid heap.', vars: [{ name: 'pq', value: '[3, 5, 6, 9]' }], out: '[3, 5, 6, 9]' },
            { line: 10, scope: 'module', explain: 'heappush(1) appends 1 at the end, then bubbles it up past 5 and past 3.', vars: [{ name: 'pq', value: '[1, 3, 6, 9, 5]' }] },
            { line: 11, scope: 'module', explain: 'pq[0] reads the new minimum for free — no search ever happened.', vars: [{ name: 'pq', value: '[1, 3, 6, 9, 5]' }], out: '1' },
            { line: 12, scope: 'module', explain: 'Final state: [1, 3, 6, 9, 5] — 1 at the root, every parent ≤ its children.', vars: [{ name: 'pq', value: '[1, 3, 6, 9, 5]' }], out: '[1, 3, 6, 9, 5]' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Heapify live',
      caption: 'Same numbers as the code: build-heap in O(n), then a heappop that sifts the last element down.',
      preset: 'array',
      initial: {
        note: 'A jumbled list [9, 5, 6, 2, 3] laid out as a heap array. Goal: a min-heap — every parent ≤ its children. Sub-labels are array slots.',
        cells: [
          { value: '9', sub: 'i0' },
          { value: '5', sub: 'i1' },
          { value: '6', sub: 'i2' },
          { value: '2', sub: 'i3' },
          { value: '3', sub: 'i4' },
        ],
      },
      steps: [
        {
          note: 'Start at the LAST parent, i = 1. Its children sit at 2·1+1 = 3 and 2·1+2 = 4: values 2 and 3.',
          cells: [
            { value: '9', sub: 'i0' },
            { value: '5', sub: 'i1', state: 'active' },
            { value: '6', sub: 'i2' },
            { value: '2', sub: 'i3', state: 'compare' },
            { value: '3', sub: 'i4', state: 'compare' },
          ],
        },
        {
          note: '2 is the smaller child and 2 < 5 → swap. 5 sinks to i3, 2 rises to i1.',
          cells: [
            { value: '9', sub: 'i0' },
            { value: '2', sub: 'i1', state: 'compare' },
            { value: '6', sub: 'i2' },
            { value: '5', sub: 'i3', state: 'active' },
            { value: '3', sub: 'i4' },
          ],
        },
        {
          note: 'Up to i = 0: children at i1 and i2 hold 2 and 6. 2 < 9 → swap 9 with 2.',
          cells: [
            { value: '2', sub: 'i0', state: 'active' },
            { value: '9', sub: 'i1', state: 'compare' },
            { value: '6', sub: 'i2', state: 'compare' },
            { value: '5', sub: 'i3' },
            { value: '3', sub: 'i4' },
          ],
        },
        {
          note: '9 sank to i = 1; children at i3 and i4 hold 5 and 3. 3 < 5 → swap.',
          cells: [
            { value: '2', sub: 'i0', state: 'done' },
            { value: '3', sub: 'i1', state: 'active' },
            { value: '6', sub: 'i2' },
            { value: '5', sub: 'i3', state: 'compare' },
            { value: '9', sub: 'i4', state: 'compare' },
          ],
        },
        {
          note: '9 is a leaf now — nothing below to fight. Every parent ≤ children: build-heap done in O(n), and heap[0] = 2 is the minimum.',
          cells: [
            { value: '2', sub: 'i0', state: 'compare' },
            { value: '3', sub: 'i1', state: 'done' },
            { value: '6', sub: 'i2', state: 'done' },
            { value: '5', sub: 'i3', state: 'done' },
            { value: '9', sub: 'i4', state: 'done' },
          ],
        },
        {
          note: 'heappop() removes 2. The LAST element 9 slides to the root so the tree stays complete, then sifts down.',
          cells: [
            { value: '9', sub: 'i0', state: 'active' },
            { value: '3', sub: 'i1' },
            { value: '6', sub: 'i2' },
            { value: '5', sub: 'i3' },
          ],
          output: ['popped 2'],
        },
        {
          note: '9 vs children 3 (i1) and 6 (i2): 3 is smallest → swap into the root.',
          cells: [
            { value: '3', sub: 'i0', state: 'done' },
            { value: '9', sub: 'i1', state: 'active' },
            { value: '6', sub: 'i2', state: 'compare' },
            { value: '5', sub: 'i3' },
          ],
          output: ['popped 2'],
        },
        {
          note: '9 now at i1 has ONE child — 5 at 2·1+1 = 3. 5 < 9 → swap.',
          cells: [
            { value: '3', sub: 'i0', state: 'done' },
            { value: '5', sub: 'i1', state: 'done' },
            { value: '6', sub: 'i2', state: 'done' },
            { value: '9', sub: 'i3', state: 'active' },
          ],
          output: ['popped 2'],
        },
        {
          note: '9 rests as a leaf. The new minimum 3 sits at slot 0 — same rules, smaller heap.',
          cells: [
            { value: '3', sub: 'i0', state: 'done' },
            { value: '5', sub: 'i1', state: 'done' },
            { value: '6', sub: 'i2', state: 'done' },
            { value: '9', sub: 'i3', state: 'done' },
          ],
          output: ['popped 2'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'This BST hides a party trick — one traversal prints its keys sorted.',
      file: 'predict.py',
      hint: 'Inorder = left subtree, node, right subtree. On a BST that order is always ascending — the tree sorts itself.',
      code: `class Node:
    def __init__(self, key, l=None, r=None):
        self.key = key
        self.left = l
        self.right = r

def inorder(n, out):
    if n:
        inorder(n.left, out)
        out.append(n.key)
        inorder(n.right, out)

t = Node(8, Node(3, Node(1), Node(6)), Node(10))
vals = []
inorder(t, vals)
print(vals)`,
      output: ['[1, 3, 6, 8, 10]'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'BST rule', right: 'left subtree < node < right subtree — at every single node' },
        { left: 'inorder on BST', right: 'Prints keys ascending — the tree sorts itself' },
        { left: 'O(h)', right: 'BST search cost — one comparison per level of height' },
        { left: '2i + 1, 2i + 2', right: 'Children of heap slot i — no pointers, just arithmetic' },
        { left: '(i - 1) // 2', right: 'Parent of heap slot i — slot 4\u2019s parent is slot 1' },
        { left: 'heap[0]', right: 'Always the minimum in a min-heap — a free O(1) peek' },
        { left: 'heapify', right: 'Jumbled list → heap in O(n), rearranged in place' },
        { left: 'heappop', right: 'Removes heap[0], moves the last element to the root, sifts down' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'BST rule: left < node < right — search and insert are the same compare-and-descend walk, O(h).',
        'Inorder traversal of a BST emits keys in sorted order — free sorting from structure.',
        'A heap is a complete tree in a plain list: kids of i at 2i+1 and 2i+2, parent at (i-1)//2.',
        'heap[0] is always the minimum — peek O(1), push/pop O(log n) after a O(n) heapify.',
        'heappop hands you the smallest item; heappush bubbles the newcomer up past bigger parents.',
        'BSTs win when you need any key fast; heaps win when every question is \u201cwhat is the smallest?\u201d.',
      ],
    },
  ],
};
