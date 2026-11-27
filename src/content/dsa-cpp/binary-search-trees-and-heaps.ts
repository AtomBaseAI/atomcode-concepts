import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'binary-search-trees-and-heaps',
  title: 'Binary Search Trees and Heaps',
  description:
    'Watch inserts compare their way down a BST — then a new minimum sift all the way to the top of a min-heap.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'Two trees, two promises. A BST promises total order — smaller left, larger right. A heap promises only that parents beat children — and buys O(1) minimums with it.',
      points: [
        {
          heading: 'The BST rule',
          text: 'At every node: smaller values live in the left subtree, larger in the right. One comparison per level picks the direction.',
        },
        {
          heading: 'Search cost = height',
          text: 'A balanced BST with 1,000,000 nodes is about 20 levels deep — 20 comparisons find any value, insert any value.',
        },
        {
          heading: 'Inserts land at leaves',
          text: 'A new key walks a root-to-leaf compare path and attaches to the first empty slot. Nothing ever shifts or moves.',
        },
        {
          heading: 'The heap trade',
          text: 'A min-heap only promises parent ≤ children. The minimum is always at the root (O(1)), but hunting an arbitrary value costs O(n).',
        },
        {
          heading: 'Heaps live in arrays',
          text: 'Children of index i sit at 2i+1 and 2i+2; the parent is (i-1)/2. No pointers, no allocations — completeness makes the math work.',
        },
        {
          heading: 'STL gives you both',
          text: 'std::map is a balanced BST under the hood; std::priority_queue is a heap — a max-heap unless you flip the comparator.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'BST insert live',
      caption: 'Two inserts, two compare walks — each one ends at the first empty slot.',
      preset: 'tree',
      initial: {
        note: 'A BST holding 50, 30, 70, 20, 40. The rule: go left for smaller, right for larger. Watch 60 find its slot.',
        nodes: [
          { id: 'n50', label: '50', x: 50, y: 12 }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45 },
          { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 },
        ],
        edges: [
          { from: 'n50', to: 'n30' }, { from: 'n50', to: 'n70' }, { from: 'n30', to: 'n20' }, { from: 'n30', to: 'n40' },
        ],
      },
      steps: [
        {
          note: 'Compare 60 with the root 50: 60 > 50 — take the right branch.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45 },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 },
          ],
        },
        {
          note: 'Compare 60 with 70: 60 < 70 — now the left branch.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45, state: 'compare' },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 },
          ],
        },
        {
          note: '70 has no left child — an empty slot, exactly where 60 belongs.',
        },
        {
          note: '60 attaches as 70\u2019s left child — two comparisons, and no existing node moved.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45, state: 'compare' },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 }, { id: 'n60', label: '60', x: 62, y: 80, state: 'active' },
          ],
          edges: [
            { from: 'n50', to: 'n30' }, { from: 'n50', to: 'n70' }, { from: 'n30', to: 'n20' },
            { from: 'n30', to: 'n40' }, { from: 'n70', to: 'n60', state: 'active' },
          ],
        },
        {
          note: 'Settled. Now insert 80 — a fresh compare walk from the root.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12 }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45 },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 }, { id: 'n60', label: '60', x: 62, y: 80 },
          ],
          edges: [
            { from: 'n50', to: 'n30' }, { from: 'n50', to: 'n70' }, { from: 'n30', to: 'n20' },
            { from: 'n30', to: 'n40' }, { from: 'n70', to: 'n60' },
          ],
        },
        {
          note: '80 vs 50: 80 > 50 — right.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45 },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 }, { id: 'n60', label: '60', x: 62, y: 80 },
          ],
        },
        {
          note: '80 vs 70: 80 > 70 — right again.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45, state: 'compare' },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 }, { id: 'n60', label: '60', x: 62, y: 80 },
          ],
        },
        {
          note: '80 lands as 70\u2019s right child — the first empty slot on its path.',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12, state: 'compare' }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45, state: 'compare' },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 }, { id: 'n60', label: '60', x: 62, y: 80 }, { id: 'n80', label: '80', x: 88, y: 80, state: 'active' },
          ],
          edges: [
            { from: 'n50', to: 'n30' }, { from: 'n50', to: 'n70' }, { from: 'n30', to: 'n20' },
            { from: 'n30', to: 'n40' }, { from: 'n70', to: 'n60' }, { from: 'n70', to: 'n80', state: 'active' },
          ],
        },
        {
          note: 'Seven nodes now. Every insert costs one comparison per level: O(h), the height — not O(n).',
          nodes: [
            { id: 'n50', label: '50', x: 50, y: 12 }, { id: 'n30', label: '30', x: 25, y: 45 }, { id: 'n70', label: '70', x: 75, y: 45 },
            { id: 'n20', label: '20', x: 12, y: 80 }, { id: 'n40', label: '40', x: 38, y: 80 }, { id: 'n60', label: '60', x: 62, y: 80 }, { id: 'n80', label: '80', x: 88, y: 80 },
          ],
          edges: [
            { from: 'n50', to: 'n30' }, { from: 'n50', to: 'n70' }, { from: 'n30', to: 'n20' },
            { from: 'n30', to: 'n40' }, { from: 'n70', to: 'n60' }, { from: 'n70', to: 'n80' },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Heap array trick',
      caption: 'A heap stores its whole tree inside a plain array — the indexes do all the pointing.',
      stages: [
        {
          id: 'slot',
          label: 'Slot i',
          sub: 'h[i] is a node',
          detail: 'h[i] holds one node of the tree. Index 0 is the root — which in a min-heap is always the minimum.',
        },
        {
          id: 'left',
          label: 'Left child 2i+1',
          sub: 'e.g. node 3 → 7',
          detail: 'Index 3\u2019s children sit at 7 and 8. Pure integer math — no pointers, no per-node allocations.',
        },
        {
          id: 'right',
          label: 'Right child 2i+2',
          sub: 'e.g. node 3 → 8',
          detail: 'Every level fills left to right. That completeness rule is exactly what makes the index math reliable.',
        },
        {
          id: 'parent',
          label: 'Parent (i-1)/2',
          sub: 'integer division',
          detail: 'Parent of index 7 is (7-1)/2 = 3; parent of index 5 is (5-1)/2 = 2. The division floors, so two children share one parent slot.',
        },
        {
          id: 'last',
          label: 'Last parent n/2-1',
          sub: 'sift-down starts here',
          detail: 'The top half of the array holds parents; the bottom half is all leaves. Building a heap in place starts at the last parent, n/2 - 1.',
        },
      ],
      finalLabel: 'no pointers needed',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A BST insert walks the compare path in code — then 9 sifts up a real min-heap array.',
      programs: [
        {
          file: 'bstInsert.cpp',
          code: `#include <iostream>
using namespace std;
struct Node {
    int val;
    Node* left;
    Node* right;
};
Node* insert(Node* root, int v) {
    if (!root) return new Node{v, nullptr, nullptr};
    if (v < root->val) root->left = insert(root->left, v);
    else root->right = insert(root->right, v);
    return root;
}
int main() {
    Node* root = insert(nullptr, 50);
    insert(root, 30);
    insert(root, 70);
    insert(root, 60);
    cout << root->right->left->val << endl;
    return 0;
}`,
          steps: [
            { line: 8, explain: 'The very first insert: root is nullptr — line 9 will return a brand-new node.', scope: 'insert (v=50)', vars: [{ name: 'root', value: 'nullptr' }, { name: 'v', value: '50' }] },
            { line: 9, explain: 'new Node{50} — the empty tree gets its root.', scope: 'insert (v=50)', vars: [{ name: 'root', value: 'nullptr' }, { name: 'v', value: '50' }] },
            { line: 15, explain: 'main\u2019s root pointer now aims at the 50 node.', scope: 'main', vars: [{ name: 'root', value: '→ node 50' }] },
            { line: 16, explain: 'Insert 30: the compare path starts at 50.', scope: 'insert (v=30)', vars: [{ name: 'root', value: '→ node 50' }, { name: 'v', value: '30' }] },
            { line: 10, explain: '30 < 50 is true — 30 is attached as root->left.', scope: 'insert (v=30)', vars: [{ name: 'root', value: '→ node 50' }, { name: 'v', value: '30' }] },
            { line: 17, explain: 'Insert 70 — same walk, other direction.', scope: 'insert (v=70)', vars: [{ name: 'root', value: '→ node 50' }, { name: 'v', value: '70' }] },
            { line: 11, explain: '70 < 50 is false — the else attaches 70 as root->right.', scope: 'insert (v=70)', vars: [{ name: 'root', value: '→ node 50' }, { name: 'v', value: '70' }] },
            { line: 18, explain: 'Insert 60 — the walk from the visualizer: first compare with 50.', scope: 'insert (v=60)', vars: [{ name: 'root', value: '→ node 50' }, { name: 'v', value: '60' }] },
            { line: 10, explain: '60 < 50 is false — the else sends the walk right, toward 70.', scope: 'insert (v=60)', vars: [{ name: 'root', value: '→ node 50' }, { name: 'v', value: '60' }] },
            { line: 11, explain: 'root->right = insert(70-node, 60) — one level deeper.', scope: 'insert (v=60)', vars: [{ name: 'root', value: '→ node 50' }, { name: 'v', value: '60' }] },
            { line: 10, explain: 'Now compare with 70: 60 < 70 is true — go left.', scope: 'insert (v=60)', vars: [{ name: 'root', value: '→ node 70' }, { name: 'v', value: '60' }] },
            { line: 9, explain: '70\u2019s left is nullptr — return new Node{60} to be linked in.', scope: 'insert (v=60)', vars: [{ name: 'root', value: '→ node 70' }, { name: 'v', value: '60' }] },
            { line: 19, explain: 'root->right is 70, and 70\u2019s ->left is the new 60 — the chain prints 60.', scope: 'main', vars: [{ name: 'root', value: '→ node 50' }], out: '60' },
            { line: 20, explain: 'return 0 — four inserts, and each one only compared and attached.', scope: 'main', vars: [{ name: 'root', value: '→ node 50' }] },
          ],
        },
        {
          file: 'heapSiftUp.cpp',
          code: `#include <iostream>
using namespace std;
int h[8] = {10, 14, 19, 26, 31, 42, 44, 0};
int n = 7;
void siftUp(int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (h[parent] <= h[i]) break;
        int tmp = h[i]; h[i] = h[parent]; h[parent] = tmp;
        i = parent;
    }
}
int main() {
    h[n++] = 9;
    siftUp(n - 1);
    for (int k = 0; k < n; k++) cout << h[k] << " ";
    return 0;
}`,
          steps: [
            { line: 3, explain: 'A valid min-heap already lives in the array: every parent ≤ both of its children.', scope: 'global', vars: [{ name: 'h', value: '[10, 14, 19, 26, 31, 42, 44, _]' }] },
            { line: 4, explain: 'n = 7 elements — index 7 is the first free slot.', scope: 'global', vars: [{ name: 'h', value: '[10, 14, 19, 26, 31, 42, 44, _]' }, { name: 'n', value: '7' }] },
            { line: 14, explain: 'The new value 9 lands at index 7 — appending keeps the tree complete by construction.', scope: 'main', vars: [{ name: 'h', value: '[10, 14, 19, 26, 31, 42, 44, 9]' }, { name: 'n', value: '8' }] },
            { line: 15, explain: 'siftUp(7): the new leaf climbs toward the root until its parent is smaller.', scope: 'main', vars: [{ name: 'h', value: '[10, 14, 19, 26, 31, 42, 44, 9]' }, { name: 'n', value: '8' }] },
            { line: 6, explain: 'i = 7 is not 0 — a parent exists above; keep climbing.', scope: 'siftUp', vars: [{ name: 'i', value: '7' }, { name: 'h', value: '[10, 14, 19, 26, 31, 42, 44, 9]' }] },
            { line: 7, explain: 'parent = (7 - 1) / 2 = 3 — integer division.', scope: 'siftUp', vars: [{ name: 'i', value: '7' }, { name: 'parent', value: '3' }, { name: 'h', value: '[10, 14, 19, 26, 31, 42, 44, 9]' }] },
            { line: 8, explain: 'h[3] is 26 and 26 > 9 — the min-heap rule is broken here: no break, so swap.', scope: 'siftUp', vars: [{ name: 'i', value: '7' }, { name: 'parent', value: '3' }, { name: 'h', value: '[10, 14, 19, 26, 31, 42, 44, 9]' }] },
            { line: 9, explain: '9 and 26 trade places — 9 is now at index 3.', scope: 'siftUp', vars: [{ name: 'i', value: '7' }, { name: 'h', value: '[10, 14, 19, 9, 31, 42, 44, 26]' }] },
            { line: 10, explain: 'i = 3 — continue climbing from the new position.', scope: 'siftUp', vars: [{ name: 'i', value: '3' }, { name: 'h', value: '[10, 14, 19, 9, 31, 42, 44, 26]' }] },
            { line: 7, explain: 'parent = (3 - 1) / 2 = 1; h[1] is 14 — still bigger than 9.', scope: 'siftUp', vars: [{ name: 'i', value: '3' }, { name: 'parent', value: '1' }, { name: 'h', value: '[10, 14, 19, 9, 31, 42, 44, 26]' }] },
            { line: 9, explain: 'Another swap — 9 rises to index 1.', scope: 'siftUp', vars: [{ name: 'i', value: '3' }, { name: 'h', value: '[10, 9, 19, 14, 31, 42, 44, 26]' }] },
            { line: 8, explain: 'parent = (1 - 1) / 2 = 0; h[0] is 10 > 9 — one last swap.', scope: 'siftUp', vars: [{ name: 'i', value: '1' }, { name: 'parent', value: '0' }, { name: 'h', value: '[10, 9, 19, 14, 31, 42, 44, 26]' }] },
            { line: 10, explain: 'i = 0: the root. The loop test i > 0 fails — 9 rests on top.', scope: 'siftUp', vars: [{ name: 'i', value: '0' }, { name: 'h', value: '[9, 10, 19, 14, 31, 42, 44, 26]' }] },
            { line: 16, explain: 'The array prints as a valid min-heap: 9 took one leaf-to-root path, 3 swaps total.', scope: 'main', vars: [{ name: 'h', value: '[9, 10, 19, 14, 31, 42, 44, 26]' }, { name: 'n', value: '8' }], out: '9 10 19 14 31 42 44 26 ' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Heapify up & down',
      caption: 'Insert 9 and watch sift-up — then extract the minimum and watch sift-down repair the heap.',
      preset: 'tree',
      initial: {
        note: 'Seven values already form a valid min-heap: 10 on top, and every parent ≤ its children. We insert 9.',
        nodes: [
          { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '14', x: 25, y: 34 }, { id: 'h2', label: '19', x: 75, y: 34 },
          { id: 'h3', label: '26', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 }, { id: 'h6', label: '44', x: 88, y: 60 },
        ],
        edges: [
          { from: 'h0', to: 'h1' }, { from: 'h0', to: 'h2' }, { from: 'h1', to: 'h3' },
          { from: 'h1', to: 'h4' }, { from: 'h2', to: 'h5' }, { from: 'h2', to: 'h6' },
        ],
      },
      steps: [
        {
          note: '9 lands at index 7 — the next free slot; appending keeps the tree complete.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '14', x: 25, y: 34 }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '26', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 },
            { id: 'h6', label: '44', x: 88, y: 60 }, { id: 'h7', label: '9', x: 12, y: 86, state: 'active' },
          ],
          edges: [
            { from: 'h0', to: 'h1' }, { from: 'h0', to: 'h2' }, { from: 'h1', to: 'h3' },
            { from: 'h1', to: 'h4' }, { from: 'h2', to: 'h5' }, { from: 'h2', to: 'h6' }, { from: 'h3', to: 'h7' },
          ],
        },
        {
          note: 'Parent check: (7-1)/2 = 3, holding 26. 26 > 9 — a min-heap needs the parent smaller. Swap.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '14', x: 25, y: 34 }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '26', x: 12, y: 60, state: 'compare' }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 },
            { id: 'h6', label: '44', x: 88, y: 60 }, { id: 'h7', label: '9', x: 12, y: 86, state: 'active' },
          ],
        },
        {
          note: 'Swapped — 9 rises to index 3, and 26 falls into the leaf slot.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '14', x: 25, y: 34 }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '9', x: 12, y: 60, state: 'active' }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 },
            { id: 'h6', label: '44', x: 88, y: 60 }, { id: 'h7', label: '26', x: 12, y: 86 },
          ],
        },
        {
          note: 'Next parent: (3-1)/2 = 1 holds 14 — still bigger than 9.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '14', x: 25, y: 34, state: 'compare' }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '9', x: 12, y: 60, state: 'active' }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 },
            { id: 'h6', label: '44', x: 88, y: 60 }, { id: 'h7', label: '26', x: 12, y: 86 },
          ],
        },
        {
          note: 'Swap again — 9 climbs to index 1.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '9', x: 25, y: 34, state: 'active' }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '14', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 },
            { id: 'h6', label: '44', x: 88, y: 60 }, { id: 'h7', label: '26', x: 12, y: 86 },
          ],
        },
        {
          note: 'Final parent: the root itself. 10 > 9 — one more swap.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10, state: 'compare' }, { id: 'h1', label: '9', x: 25, y: 34, state: 'active' }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '14', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 },
            { id: 'h6', label: '44', x: 88, y: 60 }, { id: 'h7', label: '26', x: 12, y: 86 },
          ],
        },
        {
          note: '9 rests at the root — sift-up needed exactly 3 swaps: the height of the tree.',
          nodes: [
            { id: 'h0', label: '9', x: 50, y: 10, state: 'active' }, { id: 'h1', label: '10', x: 25, y: 34 }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '14', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 },
            { id: 'h6', label: '44', x: 88, y: 60 }, { id: 'h7', label: '26', x: 12, y: 86 },
          ],
        },
        {
          note: 'extract-min: 9 leaves the top, and the last element 26 fills the root slot.',
          nodes: [
            { id: 'h0', label: '26', x: 50, y: 10, state: 'active' }, { id: 'h1', label: '10', x: 25, y: 34 }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '14', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 }, { id: 'h6', label: '44', x: 88, y: 60 },
          ],
          edges: [
            { from: 'h0', to: 'h1' }, { from: 'h0', to: 'h2' }, { from: 'h1', to: 'h3' },
            { from: 'h1', to: 'h4' }, { from: 'h2', to: 'h5' }, { from: 'h2', to: 'h6' },
          ],
        },
        {
          note: 'Sift-down: compare 26 with its children 10 and 19 — 10 is smaller and must rise.',
          nodes: [
            { id: 'h0', label: '26', x: 50, y: 10, state: 'active' }, { id: 'h1', label: '10', x: 25, y: 34, state: 'compare' }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '14', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 }, { id: 'h6', label: '44', x: 88, y: 60 },
          ],
        },
        {
          note: 'Swap: 10 takes the root, and 26 drops to index 1.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10, state: 'active' }, { id: 'h1', label: '26', x: 25, y: 34 }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '14', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 }, { id: 'h6', label: '44', x: 88, y: 60 },
          ],
        },
        {
          note: '26 vs its children 14 and 31 — 14 is smaller; swap.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '26', x: 25, y: 34, state: 'active' }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '14', x: 12, y: 60, state: 'compare' }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 }, { id: 'h6', label: '44', x: 88, y: 60 },
          ],
        },
        {
          note: '14 moves up, and 26 settles at index 3 — a leaf. The heap is restored.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10 }, { id: 'h1', label: '14', x: 25, y: 34, state: 'active' }, { id: 'h2', label: '19', x: 75, y: 34 },
            { id: 'h3', label: '26', x: 12, y: 60 }, { id: 'h4', label: '31', x: 38, y: 60 }, { id: 'h5', label: '42', x: 63, y: 60 }, { id: 'h6', label: '44', x: 88, y: 60 },
          ],
        },
        {
          note: 'One insert and one extract, both O(log n): sift-up on the way in, sift-down on the way out. That is a priority queue.',
          nodes: [
            { id: 'h0', label: '10', x: 50, y: 10, state: 'done' }, { id: 'h1', label: '14', x: 25, y: 34, state: 'done' }, { id: 'h2', label: '19', x: 75, y: 34, state: 'done' },
            { id: 'h3', label: '26', x: 12, y: 60, state: 'done' }, { id: 'h4', label: '31', x: 38, y: 60, state: 'done' }, { id: 'h5', label: '42', x: 63, y: 60, state: 'done' }, { id: 'h6', label: '44', x: 88, y: 60, state: 'done' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One loop checks every child against its parent — is this array a valid min-heap?',
      file: 'predict.cpp',
      hint: 'Child i must be ≥ its parent h[(i-1)/2]. Five pairs to check — one of them fails. Integer division: (5-1)/2 = 2.',
      code: `#include <iostream>
using namespace std;

int main() {
    int h[] = {5, 9, 7, 12, 10, 6};
    bool ok = true;
    for (int i = 1; i < 6; i++)
        if (h[(i - 1) / 2] > h[i]) ok = false;
    cout << (ok ? "min-heap" : "broken");
    return 0;
}`,
      output: ['broken'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'BSTs and heaps are both trees — click each term to pin down exactly what it promises.',
      pairs: [
        { left: 'BST property', right: 'left < node < right — a total order lives inside the shape' },
        { left: 'min-heap property', right: 'every parent ≤ its children — but siblings are unordered' },
        { left: 'BST lookup', right: 'O(h): one comparison per level picks left or right' },
        { left: 'heap lookup', right: 'no shortcut — finding an arbitrary value costs O(n)' },
        { left: 'parent of i', right: '(i - 1) / 2 — integer division, e.g. parent of 7 is 3' },
        { left: 'children of i', right: '2i + 1 and 2i + 2 — node 2 owns indexes 5 and 6' },
        { left: 'insert = O(h)', right: 'BST inserts walk root to leaf, then attach — nothing shifts' },
        { left: 'priority_queue', right: 'std::priority_queue is a heap — a max-heap unless told otherwise' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'BST rule: smaller goes left, larger goes right — one comparison per level.',
        'BST insert and search cost O(h): log n when balanced, n when the tree degenerates into a line.',
        'Heaps promise less than BSTs — parent ≤ children — but hand you the minimum in O(1).',
        'A heap is a complete tree, so it lives in an array: kids at 2i+1 and 2i+2, boss at (i-1)/2.',
        'Sift-up repairs inserts; sift-down repairs extract-min — both are O(log n) swaps along one path.',
        'std::priority_queue is your STL heap; std::map is your STL balanced BST.',
      ],
    },
  ],
};
