import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'doubly-and-circular-linked-lists',
  title: 'Doubly and Circular Linked Lists',
  description:
    'Watch head and tail rewire a doubly list in O(1), then follow a ring that loops back onto its own head.',
  sections: [
    {
      kind: 'intro',
      title: 'Why two pointers',
      lead: 'A singly list only knows how to move forward. Give every node a second pointer — prev — and the list can walk both ways, delete without hunting, and even close itself into a ring.',
      points: [
        {
          heading: 'Two pointers per node',
          text: 'A doubly node carries data, next AND prev. prev is the superpower: the list walks backward as easily as forward.',
        },
        {
          heading: 'O(1) at both ends',
          text: 'head and tail pointers mean insert or remove at either end touches a couple of pointers — nothing ever shifts.',
        },
        {
          heading: 'Delete without a hunt',
          text: 'Given a node, its neighbors arrive free via prev and next. Singly lists must walk from head just to find the predecessor.',
        },
        {
          heading: 'The circular twist',
          text: 'Point tail->next back at head and the list becomes a ring with no null — walks stop on p == head instead.',
        },
        {
          heading: 'You already use one',
          text: 'std::list is a doubly linked list; LRU caches, undo history and repeat-mode playlists ride the same shape.',
        },
        {
          heading: 'The price',
          text: 'One extra pointer per node costs memory, and there is still no random access — reaching item i means walking i links.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Move-to-front live',
      caption: 'A recent-files list: newest document at the head. Watch nodes get born wired, unlinked and spliced back — four pointer writes per move.',
      preset: 'list',
      initial: {
        note: 'A recent-files list — the newest document always sits at the head. prev pointers will let us walk it backward too.',
        cells: [],
      },
      steps: [
        {
          note: 'notes.txt opens: the node is born with prev = null and next = null. head and tail both point at it.',
          cells: [{ value: 'notes.txt', state: 'active' }],
          pointers: [{ index: 0, label: 'head' }, { index: 0, label: 'tail' }],
        },
        {
          note: 'slides.ppt opens — newest goes to the front. It is born wired: slides.next = notes (the old head), slides.prev = null.',
          cells: [{ value: 'slides.ppt', state: 'active' }, { value: 'notes.txt', state: 'compare' }],
          pointers: [{ index: 0, label: 'n' }, { index: 1, label: 'head' }, { index: 1, label: 'tail' }],
        },
        {
          note: 'One more wire: notes.prev = slides, then head = slides. Two pointer writes, zero shifting — O(1).',
          cells: [{ value: 'slides.ppt', state: 'done' }, { value: 'notes.txt', state: 'done' }],
          pointers: [{ index: 0, label: 'head', tone: 'good' }, { index: 1, label: 'tail' }],
        },
        {
          note: 'budget.xls opens the same way: born wired to the old head slides, then head = budget.',
          cells: [{ value: 'budget.xls', state: 'active' }, { value: 'slides.ppt', state: 'done' }, { value: 'notes.txt', state: 'done' }],
          pointers: [{ index: 0, label: 'head' }, { index: 2, label: 'tail' }],
        },
        {
          note: 'slides.ppt is opened AGAIN — but it sits in the middle. Its neighbors come free: prev is budget, next is notes.',
          cells: [{ value: 'budget.xls', state: 'done' }, { value: 'slides.ppt', state: 'compare' }, { value: 'notes.txt', state: 'done' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'curr' }, { index: 2, label: 'tail' }],
        },
        {
          note: 'Unlink in two writes: budget.next = notes and notes.prev = budget — slides is bypassed entirely.',
          cells: [{ value: 'budget.xls', state: 'active' }, { value: 'notes.txt', state: 'active' }],
          pointers: [{ index: 0, label: 'head' }, { index: 1, label: 'tail' }],
        },
        {
          note: 'Now splice it at the head, born wired: slides.next = budget (the old head) and slides.prev = null.',
          cells: [{ value: 'slides.ppt', state: 'active' }, { value: 'budget.xls', state: 'compare' }, { value: 'notes.txt', state: 'done' }],
          pointers: [{ index: 0, label: 'n' }, { index: 1, label: 'head' }, { index: 2, label: 'tail' }],
        },
        {
          note: 'head = slides — most-recent-first restored. The whole move-to-front cost four pointer writes.',
          cells: [{ value: 'slides.ppt', state: 'done' }, { value: 'budget.xls', state: 'done' }, { value: 'notes.txt', state: 'done' }],
          pointers: [{ index: 0, label: 'head', tone: 'good' }, { index: 2, label: 'tail' }],
        },
        {
          note: 'Move-to-front is the heartbeat of an LRU cache — and it is only cheap because prev exists. tail->next stays null here.',
          output: ['recents: slides, budget, notes'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Safe relink order',
      caption: 'Inserting 6 between 12 and 37: wire the NEW node first, then touch the neighbors — reverse the order and you lose the right side.',
      stages: [
        {
          id: 'locate',
          label: 'Find the gap',
          sub: 'between 12 and 37',
          detail: 'Walk curr to node 37 — or start from a node you already hold. The gap has a left neighbor (12) and a right neighbor (37).',
        },
        {
          id: 'birth',
          label: 'Born wired',
          sub: '6.prev = 12 · 6.next = 37',
          detail: 'Create the new node with BOTH pointers first. The list is untouched — nothing can be lost yet.',
        },
        {
          id: 'left',
          label: 'Wire the left',
          sub: '12.next = 6',
          detail: 'Now rewire outward: the left node\u2019s next stops pointing at 37 and points at the new node instead.',
        },
        {
          id: 'right',
          label: 'Wire the right',
          sub: '37.prev = 6',
          detail: 'The right node\u2019s prev aims back at the new node. Had you overwritten 12.next first, node 37 would be unreachable.',
        },
        {
          id: 'spliced',
          label: 'Spliced',
          sub: 'four writes total',
          detail: 'No shifting, no copying — a doubly list inserts in O(1) anywhere you already stand.',
        },
      ],
      finalLabel: 'O(1)',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A doubly list built and rewired by hand, then a ring counted the circular way. Nodes render as {data, ←prev, →next}.',
      programs: [
        {
          file: 'doubly.cpp',
          code: `#include <iostream>
using namespace std;
struct Node { int data; Node *prev, *next; };

int main() {
    Node* a = new Node{12, nullptr, nullptr};
    Node* b = new Node{37, a, nullptr};
    Node* c = new Node{55, b, nullptr};
    a->next = b;  b->next = c;
    Node* head = a, *tail = c;

    Node* n = new Node{6, nullptr, head};
    n->next->prev = n;   // old head learns its prev
    head = n;

    for (Node* p = head; p; p = p->next) cout << p->data << endl;
    return 0;
}`,
          steps: [
            { line: 3, explain: 'The Node blueprint: data plus prev and next. That extra prev is what makes the list doubly linked.', scope: 'global', vars: [{ name: 'Node', value: '{int data; Node *prev, *next;}' }] },
            { line: 6, explain: 'Node a is born: data 12, prev null, next null — a lonely one-node list.', scope: 'main', vars: [{ name: 'a', value: '{12, ←null, →null}' }] },
            { line: 7, explain: 'Node b is born with prev already aimed at a — backward wiring happens at birth.', scope: 'main', vars: [{ name: 'a', value: '{12, ←null, →null}' }, { name: 'b', value: '{37, ←12, →null}' }] },
            { line: 8, explain: 'Node c is born with prev aimed at b.', scope: 'main', vars: [{ name: 'a', value: '{12, ←null, →null}' }, { name: 'b', value: '{37, ←12, →null}' }, { name: 'c', value: '{55, ←37, →null}' }] },
            { line: 9, explain: 'Forward links wired: a.next = b and b.next = c. The chain now reads 12 ⇄ 37 ⇄ 55.', scope: 'main', vars: [{ name: 'a', value: '{12, ←null, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }] },
            { line: 10, explain: 'head marks node 12, tail marks node 55 — both ends are O(1) to reach.', scope: 'main', vars: [{ name: 'a', value: '{12, ←null, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 12' }, { name: 'tail', value: '→ 55' }] },
            { line: 12, explain: 'Insert 6 at the front: n is born wired with next = head (node 12) and prev = null.', scope: 'main', vars: [{ name: 'a', value: '{12, ←null, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 12' }, { name: 'tail', value: '→ 55' }, { name: 'n', value: '{6, ←null, →12}' }] },
            { line: 13, explain: 'n->next->prev = n — the old head (12) learns its new prev. Skip this and the backward walk breaks at the front.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 12' }, { name: 'tail', value: '→ 55' }, { name: 'n', value: '{6, ←null, →12}' }] },
            { line: 14, explain: 'head = n — one pointer move and the front insert is done. No shifting, ever.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 6' }, { name: 'tail', value: '→ 55' }, { name: 'n', value: '{6, ←null, →12}' }] },
            { line: 16, explain: 'First pass: p starts at head (6) — 6 prints, then p = p->next lands on 12.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 6' }, { name: 'tail', value: '→ 55' }, { name: 'p', value: '→ 12' }], out: '6' },
            { line: 16, explain: '12 prints; p moves on to 37.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 6' }, { name: 'tail', value: '→ 55' }, { name: 'p', value: '→ 37' }], out: '12' },
            { line: 16, explain: '37 prints; p arrives at the tail node, 55.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 6' }, { name: 'tail', value: '→ 55' }, { name: 'p', value: '→ 55' }], out: '37' },
            { line: 16, explain: '55 prints; then p = p->next is null — the last node\u2019s next really is null.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 6' }, { name: 'tail', value: '→ 55' }, { name: 'p', value: '→ null' }], out: '55' },
            { line: 16, explain: 'p is null — the loop condition fails and the for exits.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 6' }, { name: 'tail', value: '→ 55' }, { name: 'p', value: '→ null' }] },
            { line: 17, explain: 'return 0 — four nodes printed in one forward sweep: 6, 12, 37, 55.', scope: 'main', vars: [{ name: 'a', value: '{12, ←6, →37}' }, { name: 'b', value: '{37, ←12, →55}' }, { name: 'c', value: '{55, ←37, →null}' }, { name: 'head', value: '→ 6' }, { name: 'tail', value: '→ 55' }] },
          ],
        },
        {
          file: 'circular.cpp',
          code: `#include <iostream>
using namespace std;
struct Node { int data; Node *next; };

int main() {
    Node* head = new Node{7, nullptr};
    Node* m = new Node{14, nullptr};
    Node* t = new Node{21, nullptr};
    head->next = m;
    m->next = t;
    t->next = head;      // the ring closes here

    int count = 1;       // head is counted up front
    Node* p = head->next;
    while (p != head) { count++; p = p->next; }
    cout << count << endl;
    return 0;
}`,
          steps: [
            { line: 3, explain: 'A circular node needs only next — the ring shape comes from wiring, not from the struct.', scope: 'global', vars: [{ name: 'Node', value: '{int data; Node *next;}' }] },
            { line: 6, explain: 'head is born holding 7 — its next is null for now.', scope: 'main', vars: [{ name: 'head', value: '{7, →null}' }] },
            { line: 7, explain: 'm is born holding 14.', scope: 'main', vars: [{ name: 'head', value: '{7, →null}' }, { name: 'm', value: '{14, →null}' }] },
            { line: 8, explain: 't is born holding 21.', scope: 'main', vars: [{ name: 'head', value: '{7, →null}' }, { name: 'm', value: '{14, →null}' }, { name: 't', value: '{21, →null}' }] },
            { line: 9, explain: 'head->next = m — the first link of the chain.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →null}' }, { name: 't', value: '{21, →null}' }] },
            { line: 10, explain: 'm->next = t — the chain grows.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →null}' }] },
            { line: 11, explain: 't->next = head — the loop-back edge. The ring is closed: no node ends in null anymore.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }] },
            { line: 13, explain: 'count = 1 — head is counted before the walk starts, because the walk will stop when it returns to head.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }, { name: 'count', value: '1' }] },
            { line: 14, explain: 'p starts one past head, at 14. Starting AT head would end the loop instantly.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }, { name: 'count', value: '1' }, { name: 'p', value: '→ 14' }] },
            { line: 15, explain: '14 != 7 — not home yet: count becomes 2 and p advances to 21.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }, { name: 'count', value: '2' }, { name: 'p', value: '→ 21' }] },
            { line: 15, explain: '21 != 7 — count becomes 3 and p advances onto the head node itself (7).', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }, { name: 'count', value: '3' }, { name: 'p', value: '→ 7' }] },
            { line: 15, explain: 'p == head — the stop test fires and the loop exits. Without this check the ring would spin forever.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }, { name: 'count', value: '3' }, { name: 'p', value: '→ 7' }] },
            { line: 16, explain: 'count = 3 — every ring member counted exactly once.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }, { name: 'count', value: '3' }, { name: 'p', value: '→ 7' }], out: '3' },
            { line: 17, explain: 'return 0 — circular traversal rule: start after head, stop when p == head.', scope: 'main', vars: [{ name: 'head', value: '{7, →14}' }, { name: 'm', value: '{14, →21}' }, { name: 't', value: '{21, →7}' }, { name: 'count', value: '3' }, { name: 'p', value: '→ 7' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'The circular ring',
      caption: 'The same list drawn as a ring: the loop-back edge from tail to head is real, and the walk stops on p == head.',
      preset: 'graph',
      initial: {
        note: 'A circular list of 4 nodes: every next is wired, and the last node\u2019s next points back to head — the ring has no null anywhere.',
        nodes: [
          { id: 'n12', label: '12', sub: 'head', x: 50, y: 12 },
          { id: 'n34', label: '34', x: 85, y: 50 },
          { id: 'n56', label: '56', x: 50, y: 88 },
          { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50 },
        ],
        edges: [
          { from: 'n12', to: 'n34' },
          { from: 'n34', to: 'n56' },
          { from: 'n56', to: 'n78' },
          { from: 'n78', to: 'n12', label: 'loop-back' },
        ],
      },
      steps: [
        {
          note: 'The walk starts at head (12). The plan: follow next until we land back on head.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'active' },
            { id: 'n34', label: '34', x: 85, y: 50 },
            { id: 'n56', label: '56', x: 50, y: 88 },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50 },
          ],
        },
        {
          note: '12 → 34: one hop along the ring.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'done' },
            { id: 'n34', label: '34', x: 85, y: 50, state: 'active' },
            { id: 'n56', label: '56', x: 50, y: 88 },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50 },
          ],
          edges: [
            { from: 'n12', to: 'n34', state: 'active' },
            { from: 'n34', to: 'n56' },
            { from: 'n56', to: 'n78' },
            { from: 'n78', to: 'n12', label: 'loop-back' },
          ],
        },
        {
          note: '34 → 56.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'done' },
            { id: 'n34', label: '34', x: 85, y: 50, state: 'done' },
            { id: 'n56', label: '56', x: 50, y: 88, state: 'active' },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50 },
          ],
          edges: [
            { from: 'n12', to: 'n34', state: 'done' },
            { from: 'n34', to: 'n56', state: 'active' },
            { from: 'n56', to: 'n78' },
            { from: 'n78', to: 'n12', label: 'loop-back' },
          ],
        },
        {
          note: '56 → 78 — the tail node.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'done' },
            { id: 'n34', label: '34', x: 85, y: 50, state: 'done' },
            { id: 'n56', label: '56', x: 50, y: 88, state: 'done' },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50, state: 'active' },
          ],
          edges: [
            { from: 'n12', to: 'n34', state: 'done' },
            { from: 'n34', to: 'n56', state: 'done' },
            { from: 'n56', to: 'n78', state: 'active' },
            { from: 'n78', to: 'n12', label: 'loop-back' },
          ],
        },
        {
          note: '78 → 12 along the loop-back edge. p == head now, so the stop test fires — no null ever appears.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'compare' },
            { id: 'n34', label: '34', x: 85, y: 50, state: 'done' },
            { id: 'n56', label: '56', x: 50, y: 88, state: 'done' },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50, state: 'done' },
          ],
          edges: [
            { from: 'n12', to: 'n34', state: 'done' },
            { from: 'n34', to: 'n56', state: 'done' },
            { from: 'n56', to: 'n78', state: 'done' },
            { from: 'n78', to: 'n12', label: 'loop-back', state: 'active' },
          ],
        },
        {
          note: 'All 4 nodes visited exactly once — circular walks end on p == head, never on p == nullptr.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'done' },
            { id: 'n34', label: '34', x: 85, y: 50, state: 'done' },
            { id: 'n56', label: '56', x: 50, y: 88, state: 'done' },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50, state: 'done' },
          ],
          edges: [
            { from: 'n12', to: 'n34', state: 'done' },
            { from: 'n34', to: 'n56', state: 'done' },
            { from: 'n56', to: 'n78', state: 'done' },
            { from: 'n78', to: 'n12', label: 'loop-back', state: 'done' },
          ],
          output: ['visited 4 nodes'],
        },
        {
          note: 'Remove 34: a singly ring has no prev, so we need its predecessor 12 to reroute — 12.next = 56 skips over it.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'active' },
            { id: 'n34', label: '34', x: 85, y: 50, state: 'dim' },
            { id: 'n56', label: '56', x: 50, y: 88, state: 'active' },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50, state: 'done' },
          ],
          edges: [
            { from: 'n12', to: 'n34', state: 'dim' },
            { from: 'n34', to: 'n56', state: 'dim' },
            { from: 'n56', to: 'n78', state: 'done' },
            { from: 'n78', to: 'n12', label: 'loop-back', state: 'done' },
            { from: 'n12', to: 'n56', state: 'active' },
          ],
        },
        {
          note: '34 is freed — the ring closes up: 12 → 56 → 78 → 12. One reroute, no walk from head.',
          nodes: [
            { id: 'n12', label: '12', sub: 'head', x: 50, y: 12, state: 'done' },
            { id: 'n56', label: '56', x: 50, y: 88, state: 'done' },
            { id: 'n78', label: '78', sub: 'tail', x: 15, y: 50, state: 'done' },
          ],
          edges: [
            { from: 'n56', to: 'n78', state: 'done' },
            { from: 'n78', to: 'n12', label: 'loop-back', state: 'done' },
            { from: 'n12', to: 'n56', state: 'done' },
          ],
        },
        {
          note: 'Round-robin schedulers, repeat-mode playlists and the Josephus problem all live on this ring: start anywhere, stop when you come home.',
          output: ['visited 4 nodes', 'ring size: 3'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A backward walk — only a doubly list can do this.',
      file: 'predict.cpp',
      hint: 'The loop starts at tail and follows prev, so the list prints in reverse. It stops when p becomes null.',
      code: `#include <iostream>
using namespace std;
struct Node { int data; Node *prev, *next; };

int main() {
    Node* a = new Node{4, nullptr, nullptr};
    Node* b = new Node{9, a, nullptr};
    Node* c = new Node{16, b, nullptr};
    a->next = b;  b->next = c;
    Node* tail = c;
    for (Node* p = tail; p; p = p->prev)
        cout << p->data << endl;
    return 0;
}`,
      output: ['16', '9', '4'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'prev', right: 'Points at the previous node — the pointer singly lists do not have' },
        { left: 'tail->next == head', right: 'The one wiring change that turns a list into a ring' },
        { left: 'p == head', right: 'The stop condition for a circular walk — not p == nullptr' },
        { left: 'O(1) insert', right: 'Front or back: a few pointer writes, nothing shifts' },
        { left: 'delete given node', right: 'Relink prev and next around it — no hunt from head needed' },
        { left: 'std::list', right: 'The STL container that is a doubly linked list under the hood' },
        { left: 'LRU cache', right: 'Classic user: a doubly list + hash map evicts in O(1)' },
        { left: 'no random access', right: 'Reaching item i still means walking i links — a[i] does not exist' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A doubly node = data + prev + next; prev is what lets the list walk backward.',
        'head and tail pointers make insert and delete O(1) at both ends.',
        'Safe relink order: wire the NEW node\u2019s prev and next before touching the neighbors.',
        'Circular means tail->next points back to head — stop on p == head, never on null.',
        'Given a node, deletion is O(1): its neighbors come free via prev and next.',
        'std::list is a doubly linked list; LRU caches and round-robin schedulers run on this shape.',
      ],
    },
  ],
};
