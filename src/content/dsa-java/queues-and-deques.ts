import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'queues-and-deques',
  title: 'Queues and Deques',
  description:
    'Watch a circular queue wrap its buffer, a queue pump out binary numbers, and a deque work from both ends.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the queue',
      lead: 'A queue is the polite data structure: first come, first served. Add at the rear, serve from the front — and the deque variant lets you work at both ends at once.',
      points: [
        {
          heading: 'FIFO rule',
          text: 'First In, First Out. Offer A, B, C and the first poll returns A — exactly the order they joined.',
        },
        {
          heading: 'Two O(1) ends',
          text: 'Enqueue lands at the rear, dequeue leaves from the front. Neither ever shifts the other elements.',
        },
        {
          heading: 'Circular buffer',
          text: 'A fixed array recycles slots with modulo math: rear = (rear + 1) % cap wraps back to 0 at the wall.',
        },
        {
          heading: 'Deque = both ends',
          text: 'ArrayDeque also offers addFirst, addLast, pollFirst and pollLast — a queue and a stack in one class.',
        },
        {
          heading: 'Where you meet it',
          text: 'Printer spoolers, BFS frontiers, ticket lines and sliding-window maximums (a monotonic deque) all queue up.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'FIFO in action',
      caption: 'Printer jobs line up at the rear and leave from the front — never any cutting in line.',
      preset: 'queue',
      initial: {
        note: 'The printer queue starts empty — jobs will line up at the rear and be served from the front.',
        cells: [],
        pointers: [{ index: 0, label: 'front' }, { index: 0, label: 'rear' }],
      },
      steps: [
        { note: 'add(PDF) — first job in. Front and rear both point at it.', cells: [{ value: 'PDF', sub: '0' }], pointers: [{ index: 0, label: 'front' }, { index: 0, label: 'rear' }] },
        { note: 'add(IMG) — joins at the rear behind PDF.', cells: [{ value: 'PDF', sub: '0' }, { value: 'IMG', sub: '1' }], pointers: [{ index: 0, label: 'front' }, { index: 1, label: 'rear' }] },
        { note: 'add(ZIP) — three jobs waiting.', cells: [{ value: 'PDF', sub: '0' }, { value: 'IMG', sub: '1' }, { value: 'ZIP', sub: '2' }], pointers: [{ index: 0, label: 'front' }, { index: 2, label: 'rear' }] },
        { note: 'add(DOC) — the rear keeps growing; the front never moves.', cells: [{ value: 'PDF', sub: '0' }, { value: 'IMG', sub: '1' }, { value: 'ZIP', sub: '2' }, { value: 'DOC', sub: '3' }], pointers: [{ index: 0, label: 'front' }, { index: 3, label: 'rear' }] },
        { note: 'poll() serves PDF — exactly the job that arrived first.', cells: [{ value: 'IMG', sub: '0' }, { value: 'ZIP', sub: '1' }, { value: 'DOC', sub: '2' }], pointers: [{ index: 0, label: 'front' }, { index: 2, label: 'rear' }] },
        { note: 'add(SVG) — new arrivals always queue behind everyone.', cells: [{ value: 'IMG', sub: '0' }, { value: 'ZIP', sub: '1' }, { value: 'DOC', sub: '2' }, { value: 'SVG', sub: '3' }], pointers: [{ index: 0, label: 'front' }, { index: 3, label: 'rear' }] },
        { note: 'poll() serves IMG — second in, second out.', cells: [{ value: 'ZIP', sub: '0' }, { value: 'DOC', sub: '1' }, { value: 'SVG', sub: '2' }], pointers: [{ index: 0, label: 'front' }, { index: 2, label: 'rear' }] },
        { note: 'poll() serves ZIP.', cells: [{ value: 'DOC', sub: '0' }, { value: 'SVG', sub: '1' }], pointers: [{ index: 0, label: 'front' }, { index: 1, label: 'rear' }] },
        { note: 'peek() reads DOC without removing it — the front stays put.', cells: [{ value: 'DOC', sub: '0' }, { value: 'SVG', sub: '1' }], pointers: [{ index: 0, label: 'front' }, { index: 1, label: 'rear' }] },
        { note: 'poll() serves DOC.', cells: [{ value: 'SVG', sub: '0' }], pointers: [{ index: 0, label: 'front' }, { index: 0, label: 'rear' }] },
        { note: 'poll() serves SVG — the queue is empty again. Pure FIFO order.', cells: [], pointers: [] },
      ],
    },
    {
      kind: 'flow',
      title: 'Circular queue flow',
      caption: 'One array, two indices, modulo arithmetic — the buffer never shifts a single element.',
      nodes: [
        { id: 'offer', label: 'offer(x)', shape: 'io', x: 220, y: 60 },
        { id: 'full', label: 'size == cap?', shape: 'diamond', x: 220, y: 170 },
        { id: 'drop', label: 'reject — overflow', shape: 'rect', x: 60, y: 280 },
        { id: 'wrap', label: 'rear = (rear + 1) % cap', shape: 'rect', x: 220, y: 280 },
        { id: 'store', label: 'buf[rear] = x; size++', shape: 'rect', x: 220, y: 395 },
        { id: 'poll', label: 'poll()', shape: 'io', x: 650, y: 60 },
        { id: 'empty', label: 'size == 0?', shape: 'diamond', x: 650, y: 170 },
        { id: 'none', label: 'return null', shape: 'rect', x: 850, y: 280 },
        { id: 'take', label: 'x = buf[front]; front = (front + 1) % cap', shape: 'rect', x: 650, y: 280 },
        { id: 'out', label: 'return x', shape: 'round', x: 650, y: 420 },
      ],
      edges: [
        { from: 'offer', to: 'full' },
        { from: 'full', to: 'drop', label: 'yes' },
        { from: 'full', to: 'wrap', label: 'no' },
        { from: 'wrap', to: 'store' },
        { from: 'store', to: 'offer', label: 'next op' },
        { from: 'poll', to: 'empty' },
        { from: 'empty', to: 'none', label: 'yes' },
        { from: 'empty', to: 'take', label: 'no' },
        { from: 'take', to: 'out' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A circular buffer with wrap-around indexing — then binary numbers generated by a queue.',
      programs: [
        {
          file: 'CircularQueue.java',
          code: `public class CircularQueue {
    public static void main(String[] args) {
        String[] buf = new String[3];
        int front = 0, rear = 0, size = 0;

        buf[rear] = "A"; rear = (rear + 1) % 3; size++;
        buf[rear] = "B"; rear = (rear + 1) % 3; size++;
        System.out.println(buf[front] + " served");
        front = (front + 1) % 3; size--;
        buf[rear] = "C"; rear = (rear + 1) % 3; size++;
        System.out.println(buf[front] + " served");
        front = (front + 1) % 3; size--;
        System.out.println(buf[front] + " served");
    }
}`,
          steps: [
            { line: 3, explain: 'buf is a fixed 3-slot ring — no growing, no shifting.', scope: 'main', vars: [{ name: 'buf', value: '[null, null, null]' }] },
            { line: 4, explain: 'front and rear both start at 0; size tracks how many slots hold live data.', scope: 'main', vars: [{ name: 'buf', value: '[null, null, null]' }, { name: 'front', value: '0' }, { name: 'rear', value: '0' }, { name: 'size', value: '0' }] },
            { line: 6, explain: 'buf[0] = "A"; rear advances to 1; size = 1.', scope: 'main', vars: [{ name: 'buf', value: '["A", null, null]' }, { name: 'front', value: '0' }, { name: 'rear', value: '1' }, { name: 'size', value: '1' }] },
            { line: 7, explain: 'buf[1] = "B"; rear = 2; size = 2.', scope: 'main', vars: [{ name: 'buf', value: '["A", "B", null]' }, { name: 'front', value: '0' }, { name: 'rear', value: '2' }, { name: 'size', value: '2' }] },
            { line: 8, explain: 'buf[front] is buf[0] = "A" — the first arrival is served first.', scope: 'main', vars: [{ name: 'buf', value: '["A", "B", null]' }, { name: 'front', value: '0' }, { name: 'rear', value: '2' }, { name: 'size', value: '2' }], out: 'A served' },
            { line: 9, explain: 'front advances to 1; size drops to 1 — slot 0 is free for reuse.', scope: 'main', vars: [{ name: 'buf', value: '["A", "B", null]' }, { name: 'front', value: '1' }, { name: 'rear', value: '2' }, { name: 'size', value: '1' }] },
            { line: 10, explain: 'buf[2] = "C"; now rear = (2 + 1) % 3 = 0 — the index WRAPS back to the start; size = 2.', scope: 'main', vars: [{ name: 'buf', value: '["A", "B", "C"]' }, { name: 'front', value: '1' }, { name: 'rear', value: '0' }, { name: 'size', value: '2' }] },
            { line: 11, explain: 'buf[1] = "B" is served — front chases rear around the ring.', scope: 'main', vars: [{ name: 'buf', value: '["A", "B", "C"]' }, { name: 'front', value: '1' }, { name: 'rear', value: '0' }, { name: 'size', value: '2' }], out: 'B served' },
            { line: 12, explain: 'front = 2; size = 1.', scope: 'main', vars: [{ name: 'buf', value: '["A", "B", "C"]' }, { name: 'front', value: '2' }, { name: 'rear', value: '0' }, { name: 'size', value: '1' }] },
            { line: 13, explain: 'buf[2] = "C" is served — rear already wrapped to 0, ready for the next arrival.', scope: 'main', vars: [{ name: 'buf', value: '["A", "B", "C"]' }, { name: 'front', value: '2' }, { name: 'rear', value: '0' }, { name: 'size', value: '1' }], out: 'C served' },
            { line: 14, explain: 'Ring buffer complete: rear wrapped 2 → 0 and front chased it — zero element shifts.', scope: 'main', vars: [{ name: 'front', value: '2' }, { name: 'rear', value: '0' }, { name: 'size', value: '1' }] },
          ],
        },
        {
          file: 'BinaryQueue.java',
          code: `import java.util.ArrayDeque;
import java.util.Queue;

public class BinaryQueue {
    public static void main(String[] args) {
        Queue<String> q = new ArrayDeque<>();
        q.add("1");

        for (int i = 1; i <= 4; i++) {
            String s = q.remove();
            System.out.println(s);
            q.add(s + "0");
            q.add(s + "1");
        }
    }
}`,
          steps: [
            { line: 6, explain: 'q starts empty — it will hold binary strings in generation order.', scope: 'main', vars: [{ name: 'q', value: '[]' }] },
            { line: 7, explain: 'Seed the queue with "1" — the first binary number.', scope: 'main', vars: [{ name: 'q', value: '["1"]' }] },
            { line: 10, explain: 'Round i = 1: s = q.remove() takes the front — "1".', scope: 'main', vars: [{ name: 'i', value: '1' }, { name: 's', value: '"1"' }, { name: 'q', value: '[]' }] },
            { line: 11, explain: 'Print s — binary 1 itself.', scope: 'main', vars: [{ name: 's', value: '"1"' }, { name: 'q', value: '[]' }], out: '1' },
            { line: 12, explain: 'Append a 0: "10" joins at the rear.', scope: 'main', vars: [{ name: 's', value: '"1"' }, { name: 'q', value: '["10"]' }] },
            { line: 13, explain: 'Append a 1: "11" joins behind it — every child of "1" is queued.', scope: 'main', vars: [{ name: 's', value: '"1"' }, { name: 'q', value: '["10", "11"]' }] },
            { line: 10, explain: 'Round i = 2: s = "10" — the front of the queue, in FIFO order.', scope: 'main', vars: [{ name: 'i', value: '2' }, { name: 's', value: '"10"' }, { name: 'q', value: '["11"]' }] },
            { line: 11, explain: 'Print "10" — binary 2.', scope: 'main', vars: [{ name: 's', value: '"10"' }, { name: 'q', value: '["11"]' }], out: '10' },
            { line: 12, explain: '"100" joins the rear.', scope: 'main', vars: [{ name: 's', value: '"10"' }, { name: 'q', value: '["11", "100"]' }] },
            { line: 13, explain: '"101" joins — queue stays sorted by value, automatically.', scope: 'main', vars: [{ name: 's', value: '"10"' }, { name: 'q', value: '["11", "100", "101"]' }] },
            { line: 10, explain: 'Round i = 3: s = "11".', scope: 'main', vars: [{ name: 'i', value: '3' }, { name: 's', value: '"11"' }, { name: 'q', value: '["100", "101"]' }] },
            { line: 11, explain: 'Print "11" — binary 3.', scope: 'main', vars: [{ name: 's', value: '"11"' }, { name: 'q', value: '["100", "101"]' }], out: '11' },
            { line: 12, explain: '"110" joins the rear.', scope: 'main', vars: [{ name: 's', value: '"11"' }, { name: 'q', value: '["100", "101", "110"]' }] },
            { line: 13, explain: '"111" joins — the queue now holds every 3-bit number in order.', scope: 'main', vars: [{ name: 's', value: '"11"' }, { name: 'q', value: '["100", "101", "110", "111"]' }] },
            { line: 10, explain: 'Round i = 4: s = "100" — four printed numbers so far: 1, 10, 11 and now this.', scope: 'main', vars: [{ name: 'i', value: '4' }, { name: 's', value: '"100"' }, { name: 'q', value: '["101", "110", "111"]' }] },
            { line: 11, explain: 'Print "100" — binary 4. The queue handed out numbers in perfect ascending order.', scope: 'main', vars: [{ name: 's', value: '"100"' }, { name: 'q', value: '["101", "110", "111"]' }], out: '100' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Deque in motion',
      caption: 'Same container, both doors open — ArrayDeque inserts and removes at either end in O(1).',
      preset: 'array',
      initial: {
        note: 'A deque holding 20 and 30 — front at the left end, rear at the right end.',
        cells: [{ value: '20', sub: '0' }, { value: '30', sub: '1' }],
        pointers: [{ index: 0, label: 'front' }, { index: 1, label: 'rear' }],
      },
      steps: [
        { note: 'addFirst(8) — 8 cuts in at the front. Everything else shifts one slot conceptually, cost O(1).', cells: [{ value: '8', sub: '0' }, { value: '20', sub: '1' }, { value: '30', sub: '2' }], pointers: [{ index: 0, label: 'front' }, { index: 2, label: 'rear' }] },
        { note: 'addLast(45) — 45 joins at the rear.', cells: [{ value: '8', sub: '0' }, { value: '20', sub: '1' }, { value: '30', sub: '2' }, { value: '45', sub: '3' }], pointers: [{ index: 0, label: 'front' }, { index: 3, label: 'rear' }] },
        { note: 'pollFirst() — removes 8 from the front.', cells: [{ value: '20', sub: '0' }, { value: '30', sub: '1' }, { value: '45', sub: '2' }], pointers: [{ index: 0, label: 'front' }, { index: 2, label: 'rear' }] },
        { note: 'pollLast() — removes 45 from the rear. A pure stack pop.', cells: [{ value: '20', sub: '0' }, { value: '30', sub: '1' }], pointers: [{ index: 0, label: 'front' }, { index: 1, label: 'rear' }] },
        { note: 'peekFirst() reads 20 — front untouched.', cells: [{ value: '20', sub: '0' }, { value: '30', sub: '1' }], pointers: [{ index: 0, label: 'front' }, { index: 1, label: 'rear' }] },
        { note: 'offerLast(60) — back to three elements, 60 at the rear.', cells: [{ value: '20', sub: '0' }, { value: '30', sub: '1' }, { value: '60', sub: '2' }], pointers: [{ index: 0, label: 'front' }, { index: 2, label: 'rear' }] },
        { note: 'Two ends, four operations, zero shifting — that is the whole trick of ArrayDeque.', cells: [{ value: '20', sub: '0' }, { value: '30', sub: '1' }, { value: '60', sub: '2' }], pointers: [{ index: 0, label: 'front' }, { index: 2, label: 'rear' }] },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Queue mechanics — remove and peek always work at the front.',
      file: 'Predict.java',
      hint: 'Queue add appends at the rear, remove takes from the front, peek only reads the front.',
      code: `import java.util.ArrayDeque;
import java.util.Queue;

public class Predict {
    public static void main(String[] args) {
        Queue<Integer> q = new ArrayDeque<>();
        q.add(10);
        q.add(20);
        q.add(30);
        System.out.println(q.remove());
        System.out.println(q.peek());
        System.out.println(q.size());
    }
}`,
      output: ['10', '20', '2'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'FIFO', right: 'First In, First Out — the front of the line leaves first' },
        { left: 'offer', right: 'Enqueue at the rear — the queue-friendly add' },
        { left: 'poll', right: 'Removes and returns the front — null when empty' },
        { left: 'peek', right: 'Reads the front without removing it' },
        { left: '(rear + 1) % cap', right: 'The circular advance — wraps to 0 at the wall' },
        { left: 'deque', right: 'Double-ended queue: add and remove at both ends' },
        { left: 'BFS frontier', right: 'The queue of discovered-but-unvisited nodes' },
        { left: 'monotonic deque', right: 'Keeps values decreasing so each window max is O(1)' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Queues are FIFO: offer at the rear, poll from the front — both O(1).',
        'A circular queue reuses a fixed array with rear = (rear + 1) % cap.',
        'size is the honest emptiness/fullness test — front == rear is ambiguous in a ring.',
        'ArrayDeque is both a queue and a stack: offerFirst/offerLast/pollFirst/pollLast.',
        'BFS owes its shortest-path guarantee to the queue behind it.',
        'Sliding-window maximum uses a monotonic deque — each element enters and leaves once.',
      ],
    },
  ],
};
