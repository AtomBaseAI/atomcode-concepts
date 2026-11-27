import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'queues-and-deques',
  title: 'Queues and Deques',
  description:
    'Queue jobs FIFO-style with deque, then watch a circular queue wrap around and a monotonic deque own the sliding window.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the queue',
      lead: 'A queue is fairness as a data structure: the earliest arrival is always served first. Python\u2019s deque makes both ends of the line fast.',
      points: [
        {
          heading: 'FIFO rule',
          text: 'First In, First Out. Enqueue at the rear, serve from the front — no queue-jumping.',
        },
        {
          heading: 'deque does it all',
          text: 'collections.deque appends and pops at both ends in O(1). A plain list\u2019s pop(0) shifts every element: O(n).',
        },
        {
          heading: 'Circular queue',
          text: 'Fixed slots plus rear = (rear + 1) % capacity — freed slots get reused, nothing ever shifts.',
        },
        {
          heading: 'Monotonic deque',
          text: 'Keep candidates decreasing and every sliding-window maximum falls out in O(1) amortized per step.',
        },
        {
          heading: 'Where you meet it',
          text: 'Printer spoolers, ticket desks, BFS frontiers and rate limiters are all queues doing their thing.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'FIFO in motion',
      caption: 'Print jobs arrive at the rear and leave from the front — order is never renegotiated.',
      preset: 'queue',
      initial: {
        note: 'Three print jobs wait in line. front = J1 (next to serve), rear = J3 (last to arrive).',
        cells: [
          { value: 'J1', sub: 'front' },
          { value: 'J2', sub: '' },
          { value: 'J3', sub: 'rear' },
        ],
        pointers: [
          { index: 0, label: 'front' },
          { index: 2, label: 'rear' },
        ],
      },
      steps: [
        {
          note: 'Send J4: append() joins it at the rear. Newcomers never jump the queue.',
          cells: [
            { value: 'J1', sub: 'front' },
            { value: 'J2', sub: '' },
            { value: 'J3', sub: '' },
            { value: 'J4', state: 'active', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 3, label: 'rear' },
          ],
        },
        {
          note: 'popleft() serves J1 — the job that arrived first leaves first.',
          cells: [
            { value: 'J2', sub: 'front' },
            { value: 'J3', sub: '' },
            { value: 'J4', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 2, label: 'rear' },
          ],
        },
        {
          note: 'After the serve everything shifts left: J2 is the new front, J4 the rear.',
          cells: [
            { value: 'J2', sub: 'front' },
            { value: 'J3', sub: '' },
            { value: 'J4', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 2, label: 'rear' },
          ],
        },
        {
          note: 'Serve J2 — another O(1) popleft.',
          cells: [
            { value: 'J3', sub: 'front' },
            { value: 'J4', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'J5 joins at the rear while J3 still waits at the front — both ends work at once.',
          cells: [
            { value: 'J3', sub: 'front' },
            { value: 'J4', sub: '' },
            { value: 'J5', state: 'active', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 2, label: 'rear' },
          ],
        },
        {
          note: 'Serve J3.',
          cells: [
            { value: 'J4', sub: 'front' },
            { value: 'J5', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'J6 queues behind J5.',
          cells: [
            { value: 'J4', sub: 'front' },
            { value: 'J5', sub: '' },
            { value: 'J6', state: 'active', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 2, label: 'rear' },
          ],
        },
        {
          note: 'Serve J4. Served order so far: J1, J2, J3, J4 — exactly the arrival order.',
          cells: [
            { value: 'J5', sub: 'front' },
            { value: 'J6', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'Two jobs remain: J5 then J6. FIFO keeps printers, desks and BFS fair and predictable.',
          cells: [
            { value: 'J5', sub: 'front' },
            { value: 'J6', sub: 'rear' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Circular flow',
      caption: 'One ring of slots, two pointers, one modulo — enqueue and dequeue in a circular queue.',
      nodes: [
        { id: 'start', label: 'operation arrives', shape: 'round', x: 450, y: 30 },
        { id: 'isEnq', label: 'enqueue?', shape: 'diamond', x: 450, y: 115 },
        { id: 'full', label: 'full? size == cap', shape: 'diamond', x: 240, y: 210 },
        { id: 'rearMove', label: 'rear = (rear + 1) % cap', shape: 'rect', x: 240, y: 310 },
        { id: 'write', label: 'slot[rear] = v', shape: 'rect', x: 240, y: 410 },
        { id: 'empty', label: 'empty? size == 0', shape: 'diamond', x: 660, y: 210 },
        { id: 'read', label: 'v = slot[front]', shape: 'rect', x: 660, y: 310 },
        { id: 'frontMove', label: 'front = (front + 1) % cap', shape: 'rect', x: 660, y: 410 },
        { id: 'reject', label: 'reject / None', shape: 'rect', x: 60, y: 210 },
        { id: 'done', label: 'done — size updated', shape: 'round', x: 450, y: 490 },
      ],
      edges: [
        { from: 'start', to: 'isEnq' },
        { from: 'isEnq', to: 'full', label: 'yes' },
        { from: 'isEnq', to: 'empty', label: 'no' },
        { from: 'full', to: 'reject', label: 'yes' },
        { from: 'full', to: 'rearMove', label: 'no' },
        { from: 'rearMove', to: 'write' },
        { from: 'write', to: 'done' },
        { from: 'empty', to: 'reject', label: 'yes' },
        { from: 'empty', to: 'read', label: 'no' },
        { from: 'read', to: 'frontMove' },
        { from: 'frontMove', to: 'done' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'FIFO service with deque first — then the sliding-window maximum that a monotonic deque owns.',
      programs: [
        {
          file: 'fifo.py',
          code: `from collections import deque

line = deque()

line.append("A1")
line.append("A2")
line.append("A3")
print(line.popleft())
print(line.popleft())

line.append("A4")
print(line)`,
          steps: [
            { line: 1, scope: 'main', explain: 'deque comes from collections — O(1) operations on both ends, unlike a plain list.', vars: [] },
            { line: 3, scope: 'main', explain: 'line starts empty: the ticket queue.', vars: [{ name: 'line', value: 'deque([])' }] },
            { line: 5, scope: 'main', explain: 'A1 joins the rear.', vars: [{ name: 'line', value: "deque(['A1'])" }] },
            { line: 6, scope: 'main', explain: 'A2 queues behind A1.', vars: [{ name: 'line', value: "deque(['A1', 'A2'])" }] },
            { line: 7, scope: 'main', explain: 'A3 too — the rear is now A3.', vars: [{ name: 'line', value: "deque(['A1', 'A2', 'A3'])" }] },
            { line: 8, scope: 'main', explain: 'popleft() serves the front: A1 — first arrival, first served.', vars: [{ name: 'line', value: "deque(['A2', 'A3'])" }], out: 'A1' },
            { line: 9, scope: 'main', explain: 'Serve again: A2 leaves.', vars: [{ name: 'line', value: "deque(['A3'])" }], out: 'A2' },
            { line: 11, scope: 'main', explain: 'A4 joins the rear while A3 still waits at the front.', vars: [{ name: 'line', value: "deque(['A3', 'A4'])" }] },
            { line: 12, scope: 'main', explain: 'Printing the deque shows the order from front to rear.', vars: [{ name: 'line', value: "deque(['A3', 'A4'])" }], out: "deque(['A3', 'A4'])" },
          ],
        },
        {
          file: 'max_window.py',
          code: `from collections import deque

def window_max(a, k):
    dq = deque()  # indices, values decreasing
    result = []
    for i in range(len(a)):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and a[dq[-1]] <= a[i]:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            result.append(a[dq[0]])
    return result

print(window_max([2, 1, 4], 2))`,
          steps: [
            { line: 1, scope: 'main', explain: 'deque imported — the monotonic deque is built from it.', vars: [] },
            { line: 16, scope: 'window_max', explain: 'Call window_max([2, 1, 4], 2) — windows of size 2.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }] },
            { line: 4, scope: 'window_max', explain: 'dq will store indices whose values decrease from front to back.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([])' }] },
            { line: 5, scope: 'window_max', explain: 'result collects one max per window.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([])' }, { name: 'result', value: '[]' }] },
            { line: 6, scope: 'window_max', explain: 'i = 0 — a[0] = 2 enters the scan.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([])' }, { name: 'result', value: '[]' }, { name: 'i', value: '0' }] },
            { line: 11, scope: 'window_max', explain: 'dq is empty, so nothing to pop — append index 0.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([0])' }, { name: 'result', value: '[]' }, { name: 'i', value: '0' }] },
            { line: 6, scope: 'window_max', explain: 'i = 1 — a[1] = 1.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([0])' }, { name: 'result', value: '[]' }, { name: 'i', value: '1' }] },
            { line: 9, scope: 'window_max', explain: 'a[dq[-1]] = 2 > 1, so nothing pops — a smaller value hides behind a bigger one.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([0])' }, { name: 'result', value: '[]' }, { name: 'i', value: '1' }] },
            { line: 11, scope: 'window_max', explain: 'Append index 1: values 2, 1 — decreasing.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([0, 1])' }, { name: 'result', value: '[]' }, { name: 'i', value: '1' }] },
            { line: 13, scope: 'window_max', explain: 'i >= k - 1, so record the window [2, 1]: its max is a[dq[0]] = 2.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([0, 1])' }, { name: 'result', value: '[2]' }, { name: 'i', value: '1' }] },
            { line: 6, scope: 'window_max', explain: 'i = 2 — a[2] = 4.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([0, 1])' }, { name: 'result', value: '[2]' }, { name: 'i', value: '2' }] },
            { line: 7, scope: 'window_max', explain: 'dq[0] = 0 <= i - k = 0 → index 0 has slid out of the window — popleft.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([1])' }, { name: 'result', value: '[2]' }, { name: 'i', value: '2' }] },
            { line: 9, scope: 'window_max', explain: 'a[1] = 1 <= 4 — a smaller value can never be a window max again → pop.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([])' }, { name: 'result', value: '[2]' }, { name: 'i', value: '2' }] },
            { line: 11, scope: 'window_max', explain: 'Append index 2 — it dominates the window.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([2])' }, { name: 'result', value: '[2]' }, { name: 'i', value: '2' }] },
            { line: 13, scope: 'window_max', explain: 'Window [1, 4]: max is a[dq[0]] = 4 — result complete.', vars: [{ name: 'a', value: '[2, 1, 4]' }, { name: 'k', value: '2' }, { name: 'dq', value: 'deque([2])' }, { name: 'result', value: '[2, 4]' }, { name: 'i', value: '2' }] },
            { line: 16, scope: 'main', explain: 'Every window answered in one pass — O(n) instead of O(n·k).', vars: [], out: '[2, 4]' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Wrap-around slots',
      caption: 'Five fixed slots, one modulo: freed cells are reused as rear wraps past the end.',
      preset: 'array',
      initial: {
        note: 'A circular queue of 5 slots holds A–D. front = 0, rear = 3 — the next enqueue lands at slot 4.',
        cells: [
          { value: 'A', sub: '0' },
          { value: 'B', sub: '1' },
          { value: 'C', sub: '2' },
          { value: 'D', sub: '3' },
          { value: '·', state: 'dim', sub: '4' },
        ],
        pointers: [
          { index: 0, label: 'front' },
          { index: 3, label: 'rear' },
        ],
      },
      steps: [
        {
          note: 'enqueue E → rear = (3 + 1) % 5 = 4. Five of five slots busy — the queue is full.',
          cells: [
            { value: 'A', sub: '0' },
            { value: 'B', sub: '1' },
            { value: 'C', sub: '2' },
            { value: 'D', sub: '3' },
            { value: 'E', state: 'active', sub: '4' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 4, label: 'rear' },
          ],
        },
        {
          note: 'dequeue → A leaves from the front; front = (0 + 1) % 5 = 1.',
          cells: [
            { value: '·', state: 'dim', sub: '0' },
            { value: 'B', sub: '1' },
            { value: 'C', sub: '2' },
            { value: 'D', sub: '3' },
            { value: 'E', sub: '4' },
          ],
          pointers: [
            { index: 1, label: 'front' },
            { index: 4, label: 'rear' },
          ],
        },
        {
          note: 'dequeue → B leaves; front = 2. Two vacated slots at the start of the array.',
          cells: [
            { value: '·', state: 'dim', sub: '0' },
            { value: '·', state: 'dim', sub: '1' },
            { value: 'C', sub: '2' },
            { value: 'D', sub: '3' },
            { value: 'E', sub: '4' },
          ],
          pointers: [
            { index: 2, label: 'front' },
            { index: 4, label: 'rear' },
          ],
        },
        {
          note: 'enqueue F → rear = (4 + 1) % 5 = 0 — the rear WRAPS and F lands in A\u2019s old slot.',
          cells: [
            { value: 'F', state: 'active', sub: '0' },
            { value: '·', state: 'dim', sub: '1' },
            { value: 'C', sub: '2' },
            { value: 'D', sub: '3' },
            { value: 'E', sub: '4' },
          ],
          pointers: [
            { index: 2, label: 'front' },
            { index: 0, label: 'rear' },
          ],
        },
        {
          note: 'enqueue G → rear = 1 — B\u2019s slot reused. The queue is full again.',
          cells: [
            { value: 'F', sub: '0' },
            { value: 'G', state: 'active', sub: '1' },
            { value: 'C', sub: '2' },
            { value: 'D', sub: '3' },
            { value: 'E', sub: '4' },
          ],
          pointers: [
            { index: 2, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'Physical slots: F G _ C D E. Logical queue from front: C → D → E → F → G. Two pointers, one modulo.',
          cells: [
            { value: 'F', sub: '0' },
            { value: 'G', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: 'C', sub: '3' },
            { value: 'D', sub: '4' },
          ],
          pointers: [
            { index: 2, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'dequeue → C served; front = (2 + 1) % 5 = 3.',
          cells: [
            { value: 'F', sub: '0' },
            { value: 'G', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: 'D', sub: '3' },
            { value: 'E', sub: '4' },
          ],
          pointers: [
            { index: 3, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'dequeue → D served; front = 4.',
          cells: [
            { value: 'F', sub: '0' },
            { value: 'G', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: 'E', sub: '4' },
          ],
          pointers: [
            { index: 4, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'dequeue → E served; front wraps to (4 + 1) % 5 = 0.',
          cells: [
            { value: 'F', sub: '0' },
            { value: 'G', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
          ],
          pointers: [
            { index: 0, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'dequeue → F served; front = 1.',
          cells: [
            { value: '·', state: 'dim', sub: '0' },
            { value: 'G', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
          ],
          pointers: [
            { index: 1, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'dequeue → G served. Queue empty: front = 2 sits just past rear = 1.',
          cells: [
            { value: '·', state: 'dim', sub: '0' },
            { value: '·', state: 'dim', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
          ],
          pointers: [
            { index: 2, label: 'front' },
            { index: 1, label: 'rear' },
          ],
        },
        {
          note: 'Seven jobs served in FIFO order A → G while the slots wrapped twice. That is why the circular queue exists.',
          cells: [
            { value: '·', state: 'dim', sub: '0' },
            { value: '·', state: 'dim', sub: '1' },
            { value: '·', state: 'dim', sub: '2' },
            { value: '·', state: 'dim', sub: '3' },
            { value: '·', state: 'dim', sub: '4' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Both ends of a deque at work — trace every append and pop.',
      file: 'predict.py',
      hint: 'append joins the rear, popleft serves the front, appendleft cuts in at the front. Count and list at the end.',
      code: `from collections import deque

d = deque([1, 2, 3, 4])
d.append(5)
d.popleft()
d.appendleft(0)
print(len(d))
print(list(d))`,
      output: ['5', '[0, 2, 3, 4, 5]'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'FIFO', right: 'First In, First Out — the queue\u2019s whole personality' },
        { left: 'append(x)', right: 'Join the rear of a deque — O(1)' },
        { left: 'popleft()', right: 'Serve the front — O(1) on a deque, O(n) on a plain list' },
        { left: 'front', right: 'The next element to be served — deque[0]' },
        { left: '(rear + 1) % cap', right: 'The wrap-around that reuses freed slots in a circular queue' },
        { left: 'deque', right: 'Double-ended queue: push and pop at both ends in O(1)' },
        { left: 'monotonic deque', right: 'Keeps candidates decreasing so sliding-window max runs in O(n)' },
        { left: 'BFS', right: 'Level-by-level exploration — powered by a queue' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A queue serves the front: deque append() to join, popleft() to serve — both O(1).',
        'list.pop(0) works but shifts every element — O(n). Use collections.deque instead.',
        'rear = (rear + 1) % capacity is the whole trick behind circular queues.',
        'Deques work both ends: appendleft and pop make undo buffers and palindrome checks easy.',
        'The monotonic deque answers every sliding-window maximum in O(n) total.',
        'BFS explores in rings of increasing distance — it is a queue wearing an algorithm costume.',
      ],
    },
  ],
};
