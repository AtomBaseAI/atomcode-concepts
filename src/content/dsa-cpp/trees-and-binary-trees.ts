import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'trees-and-binary-trees',
  title: 'Trees and Binary Trees',
  description:
    'Watch an inorder walk mark every node in visit order — then see why that same order prints a BST sorted.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'A tree is the data structure of hierarchy — one root, branches, leaves. Cap every node at two children and one tiny recursive function can answer almost any question about it.',
      points: [
        {
          heading: 'Nodes and edges',
          text: 'A tree stores data in nodes joined by edges. One node is the root; nodes with no children are leaves. A 7-node binary tree has exactly 6 edges.',
        },
        {
          heading: 'The binary rule',
          text: 'Every node holds at most two children, named left and right. In C++ that is just two pointers: node->left and node->right.',
        },
        {
          heading: 'Depth and height',
          text: 'Depth counts links from the root down to a node; height counts the longest root-to-leaf path in nodes. A lone node has depth 0 and height 1.',
        },
        {
          heading: 'Three DFS orders',
          text: 'Inorder = left, node, right. Preorder = node, left, right. Postorder = left, right, node. Same tree, three different stories.',
        },
        {
          heading: 'Recursion fits perfectly',
          text: 'Every subtree is itself a tree, so height(), sum() and count() are all 5-line recursive functions with one base case: the empty tree.',
        },
        {
          heading: 'Where you meet them',
          text: 'File systems, org charts, the DOM, autocomplete tries and expression parsers are all trees doing their day jobs.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Inorder in motion',
      caption: 'Left subtree, then the node, then the right subtree — watch the visit order stack up.',
      preset: 'tree',
      initial: {
        note: 'A 7-node binary tree. The inorder rule: finish the entire left subtree first, then visit the node, then the right subtree.',
        nodes: [
          { id: 'n8', label: '8', x: 50, y: 12 }, { id: 'n3', label: '3', x: 26, y: 45 }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80 },
          { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
        ],
        edges: [
          { from: 'n8', to: 'n3' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1' },
          { from: 'n3', to: 'n6' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
        ],
      },
      steps: [
        {
          note: 'Start at the root 8 — its whole left subtree must be finished before 8 itself, so the walk dives left to child 3.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'active' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'active' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80 },
            { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'active' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1' },
            { from: 'n3', to: 'n6' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
        },
        {
          note: 'Down again to leaf 1 — the walk keeps going left while left children exist.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'active' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'active' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80, state: 'active' },
            { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'active' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1', state: 'active' },
            { from: 'n3', to: 'n6' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
        },
        {
          note: '1 has no left child, so 1 is visited — Visit #1: 1.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'active' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'active' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          output: ['1'],
        },
        {
          note: '1\u2019s right is empty too, so control returns to 3 — Visit #2: 3.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'active' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'active' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
          output: ['1', '3'],
        },
        {
          note: '3 is recorded; its right child 6 is a leaf — Visit #3: 6.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'active' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'active' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'active' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
          output: ['1', '3', '6'],
        },
        {
          note: 'The whole left subtree of the root is done — Visit #4: 8 itself.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
          output: ['1', '3', '6', '8'],
        },
        {
          note: 'Now the right subtree: down to 10.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'active' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'active' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
        },
        {
          note: '10\u2019s left child 9 is a leaf with nothing below it — Visit #5: 9.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'active' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80, state: 'done' }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'active' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9', state: 'active' }, { from: 'n10', to: 'n14' },
          ],
          output: ['1', '3', '6', '8', '9'],
        },
        {
          note: 'Back up from 9 — Visit #6: 10.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'done' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80, state: 'done' }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'active' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9', state: 'done' }, { from: 'n10', to: 'n14' },
          ],
          output: ['1', '3', '6', '8', '9', '10'],
        },
        {
          note: '10\u2019s right child 14 is a leaf — Visit #7: 14.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'done' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80, state: 'done' }, { id: 'n14', label: '14', x: 90, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'active' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9', state: 'done' }, { from: 'n10', to: 'n14', state: 'active' },
          ],
          output: ['1', '3', '6', '8', '9', '10', '14'],
        },
        {
          note: 'Inorder walk complete: 1, 3, 6, 8, 9, 10, 14 — the output panel reads ascending, the inorder signature.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'done' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80, state: 'done' }, { id: 'n14', label: '14', x: 90, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'done' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9', state: 'done' }, { from: 'n10', to: 'n14', state: 'done' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The recursion flow',
      caption: 'Every traversal is this one tiny loop — the call stack remembers where to return.',
      nodes: [
        { id: 'start', label: 'inorder(root)', shape: 'round', x: 450, y: 40 }, { id: 'empty', label: 'node == nullptr?', shape: 'diamond', x: 450, y: 140 },
        { id: 'ret', label: 'return — empty subtree', shape: 'rect', x: 770, y: 140 }, { id: 'left', label: 'inorder(left child)', shape: 'rect', x: 180, y: 255 },
        { id: 'visitn', label: 'visit this node', shape: 'rect', x: 450, y: 255 }, { id: 'right', label: 'inorder(right child)', shape: 'rect', x: 720, y: 255 },
        { id: 'back', label: 'return to parent', shape: 'round', x: 450, y: 395 },
      ],
      edges: [
        { from: 'start', to: 'empty' }, { from: 'empty', to: 'ret', label: 'yes' }, { from: 'empty', to: 'left', label: 'no' },
        { from: 'left', to: 'empty', label: 'recurse' }, { from: 'left', to: 'visitn', label: 'left done' },
        { from: 'visitn', to: 'right' }, { from: 'right', to: 'empty', label: 'recurse' }, { from: 'right', to: 'back', label: 'right done' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Inorder traversal on a real 3-node tree — then the same recursion computes height.',
      programs: [
        {
          file: 'inorder.cpp',
          code: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
};

void inorder(Node* r) {
    if (!r) return;
    inorder(r->left);
    cout << r->val << " ";
    inorder(r->right);
}

int main() {
    Node a{1, nullptr, nullptr};
    Node c{3, nullptr, nullptr};
    Node root{2, &a, &c};
    inorder(&root);
    return 0;
}`,
          steps: [
            { line: 18, explain: 'Node a — a leaf holding 1. struct Node packs one int plus left/right pointers.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }] },
            { line: 19, explain: 'Node c — a leaf holding 3.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }] },
            { line: 20, explain: 'root holds 2 with left = &a and right = &c — a three-node tree.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }, { name: 'root', value: 'val 2 · left→a · right→c' }] },
            { line: 21, explain: 'inorder(&root) — a frame opens with r pointing at the root.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }, { name: 'root', value: 'val 2 · left→a · right→c' }] },
            { line: 11, explain: '!r is false — the root exists, so no early return.', scope: 'inorder (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }] },
            { line: 12, explain: 'inorder(r->left) — dive into node 1; a new frame stacks on top.', scope: 'inorder (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }] },
            { line: 13, explain: 'Node 1 has no children — both of its recursive calls return instantly — so 1 prints first.', scope: 'inorder (node 1)', vars: [{ name: 'r', value: '&a (val 1)' }], out: '1 ' },
            { line: 13, explain: 'Node 1\u2019s frame has returned; the root frame resumes at its own cout: 2 prints.', scope: 'inorder (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }], out: '2 ' },
            { line: 14, explain: 'Last move: inorder(&c) opens node 3\u2019s frame.', scope: 'inorder (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }] },
            { line: 13, explain: 'Node 3\u2019s calls also return instantly — 3 prints, and both remaining frames unwind.', scope: 'inorder (node 3)', vars: [{ name: 'r', value: '&c (val 3)' }], out: '3 ' },
            { line: 22, explain: 'return 0 — console reads "1 2 3 ": left, node, right.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }, { name: 'root', value: 'val 2 · left→a · right→c' }] },
          ],
        },
        {
          file: 'height.cpp',
          code: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
};

int height(Node* r) {
    if (!r) return 0;
    int lh = height(r->left);
    int rh = height(r->right);
    return 1 + (lh > rh ? lh : rh);
}

int main() {
    Node a{1, nullptr, nullptr};
    Node c{3, nullptr, nullptr};
    Node root{2, &a, &c};
    cout << height(&root) << endl;
    return 0;
}`,
          steps: [
            { line: 18, explain: 'Leaf 1 is built — the height() function below asks each subtree for its longest root-to-leaf path.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }] },
            { line: 19, explain: 'Leaf 3 is built.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }] },
            { line: 20, explain: 'root 2 wires the two leaves together.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }, { name: 'root', value: 'val 2 · left→a · right→c' }] },
            { line: 21, explain: 'cout << height(&root) — the question travels down the tree.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }, { name: 'root', value: 'val 2 · left→a · right→c' }] },
            { line: 11, explain: 'The root exists — the base case (empty tree → 0) does not fire.', scope: 'height (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }] },
            { line: 12, explain: 'lh = height(&a): measure the left subtree first.', scope: 'height (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }] },
            { line: 14, explain: 'Node 1\u2019s calls on empty subtrees return 0 instantly: lh = 0, rh = 0 — return 1 + 0 = 1.', scope: 'height (node 1)', vars: [{ name: 'r', value: '&a (val 1)' }, { name: 'lh', value: '0' }, { name: 'rh', value: '0' }] },
            { line: 13, explain: 'Back in the root frame: lh = 1. Now the right side is measured the same way.', scope: 'height (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }, { name: 'lh', value: '1' }] },
            { line: 14, explain: 'The right call mirrors the left and returns 1: answer = 1 + max(1, 1) = 2.', scope: 'height (root 2)', vars: [{ name: 'r', value: '&root (val 2)' }, { name: 'lh', value: '1' }, { name: 'rh', value: '1' }] },
            { line: 21, explain: 'cout prints 2 — the tree is two nodes tall: root plus one leaf level.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }, { name: 'root', value: 'val 2 · left→a · right→c' }], out: '2' },
            { line: 22, explain: 'return 0 — height answered with one visit per node, nothing twice.', scope: 'main', vars: [{ name: 'a', value: 'val 1 · leaf' }, { name: 'c', value: 'val 3 · leaf' }, { name: 'root', value: 'val 2 · left→a · right→c' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Preorder in motion',
      caption: 'Same tree, new rule: the node comes FIRST — parents before children everywhere.',
      preset: 'tree',
      initial: {
        note: 'The same 7-node tree, but preorder runs on a different rule: visit the node first, then left, then right.',
        nodes: [
          { id: 'n8', label: '8', x: 50, y: 12 }, { id: 'n3', label: '3', x: 26, y: 45 }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80 },
          { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
        ],
        edges: [
          { from: 'n8', to: 'n3' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1' },
          { from: 'n3', to: 'n6' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
        ],
      },
      steps: [
        {
          note: 'The root is visited the moment we arrive — Visit #1: 8.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45 }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80 },
            { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          output: ['8'],
        },
        {
          note: 'Then the left child — Visit #2: 3.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80 },
            { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'active' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1' },
            { from: 'n3', to: 'n6' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
          output: ['8', '3'],
        },
        {
          note: '3\u2019s left first: leaf 1 — Visit #3: 1.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80 }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1', state: 'active' },
            { from: 'n3', to: 'n6' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
          output: ['8', '3', '1'],
        },
        {
          note: '1 is exhausted; back at 3, take the right: 6 — Visit #4: 6.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45 }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'active' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
          output: ['8', '3', '1', '6'],
        },
        {
          note: '8\u2019s left subtree is finished — the right child 10 — Visit #5: 10.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'done' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80 }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'active' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9' }, { from: 'n10', to: 'n14' },
          ],
          output: ['8', '3', '1', '6', '10'],
        },
        {
          note: '10\u2019s left: leaf 9 — Visit #6: 9.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'done' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80, state: 'done' }, { id: 'n14', label: '14', x: 90, y: 80 },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'active' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9', state: 'active' }, { from: 'n10', to: 'n14' },
          ],
          output: ['8', '3', '1', '6', '10', '9'],
        },
        {
          note: '10\u2019s right: leaf 14 — Visit #7: 14.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'done' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80, state: 'done' }, { id: 'n14', label: '14', x: 90, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'active' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9', state: 'done' }, { from: 'n10', to: 'n14', state: 'active' },
          ],
          output: ['8', '3', '1', '6', '10', '9', '14'],
        },
        {
          note: 'Preorder: 8, 3, 1, 6, 10, 9, 14 — parents before children, exactly the order you need to copy or serialize a tree.',
          nodes: [
            { id: 'n8', label: '8', x: 50, y: 12, state: 'done' }, { id: 'n3', label: '3', x: 26, y: 45, state: 'done' }, { id: 'n10', label: '10', x: 74, y: 45, state: 'done' }, { id: 'n1', label: '1', x: 10, y: 80, state: 'done' },
            { id: 'n6', label: '6', x: 40, y: 80, state: 'done' }, { id: 'n9', label: '9', x: 62, y: 80, state: 'done' }, { id: 'n14', label: '14', x: 90, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'n8', to: 'n3', state: 'done' }, { from: 'n8', to: 'n10', state: 'done' }, { from: 'n3', to: 'n1', state: 'done' },
            { from: 'n3', to: 'n6', state: 'done' }, { from: 'n10', to: 'n9', state: 'done' }, { from: 'n10', to: 'n14', state: 'done' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Both recursive calls run before the print — trace which value hits cout first.',
      file: 'predict.cpp',
      hint: 'The parent prints after both of its recursive calls — children before parents. Which of the three orders is that?',
      code: `#include <iostream>
using namespace std;
struct Node { int v; Node* l; Node* r; };

void walk(Node* n) {
    if (!n) return;
    walk(n->l);
    walk(n->r);
    cout << n->v;
}

int main() {
    Node a{4, nullptr, nullptr}, b{5, nullptr, nullptr};
    Node root{2, &a, &b};
    walk(&root);
    return 0;
}`,
      output: ['452'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'root', right: 'The top node — no parent, depth 0' },
        { left: 'leaf', right: 'A node whose left and right pointers are both nullptr' },
        { left: 'binary', right: 'At most two children per node — called left and right' },
        { left: 'inorder', right: 'left, node, right — prints a BST in ascending order' },
        { left: 'preorder', right: 'node, left, right — the order that copies a tree' },
        { left: 'postorder', right: 'left, right, node — the order that deletes a tree' },
        { left: 'height', right: 'Longest root-to-leaf path, counted in nodes — a leaf alone is 1' },
        { left: 'perfect', right: 'Every level completely full and all leaves on the same level' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A binary node is one value plus two pointers: left and right.',
        'nullptr children mark leaves — that is the base case every tree recursion needs.',
        'Inorder = left, node, right; preorder = node first; postorder = node last.',
        'Inorder on a binary search tree walks out the values in ascending order.',
        'Height of an empty tree is 0, a leaf is 1, and every level up adds 1.',
        'Count, sum, height — all are 5-line recursions because every subtree is itself a tree.',
      ],
    },
  ],
};
