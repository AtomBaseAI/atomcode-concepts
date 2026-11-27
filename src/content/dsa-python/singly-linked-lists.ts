import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'singly-linked-lists',
  title: 'Singly Linked Lists',
  description:
    'Follow head and curr down a chain of nodes \u2014 splice 63 in mid-list, unlink 24, and watch every rewire.',
  sections: [
    {
      kind: 'intro',
      title: 'Node anatomy',
      lead: 'A linked list scatters its values across memory and stitches them together with pointers \u2014 trading random access for instant splicing.',
      points: [
        {
          heading: 'Value + next',
          text: 'Each Node holds a value and a next pointer. That is the whole atom \u2014 no index, no container.',
        },
        {
          heading: 'head is everything',
          text: 'The only named entry point. If a node is unreachable from head, the list has lost it for good.',
        },
        {
          heading: 'None ends the chain',
          text: 'The last node\u2019s next is None \u2014 walking until None is how every traversal stops.',
        },
        {
          heading: 'Splice, don\u2019t shift',
          text: 'Insert after a node = rewire two pointers, O(1). A Python list pays O(n) to shift everything right.',
        },
        {
          heading: 'The price',
          text: 'No random access: the 5th value costs 4 hops. You walk from head every single time.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Build & splice',
      caption: 'Append 41, 17, 88, 5 \u2014 then walk curr to 88 and splice 63 in without losing the tail.',
      preset: 'list',
      initial: {
        note: 'head = None \u2014 an empty chain. Every Node is born with next = None.',
        cells: [],
      },
      steps: [
        {
          note: 'head = Node(41) \u2014 the first node. head stops being None.',
          cells: [{ value: '41', state: 'active' }],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Append 17: walk to the last node (41 \u2014 its next is None) and point it at the newcomer.',
          cells: [
            { value: '41', state: 'idle' },
            { value: '17', state: 'active' },
          ],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Append 88 \u2014 same drill: find the tail, link it. Appending without a tail pointer costs a walk: O(n).',
          cells: [
            { value: '41', state: 'idle' },
            { value: '17', state: 'idle' },
            { value: '88', state: 'active' },
          ],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Append 5. The chain: 41 \u2192 17 \u2192 88 \u2192 5 \u2192 None. head still points at 41.',
          cells: [
            { value: '41', state: 'idle' },
            { value: '17', state: 'idle' },
            { value: '88', state: 'idle' },
            { value: '5', state: 'active' },
          ],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Now insert 63 after 88. curr = head \u2014 the hunt starts at the only entry point.',
          cells: [
            { value: '41', state: 'active' },
            { value: '17', state: 'idle' },
            { value: '88', state: 'idle' },
            { value: '5', state: 'idle' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 0, label: 'curr' },
          ],
        },
        {
          note: '41 is not 88 \u2014 curr = curr.next.',
          cells: [
            { value: '41', state: 'dim' },
            { value: '17', state: 'active' },
            { value: '88', state: 'idle' },
            { value: '5', state: 'idle' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 1, label: 'curr' },
          ],
        },
        {
          note: 'Still not 88 \u2014 one more hop.',
          cells: [
            { value: '41', state: 'dim' },
            { value: '17', state: 'dim' },
            { value: '88', state: 'active' },
            { value: '5', state: 'idle' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 2, label: 'curr' },
          ],
        },
        {
          note: 'curr stands on 88 \u2014 the anchor is found. Node(63) is born at the edge, next = None.',
          cells: [
            { value: '41', state: 'dim' },
            { value: '17', state: 'dim' },
            { value: '88', state: 'active' },
            { value: '5', state: 'idle' },
            { value: '63', state: 'active' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 2, label: 'curr' },
            { index: 4, label: 'new' },
          ],
        },
        {
          note: 'The splice: 63.next = 5 FIRST (grab the tail!), then 88.next = 63. Reversed order and 5 is orphaned forever.',
          cells: [
            { value: '41', state: 'dim' },
            { value: '17', state: 'dim' },
            { value: '88', state: 'compare' },
            { value: '63', state: 'active' },
            { value: '5', state: 'compare' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 2, label: 'curr' },
            { index: 3, label: 'new' },
          ],
        },
        {
          note: 'Inserted between 88 and 5 \u2014 two pointer writes, zero shifting. The walk found the spot in 3 hops.',
          cells: [
            { value: '41', state: 'idle' },
            { value: '17', state: 'idle' },
            { value: '88', state: 'idle' },
            { value: '63', state: 'idle' },
            { value: '5', state: 'idle' },
          ],
          pointers: [{ index: 0, label: 'head' }],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Insert-after flow',
      caption: 'One hunt, two writes \u2014 and the order of those two writes is the whole ballgame.',
      nodes: [
        { id: 'start', label: 'new = Node(63)', shape: 'round', x: 450, y: 40 },
        { id: 'walk', label: 'curr = head', shape: 'rect', x: 450, y: 135 },
        { id: 'found', label: 'curr.value == 88?', shape: 'diamond', x: 450, y: 240 },
        { id: 'adv', label: 'curr = curr.next', shape: 'rect', x: 150, y: 240 },
        { id: 'grab', label: 'new.next = curr.next', shape: 'rect', x: 450, y: 350 },
        { id: 'link', label: 'curr.next = new \u2014 done', shape: 'round', x: 450, y: 455 },
      ],
      edges: [
        { from: 'start', to: 'walk' },
        { from: 'walk', to: 'found' },
        { from: 'found', to: 'adv', label: 'no' },
        { from: 'adv', to: 'found' },
        { from: 'found', to: 'grab', label: 'yes' },
        { from: 'grab', to: 'link', label: 'then' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Build a chain by hand and traverse it \u2014 then insert 63 into a sorted chain with a short hunt.',
      programs: [
        {
          file: 'build_walk.py',
          code: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

head = Node(41)
second = Node(17)
third = Node(88)
head.next = second
second.next = third

curr = head
while curr is not None:
    print(curr.value)
    curr = curr.next`,
          steps: [
            { line: 6, explain: 'head = Node(41) \u2014 __init__ runs: value = 41, next = None.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 None' }] },
            { line: 7, explain: 'second = Node(17) \u2014 another free-floating node, no links yet.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 None' }, { name: 'second', value: 'Node(17) \u2192 None' }] },
            { line: 8, explain: 'third = Node(88) \u2014 three nodes, still unconnected.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 None' }, { name: 'second', value: 'Node(17) \u2192 None' }, { name: 'third', value: 'Node(88) \u2192 None' }] },
            { line: 9, explain: 'head.next = second \u2014 the first link: 41 \u2192 17.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'second', value: 'Node(17) \u2192 None' }, { name: 'third', value: 'Node(88) \u2192 None' }] },
            { line: 10, explain: 'second.next = third \u2014 41 \u2192 17 \u2192 88. The chain exists.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'second', value: 'Node(17) \u2192 88' }, { name: 'third', value: 'Node(88) \u2192 None' }] },
            { line: 12, explain: 'curr = head \u2014 the walk starts at the only entry point.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: '\u2192 Node(41)' }] },
            { line: 13, explain: 'curr is not None \u2192 enter the loop.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: '\u2192 Node(41)' }] },
            { line: 14, explain: 'print(curr.value) \u2014 the first stop on the chain.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: '\u2192 Node(41)' }], out: '41' },
            { line: 15, explain: 'curr = curr.next \u2014 the one-line hop that traverses everything.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: '\u2192 Node(17)' }] },
            { line: 14, explain: 'Print 17.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: '\u2192 Node(17)' }], out: '17' },
            { line: 15, explain: 'Hop to the 88-node.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: '\u2192 Node(88)' }] },
            { line: 14, explain: 'Print 88.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: '\u2192 Node(88)' }], out: '88' },
            { line: 15, explain: 'curr = third.next = None \u2014 the end marker is reached.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: 'None' }] },
            { line: 13, explain: 'curr is None \u2192 the loop exits. One pass touched every node: O(n) traversal.', scope: 'module', vars: [{ name: 'head', value: 'Node(41) \u2192 17' }, { name: 'curr', value: 'None' }] },
          ],
        },
        {
          file: 'insert_sorted.py',
          code: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

def insert_sorted(head, value):
    new = Node(value)
    curr = head
    while curr.next is not None and curr.next.value < value:
        curr = curr.next
    new.next = curr.next
    curr.next = new
    return head

chain = Node(17)
chain.next = Node(41)
chain.next.next = Node(88)
head = insert_sorted(chain, 63)
while head is not None:
    print(head.value)
    head = head.next`,
          steps: [
            { line: 15, explain: 'chain = Node(17) \u2014 a sorted chain grows: 17 \u2192 41 \u2192 88.', scope: 'module', vars: [{ name: 'chain', value: '17 \u2192 41 \u2192 88' }] },
            { line: 18, explain: 'Call insert_sorted(chain, 63) \u2014 a frame opens with head = 17-node, value = 63.', scope: 'insert_sorted', vars: [{ name: 'chain', value: '17 \u2192 41 \u2192 88' }, { name: 'head', value: '\u2192 Node(17)' }, { name: 'value', value: '63' }] },
            { line: 7, explain: 'new = Node(63) \u2014 born dangling, next = None.', scope: 'insert_sorted', vars: [{ name: 'head', value: '\u2192 Node(17)' }, { name: 'value', value: '63' }, { name: 'new', value: 'Node(63) \u2192 None' }] },
            { line: 8, explain: 'curr = head \u2014 the hunt starts at 17.', scope: 'insert_sorted', vars: [{ name: 'head', value: '\u2192 Node(17)' }, { name: 'value', value: '63' }, { name: 'new', value: 'Node(63) \u2192 None' }, { name: 'curr', value: '\u2192 Node(17)' }] },
            { line: 9, explain: 'The hunt: curr.next is 41 and 41 < 63 \u2192 slide; curr.next is 88 and 88 < 63 is False \u2192 stop. 63 belongs between 41 and 88.', scope: 'insert_sorted', vars: [{ name: 'value', value: '63' }, { name: 'new', value: 'Node(63) \u2192 None' }, { name: 'curr', value: '\u2192 Node(41)' }] },
            { line: 11, explain: 'new.next = curr.next \u2014 63 \u2192 88 FIRST. Grab before you cut!', scope: 'insert_sorted', vars: [{ name: 'value', value: '63' }, { name: 'new', value: 'Node(63) \u2192 Node(88)' }, { name: 'curr', value: '\u2192 Node(41)' }] },
            { line: 12, explain: 'curr.next = new \u2014 41 \u2192 63 SECOND. Chain: 17 \u2192 41 \u2192 63 \u2192 88.', scope: 'insert_sorted', vars: [{ name: 'value', value: '63' }, { name: 'new', value: 'Node(63) \u2192 Node(88)' }, { name: 'curr', value: '\u2192 Node(41)' }] },
            { line: 13, explain: 'return head \u2014 the caller gets the (unchanged) head back.', scope: 'insert_sorted', vars: [{ name: 'head', value: '\u2192 Node(17)' }, { name: 'value', value: '63' }, { name: 'new', value: 'Node(63) \u2192 Node(88)' }] },
            { line: 18, explain: 'head = insert_sorted(...) \u2014 63 is in; the chain stays sorted.', scope: 'module', vars: [{ name: 'head', value: '17 \u2192 41 \u2192 63 \u2192 88' }] },
            { line: 20, explain: 'The walk prints from head \u2014 17 first.', scope: 'module', vars: [{ name: 'head', value: '\u2192 Node(17)' }], out: '17' },
            { line: 21, explain: 'head = head.next \u2014 slide to the 41-node.', scope: 'module', vars: [{ name: 'head', value: '\u2192 Node(41)' }] },
            { line: 20, explain: 'Print 41.', scope: 'module', vars: [{ name: 'head', value: '\u2192 Node(41)' }], out: '41' },
            { line: 21, explain: 'Slide to the 63-node \u2014 then 88; the walk prints 63 and 88 as it goes.', scope: 'module', vars: [{ name: 'head', value: '\u2192 Node(63) \u2192 Node(88)' }], out: '63' },
            { line: 21, explain: 'head = 88.next = None \u2192 the loop ends. Sorted insert cost: a short hunt plus two pointer writes.', scope: 'module', vars: [{ name: 'head', value: 'None' }], out: '88' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Delete in motion',
      caption: 'Unlink 24 from 7 \u2192 13 \u2192 24 \u2192 42 \u2014 two fingers, one write, no gap to close.',
      preset: 'list',
      initial: {
        note: 'Target: unlink 24. Two fingers walk the chain \u2014 prev trails curr from the head.',
        cells: [
          { value: '7', sub: 'head' },
          { value: '13' },
          { value: '24' },
          { value: '42' },
        ],
        pointers: [
          { index: 0, label: 'prev' },
          { index: 1, label: 'curr' },
        ],
      },
      steps: [
        {
          note: 'curr checks 13 \u2014 not the target.',
          cells: [
            { value: '7', state: 'active', sub: 'head' },
            { value: '13', state: 'active' },
            { value: '24' },
            { value: '42' },
          ],
          pointers: [
            { index: 0, label: 'prev' },
            { index: 1, label: 'curr' },
          ],
        },
        {
          note: 'Slide both fingers: prev = 13, curr = 24 \u2014 found it.',
          cells: [
            { value: '7', state: 'idle', sub: 'head' },
            { value: '13', state: 'active' },
            { value: '24', state: 'active' },
            { value: '42' },
          ],
          pointers: [
            { index: 1, label: 'prev' },
            { index: 2, label: 'curr' },
          ],
        },
        {
          note: 'One write does it: prev.next = curr.next \u2014 13 now points straight at 42, and 24 drops out of the chain.',
          cells: [
            { value: '7', state: 'idle', sub: 'head' },
            { value: '13', state: 'active' },
            { value: '42', state: 'active' },
          ],
          pointers: [
            { index: 1, label: 'prev' },
            { index: 2, label: 'curr' },
          ],
        },
        {
          note: '24 is unreachable \u2014 Python\u2019s garbage collector frees it. No shifting, no gap: O(1) once you are standing on it.',
          cells: [
            { value: '7', state: 'idle', sub: 'head' },
            { value: '13', state: 'idle' },
            { value: '42', state: 'idle' },
          ],
          pointers: [{ index: 0, label: 'head' }],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Point-chasing without a loop \u2014 and one classic None surprise.',
      file: 'predict.py',
      hint: 'Chaining .next walks the pointers one hop at a time; the last node\u2019s next is None, and print(None) shows the word \u2014 not nothing.',
      code: `class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

n1 = Node(4)
n2 = Node(9)
n3 = Node(15)
n1.next = n2
n2.next = n3

print(n1.next.next.value)
print(n2.next.value + n1.value)
print(n3.next)`,
      output: ['15', '19', 'None'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'Node', right: 'A value plus one next pointer \u2014 the atom of the chain' },
        { left: 'head', right: 'The only named entry point \u2014 lose it and the list is gone' },
        { left: 'None', right: 'The last node\u2019s next \u2014 the end-of-chain marker' },
        { left: 'O(1) head insert', right: 'Rewire two pointers, no shifting \u2014 a Python list pays O(n) for this' },
        { left: 'O(n) access', right: 'The 5th value? Walk 4 links \u2014 no indexing here' },
        { left: 'curr = curr.next', right: 'The one-line hop that traverses the whole chain' },
        { left: 'pointer order bug', right: 'Cutting curr.next before the new node grabs it orphans the rest of the chain' },
        { left: 'prev + curr', right: 'The two-finger walk: one to stand on, one to rewire' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A linked list trades indexing for cheap splicing: O(1) insert/delete once you are standing on the node.',
        'Every node holds a value and a next pointer; the last one points at None.',
        'You must walk from the head \u2014 random access does not exist in a linked list.',
        'Rewire order matters: the new node grabs curr.next first, then curr.next flips to the new node.',
        'head is the only handle; a node unreachable from head is garbage collected.',
        'Python lists store values contiguously; linked lists scatter them and stitch them with pointers.',
      ],
    },
  ],
};
