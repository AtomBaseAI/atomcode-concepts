import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'trees-and-binary-trees',
  title: 'Trees and Binary Trees',
  description:
    'One binary tree, three walks — recursive inorder, a stack-driven preorder and a queue-powered level sweep.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the trees',
      lead: 'A tree is a list that grew branches: one root on top, exactly one path down to every node, and a whole new set of ways to visit the data.',
      points: [
        {
          heading: 'Hierarchy, not a line',
          text: 'Lists and stacks are linear. Trees branch — one root, and every other node has exactly one parent above it.',
        },
        {
          heading: 'Binary = at most two',
          text: 'Each node keeps up to two children, named left and right. That single rule is all a binary tree needs.',
        },
        {
          heading: 'Three DFS orders',
          text: 'Depth-first walks come in three flavours: inorder (left, node, right), preorder (node, left, right), postorder (left, right, node).',
        },
        {
          heading: 'BFS rides a queue',
          text: 'Level-order visits top to bottom, left to right — a deque holds the waiting line of nodes.',
        },
        {
          heading: 'Height and depth',
          text: 'Depth counts edges from the root down to a node; height is the longest root-to-leaf path. Our 7-node tree is 2 edges tall.',
        },
        {
          heading: 'Leaves and None',
          text: 'A leaf has zero children. In Python, missing children are None — the base case every tree recursion stops at.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Inorder in motion',
      caption: 'Left subtree, then the node, then right subtree — recursion visits all seven nodes in a strict order.',
      preset: 'tree',
      initial: {
        note: 'Our tree: 41 on top, 65 to its left, 20 to its right, four leaves below. Inorder = left subtree, node, right subtree. The walk starts at the root.',
        nodes: [
          { id: 'n41', label: '41', x: 50, y: 12 },
          { id: 'n65', label: '65', x: 27, y: 45 },
          { id: 'n20', label: '20', x: 73, y: 45 },
          { id: 'n50', label: '50', x: 12, y: 80 },
          { id: 'n91', label: '91', x: 42, y: 80 },
          { id: 'n32', label: '32', x: 62, y: 80 },
          { id: 'n74', label: '74', x: 88, y: 80 },
        ],
        edges: [
          { from: 'n41', to: 'n65' },
          { from: 'n41', to: 'n20' },
          { from: 'n65', to: 'n50' },
          { from: 'n65', to: 'n91' },
          { from: 'n20', to: 'n32' },
          { from: 'n20', to: 'n74' },
        ],
      },
      steps: [
        {
          note: '41\u2019s left subtree must finish before anything prints — recurse 41 → 65 → 50.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12 },
            { id: 'n65', label: '65', x: 27, y: 45 },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'active' },
            { id: 'n91', label: '91', x: 42, y: 80 },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
        },
        {
          note: '50 is a leaf: no left, no right — visit it. First value printed.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12 },
            { id: 'n65', label: '65', x: 27, y: 45 },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80 },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['50'],
        },
        {
          note: 'Back up: 65\u2019s left side is done — visit 65 itself.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12 },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80 },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['50', '65'],
        },
        {
          note: 'Now 65\u2019s right child: 91 is a leaf — visit it.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12 },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['50', '65', '91'],
        },
        {
          note: '65\u2019s whole subtree is finished. Back at the root: visit 41.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['50', '65', '91', '41'],
        },
        {
          note: 'Only the right subtree remains — descend to 20.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'active' },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['50', '65', '91', '41'],
        },
        {
          note: '20\u2019s left child 32 is a leaf — visit it before 20 itself.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80, state: 'done' },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['50', '65', '91', '41', '32'],
        },
        {
          note: '32 done — visit 20.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'done' },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80, state: 'done' },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['50', '65', '91', '41', '32', '20'],
        },
        {
          note: '20\u2019s right child 74 is a leaf — visit it. All seven done: 50, 65, 91, 41, 32, 20, 74. Structure set the order — not value size.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'done' },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80, state: 'done' },
            { id: 'n74', label: '74', x: 88, y: 80, state: 'done' },
          ],
          output: ['50', '65', '91', '41', '32', '20', '74'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The stack walk',
      caption: 'Preorder with an explicit stack: pop a node, visit it, push right then left — so the left child pops first.',
      nodes: [
        { id: 'start', label: 'stack = [root]', shape: 'round', x: 450, y: 45 },
        { id: 'empty', label: 'stack empty?', shape: 'diamond', x: 450, y: 145 },
        { id: 'fin', label: 'every node visited', shape: 'rect', x: 780, y: 145 },
        { id: 'pop', label: 'node = stack.pop()', shape: 'rect', x: 450, y: 250 },
        { id: 'visit', label: 'visit node — print it', shape: 'rect', x: 450, y: 350 },
        { id: 'right', label: 'node.right?', shape: 'diamond', x: 745, y: 350 },
        { id: 'left', label: 'node.left?', shape: 'diamond', x: 155, y: 350 },
        { id: 'pushr', label: 'push node.right', shape: 'rect', x: 745, y: 465 },
        { id: 'pushl', label: 'push node.left', shape: 'rect', x: 155, y: 465 },
      ],
      edges: [
        { from: 'start', to: 'empty' },
        { from: 'empty', to: 'fin', label: 'yes' },
        { from: 'empty', to: 'pop', label: 'no' },
        { from: 'pop', to: 'visit' },
        { from: 'visit', to: 'right', label: 'right first' },
        { from: 'right', to: 'pushr', label: 'yes' },
        { from: 'right', to: 'left', label: 'no' },
        { from: 'pushr', to: 'left', label: 'then left' },
        { from: 'left', to: 'pushl', label: 'yes' },
        { from: 'left', to: 'empty', label: 'no — loop' },
        { from: 'pushl', to: 'empty', label: 'loop again' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The same three-node tree twice: recursion for inorder, an explicit list-stack for preorder.',
      programs: [
        {
          file: 'inorder.py',
          code: `class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def inorder(node):
    if node is None:
        return
    inorder(node.left)
    print(node.val)
    inorder(node.right)

root = TreeNode(41)
root.left = TreeNode(65)
root.right = TreeNode(20)
inorder(root)`,
          steps: [
            { line: 14, scope: 'module', explain: 'root = TreeNode(41) — the root is born holding 41, with both child links empty.', vars: [{ name: 'root', value: 'val=41, left=None, right=None' }] },
            { line: 15, scope: 'module', explain: 'root.left = TreeNode(65) — 65 hangs off the left branch.', vars: [{ name: 'root', value: 'val=41, left=65, right=None' }] },
            { line: 16, scope: 'module', explain: 'root.right = TreeNode(20) — 20 hangs right. A three-node binary tree.', vars: [{ name: 'root', value: 'val=41, left=65, right=20' }] },
            { line: 17, scope: 'inorder node=41', explain: 'Call inorder(root) — a frame opens with node = the 41 node.', vars: [{ name: 'node', value: 'val=41' }] },
            { line: 10, scope: 'inorder node=41', explain: 'node is 41 — not None. Recurse LEFT first: inorder(node.left) — 65\u2019s frame opens.', vars: [{ name: 'node', value: 'val=41' }] },
            { line: 8, scope: 'inorder node=65', explain: 'node is 65 — not None.', vars: [{ name: 'node', value: 'val=65' }] },
            { line: 10, scope: 'inorder node=65', explain: '65.left is None — that call hits the base case at line 9 and returns instantly, printing nothing.', vars: [{ name: 'node', value: 'val=65' }] },
            { line: 11, scope: 'inorder node=65', explain: '65\u2019s left side is done — print 65.', vars: [{ name: 'node', value: 'val=65' }], out: '65' },
            { line: 12, scope: 'inorder node=65', explain: 'Recurse RIGHT: inorder(None) — the base case returns at once and 65\u2019s frame closes.', vars: [{ name: 'node', value: 'val=65' }] },
            { line: 11, scope: 'inorder node=41', explain: 'Back in the root\u2019s frame — print 41.', vars: [{ name: 'node', value: 'val=41' }], out: '41' },
            { line: 12, scope: 'inorder node=41', explain: 'Recurse RIGHT: inorder(20) — 20\u2019s frame opens.', vars: [{ name: 'node', value: 'val=41' }] },
            { line: 10, scope: 'inorder node=20', explain: '20.left is None — the base case returns instantly again.', vars: [{ name: 'node', value: 'val=20' }] },
            { line: 11, scope: 'inorder node=20', explain: 'print 20.', vars: [{ name: 'node', value: 'val=20' }], out: '20' },
            { line: 12, scope: 'inorder node=20', explain: '20.right is None — base case returns; every frame unwinds.', vars: [{ name: 'node', value: 'val=20' }] },
            { line: 17, scope: 'module', explain: 'inorder(root) is done — the console read 65, 41, 20: left subtree, then root, then right subtree.', vars: [{ name: 'root', value: 'val=41, left=65, right=20' }] },
          ],
        },
        {
          file: 'preorder.py',
          code: `class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def preorder(root):
    stack = [root]
    while stack:
        node = stack.pop()
        print(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)

t = TreeNode(41)
t.left = TreeNode(65)
t.right = TreeNode(20)
preorder(t)`,
          steps: [
            { line: 17, scope: 'module', explain: 't = TreeNode(41) — the same three-node tree as before, rebuilt.', vars: [{ name: 't', value: 'val=41, left=None, right=None' }] },
            { line: 18, scope: 'module', explain: 't.left = TreeNode(65) — 65 hangs left.', vars: [{ name: 't', value: 'val=41, left=65, right=None' }] },
            { line: 19, scope: 'module', explain: 't.right = TreeNode(20) — the tree is ready.', vars: [{ name: 't', value: 'val=41, left=65, right=20' }] },
            { line: 20, scope: 'preorder', explain: 'Call preorder(t) — this walk uses an explicit list as its stack, no recursion.', vars: [{ name: 'root', value: 'val=41' }] },
            { line: 8, scope: 'preorder', explain: 'stack = [41] — the root waits at the top of the stack (the list end).', vars: [{ name: 'root', value: 'val=41' }, { name: 'stack', value: '[41]' }] },
            { line: 10, scope: 'preorder', explain: 'stack is not empty → pop() hands back 41 — node = 41; the stack empties.', vars: [{ name: 'stack', value: '[]' }, { name: 'node', value: 'val=41' }] },
            { line: 11, scope: 'preorder', explain: 'print 41 — preorder always emits the node first.', vars: [{ name: 'stack', value: '[]' }, { name: 'node', value: 'val=41' }], out: '41' },
            { line: 13, scope: 'preorder', explain: '41.right is 20 → push it. RIGHT goes in first so LEFT pops next.', vars: [{ name: 'stack', value: '[20]' }, { name: 'node', value: 'val=41' }] },
            { line: 15, scope: 'preorder', explain: '41.left is 65 → push it too. stack = [20, 65] — 65 sits on top.', vars: [{ name: 'stack', value: '[20, 65]' }, { name: 'node', value: 'val=41' }] },
            { line: 10, scope: 'preorder', explain: 'pop() → node = 65; stack = [20].', vars: [{ name: 'stack', value: '[20]' }, { name: 'node', value: 'val=65' }] },
            { line: 11, scope: 'preorder', explain: 'print 65.', vars: [{ name: 'stack', value: '[20]' }, { name: 'node', value: 'val=65' }], out: '65' },
            { line: 12, scope: 'preorder', explain: '65.right is None — skipped; 65.left is None too (line 14). A leaf pushes nothing.', vars: [{ name: 'stack', value: '[20]' }, { name: 'node', value: 'val=65' }] },
            { line: 10, scope: 'preorder', explain: 'pop() → node = 20; stack = [].', vars: [{ name: 'stack', value: '[]' }, { name: 'node', value: 'val=20' }] },
            { line: 11, scope: 'preorder', explain: 'print 20.', vars: [{ name: 'stack', value: '[]' }, { name: 'node', value: 'val=20' }], out: '20' },
            { line: 9, scope: 'preorder', explain: 'stack is empty → the while loop exits. Preorder read 41, 65, 20 — root, left, right.', vars: [{ name: 'root', value: 'val=41, left=65, right=20' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Level-order sweep',
      caption: 'Same tree, new rule: a queue drains it level by level — parents first, then all four leaves.',
      preset: 'tree',
      initial: {
        note: 'Same tree, new rule: level-order sweeps top to bottom, left to right. A queue holds the waiting line — it starts as [41].',
        nodes: [
          { id: 'n41', label: '41', x: 50, y: 12 },
          { id: 'n65', label: '65', x: 27, y: 45 },
          { id: 'n20', label: '20', x: 73, y: 45 },
          { id: 'n50', label: '50', x: 12, y: 80 },
          { id: 'n91', label: '91', x: 42, y: 80 },
          { id: 'n32', label: '32', x: 62, y: 80 },
          { id: 'n74', label: '74', x: 88, y: 80 },
        ],
        edges: [
          { from: 'n41', to: 'n65' },
          { from: 'n41', to: 'n20' },
          { from: 'n65', to: 'n50' },
          { from: 'n65', to: 'n91' },
          { from: 'n20', to: 'n32' },
          { from: 'n20', to: 'n74' },
        ],
      },
      steps: [
        {
          note: 'Dequeue 41 and visit it. Its children 65 and 20 enqueue — the waiting line is now [65, 20].',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45 },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80 },
            { id: 'n91', label: '91', x: 42, y: 80 },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['41'],
        },
        {
          note: 'Dequeue 65 — visit it. Enqueue its children: the line reads [20, 50, 91].',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45 },
            { id: 'n50', label: '50', x: 12, y: 80 },
            { id: 'n91', label: '91', x: 42, y: 80 },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['41', '65'],
        },
        {
          note: 'Dequeue 20 — visit it. Enqueue 32 and 74: the line reads [50, 91, 32, 74].',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'done' },
            { id: 'n50', label: '50', x: 12, y: 80 },
            { id: 'n91', label: '91', x: 42, y: 80 },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['41', '65', '20'],
        },
        {
          note: 'Dequeue 50 — a leaf, nothing to enqueue. The line is [91, 32, 74].',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'done' },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80 },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['41', '65', '20', '50'],
        },
        {
          note: 'Dequeue 91 — a leaf again. The line is [32, 74].',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'done' },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80 },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['41', '65', '20', '50', '91'],
        },
        {
          note: 'Dequeue 32 — leaf. Only 74 still waits.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'done' },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80, state: 'done' },
            { id: 'n74', label: '74', x: 88, y: 80 },
          ],
          output: ['41', '65', '20', '50', '91', '32'],
        },
        {
          note: 'Dequeue 74 — leaf. The queue is empty: 41, 65, 20, 50, 91, 32, 74 — level by level. FIFO is exactly why BFS finds shortest paths first in graphs.',
          nodes: [
            { id: 'n41', label: '41', x: 50, y: 12, state: 'done' },
            { id: 'n65', label: '65', x: 27, y: 45, state: 'done' },
            { id: 'n20', label: '20', x: 73, y: 45, state: 'done' },
            { id: 'n50', label: '50', x: 12, y: 80, state: 'done' },
            { id: 'n91', label: '91', x: 42, y: 80, state: 'done' },
            { id: 'n32', label: '32', x: 62, y: 80, state: 'done' },
            { id: 'n74', label: '74', x: 88, y: 80, state: 'done' },
          ],
          output: ['41', '65', '20', '50', '91', '32', '74'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Recursion measures the tree: height counts the longest root-to-leaf path in nodes.',
      file: 'predict.py',
      hint: 'height returns 0 for None, so a leaf counts 1. The deepest path here is 7 → 9 → 12 — three nodes. And t.r.r walks right twice: 9, then 12.',
      code: `class N:
    def __init__(self, v, l=None, r=None):
        self.v = v
        self.l = l
        self.r = r

def height(n):
    if n is None:
        return 0
    return 1 + max(height(n.l), height(n.r))

t = N(7, N(3, N(2)), N(9, None, N(12)))
print(height(t))
print(t.r.r.v)`,
      output: ['3', '12'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'root', right: 'The top node — the only one with no parent' },
        { left: 'leaf', right: 'Zero children — 50, 91, 32 and 74 in our tree' },
        { left: 'inorder', right: 'left, node, right — printed 50, 65, 91, 41, 32, 20, 74' },
        { left: 'preorder', right: 'node, left, right — the root prints first' },
        { left: 'postorder', right: 'left, right, node — the root prints last' },
        { left: 'level-order', right: 'Top to bottom, left to right — powered by a queue' },
        { left: 'height', right: 'Longest root-to-leaf path — 3 nodes / 2 edges in our tree' },
        { left: 'None', right: 'A missing child — the base case that stops tree recursion' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A node = value + left link + right link; the root has no parent, leaves have no children.',
        'Missing children are None — the base case every tree recursion stops at.',
        'Inorder: left, node, right. Preorder: node, left, right. Postorder: left, right, node.',
        'DFS uses a stack (the call stack or an explicit list); level-order BFS uses a queue.',
        'Same tree, different walks: 50, 65, 91, 41, 32, 20, 74 inorder vs 41, 65, 20, 50, 91, 32, 74 by level.',
        'Trees model hierarchy — file systems, the DOM, org charts and autocomplete all live in trees.',
      ],
    },
  ],
};
