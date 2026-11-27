import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'doubly-and-circular-linked-lists',
  title: 'Doubly and Circular Linked Lists',
  description:
    'Rewire prev and next to splice 27 into a doubly chain, then chase curr around a ring that never hits None.',
  sections: [
    {
      kind: 'intro',
      title: 'Two-way chains',
      lead: 'Give every node a second pointer and the chain grows a backward gear; point the tail at the head and it becomes a ring with no exit.',
      points: [
        {
          heading: 'Two directions',
          text: 'A DNode stores prev AND next \u2014 walk forward from head or backward from the tail.',
        },
        {
          heading: 'Deletion for free',
          text: 'Hold node n? n.prev.next = n.next and n.next.prev = n.prev \u2014 O(1), no hunt for the predecessor.',
        },
        {
          heading: 'Circular rings',
          text: 'tail.next = head closes the loop \u2014 there is no None, so traversal needs its own stop test.',
        },
        {
          heading: 'Round-robin',
          text: 'Serve curr, advance, repeat: CPU schedulers and board-game turns walk a ring forever.',
        },
        {
          heading: 'The sentinel trick',
          text: 'A dummy head node that never gets deleted erases every empty-list special case.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Splice 27 in order',
      caption: 'Readings 8 \u2194 21 \u2194 34 \u2014 a doubly chain takes four writes to slot 27 in, not two.',
      preset: 'list',
      initial: {
        note: 'Sorted readings 8 \u2194 21 \u2194 34, each node linked BOTH ways. Reading 27 arrives \u2014 it belongs between 21 and 34.',
        cells: [
          { value: '8', sub: 'head' },
          { value: '21' },
          { value: '34' },
        ],
        pointers: [
          { index: 0, label: 'head' },
          { index: 0, label: 'curr' },
        ],
      },
      steps: [
        {
          note: 'curr on 8: peek at curr.next \u2014 21 < 27, so 27 goes further right.',
          cells: [
            { value: '8', state: 'active', sub: 'head' },
            { value: '21' },
            { value: '34' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 0, label: 'curr' },
          ],
        },
        {
          note: 'curr on 21: peek ahead \u2014 34 < 27 is False. Stop. 27 slots in right here, after 21.',
          cells: [
            { value: '8', state: 'dim', sub: 'head' },
            { value: '21', state: 'active' },
            { value: '34' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 1, label: 'curr' },
          ],
        },
        {
          note: 'DNode(27) is born at the edge \u2014 prev and next both None until we wire them.',
          cells: [
            { value: '8', state: 'dim', sub: 'head' },
            { value: '21', state: 'dim' },
            { value: '34' },
            { value: '27', state: 'active' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 1, label: 'curr' },
            { index: 3, label: 'new' },
          ],
        },
        {
          note: 'First the newcomer grabs both neighbours: 27.prev \u2192 21 and 27.next \u2192 34.',
          cells: [
            { value: '8', state: 'dim', sub: 'head' },
            { value: '21', state: 'dim' },
            { value: '27', state: 'active' },
            { value: '34', state: 'compare' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 1, label: 'prev' },
            { index: 2, label: 'new' },
          ],
        },
        {
          note: 'Then the neighbours re-aim: 21.next \u2192 27 and 34.prev \u2192 27. Four writes total \u2014 the doubly tax.',
          cells: [
            { value: '8', state: 'dim', sub: 'head' },
            { value: '21', state: 'compare' },
            { value: '27', state: 'active' },
            { value: '34', state: 'compare' },
          ],
          pointers: [
            { index: 0, label: 'head' },
            { index: 1, label: 'prev' },
            { index: 2, label: 'new' },
          ],
        },
        {
          note: 'Inserted in order \u2014 and from 27 you can now walk either direction, prev or next.',
          cells: [
            { value: '8', state: 'idle', sub: 'head' },
            { value: '21', state: 'idle' },
            { value: '27', state: 'idle' },
            { value: '34', state: 'idle' },
          ],
          pointers: [{ index: 0, label: 'head' }],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Round-robin flow',
      caption: 'A circular list has no None to trip over \u2014 the lap test curr == head does the stopping.',
      nodes: [
        { id: 'start', label: 'curr = head', shape: 'round', x: 450, y: 40 },
        { id: 'serve', label: 'serve curr\u2019s turn', shape: 'rect', x: 450, y: 145 },
        { id: 'adv', label: 'curr = curr.next', shape: 'rect', x: 450, y: 250 },
        { id: 'check', label: 'curr == head?', shape: 'diamond', x: 450, y: 355 },
        { id: 'lap', label: 'lap complete', shape: 'round', x: 780, y: 355 },
      ],
      edges: [
        { from: 'start', to: 'serve' },
        { from: 'serve', to: 'adv' },
        { from: 'adv', to: 'check' },
        { from: 'check', to: 'serve', label: 'no \u2014 next turn' },
        { from: 'check', to: 'lap', label: 'yes \u2014 full lap' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A doubly chain walked backward from the tail \u2014 then a circular roster served exactly one lap.',
      programs: [
        {
          file: 'doubly_build.py',
          code: `class DNode:
    def __init__(self, value):
        self.value = value
        self.prev = None
        self.next = None

a = DNode(10)
b = DNode(25)
c = DNode(40)
a.next = b
b.prev = a
b.next = c
c.prev = b

curr = c
while curr is not None:
    print(curr.value)
    curr = curr.prev`,
          steps: [
            { line: 7, explain: 'a = DNode(10) \u2014 three pointers per node: value, prev, next. All links start as None.', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=None' }] },
            { line: 8, explain: 'b = DNode(25).', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=None' }, { name: 'b', value: 'Node(25) prev=None next=None' }] },
            { line: 9, explain: 'c = DNode(40).', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=None' }, { name: 'b', value: 'Node(25) prev=None next=None' }, { name: 'c', value: 'Node(40) prev=None next=None' }] },
            { line: 10, explain: 'a.next = b \u2014 the forward link: 10 \u2192 25.', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=25' }, { name: 'b', value: 'Node(25) prev=None next=None' }, { name: 'c', value: 'Node(40) prev=None next=None' }] },
            { line: 11, explain: 'b.prev = a \u2014 the back link: 25 \u2192 10. Now it is genuinely doubly linked.', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=25' }, { name: 'b', value: 'Node(25) prev=10 next=None' }, { name: 'c', value: 'Node(40) prev=None next=None' }] },
            { line: 12, explain: 'b.next = c \u2014 forward again: 25 \u2192 40.', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=25' }, { name: 'b', value: 'Node(25) prev=10 next=40' }, { name: 'c', value: 'Node(40) prev=None next=None' }] },
            { line: 13, explain: 'c.prev = b \u2014 None \u2194 10 \u2194 25 \u2194 40 \u2194 None. Every link runs both ways.', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=25' }, { name: 'b', value: 'Node(25) prev=10 next=40' }, { name: 'c', value: 'Node(40) prev=25 next=None' }] },
            { line: 15, explain: 'curr = c \u2014 start at the TAIL: this is a backward scan.', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=25' }, { name: 'b', value: 'Node(25) prev=10 next=40' }, { name: 'c', value: 'Node(40) prev=25 next=None' }, { name: 'curr', value: '\u2192 Node(40)' }] },
            { line: 17, explain: 'Print the tail value first \u2014 backward order.', scope: 'module', vars: [{ name: 'a', value: 'Node(10) prev=None next=25' }, { name: 'b', value: 'Node(25) prev=10 next=40' }, { name: 'c', value: 'Node(40) prev=25 next=None' }, { name: 'curr', value: '\u2192 Node(40)' }], out: '40' },
            { line: 18, explain: 'curr = curr.prev \u2014 the backward hop, impossible in a singly list.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(25)' }] },
            { line: 17, explain: 'Print 25.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(25)' }], out: '25' },
            { line: 18, explain: 'Slide back again \u2014 curr now stands on the 10-node.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(10)' }] },
            { line: 17, explain: 'Print 10.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(10)' }], out: '10' },
            { line: 18, explain: 'curr = a.prev = None \u2192 loop ends. The walk printed 40, 25, 10 \u2014 descending, for free.', scope: 'module', vars: [{ name: 'curr', value: 'None' }] },
          ],
        },
        {
          file: 'circular_ring.py',
          code: `class CNode:
    def __init__(self, value):
        self.value = value
        self.next = None

a = CNode(7)
b = CNode(13)
c = CNode(19)
d = CNode(29)
a.next = b
b.next = c
c.next = d
d.next = a   # close the ring

curr = a
served = []
while len(served) < 4:
    served.append(curr.value)
    curr = curr.next
print(served)
print(curr.value)`,
          steps: [
            { line: 9, explain: 'Four nodes born: 7, 13, 19, 29 \u2014 every next still None.', scope: 'module', vars: [{ name: 'a', value: 'Node(7)' }, { name: 'b', value: 'Node(13)' }, { name: 'c', value: 'Node(19)' }, { name: 'd', value: 'Node(29)' }] },
            { line: 12, explain: 'Forward links: 7 \u2192 13 \u2192 19 \u2192 29 \u2014 so far an ordinary singly chain.', scope: 'module', vars: [{ name: 'a', value: 'Node(7) next=13' }, { name: 'b', value: 'Node(13) next=19' }, { name: 'c', value: 'Node(19) next=29' }, { name: 'd', value: 'Node(29) next=None' }] },
            { line: 13, explain: 'd.next = a \u2014 the ring closes: 29 points HOME to 7. There is no None anywhere now.', scope: 'module', vars: [{ name: 'a', value: 'Node(7) next=13' }, { name: 'b', value: 'Node(13) next=19' }, { name: 'c', value: 'Node(19) next=29' }, { name: 'd', value: 'Node(29) next=7' }] },
            { line: 15, explain: 'curr = a \u2014 the server pointer starts at head.', scope: 'module', vars: [{ name: 'a', value: 'Node(7) next=13' }, { name: 'b', value: 'Node(13) next=19' }, { name: 'c', value: 'Node(19) next=29' }, { name: 'd', value: 'Node(29) next=7' }, { name: 'curr', value: '\u2192 Node(7)' }] },
            { line: 16, explain: 'served = [] \u2014 the lap log.', scope: 'module', vars: [{ name: 'a', value: 'Node(7) next=13' }, { name: 'b', value: 'Node(13) next=19' }, { name: 'c', value: 'Node(19) next=29' }, { name: 'd', value: 'Node(29) next=7' }, { name: 'curr', value: '\u2192 Node(7)' }, { name: 'served', value: '[]' }] },
            { line: 17, explain: 'len(served) = 0 < 4 \u2192 keep serving. The count, not None, ends the lap.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(7)' }, { name: 'served', value: '[]' }] },
            { line: 18, explain: 'Serve 7 \u2014 append its value.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(7)' }, { name: 'served', value: '[7]' }] },
            { line: 19, explain: 'curr = curr.next \u2014 hand the turn to 13.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(13)' }, { name: 'served', value: '[7]' }] },
            { line: 18, explain: 'Serve 13.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(13)' }, { name: 'served', value: '[7, 13]' }] },
            { line: 19, explain: 'Advance to 19.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(19)' }, { name: 'served', value: '[7, 13]' }] },
            { line: 18, explain: 'Serve 19.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(19)' }, { name: 'served', value: '[7, 13, 19]' }] },
            { line: 19, explain: 'Advance to 29.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(29)' }, { name: 'served', value: '[7, 13, 19]' }] },
            { line: 18, explain: 'Serve 29 \u2014 every roster member has had exactly one turn.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(29)' }, { name: 'served', value: '[7, 13, 19, 29]' }] },
            { line: 19, explain: 'curr = curr.next \u2014 and 29.next leads HOME: curr is back on the 7-node, all by itself.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(7)' }, { name: 'served', value: '[7, 13, 19, 29]' }] },
            { line: 20, explain: '4 < 4 is False \u2192 exit the loop and print the lap log.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(7)' }, { name: 'served', value: '[7, 13, 19, 29]' }], out: '[7, 13, 19, 29]' },
            { line: 21, explain: 'print(curr.value) \u2014 one full lap later, curr is exactly where it started.', scope: 'module', vars: [{ name: 'curr', value: '\u2192 Node(7)' }, { name: 'served', value: '[7, 13, 19, 29]' }], out: '7' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'One lap live',
      caption: 'Roster 7 \u2192 13 \u2192 19 \u2192 29 \u2192 7 \u2014 curr never meets None, so the lap test takes over.',
      preset: 'list',
      initial: {
        note: 'A round-robin ring: 7 \u2192 13 \u2192 19 \u2192 29 \u2192 back to 7. curr holds the current turn.',
        cells: [
          { value: '7', sub: 'head' },
          { value: '13' },
          { value: '19' },
          { value: '29', sub: 'tail \u2192 head' },
        ],
        pointers: [{ index: 0, label: 'curr' }],
      },
      steps: [
        {
          note: '7\u2019s turn runs \u2014 serve it, then curr = curr.next.',
          cells: [
            { value: '7', state: 'active', sub: 'head' },
            { value: '13' },
            { value: '19' },
            { value: '29', sub: 'tail \u2192 head' },
          ],
          pointers: [{ index: 0, label: 'curr' }],
        },
        {
          note: '13\u2019s turn \u2014 an ordinary forward hop.',
          cells: [
            { value: '7', state: 'done', sub: 'head' },
            { value: '13', state: 'active' },
            { value: '19' },
            { value: '29', sub: 'tail \u2192 head' },
          ],
          pointers: [{ index: 1, label: 'curr' }],
        },
        {
          note: '19\u2019s turn.',
          cells: [
            { value: '7', state: 'done', sub: 'head' },
            { value: '13', state: 'done' },
            { value: '19', state: 'active' },
            { value: '29', sub: 'tail \u2192 head' },
          ],
          pointers: [{ index: 2, label: 'curr' }],
        },
        {
          note: '29\u2019s turn \u2014 and its next is not None: it points home to 7. That sub-label IS the ring.',
          cells: [
            { value: '7', state: 'done', sub: 'head' },
            { value: '13', state: 'done' },
            { value: '19', state: 'done' },
            { value: '29', state: 'active', sub: 'tail \u2192 head' },
          ],
          pointers: [{ index: 3, label: 'curr' }],
        },
        {
          note: 'One full lap \u2014 curr is back on 7. The stop test is curr == head, never None.',
          cells: [
            { value: '7', state: 'done', sub: 'head' },
            { value: '13', state: 'done' },
            { value: '19', state: 'done' },
            { value: '29', state: 'done', sub: 'tail \u2192 head' },
          ],
          pointers: [{ index: 0, label: 'curr' }],
        },
        {
          note: 'Round-robin handoff: fair, circular, endless \u2014 CPU schedulers and turn-taking games run exactly this loop.',
          cells: [
            { value: '7', state: 'idle', sub: 'head' },
            { value: '13', state: 'idle' },
            { value: '19', state: 'idle' },
            { value: '29', state: 'idle', sub: 'tail \u2192 head' },
          ],
          pointers: [{ index: 0, label: 'curr' }],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Neighbour math with prev and next \u2014 plus one last None.',
      file: 'predict.py',
      hint: 'Walk the pointers carefully: y.prev is 11 and y.next is 33. Chaining .prev twice from z climbs two nodes left. x.prev was never set.',
      code: `class DNode:
    def __init__(self, value):
        self.value = value
        self.prev = None
        self.next = None

x = DNode(11)
y = DNode(22)
z = DNode(33)
x.next = y
y.prev = x
y.next = z
z.prev = y

print(y.prev.value + y.next.value)
print(z.prev.prev.value)
print(x.prev)`,
      output: ['44', '11', 'None'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'prev + next', right: 'A doubly node\u2019s two directions \u2014 backward and forward' },
        { left: 'tail.next = head', right: 'The one line that closes a circular list' },
        { left: 'O(1) delete', right: 'n.prev.next = n.next and n.next.prev = n.prev \u2014 no hunt for the predecessor' },
        { left: 'curr == head', right: 'The lap-complete test \u2014 a ring has no None to stop on' },
        { left: 'sentinel', right: 'A dummy head node that erases empty-list edge cases' },
        { left: 'backward walk', right: 'curr = curr.prev \u2014 the hop a singly list cannot make' },
        { left: 'round-robin', right: 'Serve curr, advance, repeat \u2014 fair sharing in a ring' },
        { left: 'four writes', right: 'A doubly insert rewires new.prev, new.next and both neighbours' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A doubly node carries prev and next \u2014 two pointers, two directions of travel.',
        'Deletion with a known node is O(1): the neighbours splice around it directly.',
        'Circular lists close the ring with tail.next = head \u2014 there is no None to bump into.',
        'Circular traversal stops on curr == head, not on None \u2014 or it never stops.',
        'Round-robin schedulers, repeat playlists and turn-taking games are rings in disguise.',
        'A sentinel (dummy head) erases empty-list and single-node special cases.',
      ],
    },
  ],
};
