import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'graph-fundamentals-and-traversals',
  title: 'Graph Fundamentals and Traversals',
  description:
    'Six stops, six walkways: BFS sweeps the graph in waves from A while DFS dives corridor-deep — adjacency lists included.',
  sections: [
    {
      kind: 'intro',
      title: 'Graphs in one screen',
      lead: 'A graph is the least pretentious data structure: dots and lines. Everything from metro maps to your friends list is one — and two traversals unlock it all.',
      points: [
        {
          heading: 'Vertices + edges',
          text: 'Six campus stops joined by six walkways. Any “things connected to things” — friends, flights, web links — is a graph.',
        },
        {
          heading: 'The adjacency list',
          text: 'adj.get(u) lists u\u2019s neighbors — List<List<Integer>> in Java. Six lists, one per vertex, O(V + E) memory.',
        },
        {
          heading: 'Degree math',
          text: 'A vertex\u2019s degree is its neighbor count. All degrees sum to 2 × edges: 12 here means exactly 6 edges.',
        },
        {
          heading: 'BFS: the wave',
          text: 'A queue sweeps outward layer by layer from the source — hop counts come out shortest in unweighted graphs.',
        },
        {
          heading: 'DFS: the dive',
          text: 'A stack (or recursion) follows one corridor to its end, then backtracks to the last fork.',
        },
      ],
      timeline: [
        { tag: '1736', title: 'Euler bridges Königsberg', text: 'A puzzle about seven bridges becomes vertices and edges on paper — the first graph.' },
        { tag: '1957', title: 'Moore exits the maze', text: 'Edward F. Moore uses a queue to explore a maze in rings — breadth-first search is born.' },
        { tag: '1972', title: 'Tarjan goes deep', text: 'Depth-first search becomes a machine for cycles, bridges and connected components.' },
        { tag: 'today', title: 'Graphs everywhere', text: 'Social feeds, GPS routing, web crawling and garbage collectors all traverse graphs.' },
      ],
    },
    {
      kind: 'algoviz',
      title: 'BFS wavefront',
      caption: 'A queue sweeps the graph in rings: every node enters at the smallest possible hop count.',
      preset: 'graph',
      initial: {
        note: 'BFS from A — a queue drives the sweep. A starts in the queue at hop 0.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'active' },
          { id: 'B', label: 'B', x: 26, y: 42, sub: '—' },
          { id: 'C', label: 'C', x: 74, y: 42, sub: '—' },
          { id: 'D', label: 'D', x: 34, y: 72, sub: '—' },
          { id: 'E', label: 'E', x: 86, y: 72, sub: '—' },
          { id: 'F', label: 'F', x: 52, y: 86, sub: '—' },
        ],
        edges: [
          { from: 'A', to: 'B' },
          { from: 'A', to: 'C' },
          { from: 'B', to: 'D' },
          { from: 'C', to: 'D' },
          { from: 'C', to: 'E' },
          { from: 'D', to: 'F' },
        ],
      },
      steps: [
        { note: 'Dequeue A — its neighbors B and C enqueue at hop 1. Queue: [B, C].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'hop 1', state: 'active' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'hop 1', state: 'active' }, { id: 'D', label: 'D', x: 34, y: 72, sub: '—' }, { id: 'E', label: 'E', x: 86, y: 72, sub: '—' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' }, { from: 'B', to: 'D' }, { from: 'C', to: 'D' }, { from: 'C', to: 'E' }, { from: 'D', to: 'F' }], output: ['A'] },
        { note: 'Dequeue B — A is already seen, so fresh neighbor D enqueues at hop 2. Queue: [C, D].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'hop 1', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'hop 1', state: 'active' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'hop 2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 72, sub: '—' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D' }, { from: 'C', to: 'E' }, { from: 'D', to: 'F' }], output: ['A', 'B'] },
        { note: 'Dequeue C — D is already discovered, so only E enqueues at hop 2. Queue: [D, E].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'hop 1', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'hop 1', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'hop 2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'hop 2', state: 'active' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D', state: 'dim' }, { from: 'C', to: 'E', state: 'done' }, { from: 'D', to: 'F' }], output: ['A', 'B', 'C'] },
        { note: 'Dequeue D — its only unseen neighbor F enqueues at hop 3. Queue: [E, F].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'hop 1', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'hop 1', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'hop 2', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'hop 2', state: 'active' }, { id: 'F', label: 'F', x: 52, y: 86, sub: 'hop 3', state: 'active' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D', state: 'dim' }, { from: 'C', to: 'E', state: 'done' }, { from: 'D', to: 'F', state: 'done' }], output: ['A', 'B', 'C', 'D'] },
        { note: 'Dequeue E — its only neighbor C is already seen; nothing enqueues. Queue: [F].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'hop 1', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'hop 1', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'hop 2', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'hop 2', state: 'done' }, { id: 'F', label: 'F', x: 52, y: 86, sub: 'hop 3', state: 'active' }], output: ['A', 'B', 'C', 'D', 'E'] },
        { note: 'Dequeue F — neighbor D is seen, and the queue is empty. Every reachable node is visited.', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'hop 1', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'hop 1', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'hop 2', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'hop 2', state: 'done' }, { id: 'F', label: 'F', x: 52, y: 86, sub: 'hop 3', state: 'done' }], output: ['A', 'B', 'C', 'D', 'E', 'F'] },
        { note: 'BFS visits layer by layer — and the hop counts ARE the shortest distances from A. That guarantee is why BFS answers “fewest stops” questions.', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'hop 0', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'hop 1', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'hop 1', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'hop 2', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'hop 2', state: 'done' }, { id: 'F', label: 'F', x: 52, y: 86, sub: 'hop 3', state: 'done' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'done' }, { from: 'D', to: 'F', state: 'done' }], output: ['order: A B C D E F', 'hops:  0 1 1 2 2 3'] },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How BFS runs',
      caption: 'Four moves on repeat — the queue turns a tangle of edges into neat layers.',
      stages: [
        {
          id: 'seed',
          label: 'Seed the queue',
          sub: 'queue = [A]',
          detail: 'BFS starts by enqueueing the source and marking it seen. The wave now has a center.',
        },
        {
          id: 'deq',
          label: 'Dequeue the front',
          sub: 'curr = queue.remove()',
          detail: 'The oldest discovered node comes out first. FIFO order is exactly what makes BFS layer by layer.',
        },
        {
          id: 'scan',
          label: 'Scan neighbors',
          sub: 'for next : adj.get(curr)',
          detail: 'Read curr\u2019s adjacency list — every entry is one hop away, no searching required.',
        },
        {
          id: 'enq',
          label: 'Enqueue the fresh',
          sub: 'if (!seen[next])',
          detail: 'Unseen neighbors get marked, stamped dist[curr] + 1, and appended. Already-seen ones are skipped on the spot.',
        },
        {
          id: 'loop',
          label: 'Repeat until empty',
          sub: 'while (!queue.isEmpty())',
          detail: 'Each pass finishes one whole layer before the next begins — which is why hop counts come out shortest.',
        },
      ],
      finalLabel: 'A B C D E F',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'BFS on an adjacency list in real Java — then the degree sum rule, counted the easy way.',
      programs: [
        {
          file: 'Bfs.java',
          code: `import java.util.ArrayDeque;
import java.util.List;
import java.util.Queue;

public class Bfs {
    public static void main(String[] args) {
        List<List<Integer>> adj = List.of(
            List.of(1, 2), List.of(0, 3), List.of(0, 3, 4),
            List.of(1, 2, 5), List.of(2), List.of(3));
        boolean[] seen = new boolean[6];
        Queue<Integer> queue = new ArrayDeque<>();
        queue.add(0);
        seen[0] = true;
        while (!queue.isEmpty()) {
            int curr = queue.remove();
            System.out.print((char) ('A' + curr) + " ");
            for (int next : adj.get(curr)) {
                if (!seen[next]) {
                    seen[next] = true;
                    queue.add(next);
                }
            }
        }
    }
}`,
          steps: [
            { line: 7, explain: 'adj holds one neighbor list per vertex: A→[1, 2], B→[0, 3], C→[0, 3, 4], D→[1, 2, 5], E→[2], F→[3].', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }] },
            { line: 10, explain: 'seen[] starts all false — nobody has been discovered yet.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[F, F, F, F, F, F]' }] },
            { line: 12, explain: 'Seed the queue with vertex 0 (A) — the wave has a center.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[F, F, F, F, F, F]' }, { name: 'queue', value: '[0]' }] },
            { line: 13, explain: 'Mark A seen immediately — nodes are stamped when they ENQUEUE, not when they leave.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, F, F, F, F, F]' }, { name: 'queue', value: '[0]' }] },
            { line: 16, explain: 'Dequeue 0 → curr = A, print it. The queue is empty for the moment.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, F, F, F, F, F]' }, { name: 'curr', value: '0 (A)' }, { name: 'queue', value: '[]' }], out: 'A ' },
            { line: 19, explain: 'Neighbor 1 (B) is unseen → mark it and enqueue. Queue: [1].', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, F, F, F, F]' }, { name: 'curr', value: '0 (A)' }, { name: 'queue', value: '[1]' }] },
            { line: 19, explain: 'Neighbor 2 (C) unseen → mark, enqueue. Queue: [1, 2].', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, F, F, F]' }, { name: 'curr', value: '0 (A)' }, { name: 'queue', value: '[1, 2]' }] },
            { line: 16, explain: 'Dequeue 1 → curr = B, print it.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, F, F, F]' }, { name: 'curr', value: '1 (B)' }, { name: 'queue', value: '[2]' }], out: 'B ' },
            { line: 19, explain: 'B\u2019s neighbors: 0 is seen; 3 (D) is fresh → mark, enqueue. Queue: [2, 3].', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, F, F]' }, { name: 'curr', value: '1 (B)' }, { name: 'queue', value: '[2, 3]' }] },
            { line: 16, explain: 'Dequeue 2 → curr = C, print it.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, F, F]' }, { name: 'curr', value: '2 (C)' }, { name: 'queue', value: '[3]' }], out: 'C ' },
            { line: 19, explain: 'C\u2019s neighbors 0 and 3 are both seen → skipped; 4 (E) is fresh → mark, enqueue. Queue: [3, 4].', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, T, F]' }, { name: 'curr', value: '2 (C)' }, { name: 'queue', value: '[3, 4]' }] },
            { line: 16, explain: 'Dequeue 3 → curr = D, print it.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, T, F]' }, { name: 'curr', value: '3 (D)' }, { name: 'queue', value: '[4]' }], out: 'D ' },
            { line: 19, explain: 'D\u2019s neighbors 1 and 2 are seen; 5 (F) is fresh → mark, enqueue. Queue: [4, 5].', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, T, T]' }, { name: 'curr', value: '3 (D)' }, { name: 'queue', value: '[4, 5]' }] },
            { line: 16, explain: 'Dequeue 4 → curr = E, print it. Its only neighbor 2 is already seen — nothing enqueues.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, T, T]' }, { name: 'curr', value: '4 (E)' }, { name: 'queue', value: '[5]' }], out: 'E ' },
            { line: 16, explain: 'Dequeue 5 → curr = F, print it. Neighbor 3 is seen — the queue drains to empty.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, T, T]' }, { name: 'curr', value: '5 (F)' }, { name: 'queue', value: '[]' }], out: 'F ' },
            { line: 14, explain: 'Queue empty → BFS ends. The console reads A B C D E F — one line per layer, exactly as in the animation.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'seen', value: '[T, T, T, T, T, T]' }, { name: 'queue', value: '[]' }] },
          ],
        },
        {
          file: 'Degrees.java',
          code: `import java.util.List;

public class Degrees {
    public static void main(String[] args) {
        List<List<Integer>> adj = List.of(
            List.of(1, 2), List.of(0, 3), List.of(0, 3, 4),
            List.of(1, 2, 5), List.of(2), List.of(3));
        int sum = 0;
        for (int i = 0; i < adj.size(); i++) {
            sum += adj.get(i).size();
            System.out.println((char) ('A' + i) + " has degree " + adj.get(i).size());
        }
        System.out.println("degrees sum to " + sum + " = 2 x " + (sum / 2) + " edges");
    }
}`,
          steps: [
            { line: 5, explain: 'The same six adjacency lists — degree of a vertex is just the size of its list.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }] },
            { line: 8, explain: 'sum = 0 — the running total of all neighbor counts.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'sum', value: '0' }] },
            { line: 11, explain: 'i = 0: A has 2 neighbors — print it; sum already counts them (2).', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'i', value: '0' }, { name: 'sum', value: '2' }], out: 'A has degree 2' },
            { line: 11, explain: 'i = 1: B has degree 2 — sum climbs to 4.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'i', value: '1' }, { name: 'sum', value: '4' }], out: 'B has degree 2' },
            { line: 11, explain: 'i = 2: C has degree 3 — sum hits 7.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'i', value: '2' }, { name: 'sum', value: '7' }], out: 'C has degree 3' },
            { line: 11, explain: 'i = 3: D has degree 3 — sum hits 10.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'i', value: '3' }, { name: 'sum', value: '10' }], out: 'D has degree 3' },
            { line: 11, explain: 'i = 4: E has degree 1 — sum hits 11.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'i', value: '4' }, { name: 'sum', value: '11' }], out: 'E has degree 1' },
            { line: 11, explain: 'i = 5: F has degree 1 — sum lands on 12.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'i', value: '5' }, { name: 'sum', value: '12' }], out: 'F has degree 1' },
            { line: 13, explain: 'The handshake rule in print: 12 = 2 × 6, so the graph has exactly 6 edges.', scope: 'main', vars: [{ name: 'adj', value: '[[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]' }, { name: 'sum', value: '12' }], out: 'degrees sum to 12 = 2 x 6 edges' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'DFS goes deep',
      caption: 'Same graph, opposite personality: DFS follows one corridor to its end, then backtracks.',
      preset: 'graph',
      initial: {
        note: 'Same graph, new rule: DFS dives deep before wide — a stack replaces BFS\u2019s queue.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 12, sub: '—' },
          { id: 'B', label: 'B', x: 26, y: 42, sub: '—' },
          { id: 'C', label: 'C', x: 74, y: 42, sub: '—' },
          { id: 'D', label: 'D', x: 34, y: 72, sub: '—' },
          { id: 'E', label: 'E', x: 86, y: 72, sub: '—' },
          { id: 'F', label: 'F', x: 52, y: 86, sub: '—' },
        ],
        edges: [
          { from: 'A', to: 'B' },
          { from: 'A', to: 'C' },
          { from: 'B', to: 'D' },
          { from: 'C', to: 'D' },
          { from: 'C', to: 'E' },
          { from: 'D', to: 'F' },
        ],
      },
      steps: [
        { note: 'Start at A. Stack: [A].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'active' }, { id: 'B', label: 'B', x: 26, y: 42, sub: '—' }, { id: 'C', label: 'C', x: 74, y: 42, sub: '—' }, { id: 'D', label: 'D', x: 34, y: 72, sub: '—' }, { id: 'E', label: 'E', x: 86, y: 72, sub: '—' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }] },
        { note: 'Visit A, then plunge into its first neighbor B. Stack: [A, B].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'active' }, { id: 'C', label: 'C', x: 74, y: 42, sub: '—' }, { id: 'D', label: 'D', x: 34, y: 72, sub: '—' }, { id: 'E', label: 'E', x: 86, y: 72, sub: '—' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }, { from: 'C', to: 'D' }, { from: 'C', to: 'E' }, { from: 'D', to: 'F' }], output: ['A'] },
        { note: 'From B, skip seen A and dive into D. Stack: [A, B, D].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: '—' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'visit 3', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 72, sub: '—' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D' }, { from: 'C', to: 'E' }, { from: 'D', to: 'F' }], output: ['A', 'B'] },
        { note: 'D\u2019s list offers C next — deeper still. Stack: [A, B, D, C].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'visit 4', state: 'active' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'visit 3', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: '—' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D', state: 'done' }, { from: 'C', to: 'E' }, { from: 'D', to: 'F' }], output: ['A', 'B', 'D'] },
        { note: 'C\u2019s only fresh neighbor is E — keep descending. Stack: [A, B, D, C, E].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'visit 4', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'visit 3', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'visit 5', state: 'active' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'done' }, { from: 'D', to: 'F' }], output: ['A', 'B', 'D', 'C'] },
        { note: 'E is a dead end — pop back to D and try its next neighbor. Stack: [A, B, D].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'visit 4', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'visit 3', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'visit 5', state: 'done' }, { id: 'F', label: 'F', x: 52, y: 86, sub: '—' }], output: ['A', 'B', 'D', 'C', 'E'] },
        { note: 'D\u2019s last unvisited neighbor F gets the call. Stack: [A, B, D, F].', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'visit 4', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'visit 3', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'visit 5', state: 'done' }, { id: 'F', label: 'F', x: 52, y: 86, sub: 'visit 6', state: 'active' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'done' }, { from: 'D', to: 'F', state: 'done' }], output: ['A', 'B', 'D', 'C', 'E'] },
        { note: 'F only knows visited D — pop, pop, pop: the stack empties and the walk is over.', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'visit 4', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'visit 3', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'visit 5', state: 'done' }, { id: 'F', label: 'F', x: 52, y: 86, sub: 'visit 6', state: 'done' }], output: ['A', 'B', 'D', 'C', 'E', 'F'] },
        { note: 'DFS followed one corridor to the end: A B D C E F. BFS layered the same graph: A B C D E F — same edges, opposite personality.', nodes: [{ id: 'A', label: 'A', x: 50, y: 12, sub: 'visit 1', state: 'done' }, { id: 'B', label: 'B', x: 26, y: 42, sub: 'visit 2', state: 'done' }, { id: 'C', label: 'C', x: 74, y: 42, sub: 'visit 4', state: 'done' }, { id: 'D', label: 'D', x: 34, y: 72, sub: 'visit 3', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 72, sub: 'visit 5', state: 'done' }, { id: 'F', label: 'F', x: 52, y: 86, sub: 'visit 6', state: 'done' }], edges: [{ from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'done' }, { from: 'D', to: 'F', state: 'done' }], output: ['DFS: A B D C E F', 'BFS: A B C D E F'] },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A four-node graph, one BFS — how many hops to the far node?',
      file: 'Predict.java',
      hint: 'BFS stamps dist[curr] + 1 the moment a node is discovered. A\u2019s wave reaches D through B or C — count the rings.',
      code: `import java.util.ArrayDeque;
import java.util.Queue;

public class Predict {
    public static void main(String[] args) {
        int[][] adj = {{1, 2}, {3}, {3}, {}};
        int[] dist = new int[4];
        Queue<Integer> q = new ArrayDeque<>();
        q.add(0);
        boolean[] seen = {true, false, false, false};
        while (!q.isEmpty()) {
            int curr = q.remove();
            for (int next : adj[curr])
                if (!seen[next]) { seen[next] = true; dist[next] = dist[curr] + 1; q.add(next); }
        }
        System.out.println(dist[3] + " hops to D");
    }
}`,
      output: ['2 hops to D'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'adjacency list', right: 'adj.get(u) — u\u2019s neighbors stored as List<List<Integer>>' },
        { left: 'degree', right: 'Neighbor count; degrees always sum to 2 × edges — 12 here, 6 edges' },
        { left: 'BFS', right: 'Queue-driven wavefront — layers out from the source, shortest hops first' },
        { left: 'DFS', right: 'Stack/recursion walk — one corridor to its end, then backtrack' },
        { left: 'seen[]', right: 'Marked when a node ENQUEUES — the guard against double visits' },
        { left: 'hop count', right: 'BFS dist[v] is the fewest edges from the source — guaranteed' },
        { left: 'O(V + E)', right: 'One clean pass: every vertex once, every edge once' },
        { left: 'wavefront', right: 'The frontier of discovered-but-not-yet-visited nodes' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A graph is vertices plus edges — adjacency lists store neighbors in List<List<Integer>>.',
        'Degrees always sum to 2 × edges (the handshake rule): 12 here means exactly 6 edges.',
        'BFS uses a queue and visits in layers — its hop counts are the shortest distances.',
        'Mark nodes seen when they ENQUEUE, not when they dequeue — that kills duplicates.',
        'DFS uses a stack (or recursion) and dives deep before backtracking.',
        'Both traversals cost O(V + E) — every vertex once, every edge once.',
      ],
    },
  ],
};
