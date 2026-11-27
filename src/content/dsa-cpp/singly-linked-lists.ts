import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'singly-linked-lists',
  title: 'Singly Linked Lists',
  description:
    'Build a chain of nodes with O(1) head inserts, walk to the tail, then unlink 23 mid-list — every move is a pointer write.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the chain',
      lead: 'A linked list stores each element in its own node, glued to the next one by a pointer — the chain is held together by addresses, not by memory position.',
      points: [
        {
          heading: 'A node is two things',
          text: 'struct Node { int data; Node* next; } — a value plus the address of the next node, allocated with new.',
        },
        {
          heading: 'head is the list',
          text: 'One pointer to the first node is the only handle. The last node\u2019s next is nullptr — the official end-of-chain sign.',
        },
        {
          heading: 'Head insert is O(1)',
          text: 'Two pointer writes put a new node in front — a vector pays O(n) to shift everything for the same job.',
        },
        {
          heading: 'No random access',
          text: 'Reaching node #5 means hopping five times. v[5] on a vector is one address calculation; lists trade that for flexible linking.',
        },
        {
          heading: 'Where you meet it',
          text: 'Print queues, playlists, undo chains, hash-table buckets and graph adjacency lists are linked nodes under the hood.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Insert at head & tail',
      caption: 'New nodes jump the queue at the head — but appending at the tail means walking the whole chain first.',
      preset: 'list',
      initial: {
        note: 'An empty list — head is nullptr. We will build it one node at a time.',
        cells: [],
        pointers: [],
      },
      steps: [
        {
          note: 'The first node arrives: new Node(41). head moves from nullptr to the new node.',
          cells: [{ value: '41', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Insert 23 at the HEAD: its next grabs 41 first, then head points at 23 — two writes, O(1).',
          cells: [{ value: '23', sub: 'node' }, { value: '41', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Insert 7 at the head the same way — every newcomer jumps straight to the front.',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }],
        },
        {
          note: 'Now append 90 at the TAIL: with no tail pointer we must walk — curr starts at head (7).',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'curr' }],
        },
        {
          note: 'curr->next points at 23 — not nullptr yet, so keep hopping right.',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'curr' }],
        },
        {
          note: 'curr sits on 41 and its next is nullptr — this is the tail.',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 2, label: 'curr' }],
        },
        {
          note: 'tail->next = the new node — 90 joins the end. Head insert was O(1); this walk costs O(n).',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 3, label: 'curr' }],
        },
        {
          note: 'Done: 7 → 23 → 41 → 90 → null. Four nodes, four next pointers, one head.',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }],
          output: ['7 → 23 → 41 → 90 → null'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The 3-move insert',
      caption: 'Starting from 41 → 90, insert 23 at the head. The order of the two pointer writes is everything.',
      stages: [
        {
          id: 'alloc',
          label: 'new Node(23)',
          sub: 'allocate the node',
          detail: 'The new node is born with data 23 and a next pointer that points nowhere useful yet.',
        },
        {
          id: 'link',
          label: 'node->next = head',
          sub: 'grab the old first',
          detail: 'BEFORE touching head, the new node\u2019s next must catch the current first node (41). Link in the wrong order and everything after head is orphaned.',
        },
        {
          id: 'rehead',
          label: 'head = node',
          sub: 'crown the newcomer',
          detail: 'head now aims at 23. The whole insert was two pointer writes — no shifting, no copying, O(1).',
        },
      ],
      finalLabel: '23 → 41 → 90',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Build a list with head inserts and print it — then cut one node out of the middle.',
      programs: [
        {
          file: 'buildList.cpp',
          code: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* head = nullptr;
    int vals[] = {41, 23, 7};
    for (int i = 0; i < 3; i++) {
        Node* node = new Node{vals[i], head};
        head = node;
    }

    for (Node* curr = head; curr != nullptr; curr = curr->next) {
        cout << curr->data << " ";
    }
    cout << endl;
    return 0;
}`,
          steps: [
            { line: 10, scope: 'main', explain: 'head = nullptr — an empty list. The head pointer is the only way in.', vars: [{ name: 'head', value: 'nullptr' }] },
            { line: 11, scope: 'main', explain: 'vals stores the arrival order: 41 first, then 23, then 7.', vars: [{ name: 'head', value: 'nullptr' }, { name: 'vals', value: '{41, 23, 7}' }] },
            { line: 13, scope: 'main', explain: 'i = 0: new Node{41, head} — data 41, next = current head (nullptr). The node is born on the heap.', vars: [{ name: 'i', value: '0' }, { name: 'node', value: '{41, null}' }, { name: 'head', value: 'nullptr' }] },
            { line: 14, scope: 'main', explain: 'head = node — the 41 node is now the first (and only) node.', vars: [{ name: 'i', value: '0' }, { name: 'head', value: '41 → null' }] },
            { line: 13, scope: 'main', explain: 'i = 1: new Node{23, head} — its next grabs the current head (41) before head moves.', vars: [{ name: 'i', value: '1' }, { name: 'node', value: '{23, →41}' }, { name: 'head', value: '41 → null' }] },
            { line: 14, scope: 'main', explain: 'head = node — the list now reads 23 → 41.', vars: [{ name: 'i', value: '1' }, { name: 'head', value: '23 → 41 → null' }] },
            { line: 13, scope: 'main', explain: 'i = 2: new Node{7, →23}.', vars: [{ name: 'i', value: '2' }, { name: 'node', value: '{7, →23}' }, { name: 'head', value: '23 → 41 → null' }] },
            { line: 14, scope: 'main', explain: 'head = node — final chain: 7 → 23 → 41. Head inserts reversed the arrival order.', vars: [{ name: 'head', value: '7 → 23 → 41 → null' }] },
            { line: 17, scope: 'main', explain: 'Traversal: curr = head — pointing at 7.', vars: [{ name: 'curr', value: '→ 7' }, { name: 'head', value: '7 → 23 → 41 → null' }] },
            { line: 18, scope: 'main', explain: 'Print curr->data — 7 hits the screen.', vars: [{ name: 'curr', value: '→ 7' }], out: '7 ' },
            { line: 17, scope: 'main', explain: 'curr = curr->next — hop to 23.', vars: [{ name: 'curr', value: '→ 23' }] },
            { line: 18, scope: 'main', explain: 'Print 23.', vars: [{ name: 'curr', value: '→ 23' }], out: '23 ' },
            { line: 17, scope: 'main', explain: 'curr = curr->next — hop to 41.', vars: [{ name: 'curr', value: '→ 41' }] },
            { line: 18, scope: 'main', explain: 'Print 41.', vars: [{ name: 'curr', value: '→ 41' }], out: '41 ' },
            { line: 17, scope: 'main', explain: 'curr = curr->next is nullptr — the chain ends and the loop stops.', vars: [{ name: 'curr', value: 'nullptr' }] },
            { line: 20, scope: 'main', explain: 'endl ends the line — the console reads "7 23 41 ". main then returns 0.' },
          ],
        },
        {
          file: 'deleteNode.cpp',
          code: `#include <iostream>
using namespace std;
struct Node { int data; Node* next; };

int main() {
    Node* head = new Node{7, new Node{23, new Node{41, nullptr}}};

    // delete the node that holds 23
    Node* prev = head;
    Node* curr = head->next;
    prev->next = curr->next;
    delete curr;

    for (Node* p = head; p != nullptr; p = p->next)
        cout << p->data << " ";
    cout << endl;
    return 0;
}`,
          steps: [
            { line: 6, scope: 'main', explain: 'Three nodes are born on the heap in one line — head aims at 7, and the chain is 7 → 23 → 41 → null.', vars: [{ name: 'head', value: '7 → 23 → 41 → null' }] },
            { line: 9, scope: 'main', explain: 'prev = head — to delete 23 we need the node BEFORE it: prev parks on 7.', vars: [{ name: 'head', value: '7 → 23 → 41 → null' }, { name: 'prev', value: '→ 7' }] },
            { line: 10, scope: 'main', explain: 'curr = head->next — curr points at the victim, 23.', vars: [{ name: 'head', value: '7 → 23 → 41 → null' }, { name: 'prev', value: '→ 7' }, { name: 'curr', value: '→ 23' }] },
            { line: 11, scope: 'main', explain: 'prev->next = curr->next — 7 now points straight at 41. The 23 node is out of the chain.', vars: [{ name: 'head', value: '7 → 41 → null' }, { name: 'prev', value: '→ 7' }, { name: 'curr', value: '→ 23' }] },
            { line: 12, scope: 'main', explain: 'delete curr — the 23 node\u2019s memory goes back to the heap. Nothing points at it any more.', vars: [{ name: 'head', value: '7 → 41 → null' }, { name: 'prev', value: '→ 7' }] },
            { line: 14, scope: 'main', explain: 'Verify with a walk: p = head — pointing at 7.', vars: [{ name: 'p', value: '→ 7' }, { name: 'head', value: '7 → 41 → null' }] },
            { line: 15, scope: 'main', explain: 'Print 7.', vars: [{ name: 'p', value: '→ 7' }], out: '7 ' },
            { line: 14, scope: 'main', explain: 'p = p->next — hop to 41. 7\u2019s next already skips the gap: the chain is clean.', vars: [{ name: 'p', value: '→ 41' }] },
            { line: 15, scope: 'main', explain: 'Print 41.', vars: [{ name: 'p', value: '→ 41' }], out: '41 ' },
            { line: 14, scope: 'main', explain: 'p = p->next is nullptr — traversal ends.', vars: [{ name: 'p', value: 'nullptr' }] },
            { line: 16, scope: 'main', explain: 'endl ends the line — the console reads "7 41 ".', vars: [] },
            { line: 17, scope: 'main', explain: 'return 0 — one comparison, one pointer write, one delete: 23 is gone.' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Traverse & delete',
      caption: 'Deleting 23 needs the node before it — prev parks on 7, curr finds the victim, one write unlinks it.',
      preset: 'list',
      initial: {
        note: 'The list reads 7 → 23 → 41 → 90 — goal: delete the node holding 23 without breaking the chain.',
        cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
        pointers: [{ index: 0, label: 'head' }],
      },
      steps: [
        {
          note: 'prev parks on the node BEFORE the target: prev = 7, curr moves to 23.',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'prev' }, { index: 1, label: 'curr' }],
        },
        {
          note: 'curr->data is 23 — the victim found. One comparison here; a search could walk the whole list.',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node', state: 'compare' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'prev' }, { index: 1, label: 'curr' }],
        },
        {
          note: 'The unlink: prev->next = curr->next — 7 now points straight at 41. The chain skips 23.',
          cells: [{ value: '7', sub: 'node' }, { value: '23', sub: 'node', state: 'dim' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'prev' }, { index: 1, label: 'curr' }],
        },
        {
          note: 'delete curr — the 23 node is freed. Three nodes remain.',
          cells: [{ value: '7', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'prev' }],
        },
        {
          note: 'Verify by traversal: curr starts at head — 7 is intact.',
          cells: [{ value: '7', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'curr' }],
        },
        {
          note: 'curr hops to 41 — 7\u2019s next lands exactly where it should.',
          cells: [{ value: '7', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'curr' }],
        },
        {
          note: 'curr hops to 90.',
          cells: [{ value: '7', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 2, label: 'curr' }],
        },
        {
          note: 'curr->next is nullptr — traversal complete: 7 → 41 → 90. Finding costs O(n), unlinking costs O(1).',
          cells: [{ value: '7', sub: 'node' }, { value: '41', sub: 'node' }, { value: '90', sub: 'node' }],
          pointers: [{ index: 0, label: 'head' }, { index: 2, label: 'curr' }],
          output: ['7 → 41 → 90 → null'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Head inserts reverse arrival order — trace every pointer before you guess.',
      file: 'predict.cpp',
      hint: 'Each new node is linked to head BEFORE head moves — so 90 lands first, 12 jumps in front of it, then 48 jumps in front of 12. Count every node until null.',
      code: `#include <iostream>
using namespace std;
struct Node { int data; Node* next; };

int main() {
    Node* head = nullptr;
    int vals[] = {90, 12, 48};
    for (int i = 0; i < 3; i++) head = new Node{vals[i], head};
    int count = 0;
    for (Node* p = head; p != nullptr; p = p->next) count++;
    cout << count << " nodes, first is " << head->data << endl;
    return 0;
}`,
      output: ['3 nodes, first is 48'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'head', right: 'The only named handle into the chain — lose it and every node is lost' },
        { left: 'Node', right: '{ int data; Node* next; } — a value plus the address of the next node' },
        { left: 'nullptr', right: 'The last node\u2019s next — the official end-of-chain sign' },
        { left: 'head insert', right: 'node->next = head; head = node; — two writes, O(1)' },
        { left: 'tail insert', right: 'O(n) without a tail pointer — walk the whole chain to find the end' },
        { left: 'unlink', right: 'prev->next = curr->next — the node between them leaves the chain' },
        { left: 'no v[i]', right: 'No random access — node #5 costs five next-hops, O(n)' },
        { left: 'traverse', right: 'for (Node* p = head; p; p = p->next) — visit every node until null' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A node is data + next: the chain is held together by addresses, not by memory position.',
        'Link the new node to head BEFORE moving head — the reverse order orphans the rest of the list.',
        'Insert at head is O(1); insert at tail is O(n) unless you also keep a tail pointer.',
        'Deleting node X needs the node before it: prev->next = curr->next, then delete curr.',
        'No random access — the k-th node costs k hops. Vectors buy O(1) indexing with contiguous memory.',
        'Traverse with for (Node* p = head; p; p = p->next) — it is the only way to visit nodes.',
      ],
    },
  ],
};
