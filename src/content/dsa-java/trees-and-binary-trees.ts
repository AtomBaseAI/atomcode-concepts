import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'trees-and-binary-trees',
  title: 'Trees and Binary Trees',
  description:
    'Walk a binary tree level by level with a queue, then recurse through it inorder — with Java code that prints it.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the binary tree',
      lead: 'Trees trade the linear world of arrays for hierarchy: one root, branches, leaves. A binary tree caps every node at two children — and traversal order suddenly matters a lot.',
      points: [
        {
          heading: 'Count the edges',
          text: 'A tree with n nodes always has exactly n - 1 edges — connected and cycle-free by definition.',
        },
        {
          heading: 'Binary node anatomy',
          text: 'Each node holds a value plus left and right references. Null links mark the boundaries: n nodes carry n + 1 of them.',
        },
        {
          heading: 'Vocabulary',
          text: 'Root at the top, leaves at the bottom (zero children), height = longest root-to-leaf edge count. A lone node has height 0.',
        },
        {
          heading: 'Four ways to walk',
          text: 'Preorder (node-left-right), inorder (left-node-right), postorder (left-right-node) use recursion; level order uses a queue.',
        },
        {
          heading: 'Where you meet it',
          text: 'The DOM, file systems, expression parsing and autocomplete all live in trees — BSTs and heaps are the next step.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Level order live',
      caption: 'A queue sweeps the tree top to bottom, left to right — every node exactly once.',
      preset: 'tree',
      initial: {
        note: 'Level order starts at the root. A queue holds the discovered-but-unvisited nodes — 50 is up first.',
        nodes: [
          { id: 'a', label: '50', x: 50, y: 12, state: 'active' },
          { id: 'b', label: '27', x: 28, y: 45 },
          { id: 'c', label: '74', x: 72, y: 45 },
          { id: 'd', label: '13', x: 14, y: 80 },
          { id: 'e', label: '39', x: 42, y: 80 },
          { id: 'f', label: '65', x: 58, y: 80 },
          { id: 'g', label: '89', x: 86, y: 80 },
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
        { note: 'Dequeue 50 — it prints first. Its children 27 and 74 queue up behind it.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'active' }, { id: 'c', label: '74', x: 72, y: 45, state: 'active' }, { id: 'd', label: '13', x: 14, y: 80 }, { id: 'e', label: '39', x: 42, y: 80 }, { id: 'f', label: '65', x: 58, y: 80 }, { id: 'g', label: '89', x: 86, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'active' }, { from: 'a', to: 'c', state: 'active' }, { from: 'b', to: 'd' }, { from: 'b', to: 'e' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g' }], output: ['50'] },
        { note: 'Dequeue 27 — print it. Its children 13 and 39 join the queue (now 74, 13, 39).', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'done' }, { id: 'c', label: '74', x: 72, y: 45, state: 'active' }, { id: 'd', label: '13', x: 14, y: 80, state: 'active' }, { id: 'e', label: '39', x: 42, y: 80, state: 'active' }, { id: 'f', label: '65', x: 58, y: 80 }, { id: 'g', label: '89', x: 86, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'active' }, { from: 'b', to: 'd', state: 'active' }, { from: 'b', to: 'e', state: 'active' }, { from: 'c', to: 'f' }, { from: 'c', to: 'g' }], output: ['50', '27'] },
        { note: 'Dequeue 74 — print it. Its children 65 and 89 join (queue: 13, 39, 65, 89).', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'done' }, { id: 'c', label: '74', x: 72, y: 45, state: 'done' }, { id: 'd', label: '13', x: 14, y: 80, state: 'active' }, { id: 'e', label: '39', x: 42, y: 80, state: 'active' }, { id: 'f', label: '65', x: 58, y: 80, state: 'active' }, { id: 'g', label: '89', x: 86, y: 80, state: 'active' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'active' }, { from: 'b', to: 'e', state: 'active' }, { from: 'c', to: 'f', state: 'active' }, { from: 'c', to: 'g', state: 'active' }], output: ['50', '27', '74'] },
        { note: 'Dequeue 13 — a leaf: nothing to enqueue.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'done' }, { id: 'c', label: '74', x: 72, y: 45, state: 'done' }, { id: 'd', label: '13', x: 14, y: 80, state: 'done' }, { id: 'e', label: '39', x: 42, y: 80, state: 'active' }, { id: 'f', label: '65', x: 58, y: 80, state: 'active' }, { id: 'g', label: '89', x: 86, y: 80, state: 'active' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'active' }, { from: 'c', to: 'f', state: 'active' }, { from: 'c', to: 'g', state: 'active' }], output: ['50', '27', '74', '13'] },
        { note: 'Dequeue 39 — print.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'done' }, { id: 'c', label: '74', x: 72, y: 45, state: 'done' }, { id: 'd', label: '13', x: 14, y: 80, state: 'done' }, { id: 'e', label: '39', x: 42, y: 80, state: 'done' }, { id: 'f', label: '65', x: 58, y: 80, state: 'active' }, { id: 'g', label: '89', x: 86, y: 80, state: 'active' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f', state: 'active' }, { from: 'c', to: 'g', state: 'active' }], output: ['50', '27', '74', '13', '39'] },
        { note: 'Dequeue 65 — print.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'done' }, { id: 'c', label: '74', x: 72, y: 45, state: 'done' }, { id: 'd', label: '13', x: 14, y: 80, state: 'done' }, { id: 'e', label: '39', x: 42, y: 80, state: 'done' }, { id: 'f', label: '65', x: 58, y: 80, state: 'done' }, { id: 'g', label: '89', x: 86, y: 80, state: 'active' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f', state: 'done' }, { from: 'c', to: 'g', state: 'active' }], output: ['50', '27', '74', '13', '39', '65'] },
        { note: 'Dequeue 89 — print. The queue is empty, so the sweep is complete.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'done' }, { id: 'c', label: '74', x: 72, y: 45, state: 'done' }, { id: 'd', label: '13', x: 14, y: 80, state: 'done' }, { id: 'e', label: '39', x: 42, y: 80, state: 'done' }, { id: 'f', label: '65', x: 58, y: 80, state: 'done' }, { id: 'g', label: '89', x: 86, y: 80, state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f', state: 'done' }, { from: 'c', to: 'g', state: 'done' }], output: ['50', '27', '74', '13', '39', '65', '89'] },
        { note: 'Level order = 50 27 74 13 39 65 89 — rows top to bottom, each row left to right.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 28, y: 45, state: 'done' }, { id: 'c', label: '74', x: 72, y: 45, state: 'done' }, { id: 'd', label: '13', x: 14, y: 80, state: 'done' }, { id: 'e', label: '39', x: 42, y: 80, state: 'done' }, { id: 'f', label: '65', x: 58, y: 80, state: 'done' }, { id: 'g', label: '89', x: 86, y: 80, state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'b', to: 'e', state: 'done' }, { from: 'c', to: 'f', state: 'done' }, { from: 'c', to: 'g', state: 'done' }], output: ['50 27 74 13 39 65 89'] },
      ],
    },
    {
      kind: 'flow',
      title: 'Inorder flow',
      caption: 'Recursive traversal is three moves: go left, visit, go right — null is the escape hatch.',
      nodes: [
        { id: 'call', label: 'inorder(node)', shape: 'round', x: 450, y: 45 },
        { id: 'nullc', label: 'node == null?', shape: 'diamond', x: 450, y: 145 },
        { id: 'ret', label: 'return (base case)', shape: 'rect', x: 770, y: 145 },
        { id: 'left', label: 'inorder(node.left)', shape: 'rect', x: 180, y: 255 },
        { id: 'visit', label: 'print node.val', shape: 'rect', x: 450, y: 255 },
        { id: 'right', label: 'inorder(node.right)', shape: 'rect', x: 720, y: 255 },
        { id: 'back', label: 'return to caller', shape: 'rect', x: 450, y: 380 },
      ],
      edges: [
        { from: 'call', to: 'nullc' },
        { from: 'nullc', to: 'ret', label: 'yes' },
        { from: 'nullc', to: 'left', label: 'no' },
        { from: 'left', to: 'visit' },
        { from: 'visit', to: 'right' },
        { from: 'right', to: 'back' },
        { from: 'back', to: 'call', label: 'unwind' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Recursive inorder prints a subtree — then recursion counts nodes without any loop.',
      programs: [
        {
          file: 'Traversals.java',
          code: `public class Traversals {
    static class Node {
        int val;
        Node left, right;
        Node(int v) { val = v; }
    }

    static void inorder(Node n) {
        if (n == null) return;
        inorder(n.left);
        System.out.println(n.val);
        inorder(n.right);
    }

    public static void main(String[] args) {
        Node root = new Node(50);
        root.left = new Node(27);
        root.right = new Node(74);
        root.left.left = new Node(13);
        inorder(root);
    }
}`,
          steps: [
            { line: 16, explain: 'root = 50 — the top of the tree.', scope: 'main', vars: [{ name: 'root', value: 'Node(50)' }] },
            { line: 17, explain: '50 gets a left child: 27.', scope: 'main', vars: [{ name: 'root', value: 'Node(50, L=27)' }] },
            { line: 18, explain: '50 gets a right child: 74.', scope: 'main', vars: [{ name: 'root', value: 'Node(50, L=27, R=74)' }] },
            { line: 19, explain: '27 gets a left child: 13 — the deepest leaf.', scope: 'main', vars: [{ name: 'root', value: '27 under 50 under root' }] },
            { line: 20, explain: 'Call inorder(root) — inorder means left, node, right, so 50 must wait.', scope: 'inorder(50)', vars: [{ name: 'n', value: 'Node(50)' }] },
            { line: 10, explain: 'inorder(50) recurses left: call inorder(27).', scope: 'inorder(27)', vars: [{ name: 'n', value: 'Node(27)' }] },
            { line: 10, explain: 'inorder(27) recurses left again: call inorder(13).', scope: 'inorder(13)', vars: [{ name: 'n', value: 'Node(13)' }] },
            { line: 9, explain: 'inorder(null): the base case fires and returns instantly — null is the floor.', scope: 'inorder(null)', vars: [{ name: 'n', value: 'null' }] },
            { line: 11, explain: 'Back in inorder(13): no left subtree waited, so 13 prints first.', scope: 'inorder(13)', vars: [{ name: 'n', value: 'Node(13)' }], out: '13' },
            { line: 12, explain: 'Right of 13 is null — that call returns instantly too.', scope: 'inorder(13)', vars: [{ name: 'n', value: 'Node(13)' }] },
            { line: 11, explain: '13 is done, so inorder(27) resumes: 27 prints.', scope: 'inorder(27)', vars: [{ name: 'n', value: 'Node(27)' }], out: '27' },
            { line: 12, explain: 'Right of 27 is null → back up to 50.', scope: 'inorder(27)', vars: [{ name: 'n', value: 'Node(27)' }] },
            { line: 11, explain: 'Left subtree of 50 finished — 50 prints.', scope: 'inorder(50)', vars: [{ name: 'n', value: 'Node(50)' }], out: '50' },
            { line: 12, explain: 'Now the right subtree: call inorder(74).', scope: 'inorder(74)', vars: [{ name: 'n', value: 'Node(74)' }] },
            { line: 11, explain: '74 has no left child → 74 prints.', scope: 'inorder(74)', vars: [{ name: 'n', value: 'Node(74)' }], out: '74' },
            { line: 20, explain: 'Right of 74 is null → the whole walk ends. Output: 13 27 50 74.', scope: 'main', vars: [{ name: 'root', value: '27 under 50 under root' }] },
          ],
        },
        {
          file: 'CountNodes.java',
          code: `public class CountNodes {
    static class Node {
        int val;
        Node left, right;
        Node(int v) { val = v; }
    }

    static int count(Node n) {
        if (n == null) return 0;
        return 1 + count(n.left) + count(n.right);
    }

    public static void main(String[] args) {
        Node root = new Node(8);
        root.left = new Node(3);
        root.right = new Node(10);
        root.left.right = new Node(6);
        System.out.println(count(root) + " nodes");
    }
}`,
          steps: [
            { line: 14, explain: 'root = 8.', scope: 'main', vars: [{ name: 'root', value: 'Node(8)' }] },
            { line: 15, explain: 'Left child 3.', scope: 'main', vars: [{ name: 'root', value: 'Node(8, L=3)' }] },
            { line: 16, explain: 'Right child 10.', scope: 'main', vars: [{ name: 'root', value: 'Node(8, L=3, R=10)' }] },
            { line: 17, explain: '3 gets a right child 6 — the tree is: 8 over (3 over -, 6) and 10.', scope: 'main', vars: [{ name: 'root', value: '3-6 under 8, 10 right' }] },
            { line: 18, explain: 'Call count(root) — count = 1 + left + right, recursively.', scope: 'count(8)', vars: [{ name: 'n', value: 'Node(8)' }] },
            { line: 10, explain: 'count(8) needs count(3) first.', scope: 'count(3)', vars: [{ name: 'n', value: 'Node(3)' }] },
            { line: 10, explain: 'count(3) needs count(3.left) — but 3 has no left child.', scope: 'count(null)', vars: [{ name: 'n', value: 'null' }] },
            { line: 9, explain: 'null → return 0. Empty trees contribute nothing.', scope: 'count(null)', vars: [{ name: 'n', value: 'null' }] },
            { line: 10, explain: 'count(3) now needs count(6).', scope: 'count(6)', vars: [{ name: 'n', value: 'Node(6)' }] },
            { line: 10, explain: 'Both children of 6 are null → 1 + 0 + 0 = 1.', scope: 'count(6)', vars: [{ name: 'n', value: 'Node(6)' }] },
            { line: 10, explain: 'count(3) assembles: 1 + 0 + 1 = 2.', scope: 'count(3)', vars: [{ name: 'n', value: 'Node(3)' }] },
            { line: 10, explain: 'count(8) assembles: 1 + count(3)=2 + count(10)=1 → 4.', scope: 'count(8)', vars: [{ name: 'n', value: 'Node(8)' }] },
            { line: 18, explain: 'Print the total — four nodes, no loop anywhere.', scope: 'main', vars: [{ name: 'root', value: '3-6 under 8, 10 right' }], out: '4 nodes' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Inorder in motion',
      caption: 'Left, node, right — on a BST this order comes out perfectly sorted.',
      preset: 'tree',
      initial: {
        note: 'Inorder(50): the rule is left subtree, then the node, then the right subtree — 50 waits.',
        nodes: [
          { id: 'a', label: '50', x: 50, y: 12, state: 'active' },
          { id: 'b', label: '27', x: 26, y: 45 },
          { id: 'c', label: '74', x: 74, y: 45 },
          { id: 'd', label: '13', x: 12, y: 80 },
          { id: 'e', label: '89', x: 88, y: 80 },
        ],
        edges: [
          { from: 'a', to: 'b' },
          { from: 'a', to: 'c' },
          { from: 'b', to: 'd' },
          { from: 'c', to: 'e' },
        ],
      },
      steps: [
        { note: 'inorder(50) descends left: 27 is next.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'active' }, { id: 'b', label: '27', x: 26, y: 45, state: 'active' }, { id: 'c', label: '74', x: 74, y: 45 }, { id: 'd', label: '13', x: 12, y: 80 }, { id: 'e', label: '89', x: 88, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'active' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd' }, { from: 'c', to: 'e' }] },
        { note: 'inorder(27) descends left again: 13.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'active' }, { id: 'b', label: '27', x: 26, y: 45, state: 'active' }, { id: 'c', label: '74', x: 74, y: 45 }, { id: 'd', label: '13', x: 12, y: 80, state: 'active' }, { id: 'e', label: '89', x: 88, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'active' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd', state: 'active' }, { from: 'c', to: 'e' }] },
        { note: '13 has no left child → visit 13. Output: 13.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'active' }, { id: 'b', label: '27', x: 26, y: 45, state: 'active' }, { id: 'c', label: '74', x: 74, y: 45 }, { id: 'd', label: '13', x: 12, y: 80, state: 'done' }, { id: 'e', label: '89', x: 88, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'active' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd', state: 'done' }, { from: 'c', to: 'e' }], output: ['13'] },
        { note: 'Back at 27 — after left comes the node itself. Output: 27.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'active' }, { id: 'b', label: '27', x: 26, y: 45, state: 'done' }, { id: 'c', label: '74', x: 74, y: 45 }, { id: 'd', label: '13', x: 12, y: 80, state: 'done' }, { id: 'e', label: '89', x: 88, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd', state: 'done' }, { from: 'c', to: 'e' }], output: ['13', '27'] },
        { note: '27 has no right child → return to 50, which now visits itself. Output: 50.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 26, y: 45, state: 'done' }, { id: 'c', label: '74', x: 74, y: 45 }, { id: 'd', label: '13', x: 12, y: 80, state: 'done' }, { id: 'e', label: '89', x: 88, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c' }, { from: 'b', to: 'd', state: 'done' }, { from: 'c', to: 'e' }], output: ['13', '27', '50'] },
        { note: 'inorder(50) goes right: descend to 74.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 26, y: 45, state: 'done' }, { id: 'c', label: '74', x: 74, y: 45, state: 'active' }, { id: 'd', label: '13', x: 12, y: 80, state: 'done' }, { id: 'e', label: '89', x: 88, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'active' }, { from: 'b', to: 'd', state: 'done' }, { from: 'c', to: 'e' }] },
        { note: '74 has no left child → visit 74. Output: 74.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 26, y: 45, state: 'done' }, { id: 'c', label: '74', x: 74, y: 45, state: 'done' }, { id: 'd', label: '13', x: 12, y: 80, state: 'done' }, { id: 'e', label: '89', x: 88, y: 80 }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'c', to: 'e' }], output: ['13', '27', '50', '74'] },
        { note: 'Right of 74 is 89 — no left child → visit 89. Output: 89.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 26, y: 45, state: 'done' }, { id: 'c', label: '74', x: 74, y: 45, state: 'done' }, { id: 'd', label: '13', x: 12, y: 80, state: 'done' }, { id: 'e', label: '89', x: 88, y: 80, state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'c', to: 'e', state: 'done' }], output: ['13', '27', '50', '74', '89'] },
        { note: 'Inorder of a BST is sorted: 13 27 50 74 89 — the property exams love.', nodes: [{ id: 'a', label: '50', x: 50, y: 12, state: 'done' }, { id: 'b', label: '27', x: 26, y: 45, state: 'done' }, { id: 'c', label: '74', x: 74, y: 45, state: 'done' }, { id: 'd', label: '13', x: 12, y: 80, state: 'done' }, { id: 'e', label: '89', x: 88, y: 80, state: 'done' }], edges: [{ from: 'a', to: 'b', state: 'done' }, { from: 'a', to: 'c', state: 'done' }, { from: 'b', to: 'd', state: 'done' }, { from: 'c', to: 'e', state: 'done' }], output: ['13 27 50 74 89'] },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Height by recursion — Math.max picks the deeper subtree at every node.',
      file: 'Predict.java',
      hint: 'height(null) is 0 and every node adds 1 for its own edge. The longest root-to-leaf path wins.',
      code: `public class Predict {
    static class Node {
        int val;
        Node left, right;
        Node(int v) { val = v; }
    }

    static int height(Node n) {
        if (n == null) return 0;
        return 1 + Math.max(height(n.left), height(n.right));
    }

    public static void main(String[] args) {
        Node a = new Node(1);
        a.left = new Node(2);
        a.left.left = new Node(4);
        a.right = new Node(3);
        System.out.println(height(a));
    }
}`,
      output: ['3'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'root', right: 'The top node — the only one with no parent' },
        { left: 'leaf', right: 'A node with zero children' },
        { left: 'n - 1 edges', right: 'A tree with n nodes always has exactly this many edges' },
        { left: 'inorder', right: 'left → node → right — sorted output on a BST' },
        { left: 'level order', right: 'BFS with a queue — rows top to bottom' },
        { left: 'height', right: 'Longest root-to-leaf edge count; a lone node has height 0' },
        { left: 'n + 1 nulls', right: 'Empty child links in a binary tree of n nodes' },
        { left: 'base case', right: 'if (n == null) return — the recursion floor' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A tree with n nodes has n - 1 edges and n + 1 null child links.',
        'Every recursive traversal needs the null base case — it is the floor of the recursion.',
        'Inorder = left, node, right; preorder = node first; postorder = node last.',
        'Level order is the odd one out: a queue instead of recursion.',
        'Height counts edges on the longest root-to-leaf path — recursion with Math.max.',
        'Most tree problems are one-liners once you trust 1 + f(left) + f(right).',
      ],
    },
  ],
};
