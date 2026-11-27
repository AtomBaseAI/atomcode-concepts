import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'queues-and-deques',
  title: 'Queues and Deques',
  description:
    'Watch a print queue drain in strict FIFO order, then chase window maxima through an array with a deque.',
  sections: [
    {
      kind: 'intro',
      title: 'Why queues win',
      lead: 'A queue is the patient sibling of the stack: values leave in exactly the order they arrived — and deques let both ends move at once.',
      points: [
        {
          heading: 'FIFO rule',
          text: 'Enqueue 27, 14, 33 and the first dequeue hands back 27 — First In, First Out, no exceptions.',
        },
        {
          heading: 'The circular trick',
          text: 'A ring buffer reuses freed slots: advance with (rear + 1) % N, so rear wraps 2 → 0 on a 3-slot queue.',
        },
        {
          heading: 'Deque = both ends',
          text: 'std::deque offers push_front, push_back, pop_front and pop_back — every one of them O(1).',
        },
        {
          heading: 'The BFS engine',
          text: 'Level-order graph search is a queue in disguise: the nearest unvisited nodes always leave first.',
        },
        {
          heading: 'Where you meet it',
          text: 'Print spoolers, task schedulers, ticket lines and the sliding-window maximum all queue up.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'FIFO in motion',
      caption: 'One door in, one door out — watch jobs leave in exactly the order they arrived.',
      preset: 'queue',
      initial: {
        note: 'An empty print queue — jobs arrive at the rear and leave from the front.',
        cells: [],
      },
      steps: [
        {
          note: 'Job 27 arrives — with one element, front and rear both point at it.',
          cells: [{ value: '27', sub: 'job' }],
          pointers: [
            { index: 0, label: 'front' },
            { index: 0, label: 'rear' },
          ],
        },
        {
          note: 'Job 14 lines up behind 27 — only the rear pointer moves.',
          cells: [
            { value: '27', sub: 'job' },
            { value: '14', sub: 'job' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'Job 33 joins at the rear. Nothing ahead of it ever shifts.',
          cells: [
            { value: '27', sub: 'job' },
            { value: '14', sub: 'job' },
            { value: '33', sub: 'job' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 2, label: 'rear' },
          ],
        },
        {
          note: 'Dequeue: 27 leaves from the FRONT — first in, first out.',
          cells: [
            { value: '14', sub: 'job' },
            { value: '33', sub: 'job' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'Job 8 arrives while 14 and 33 are still waiting.',
          cells: [
            { value: '14', sub: 'job' },
            { value: '33', sub: 'job' },
            { value: '8', sub: 'job' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 2, label: 'rear' },
          ],
        },
        {
          note: 'peek() reads 14 — the next to leave — without removing anything.',
          cells: [
            { value: '14', sub: 'job' },
            { value: '33', sub: 'job' },
            { value: '8', sub: 'job' },
          ],
          pointers: [
            { index: 0, label: 'front/peek' },
            { index: 2, label: 'rear' },
          ],
        },
        {
          note: 'Dequeue: 14 leaves through the same front door.',
          cells: [
            { value: '33', sub: 'job' },
            { value: '8', sub: 'job' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'Dequeue: 33 leaves. So far the exit order is 27, 14, 33 — exactly the arrival order.',
          cells: [{ value: '8', sub: 'job' }],
          pointers: [
            { index: 0, label: 'front' },
            { index: 0, label: 'rear' },
          ],
        },
        {
          note: 'Dequeue: 8 leaves. The queue drained in perfect FIFO order.',
          cells: [],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The wrap-around trick',
      caption: 'Enqueue on the left, dequeue on the right — both advance with the same % N formula.',
      nodes: [
        { id: 'enq', label: 'enqueue(v)', shape: 'round', x: 250, y: 40 },
        { id: 'full', label: 'cnt == N?', shape: 'diamond', x: 250, y: 150 },
        { id: 'over', label: "report 'full'", shape: 'rect', x: 530, y: 150 },
        { id: 'adv', label: 'rear = (rear + 1) % N', shape: 'rect', x: 250, y: 265 },
        { id: 'store', label: 'q[rear] = v; cnt++', shape: 'rect', x: 250, y: 370 },
        { id: 'ok', label: 'done — O(1)', shape: 'round', x: 250, y: 470 },
        { id: 'deq', label: 'dequeue()', shape: 'round', x: 690, y: 40 },
        { id: 'empty', label: 'cnt == 0?', shape: 'diamond', x: 690, y: 150 },
        { id: 'under', label: 'return -1', shape: 'rect', x: 855, y: 150 },
        { id: 'take', label: 'v = q[front]', shape: 'rect', x: 690, y: 265 },
        { id: 'advf', label: 'front = (front + 1) % N', shape: 'rect', x: 690, y: 370 },
        { id: 'ret', label: 'return v', shape: 'round', x: 690, y: 470 },
      ],
      edges: [
        { from: 'enq', to: 'full' },
        { from: 'full', to: 'over', label: 'yes' },
        { from: 'full', to: 'adv', label: 'no' },
        { from: 'adv', to: 'store' },
        { from: 'store', to: 'ok' },
        { from: 'deq', to: 'empty' },
        { from: 'empty', to: 'under', label: 'yes' },
        { from: 'empty', to: 'take', label: 'no' },
        { from: 'take', to: 'advf' },
        { from: 'advf', to: 'ret' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A circular array queue with wrap-around math — then a deque checking a palindrome from both ends.',
      programs: [
        {
          file: 'circularQueue.cpp',
          code: `#include <iostream>
using namespace std;

int q[3];
int front = 0, rear = -1, cnt = 0;

void enqueue(int v) {
    if (cnt == 3) { cout << "full" << endl; return; }
    rear = (rear + 1) % 3;
    q[rear] = v;
    cnt++;
}

int dequeue() {
    if (cnt == 0) return -1;
    int v = q[front];
    front = (front + 1) % 3;
    cnt--;
    return v;
}

int main() {
    enqueue(5);
    enqueue(9);
    enqueue(2);
    cout << dequeue() << endl;
    enqueue(7);
    cout << "front=" << front << " rear=" << rear << " cnt=" << cnt << endl;
    return 0;
}`,
          steps: [
            { line: 5, explain: 'q reserves three slots; front = 0, rear = -1, cnt = 0 — the classic empty ring.', scope: 'global', vars: [{ name: 'q', value: '[_, _, _]' }, { name: 'front', value: '0' }, { name: 'rear', value: '-1' }, { name: 'cnt', value: '0' }] },
            { line: 10, explain: 'main calls enqueue(5) — a frame opens with v = 5. rear = (−1 + 1) % 3 = 0, so q[0] = 5.', scope: 'enqueue', vars: [{ name: 'v', value: '5' }, { name: 'q', value: '[5, _, _]' }, { name: 'front', value: '0' }, { name: 'rear', value: '0' }, { name: 'cnt', value: '0' }] },
            { line: 11, explain: 'cnt climbs to 1 — one job waiting.', scope: 'enqueue', vars: [{ name: 'v', value: '5' }, { name: 'q', value: '[5, _, _]' }, { name: 'front', value: '0' }, { name: 'rear', value: '0' }, { name: 'cnt', value: '1' }] },
            { line: 24, explain: 'enqueue(9) — v = 9 in a fresh frame.', scope: 'enqueue', vars: [{ name: 'v', value: '9' }, { name: 'q', value: '[5, _, _]' }, { name: 'front', value: '0' }, { name: 'rear', value: '0' }, { name: 'cnt', value: '1' }] },
            { line: 11, explain: 'The body reran: rear 0 → 1, q[1] = 9, cnt 1 → 2.', scope: 'enqueue', vars: [{ name: 'v', value: '9' }, { name: 'q', value: '[5, 9, _]' }, { name: 'front', value: '0' }, { name: 'rear', value: '1' }, { name: 'cnt', value: '2' }] },
            { line: 25, explain: 'enqueue(2) — v = 2.', scope: 'enqueue', vars: [{ name: 'v', value: '2' }, { name: 'q', value: '[5, 9, _]' }, { name: 'front', value: '0' }, { name: 'rear', value: '1' }, { name: 'cnt', value: '2' }] },
            { line: 11, explain: 'Body reran: rear → 2, q[2] = 2, cnt → 3. The ring is now full.', scope: 'enqueue', vars: [{ name: 'v', value: '2' }, { name: 'q', value: '[5, 9, 2]' }, { name: 'front', value: '0' }, { name: 'rear', value: '2' }, { name: 'cnt', value: '3' }] },
            { line: 26, explain: 'cout << dequeue() — call dequeue to serve the oldest job.', scope: 'dequeue', vars: [{ name: 'q', value: '[5, 9, 2]' }, { name: 'front', value: '0' }, { name: 'rear', value: '2' }, { name: 'cnt', value: '3' }] },
            { line: 16, explain: 'v = q[front] = q[0] = 5 — the value that entered first leaves first.', scope: 'dequeue', vars: [{ name: 'v', value: '5' }, { name: 'q', value: '[5, 9, 2]' }, { name: 'front', value: '0' }, { name: 'rear', value: '2' }, { name: 'cnt', value: '3' }] },
            { line: 17, explain: 'front = (0 + 1) % 3 = 1 and cnt drops to 2 — slot 0 is free again.', scope: 'dequeue', vars: [{ name: 'v', value: '5' }, { name: 'q', value: '[5, 9, 2]' }, { name: 'front', value: '1' }, { name: 'rear', value: '2' }, { name: 'cnt', value: '2' }] },
            { line: 19, explain: 'return v — cout prints 5.', scope: 'dequeue', vars: [{ name: 'front', value: '1' }, { name: 'rear', value: '2' }, { name: 'cnt', value: '2' }], out: '5' },
            { line: 27, explain: 'enqueue(7) — v = 7 in a fresh frame.', scope: 'enqueue', vars: [{ name: 'v', value: '7' }, { name: 'q', value: '[5, 9, 2]' }, { name: 'front', value: '1' }, { name: 'rear', value: '2' }, { name: 'cnt', value: '2' }] },
            { line: 9, explain: 'rear = (2 + 1) % 3 = 0 — the rear WRAPS to slot 0, the slot dequeue just freed.', scope: 'enqueue', vars: [{ name: 'v', value: '7' }, { name: 'q', value: '[5, 9, 2]' }, { name: 'front', value: '1' }, { name: 'rear', value: '0' }, { name: 'cnt', value: '2' }] },
            { line: 11, explain: 'q[0] = 7 overwrites the stale 5 and cnt returns to 3.', scope: 'enqueue', vars: [{ name: 'v', value: '7' }, { name: 'q', value: '[7, 9, 2]' }, { name: 'front', value: '1' }, { name: 'rear', value: '0' }, { name: 'cnt', value: '3' }] },
            { line: 28, explain: 'Print the ring state: front points at 9, rear wrapped to 0.', scope: 'main', vars: [{ name: 'q', value: '[7, 9, 2]' }, { name: 'front', value: '1' }, { name: 'rear', value: '0' }, { name: 'cnt', value: '3' }], out: 'front=1 rear=0 cnt=3' },
            { line: 29, explain: 'return 0 — three enqueues, one dequeue, one wrap-around, all O(1).', scope: 'main', vars: [{ name: 'q', value: '[7, 9, 2]' }, { name: 'front', value: '1' }, { name: 'rear', value: '0' }, { name: 'cnt', value: '3' }] },
          ],
        },
        {
          file: 'dequePalindrome.cpp',
          code: `#include <iostream>
#include <deque>
using namespace std;

int main() {
    string s = "level";
    deque<char> d;

    for (char c : s) d.push_back(c);

    bool ok = true;
    while (d.size() > 1) {
        if (d.front() != d.back()) { ok = false; break; }
        d.pop_front();
        d.pop_back();
    }
    cout << (ok ? "palindrome" : "not a palindrome") << endl;
    return 0;
}`,
          steps: [
            { line: 6, explain: 's = "level" — five characters to test from both ends.', scope: 'main', vars: [{ name: 's', value: '"level"' }] },
            { line: 7, explain: 'd starts empty — a deque can grow at either end.', scope: 'main', vars: [{ name: 's', value: '"level"' }, { name: 'd', value: '[]' }] },
            { line: 9, explain: 'c = \'l\' — push_back loads it at the rear.', scope: 'main', vars: [{ name: 'c', value: "'l'" }, { name: 'd', value: "['l']" }] },
            { line: 9, explain: 'The loop loads the rest: d = l, e, v, e, l.', scope: 'main', vars: [{ name: 'd', value: "['l', 'e', 'v', 'e', 'l']" }] },
            { line: 11, explain: 'ok = true — the working assumption.', scope: 'main', vars: [{ name: 'd', value: "['l', 'e', 'v', 'e', 'l']" }, { name: 'ok', value: 'true' }] },
            { line: 12, explain: 'size 5 > 1 — enter the loop and compare the two ends.', scope: 'main', vars: [{ name: 'd', value: "['l', 'e', 'v', 'e', 'l']" }, { name: 'ok', value: 'true' }] },
            { line: 13, explain: "front 'l' == back 'l' — the outer pair matches.", scope: 'main', vars: [{ name: 'd', value: "['l', 'e', 'v', 'e', 'l']" }, { name: 'ok', value: 'true' }] },
            { line: 14, explain: 'pop_front drops the left l — d = e, v, e, l.', scope: 'main', vars: [{ name: 'd', value: "['e', 'v', 'e', 'l']" }, { name: 'ok', value: 'true' }] },
            { line: 15, explain: 'pop_back drops the right l — d = e, v, e.', scope: 'main', vars: [{ name: 'd', value: "['e', 'v', 'e']" }, { name: 'ok', value: 'true' }] },
            { line: 12, explain: 'size 3 > 1 — compare the next pair.', scope: 'main', vars: [{ name: 'd', value: "['e', 'v', 'e']" }, { name: 'ok', value: 'true' }] },
            { line: 13, explain: "front 'e' == back 'e' — matches again.", scope: 'main', vars: [{ name: 'd', value: "['e', 'v', 'e']" }, { name: 'ok', value: 'true' }] },
            { line: 15, explain: 'Both pops run: only v remains.', scope: 'main', vars: [{ name: 'd', value: "['v']" }, { name: 'ok', value: 'true' }] },
            { line: 12, explain: 'size 1 — the middle character never needs a partner; exit the loop.', scope: 'main', vars: [{ name: 'd', value: "['v']" }, { name: 'ok', value: 'true' }] },
            { line: 17, explain: 'ok is true — every outer pair matched, so "level" is a palindrome.', scope: 'main', vars: [{ name: 'd', value: "['v']" }, { name: 'ok', value: 'true' }], out: 'palindrome' },
            { line: 18, explain: 'return 0 — deque front/back operations made the check O(n) with no extra scans.', scope: 'main', vars: [{ name: 'd', value: "['v']" }, { name: 'ok', value: 'true' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Sliding window max',
      caption: 'Every window of 3 needs its maximum — a monotonic deque keeps only candidates that can still win.',
      preset: 'array',
      initial: {
        note: 'Find the max of every window of 3 in [4, 2, 8, 1, 6, 5]. The first window covers indexes 0..2.',
        cells: [
          { value: '4', sub: '0' },
          { value: '2', sub: '1' },
          { value: '8', sub: '2' },
          { value: '1', sub: '3' },
          { value: '6', sub: '4' },
          { value: '5', sub: '5' },
        ],
        pointers: [
          { index: 0, label: 'L' },
          { index: 2, label: 'R' },
        ],
      },
      steps: [
        {
          note: 'a[0] = 4 — the first candidate; best = 4.',
          cells: [
            { value: '4', state: 'compare', sub: '0' },
            { value: '2', sub: '1' },
            { value: '8', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'best=4' }],
        },
        {
          note: 'a[1] = 2 — smaller than 4; best stays 4.',
          cells: [
            { value: '4', state: 'compare', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '8', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'a[2] = 8 — beats 4; the window max is 8.',
          cells: [
            { value: '4', state: 'compare', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '8', state: 'compare', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'best=8' }],
        },
        {
          note: 'Window [4, 2, 8] → max 8. Recorded.',
          cells: [
            { value: '4', state: 'compare', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '8', state: 'done', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          output: ['8'],
        },
        {
          note: 'Slide right: the window is now [2, 8, 1].',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', sub: '1' },
            { value: '8', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'L' },
            { index: 3, label: 'R' },
          ],
        },
        {
          note: 'Restart the scan: best = 2.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '8', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'best=2' }],
        },
        {
          note: '8 beats 2 — best again. A monotonic deque would have dropped the 2 the moment 8 arrived.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '8', state: 'compare', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'best=8' }],
        },
        {
          note: 'a[3] = 1 — smaller; ignore it.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '8', state: 'compare', sub: '2' },
            { value: '1', state: 'compare', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
        },
        {
          note: 'Window [2, 8, 1] → 8 again.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'compare', sub: '1' },
            { value: '8', state: 'done', sub: '2' },
            { value: '1', state: 'compare', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          output: ['8', '8'],
        },
        {
          note: 'Window [8, 1, 6]: the 8 still rules — 1 and 6 never beat it.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'compare', sub: '2' },
            { value: '1', state: 'dim', sub: '3' },
            { value: '6', state: 'compare', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [
            { index: 2, label: 'L' },
            { index: 4, label: 'R' },
          ],
        },
        {
          note: 'Window [8, 1, 6] → 8.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'done', sub: '2' },
            { value: '1', state: 'dim', sub: '3' },
            { value: '6', state: 'compare', sub: '4' },
            { value: '5', sub: '5' },
          ],
          output: ['8', '8', '8'],
        },
        {
          note: 'Last window: [1, 6, 5].',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '1', sub: '3' },
            { value: '6', sub: '4' },
            { value: '5', sub: '5' },
          ],
          pointers: [
            { index: 3, label: 'L' },
            { index: 5, label: 'R' },
          ],
        },
        {
          note: '6 tops 1, then 5 loses to 6 — max 6.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '1', state: 'compare', sub: '3' },
            { value: '6', state: 'compare', sub: '4' },
            { value: '5', state: 'compare', sub: '5' },
          ],
          pointers: [{ index: 4, label: 'best=6' }],
        },
        {
          note: 'Four maxima: 8, 8, 8, 6 — the deque version does this in O(n) instead of O(n·k).',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '1', state: 'dim', sub: '3' },
            { value: '6', state: 'done', sub: '4' },
            { value: '5', state: 'dim', sub: '5' },
          ],
          pointers: [{ index: 4, label: 'found', tone: 'good' }],
          output: ['8', '8', '8', '6'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'std::queue gives you front, back and pop — trace each line.',
      file: 'predict.cpp',
      hint: 'push adds at the back, pop removes from the front, and front/back only read — they never remove.',
      code: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;
    q.push(3);
    q.push(1);
    q.push(4);
    cout << q.front() << endl;
    q.pop();
    cout << q.back() << endl;
    q.push(q.front() + q.back());
    cout << q.front() << " " << q.back() << endl;
    return 0;
}`,
      output: ['3', '4', '1 5'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'FIFO', right: 'First In, First Out — the front of the line always leaves first' },
        { left: 'front', right: 'Where dequeue takes from, then front = (front + 1) % N' },
        { left: 'rear', right: 'Where enqueue lands, then rear = (rear + 1) % N' },
        { left: 'cnt == N', right: 'The full test for a ring — never compare raw front/rear indexes' },
        { left: '% N wrap', right: 'rear 2 → (2 + 1) % 3 = 0 — the ring reuses freed slots' },
        { left: 'deque', right: 'O(1) at BOTH ends: push_front, push_back, pop_front, pop_back' },
        { left: 'BFS queue', right: 'Level-order graph search — nearest nodes dequeue first' },
        { left: 'monotonic deque', right: 'Sliding window maximum — kick out candidates that can never win' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A queue removes from the front and inserts at the rear — strict FIFO.',
        'Circular arrays reuse freed slots: advance with (i + 1) % N.',
        'cnt == capacity is the full test; cnt == 0 is the empty test.',
        'std::deque gives O(1) operations at both ends — front and back together.',
        'BFS is a queue in disguise — the nearest unvisited nodes leave first.',
        'Sliding window maximum uses a monotonic deque to stay O(n).',
      ],
    },
  ],
};
