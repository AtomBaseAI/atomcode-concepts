import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'singly-linked-lists',
  title: 'Singly Linked Lists',
  description:
    'Follow head and curr along a node chain — insert at the front in two moves and watch a middle node get bypassed.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'A linked list trades instant indexing for painless growth: each node knows only the next node, and every operation is just pointer rewiring.',
      points: [
        {
          heading: 'A chain of nodes',
          text: 'Each Node holds one value and one next reference. There is no underlying array — the list exists only through its links.',
        },
        {
          heading: 'head is everything',
          text: 'The single named reference into the chain. Lose head and every node after it becomes unreachable — the garbage collector cannot save you.',
        },
        {
          heading: 'null ends the walk',
          text: 'The last node\u2019s next is null. Every traversal loops while curr != null, then hops onto null to stop.',
        },
        {
          heading: 'Fast at the front',
          text: 'Insert at head is two pointer moves — O(1) whether the list holds 3 nodes or 3 million.',
        },
        {
          heading: 'Slow in the middle',
          text: 'Reaching position i costs i hops — O(n). ArrayList.get(i) is instant; LinkedList.get(i) walks the chain, hop by hop.',
        },
        {
          heading: 'No shifting, ever',
          text: 'Arrays shove elements aside to insert; a list rewires two links instead. That is the trade for giving up random access.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Traverse & search',
      caption: 'Six cached pages in a chain — finding 41 means walking from head, there are no shortcuts.',
      preset: 'list',
      initial: {
        note: 'A 6-node chain — we are looking for 41. No indexes exist, so curr borrows head\u2019s reference and starts walking.',
        cells: [
          { value: '18', sub: 'pos 0' }, { value: '33', sub: 'pos 1' }, { value: '7', sub: 'pos 2' },
          { value: '52', sub: 'pos 3' }, { value: '41', sub: 'pos 4' }, { value: '26', sub: 'pos 5' },
        ],
        pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'curr' }],
      },
      steps: [
        {
          note: 'curr.value is 18 — not 41. The only way forward is the link: curr = curr.next.',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', sub: 'pos 1' }, { value: '7', sub: 'pos 2' }, { value: '52', sub: 'pos 3' }, { value: '41', sub: 'pos 4' }, { value: '26', sub: 'pos 5' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'curr' }],
        },
        {
          note: '33 is not 41 — hop again.',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', state: 'dim', sub: 'pos 1' }, { value: '7', sub: 'pos 2' }, { value: '52', sub: 'pos 3' }, { value: '41', sub: 'pos 4' }, { value: '26', sub: 'pos 5' }],
          pointers: [{ index: 0, label: 'head' }, { index: 2, label: 'curr' }],
        },
        {
          note: '7 is not 41.',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', state: 'dim', sub: 'pos 1' }, { value: '7', state: 'dim', sub: 'pos 2' }, { value: '52', sub: 'pos 3' }, { value: '41', sub: 'pos 4' }, { value: '26', sub: 'pos 5' }],
          pointers: [{ index: 0, label: 'head' }, { index: 3, label: 'curr' }],
        },
        {
          note: '52 is not 41 either — four hops down, still no match.',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', state: 'dim', sub: 'pos 1' }, { value: '7', state: 'dim', sub: 'pos 2' }, { value: '52', state: 'dim', sub: 'pos 3' }, { value: '41', sub: 'pos 4' }, { value: '26', sub: 'pos 5' }],
          pointers: [{ index: 0, label: 'head' }, { index: 4, label: 'curr' }],
        },
        {
          note: '41 vs 41 — match at position 4!',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', state: 'dim', sub: 'pos 1' }, { value: '7', state: 'dim', sub: 'pos 2' }, { value: '52', state: 'dim', sub: 'pos 3' }, { value: '41', state: 'compare', sub: 'pos 4' }, { value: '26', sub: 'pos 5' }],
          pointers: [{ index: 0, label: 'head' }, { index: 4, label: 'curr' }],
        },
        {
          note: 'Found it after visiting 5 nodes. List search is O(n) — no index, no shortcut.',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', state: 'dim', sub: 'pos 1' }, { value: '7', state: 'dim', sub: 'pos 2' }, { value: '52', state: 'dim', sub: 'pos 3' }, { value: '41', state: 'done', sub: 'pos 4' }, { value: '26', sub: 'pos 5' }],
          pointers: [{ index: 4, label: 'found', tone: 'good' }],
          output: ['found 41 at pos 4'],
        },
        {
          note: 'Keep hopping to prove where the walk ends: curr moves to 26.',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', state: 'dim', sub: 'pos 1' }, { value: '7', state: 'dim', sub: 'pos 2' }, { value: '52', state: 'dim', sub: 'pos 3' }, { value: '41', state: 'done', sub: 'pos 4' }, { value: '26', state: 'active', sub: 'pos 5' }],
          pointers: [{ index: 5, label: 'curr' }],
        },
        {
          note: '26.next is null — the terminator. Every list walk lives and dies by this check.',
          cells: [{ value: '18', state: 'dim', sub: 'pos 0' }, { value: '33', state: 'dim', sub: 'pos 1' }, { value: '7', state: 'dim', sub: 'pos 2' }, { value: '52', state: 'dim', sub: 'pos 3' }, { value: '41', state: 'done', sub: 'pos 4' }, { value: '26', state: 'dim', sub: 'pos 5' }],
          pointers: [{ index: 5, label: 'null?', tone: 'bad' }],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The traversal flow',
      caption: 'The while (curr != null) loop — the only way to move through a singly linked list.',
      nodes: [
        { id: 's', label: 'curr = head', shape: 'round', x: 450, y: 45 },
        { id: 't', label: 'curr != null ?', shape: 'diamond', x: 450, y: 165 },
        { id: 'd', label: 'traversal over', shape: 'rect', x: 780, y: 165 },
        { id: 'v', label: 'read curr.value', shape: 'rect', x: 450, y: 290 },
        { id: 'h', label: 'curr = curr.next', shape: 'rect', x: 450, y: 410 },
      ],
      edges: [
        { from: 's', to: 't' },
        { from: 't', to: 'd', label: 'no' },
        { from: 't', to: 'v', label: 'yes' },
        { from: 'v', to: 'h' },
        { from: 'h', to: 't' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Building a chain by head insertion, then counting it — every move is a pointer assignment.',
      programs: [
        {
          file: 'BuildList.java',
          code: `public class BuildList {
    static class Node {
        int value;
        Node next;
        Node(int v) { value = v; }
    }
    static Node head;

    static void insertAtHead(int v) {
        Node node = new Node(v);
        node.next = head;
        head = node;
    }

    public static void main(String[] args) {
        insertAtHead(30);
        insertAtHead(45);
        insertAtHead(12);
        System.out.println(head.value);
        System.out.println(head.next.value);
    }
}`,
          steps: [
            { line: 7, explain: 'head = null — an empty list. This one reference is the only way into the chain.', scope: 'static init', vars: [{ name: 'head', value: 'null' }] },
            { line: 16, explain: 'main calls insertAtHead(30) — a frame opens with v = 30.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'null' }, { name: 'v', value: '30' }] },
            { line: 10, explain: 'new Node(30) allocates the node on the heap; its next field is still null.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'null' }, { name: 'v', value: '30' }, { name: 'node', value: 'Node(30)' }] },
            { line: 11, explain: 'node.next = head (null) — 30 will be the last node of the chain.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'null' }, { name: 'v', value: '30' }, { name: 'node', value: 'Node(30)' }] },
            { line: 12, explain: 'head = node — the list is now the single node 30.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'Node(30)' }, { name: 'v', value: '30' }, { name: 'node', value: 'Node(30)' }] },
            { line: 17, explain: 'insertAtHead(45): the new node grows IN FRONT of 30.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'Node(30)' }, { name: 'v', value: '45' }] },
            { line: 11, explain: 'node.next = head — 45 now points at 30.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'Node(30)' }, { name: 'v', value: '45' }, { name: 'node', value: 'Node(45)' }] },
            { line: 12, explain: 'head = node — head is 45; the chain reads 45 → 30.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'Node(45)' }, { name: 'v', value: '45' }, { name: 'node', value: 'Node(45)' }] },
            { line: 18, explain: 'insertAtHead(12) — v = 12, same two moves again.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'Node(45)' }, { name: 'v', value: '12' }] },
            { line: 11, explain: '12\u2019s next grabs the current head: 12 → 45 → 30.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'Node(45)' }, { name: 'v', value: '12' }, { name: 'node', value: 'Node(12)' }] },
            { line: 12, explain: 'head = node — three nodes built with two pointer moves each. O(1) per insert.', scope: 'insertAtHead', vars: [{ name: 'head', value: 'Node(12)' }, { name: 'v', value: '12' }, { name: 'node', value: 'Node(12)' }] },
            { line: 19, explain: 'head.value prints 12 — the NEWEST node, not the first value inserted.', scope: 'main', vars: [{ name: 'head', value: 'Node(12)' }], out: '12' },
            { line: 20, explain: 'head.next.value prints 45 — two hops from head through the chain.', scope: 'main', vars: [{ name: 'head', value: 'Node(12)' }], out: '45' },
          ],
        },
        {
          file: 'CountNodes.java',
          code: `public class CountNodes {
    static class Node {
        int value;
        Node next;
        Node(int v) { value = v; }
    }

    public static void main(String[] args) {
        Node c = new Node(9);
        Node b = new Node(52);
        b.next = c;
        Node a = new Node(24);
        a.next = b;
        int count = 0;
        Node curr = a;
        while (curr != null) {
            count++;
            curr = curr.next;
        }
        System.out.println(count + " nodes");
    }
}`,
          steps: [
            { line: 9, explain: 'Node c = new Node(9) — the last node; its next stays null.', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }] },
            { line: 10, explain: 'Node b = new Node(52) — built in isolation so far.', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }, { name: 'b', value: 'Node(52)' }] },
            { line: 11, explain: 'b.next = c — 52 links to 9.', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }, { name: 'b', value: 'Node(52)' }] },
            { line: 12, explain: 'Node a = new Node(24).', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }, { name: 'b', value: 'Node(52)' }, { name: 'a', value: 'Node(24)' }] },
            { line: 13, explain: 'a.next = b — chain complete from the head side: 24 → 52 → 9.', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }, { name: 'b', value: 'Node(52)' }, { name: 'a', value: 'Node(24)' }] },
            { line: 14, explain: 'count = 0 — the tally starts.', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }, { name: 'b', value: 'Node(52)' }, { name: 'a', value: 'Node(24)' }, { name: 'count', value: '0' }] },
            { line: 15, explain: 'curr = a — traversal always starts at the entry point.', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }, { name: 'b', value: 'Node(52)' }, { name: 'a', value: 'Node(24)' }, { name: 'count', value: '0' }, { name: 'curr', value: 'Node(24)' }] },
            { line: 16, explain: 'curr != null is true — there is still work to do.', scope: 'main', vars: [{ name: 'c', value: 'Node(9)' }, { name: 'b', value: 'Node(52)' }, { name: 'a', value: 'Node(24)' }, { name: 'count', value: '0' }, { name: 'curr', value: 'Node(24)' }] },
            { line: 17, explain: 'count = 1 — node 24 counted.', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '1' }, { name: 'curr', value: 'Node(24)' }] },
            { line: 18, explain: 'curr = curr.next — hop to 52.', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '1' }, { name: 'curr', value: 'Node(52)' }] },
            { line: 17, explain: 'count = 2.', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '2' }, { name: 'curr', value: 'Node(52)' }] },
            { line: 18, explain: 'Hop to 9.', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '2' }, { name: 'curr', value: 'Node(9)' }] },
            { line: 17, explain: 'count = 3.', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '3' }, { name: 'curr', value: 'Node(9)' }] },
            { line: 18, explain: 'curr = curr.next lands on null — the hop off the last node ends the walk.', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '3' }, { name: 'curr', value: 'null' }] },
            { line: 16, explain: 'curr != null is false — the loop exits.', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '3' }, { name: 'curr', value: 'null' }] },
            { line: 20, explain: 'The whole list was touched — counting needs every node, O(n).', scope: 'main', vars: [{ name: 'a', value: 'Node(24)' }, { name: 'b', value: 'Node(52)' }, { name: 'c', value: 'Node(9)' }, { name: 'count', value: '3' }, { name: 'curr', value: 'null' }], out: '3 nodes' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Insert & delete live',
      caption: 'Head insertion in two moves, head deletion in one — then watch why tail insertion is the expensive direction.',
      preset: 'list',
      initial: {
        note: 'Start small: one node holding 50. head is the only named reference into the chain.',
        cells: [{ value: '50', sub: 'node 0' }],
        pointers: [{ index: 0, label: 'head' }],
      },
      steps: [
        {
          note: 'insertAtHead(21), move one: the new node\u2019s next grabs the old head — 21 points at 50.',
          cells: [{ value: '21', sub: 'new' }, { value: '50', sub: 'node 0' }],
          pointers: [{ index: 1, label: 'head' }],
        },
        {
          note: 'move two: head = node — head shifts to 21. Two pointer moves, O(1), however long the list.',
          cells: [{ value: '21', sub: 'node 0' }, { value: '50', sub: 'node 1' }],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'insertAtHead(45), move one: 45\u2019s next grabs 21.',
          cells: [{ value: '45', sub: 'new' }, { value: '21', sub: 'node 0' }, { value: '50', sub: 'node 1' }],
          pointers: [{ index: 1, label: 'head' }],
        },
        {
          note: 'move two: head = node — the chain reads 45 → 21 → 50.',
          cells: [{ value: '45', sub: 'node 0' }, { value: '21', sub: 'node 1' }, { value: '50', sub: 'node 2' }],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Delete the head: head = head.next — 45 is bypassed. No shifting, no gaps, O(1).',
          cells: [{ value: '21', sub: 'node 0' }, { value: '50', sub: 'node 1' }],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Now insert 63 at the TAIL — a singly list has no tail pointer, so curr must walk. curr = head.',
          cells: [{ value: '21', sub: 'node 0' }, { value: '50', sub: 'node 1' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'curr' }],
        },
        {
          note: 'curr.value is 21 and 21.next is not null — keep walking.',
          cells: [{ value: '21', state: 'done', sub: 'node 0' }, { value: '50', sub: 'node 1' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'curr' }],
        },
        {
          note: '50.next is null — curr holds the last node. Link it: curr.next = new Node(63).',
          cells: [{ value: '21', state: 'done', sub: 'node 0' }, { value: '50', state: 'active', sub: 'node 1' }, { value: '63', sub: 'new' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'curr' }],
        },
        {
          note: 'Tail insert done — but it cost a full walk, O(n). The front stays the cheap direction in a singly list.',
          cells: [{ value: '21', state: 'idle', sub: 'node 0' }, { value: '50', state: 'idle', sub: 'node 1' }, { value: '63', state: 'done', sub: 'node 2' }],
          pointers: [{ index: 0, label: 'head' }, { index: 2, label: 'tail', tone: 'good' }],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Chained next expressions build the list — then the counter walks it.',
      file: 'Predict.java',
      hint: 'head.next is the second node, head.next.next the third. The loop counts every node until curr lands on null.',
      code: `public class Predict {
    static class Node {
        int value;
        Node next;
        Node(int v) { value = v; }
    }

    public static void main(String[] args) {
        Node head = new Node(3);
        head.next = new Node(8);
        head.next.next = new Node(15);
        Node curr = head;
        int count = 0;
        while (curr != null) {
            count++;
            curr = curr.next;
        }
        System.out.println(count);
        System.out.println(head.next.next.value);
    }
}`,
      output: ['3', '15'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'head', right: 'The only named entry point — lose it and the whole chain is gone' },
        { left: 'node.next', right: 'The link to the following node — null marks the end' },
        { left: 'new Node(v)', right: 'Heap object holding one value plus a link' },
        { left: 'O(1) front insert', right: 'Two pointer moves: node.next = head; head = node' },
        { left: 'O(n) get(i)', right: 'list.get(5000) walks 5000 links — arrays index directly' },
        { left: 'save next', right: 'Node saved = curr.next — grab it before rewiring or it is lost' },
        { left: 'accidental cycle', right: 'Forget to null out a link and traversal loops forever' },
        { left: 'curr != null', right: 'The condition every singly-list traversal loop checks' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A singly linked list is nodes + one head reference — there is no underlying array.',
        'Head insert and head delete are O(1): two pointer moves, nothing shifts.',
        'Reaching position i costs i hops — LinkedList.get(i) is O(n), unlike array indexing.',
        'Every traversal is while (curr != null), hopping with curr = curr.next.',
        'Save curr.next before rewiring a node — one lost link and the rest of the chain is unreachable.',
        'Losing head loses the list; an accidental cycle makes traversal run forever.',
      ],
    },
  ],
};
