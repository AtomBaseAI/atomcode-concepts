import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'doubly-and-circular-linked-lists',
  title: 'Doubly and Circular Linked Lists',
  description:
    'Walk a doubly-linked list forwards and backwards, then ride a circular list whose last node loops back to the first.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'Two upgrades to the singly list: a backward link that makes walks two-directional, and a loop-back edge that removes null from the picture entirely.',
      points: [
        {
          heading: 'Two links per node',
          text: 'A doubly node stores prev AND next. It can hop left or right — a singly node can only ever move forward.',
        },
        {
          heading: 'Both ends are O(1)',
          text: 'Keep head AND tail: addFirst, addLast, removeFirst, removeLast — all constant time, no walking required.',
        },
        {
          heading: 'LinkedList in the JDK',
          text: 'java.util.LinkedList is a doubly-linked list, and it implements Deque — that is why offerFirst and pollLast are O(1) on it.',
        },
        {
          heading: 'Circular = no null',
          text: 'The last node points back to the first. Walks stop by testing curr == start, never curr == null — and a do-while fits naturally.',
        },
        {
          heading: 'Removal needs order',
          text: 'Unlinking a doubly node takes two rewire moves: prev.next = node.next FIRST, then next.prev = node.prev. Wrong order and the chain tears.',
        },
        {
          heading: 'Sentinel nodes',
          text: 'A dummy header node removes the empty-list and head-update special cases — real implementations lean on it, and MCQs love asking why.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Two-way street',
      caption: 'One doubly list: insert at the head, walk to the tail — then walk all the way back via prev.',
      preset: 'list',
      initial: {
        note: 'A doubly linked list — every node stores prev AND next. head sits on 14, tail on 85.',
        cells: [
          { value: '14', sub: 'node 0' }, { value: '63', sub: 'node 1' },
          { value: '29', sub: 'node 2' }, { value: '85', sub: 'node 3' },
        ],
        pointers: [{ index: 0, label: 'head' }, { index: 3, label: 'tail' }],
      },
      steps: [
        {
          note: 'insertAtHead(91), move one: the new node\u2019s next grabs 14.',
          cells: [{ value: '91', sub: 'new' }, { value: '14', sub: 'node 0' }, { value: '63', sub: 'node 1' }, { value: '29', sub: 'node 2' }, { value: '85', sub: 'node 3' }],
          pointers: [{ index: 1, label: 'head' }, { index: 4, label: 'tail' }],
        },
        {
          note: 'move two: head = 91, plus the doubly move — 14.prev = 91. One extra assignment for the backward link.',
          cells: [{ value: '91', sub: 'node 0' }, { value: '14', sub: 'node 1' }, { value: '63', sub: 'node 2' }, { value: '29', sub: 'node 3' }, { value: '85', sub: 'node 4' }],
          pointers: [{ index: 0, label: 'head' }, { index: 4, label: 'tail' }],
        },
        {
          note: 'Forward walk: curr borrows head and lands on 91.',
          cells: [{ value: '91', sub: 'node 0' }, { value: '14', sub: 'node 1' }, { value: '63', sub: 'node 2' }, { value: '29', sub: 'node 3' }, { value: '85', sub: 'node 4' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'curr' }],
        },
        {
          note: '91.next = 14 — hop right.',
          cells: [{ value: '91', state: 'done', sub: 'node 0' }, { value: '14', sub: 'node 1' }, { value: '63', sub: 'node 2' }, { value: '29', sub: 'node 3' }, { value: '85', sub: 'node 4' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'curr' }],
        },
        {
          note: '14.next = 63 — each hop costs one link, same as a singly list.',
          cells: [{ value: '91', state: 'done', sub: 'node 0' }, { value: '14', state: 'done', sub: 'node 1' }, { value: '63', sub: 'node 2' }, { value: '29', sub: 'node 3' }, { value: '85', sub: 'node 4' }],
          pointers: [{ index: 0, label: 'head' }, { index: 2, label: 'curr' }],
        },
        {
          note: '63.next = 29.',
          cells: [{ value: '91', state: 'done', sub: 'node 0' }, { value: '14', state: 'done', sub: 'node 1' }, { value: '63', state: 'done', sub: 'node 2' }, { value: '29', sub: 'node 3' }, { value: '85', sub: 'node 4' }],
          pointers: [{ index: 0, label: 'head' }, { index: 3, label: 'curr' }],
        },
        {
          note: '29.next = 85 — and 85.next is null: the tail found after 5 hops.',
          cells: [{ value: '91', state: 'done', sub: 'node 0' }, { value: '14', state: 'done', sub: 'node 1' }, { value: '63', state: 'done', sub: 'node 2' }, { value: '29', state: 'done', sub: 'node 3' }, { value: '85', sub: 'node 4' }],
          pointers: [{ index: 0, label: 'head' }, { index: 4, label: 'curr' }],
        },
        {
          note: 'Now backwards: 85.prev = 29 — one hop LEFT, no restart from head, no re-walk.',
          cells: [{ value: '91', state: 'done', sub: 'node 0' }, { value: '14', state: 'done', sub: 'node 1' }, { value: '63', state: 'done', sub: 'node 2' }, { value: '29', sub: 'node 3' }, { value: '85', state: 'done', sub: 'node 4' }],
          pointers: [{ index: 3, label: 'curr' }],
        },
        {
          note: '29.prev = 63.',
          cells: [{ value: '91', state: 'done', sub: 'node 0' }, { value: '14', state: 'done', sub: 'node 1' }, { value: '63', sub: 'node 2' }, { value: '29', state: 'done', sub: 'node 3' }, { value: '85', state: 'done', sub: 'node 4' }],
          pointers: [{ index: 2, label: 'curr' }],
        },
        {
          note: '63.prev = 14.',
          cells: [{ value: '91', state: 'done', sub: 'node 0' }, { value: '14', sub: 'node 1' }, { value: '63', state: 'done', sub: 'node 2' }, { value: '29', state: 'done', sub: 'node 3' }, { value: '85', state: 'done', sub: 'node 4' }],
          pointers: [{ index: 1, label: 'curr' }],
        },
        {
          note: '14.prev = 91 — and 91.prev is null: the walk stops at head. Two directions, one structure.',
          cells: [{ value: '91', sub: 'node 0' }, { value: '14', state: 'done', sub: 'node 1' }, { value: '63', state: 'done', sub: 'node 2' }, { value: '29', state: 'done', sub: 'node 3' }, { value: '85', state: 'done', sub: 'node 4' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'curr' }],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Safe removal order',
      caption: 'Deleting a node from a doubly list is two rewires — but the ORDER of those moves decides whether the chain survives.',
      stages: [
        {
          id: 'find',
          label: 'Find the node',
          sub: 'walk from head or tail',
          detail: 'A doubly node can be reached from either direction — start the walk from whichever end is closer.',
        },
        {
          id: 'prevlink',
          label: 'prev.next = node.next',
          sub: 'left neighbour skips right',
          detail: 'Do this FIRST. The left neighbour must jump to the right neighbour before anything else changes — this is the safe update order.',
        },
        {
          id: 'nextlink',
          label: 'next.prev = node.prev',
          sub: 'right neighbour skips left',
          detail: 'The right neighbour\u2019s prev now points past the doomed node. Both neighbours are rewired — the node is bypassed from both sides.',
        },
        {
          id: 'headfix',
          label: 'Head? Move head',
          sub: 'the special case',
          detail: 'If the node IS the head, also run head = node.next — otherwise the list loses its only entry point and every node becomes unreachable.',
        },
        {
          id: 'free',
          label: 'Node unreachable',
          sub: 'GC reclaims it',
          detail: 'No reference points at the removed node anymore — the garbage collector frees its memory. No shifting, no gaps: two assignments total.',
        },
      ],
      finalLabel: 'removed',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A doubly list growing at the tail, then a circular list doing exactly one full lap.',
      programs: [
        {
          file: 'DoublyList.java',
          code: `public class DoublyList {
    static class Node {
        int value;
        Node prev, next;
        Node(int v) { value = v; }
    }
    static Node head, tail;

    static void addBack(int v) {
        Node node = new Node(v);
        node.prev = tail;
        if (tail == null) head = node;
        else tail.next = node;
        tail = node;
    }

    public static void main(String[] args) {
        addBack(31);
        addBack(7);
        addBack(54);
        System.out.println(tail.value);
        System.out.println(tail.prev.value);
        System.out.println(head.prev);
    }
}`,
          steps: [
            { line: 7, explain: 'head = null and tail = null — an empty list at BOTH ends.', scope: 'static init', vars: [{ name: 'head', value: 'null' }, { name: 'tail', value: 'null' }] },
            { line: 18, explain: 'addBack(31): appending to an empty doubly list.', scope: 'addBack', vars: [{ name: 'head', value: 'null' }, { name: 'tail', value: 'null' }, { name: 'v', value: '31' }] },
            { line: 11, explain: 'node.prev = tail (null) — 31 has no left neighbour yet.', scope: 'addBack', vars: [{ name: 'tail', value: 'null' }, { name: 'v', value: '31' }, { name: 'node', value: 'Node(31)' }] },
            { line: 12, explain: 'tail == null is true — the empty-list special case: head = node too.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'null' }, { name: 'v', value: '31' }, { name: 'node', value: 'Node(31)' }] },
            { line: 14, explain: 'tail = node — head and tail both point at 31.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(31)' }, { name: 'v', value: '31' }, { name: 'node', value: 'Node(31)' }] },
            { line: 19, explain: 'addBack(7): v = 7, tail currently on 31.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(31)' }, { name: 'v', value: '7' }] },
            { line: 11, explain: 'node.prev = tail — 7\u2019s left hand grabs 31.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(31)' }, { name: 'v', value: '7' }, { name: 'node', value: 'Node(7)' }] },
            { line: 13, explain: 'tail != null now — the else branch: tail.next = node wires 31 → 7.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(31)' }, { name: 'v', value: '7' }, { name: 'node', value: 'Node(7)' }] },
            { line: 14, explain: 'tail = node — the rear door moves to 7. Chain: 31 ⇄ 7.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(7)' }, { name: 'v', value: '7' }, { name: 'node', value: 'Node(7)' }] },
            { line: 20, explain: 'addBack(54): v = 54, tail on 7.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(7)' }, { name: 'v', value: '54' }] },
            { line: 11, explain: 'node.prev = tail — 54\u2019s left hand grabs 7.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(7)' }, { name: 'v', value: '54' }, { name: 'node', value: 'Node(54)' }] },
            { line: 13, explain: 'tail.next = node — 7\u2019s right hand grabs 54. Both directions wired: 31 ⇄ 7 ⇄ 54.', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(7)' }, { name: 'v', value: '54' }, { name: 'node', value: 'Node(54)' }] },
            { line: 14, explain: 'tail = node — the rear moves to 54. Three nodes, each O(1).', scope: 'addBack', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(54)' }, { name: 'v', value: '54' }, { name: 'node', value: 'Node(54)' }] },
            { line: 21, explain: 'tail.value prints 54 — the newest node sits at the rear.', scope: 'main', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(54)' }], out: '54' },
            { line: 22, explain: 'tail.prev.value prints 7 — one hop BACKWARD, no re-walk from head.', scope: 'main', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(54)' }], out: '7' },
            { line: 23, explain: 'head.prev prints null — the head has no left neighbour; that null is what ends any backward walk.', scope: 'main', vars: [{ name: 'head', value: 'Node(31)' }, { name: 'tail', value: 'Node(54)' }], out: 'null' },
          ],
        },
        {
          file: 'Carousel.java',
          code: `public class Carousel {
    static class Node {
        int seat;
        Node next;
        Node(int s) { seat = s; }
    }

    public static void main(String[] args) {
        Node a = new Node(4);
        Node b = new Node(11);
        a.next = b;
        b.next = a;
        Node curr = a;
        do {
            System.out.println("seat " + curr.seat);
            curr = curr.next;
        } while (curr != a);
        System.out.println("one full lap");
    }
}`,
          steps: [
            { line: 9, explain: 'Node a = new Node(4) — the first cabin.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }] },
            { line: 10, explain: 'Node b = new Node(11).', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }] },
            { line: 11, explain: 'a.next = b — 4 links to 11, as usual.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }] },
            { line: 12, explain: 'b.next = a — the loop-back edge! 11 points at 4; no node\u2019s next is null now.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }] },
            { line: 13, explain: 'curr = a — board the ride at seat 4.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(4)' }] },
            { line: 15, explain: 'A do-while runs its body FIRST — seat 4 prints before any condition is checked.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(4)' }], out: 'seat 4' },
            { line: 16, explain: 'curr = curr.next — the token moves to 11.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(11)' }] },
            { line: 17, explain: 'curr != a: 11 is not the start — true, the lap continues.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(11)' }] },
            { line: 15, explain: 'Seat 11 prints.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(11)' }], out: 'seat 11' },
            { line: 16, explain: 'curr = curr.next — 11\u2019s next LOOPS BACK to a: curr is seat 4 again.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(4)' }] },
            { line: 17, explain: 'curr == a — false at last: the walk ends by REACHING THE START, not by hitting null.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(4)' }] },
            { line: 18, explain: 'Two seats visited, the ring closed exactly once — the circular termination test in action.', scope: 'main', vars: [{ name: 'a', value: 'Node(4)' }, { name: 'b', value: 'Node(11)' }, { name: 'curr', value: 'Node(4)' }], out: 'one full lap' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Riding the ring',
      caption: 'Four seats in a circle — the token never falls off, and a mid-ring deletion closes the gap in O(1).',
      preset: 'list',
      initial: {
        note: 'Four carousel seats in a RING: 23\u2019s next loops back to 6. There is no null anywhere to fall off.',
        cells: [{ value: '6', sub: 'seat' }, { value: '19', sub: 'seat' }, { value: '42', sub: 'seat' }, { value: '23', sub: 'seat' }],
        pointers: [{ index: 0, label: 'curr' }],
      },
      steps: [
        {
          note: 'Serve seat 6 — the token starts wherever the entry pointer sits.',
          cells: [{ value: '6', state: 'active', sub: 'seat' }, { value: '19', sub: 'seat' }, { value: '42', sub: 'seat' }, { value: '23', sub: 'seat' }],
          pointers: [{ index: 0, label: 'curr' }],
        },
        {
          note: 'Token passes down the ring: 6.next = 19.',
          cells: [{ value: '6', state: 'done', sub: 'served' }, { value: '19', state: 'active', sub: 'seat' }, { value: '42', sub: 'seat' }, { value: '23', sub: 'seat' }],
          pointers: [{ index: 1, label: 'curr' }],
        },
        {
          note: 'Seat 19 served.',
          cells: [{ value: '6', state: 'done', sub: 'served' }, { value: '19', state: 'done', sub: 'served' }, { value: '42', state: 'active', sub: 'seat' }, { value: '23', sub: 'seat' }],
          pointers: [{ index: 2, label: 'curr' }],
        },
        {
          note: 'Seat 42 served.',
          cells: [{ value: '6', state: 'done', sub: 'served' }, { value: '19', state: 'done', sub: 'served' }, { value: '42', state: 'done', sub: 'served' }, { value: '23', state: 'active', sub: 'seat' }],
          pointers: [{ index: 3, label: 'curr' }],
        },
        {
          note: 'Seat 23 served — and its next is 6, not null: the wrap-around edge carries the token back to the start.',
          cells: [{ value: '6', state: 'done', sub: 'served' }, { value: '19', state: 'done', sub: 'served' }, { value: '42', state: 'done', sub: 'served' }, { value: '23', state: 'done', sub: 'served' }],
          pointers: [{ index: 0, label: 'curr' }],
        },
        {
          note: 'A second lap needs no special case — circular walks end by testing curr == start, never curr == null.',
          cells: [{ value: '6', state: 'done', sub: 'served' }, { value: '19', state: 'done', sub: 'served' }, { value: '42', state: 'done', sub: 'served' }, { value: '23', state: 'done', sub: 'served' }],
          pointers: [{ index: 1, label: 'curr' }],
        },
        {
          note: 'Seat 42 leaves the ride: 19.next = 23 — its two neighbours link around it. O(1), no shifting, no gap.',
          cells: [{ value: '6', state: 'done', sub: 'served' }, { value: '19', state: 'active', sub: 'seat' }, { value: '23', state: 'idle', sub: 'seat' }],
          pointers: [{ index: 1, label: 'curr' }],
        },
        {
          note: 'The ring closes again: 6 → 19 → 23 → back to 6. Round-robin schedulers and Josephus puzzles run on exactly this.',
          cells: [{ value: '6', state: 'idle', sub: 'seat' }, { value: '19', state: 'idle', sub: 'seat' }, { value: '23', state: 'done', sub: 'ring closed' }],
          pointers: [{ index: 0, label: 'curr' }],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A do-while checks AFTER the body — trace seat by seat before you guess.',
      file: 'Predict.java',
      hint: 'The body runs first unconditionally, then seat is compared to cabins. Watch what seat becomes on the pass where the condition finally fails.',
      code: `public class Predict {
    public static void main(String[] args) {
        int cabins = 5;
        int seat = 1;
        do {
            System.out.println("cabin " + seat);
            seat += 2;
        } while (seat <= cabins);
        System.out.println("last seat tried: " + seat);
    }
}`,
      output: ['cabin 1', 'cabin 3', 'cabin 5', 'last seat tried: 7'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'prev', right: 'The backward link — a doubly node remembers the neighbour before it' },
        { left: 'LinkedList', right: 'The JDK class that is a doubly-linked list AND a Deque' },
        { left: 'Deque', right: 'Double-ended queue interface — addFirst and removeLast are O(1)' },
        { left: 'sentinel', right: 'Dummy node that removes empty-list and head-update special cases' },
        { left: 'prev.next = node.next', right: 'The FIRST rewire when deleting — left neighbour skips right' },
        { left: 'curr == start', right: 'How a circular walk stops — no null exists to test' },
        { left: 'do-while', right: 'Runs the body first, checks after — perfect for one guaranteed lap' },
        { left: 'head AND tail', right: 'Two entry points make both ends of a doubly list O(1)' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A doubly node stores prev and next — walks go forwards AND backwards.',
        'With head AND tail kept, insert and remove at both ends are O(1) — java.util.LinkedList is exactly this.',
        'Delete a doubly node by rewiring prev.next first, then next.prev; move head if the node IS the head.',
        'Circular lists have no null — the last node points back to the first.',
        'Circular walks stop by testing curr == start; a do-while guarantees the first lap happens.',
        'Sentinel (dummy header) nodes erase the empty-list and head-update special cases.',
      ],
    },
  ],
};
