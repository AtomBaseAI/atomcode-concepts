import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'graph-fundamentals-and-traversals',
  title: 'Graph Fundamentals and Traversals',
  description:
    'Build an adjacency dict, then watch BFS ripple across it hop by hop while DFS dives deep \u2014 same graph, opposite orders.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'A graph is the shape of every network \u2014 servers, friendships, maps. One dict stores it; two traversals walk it in two very different ways.',
      points: [
        {
          heading: 'Nodes + edges',
          text: 'Six servers and seven links are already a graph. Traversing it = visiting every dot through the lines, each at most once.',
        },
        {
          heading: 'The adjacency dict',
          text: 'graph["S"] = ["A", "B"] reads: S links straight to A and B. Space grows with V + E \u2014 here 6 + 7 = 13 list entries.',
        },
        {
          heading: 'BFS \u2014 the ripple',
          text: 'A deque drives it: the source first, then everything 1 hop out, then 2. First discovery = shortest hop count, guaranteed.',
        },
        {
          heading: 'DFS \u2014 the dive',
          text: 'Recursion drives it: follow one edge to the end, backtrack, repeat. The call stack remembers the path for free.',
        },
        {
          heading: 'Same price tag',
          text: 'Both cost O(V + E): each node dequeued or called once, each edge scanned once \u2014 13 units of work on this graph.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'BFS wavefront',
      caption: 'A deque drives the wavefront: dequeued nodes go amber, then green with their links \u2014 hop counts fill in order.',
      preset: 'graph',
      initial: {
        note: 'Six servers, seven links. BFS starts at hub S: dist[S] = 0 and the queue holds just [S]. Everything else is undiscovered.',
        nodes: [
          { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0' }, { id: 'A', label: 'A', x: 18, y: 40 },
          { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74 },
          { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
        ],
        edges: [
          { from: 'S', to: 'A' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C' },
          { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
          { from: 'D', to: 'E' },
        ],
      },
      steps: [
        {
          note: 'Dequeue S \u2014 the first wavefront. Scan its adjacency list: A, then B.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40 },
            { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74 },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
        },
        {
          note: 'A and B are unseen \u2192 dist 1 each, both enqueued. Queue: [A, B].',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'active' }, { id: 'C', label: 'C', x: 10, y: 74 },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B', state: 'active' }, { from: 'A', to: 'C' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'S is fully explored \u2192 done. Its two links turn green: they are the first edges of the BFS tree.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'active' }, { id: 'C', label: 'C', x: 10, y: 74 },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'done' }, { from: 'A', to: 'C' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'Dequeue A \u2014 dist 1. Neighbors: S is already seen; C and D are fresh.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'active' }, { id: 'C', label: 'C', x: 10, y: 74 },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
        },
        {
          note: 'C and D enter at dist 2. The queue grows: [B, C, D] \u2014 links A-C and A-D light up.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'active' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'A', to: 'D', state: 'active' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'A finishes \u2192 done; both of its new links turn green.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'active' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'A', to: 'D', state: 'done' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'Dequeue B \u2014 dist 1. Its neighbor D was already discovered by A\u2026',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'active' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
        },
        {
          note: '\u2026so B finishes with nothing new to enqueue. The faded B-D link was skipped \u2014 BFS never revisits.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'A', to: 'D', state: 'done' }, { from: 'B', to: 'D', state: 'dim' }, { from: 'C', to: 'E' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'Dequeue C \u2014 dist 2. Neighbor E is fresh: dist[E] = 3. Queue: [D, E].',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76, sub: 'd=3', state: 'active' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'A', to: 'D', state: 'done' }, { from: 'B', to: 'D', state: 'dim' }, { from: 'C', to: 'E', state: 'active' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'C is done \u2192 its link to E turns green.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'done' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76, sub: 'd=3', state: 'active' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'A', to: 'D', state: 'done' }, { from: 'B', to: 'D', state: 'dim' }, { from: 'C', to: 'E', state: 'done' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'Dequeue D \u2014 dist 2. Neighbors A and B are seen, and E was just claimed by C: link D-E fades.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'done' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76, sub: 'd=3', state: 'active' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'A', to: 'D', state: 'done' }, { from: 'B', to: 'D', state: 'dim' }, { from: 'C', to: 'E', state: 'done' },
            { from: 'D', to: 'E', state: 'dim' },
          ],
        },
        {
          note: 'D and E close out \u2014 nothing fresh left. The queue is empty and the wave has covered the whole graph.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, sub: 'd=1', state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, sub: 'd=1', state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, sub: 'd=2', state: 'done' },
            { id: 'D', label: 'D', x: 48, y: 70, sub: 'd=2', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 76, sub: 'd=3', state: 'done' },
          ],
        },
        {
          note: 'Queue empty \u2014 every server reached. BFS order S A B C D E, and each hop count is the shortest possible.',
          output: ['order: S A B C D E', 'hops: 0 1 1 2 2 3'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'BFS control flow',
      caption: 'One deque, one membership test \u2014 that is all BFS is.',
      nodes: [
        { id: 'seed', label: 'seed the wave', sub: 'dist[src] = 0, queue = deque([src])', shape: 'round', x: 450, y: 40 },
        { id: 'empty', label: 'queue empty?', shape: 'diamond', x: 450, y: 148 },
        { id: 'fin', label: 'traversal complete', sub: 'every reachable node has a distance', shape: 'rect', x: 775, y: 148 },
        { id: 'dq', label: 'node = queue.popleft()', shape: 'rect', x: 450, y: 252 },
        { id: 'nb', label: 'unseen neighbor of node?', shape: 'diamond', x: 450, y: 362 },
        { id: 'mark', label: 'dist[nxt] = dist[node] + 1', sub: 'queue.append(nxt)', shape: 'rect', x: 155, y: 362 },
      ],
      edges: [
        { from: 'seed', to: 'empty' },
        { from: 'empty', to: 'fin', label: 'yes' },
        { from: 'empty', to: 'dq', label: 'no' },
        { from: 'dq', to: 'nb' },
        { from: 'nb', to: 'mark', label: 'yes' },
        { from: 'mark', to: 'nb', label: 'next neighbor' },
        { from: 'nb', to: 'empty', label: 'none left' },
      ],
    },
    {
      kind: 'stepper',
      title: 'deque vs recursion',
      caption: 'BFS with collections.deque and hop counts \u2014 then recursive DFS over the very same network.',
      programs: [
        {
          file: 'bfs_deque.py',
          code: `from collections import deque
graph = {
    'S': ['A', 'B'],
    'A': ['S', 'C'],
    'B': ['S', 'C'],
    'C': ['A', 'B', 'D'],
    'D': ['C'],
}
dist = {'S': 0}
order = []
queue = deque(['S'])

while queue:
    node = queue.popleft()
    order.append(node)
    for nxt in graph[node]:
        if nxt not in dist:
            dist[nxt] = dist[node] + 1
            queue.append(nxt)

print(' '.join(order), '| D is', dist['D'], 'hops from S')`,
          steps: [
            { line: 2, explain: 'The adjacency dict: every key maps to the list of its direct neighbors. S plugs into A and B.', scope: 'module', vars: [{ name: 'graph', value: 'S:[A, B] | A:[S, C] | B:[S, C] | C:[A, B, D] | D:[C]' }] },
            { line: 9, explain: 'dist starts with only the source \u2014 S is 0 hops from itself. A missing key IS the "not seen yet" flag.', scope: 'module', vars: [{ name: 'graph', value: 'S:[A, B] | A:[S, C] | B:[S, C] | C:[A, B, D] | D:[C]' }, { name: 'dist', value: "{'S': 0}" }] },
            { line: 11, explain: 'order (line 10) will collect the visit sequence; the deque is seeded \u2014 FIFO, pop from the left.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0}" }, { name: 'order', value: '[]' }, { name: 'queue', value: "deque(['S'])" }] },
            { line: 14, explain: 'node = S pops off the left \u2014 first in, first out. The wave begins.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0}" }, { name: 'order', value: '[]' }, { name: 'queue', value: 'deque([])' }, { name: 'node', value: "'S'" }] },
            { line: 18, explain: 'Neighbor A fails the membership test \u2192 unseen: dist[A] = 0 + 1 = 1. (order gained S on line 15.)', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1}" }, { name: 'order', value: "['S']" }, { name: 'queue', value: 'deque([])' }, { name: 'node', value: "'S'" }] },
            { line: 19, explain: 'A joins the queue: deque([A]).', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1}" }, { name: 'order', value: "['S']" }, { name: 'queue', value: "deque(['A'])" }, { name: 'node', value: "'S'" }] },
            { line: 18, explain: 'Next neighbor B is also unseen \u2192 dist[B] = 1.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1}" }, { name: 'order', value: "['S']" }, { name: 'queue', value: "deque(['A'])" }, { name: 'node', value: "'S'" }] },
            { line: 19, explain: 'B joins too: deque([A, B]). S is fully scanned.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1}" }, { name: 'order', value: "['S']" }, { name: 'queue', value: "deque(['A', 'B'])" }, { name: 'node', value: "'S'" }] },
            { line: 14, explain: 'node = A pops; the queue holds B.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1}" }, { name: 'order', value: "['S']" }, { name: 'queue', value: "deque(['B'])" }, { name: 'node', value: "'A'" }] },
            { line: 18, explain: 'A\u2019s neighbors: S is in dist (skip); C is fresh \u2192 dist[C] = 1 + 1 = 2.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1, 'C': 2}" }, { name: 'order', value: "['S', 'A']" }, { name: 'queue', value: "deque(['B'])" }, { name: 'node', value: "'A'" }] },
            { line: 19, explain: 'C joins: deque([B, C]).', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1, 'C': 2}" }, { name: 'order', value: "['S', 'A']" }, { name: 'queue', value: "deque(['B', 'C'])" }, { name: 'node', value: "'A'" }] },
            { line: 14, explain: 'node = B pops. Both of B\u2019s neighbors \u2014 S and C \u2014 already have distances: nothing gets enqueued.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1, 'C': 2}" }, { name: 'order', value: "['S', 'A']" }, { name: 'queue', value: "deque(['C'])" }, { name: 'node', value: "'B'" }] },
            { line: 14, explain: 'node = C pops; the queue is empty.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1, 'C': 2}" }, { name: 'order', value: "['S', 'A', 'B']" }, { name: 'queue', value: 'deque([])' }, { name: 'node', value: "'C'" }] },
            { line: 18, explain: 'C\u2019s fresh neighbor D: dist[D] = 2 + 1 = 3 \u2014 and D joins the queue on line 19.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1, 'C': 2, 'D': 3}" }, { name: 'order', value: "['S', 'A', 'B', 'C']" }, { name: 'queue', value: "deque(['D'])" }, { name: 'node', value: "'C'" }] },
            { line: 14, explain: 'node = D pops \u2014 its only neighbor C is seen. D joins order, the queue empties, and the loop ends.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1, 'C': 2, 'D': 3}" }, { name: 'order', value: "['S', 'A', 'B', 'C', 'D']" }, { name: 'queue', value: 'deque([])' }, { name: 'node', value: "'D'" }] },
            { line: 21, explain: 'print \u2014 five nodes in BFS order, and the payoff: D sits 3 hops from S.', scope: 'module', vars: [{ name: 'dist', value: "{'S': 0, 'A': 1, 'B': 1, 'C': 2, 'D': 3}" }, { name: 'order', value: "['S', 'A', 'B', 'C', 'D']" }], out: 'S A B C D | D is 3 hops from S' },
          ],
        },
        {
          file: 'dfs_recursion.py',
          code: `graph = {
    'S': ['A', 'B'],
    'A': ['S', 'C'],
    'B': ['S', 'C'],
    'C': ['A', 'B', 'D'],
    'D': ['C'],
}
seen = set()
order = []

def dfs(u):
    seen.add(u)
    order.append(u)
    for v in graph[u]:
        if v not in seen:
            dfs(v)

dfs('S')
print(' '.join(order))`,
          steps: [
            { line: 1, explain: 'The same five-node network as the BFS program \u2014 module-level this time, so dfs can see it.', scope: 'module', vars: [{ name: 'graph', value: 'S:[A, B] | A:[S, C] | B:[S, C] | C:[A, B, D] | D:[C]' }] },
            { line: 8, explain: 'seen starts as an empty set \u2014 the visited marker.', scope: 'module', vars: [{ name: 'graph', value: 'S:[A, B] | A:[S, C] | B:[S, C] | C:[A, B, D] | D:[C]' }, { name: 'seen', value: 'set()' }] },
            { line: 9, explain: 'order will collect the dive sequence.', scope: 'module', vars: [{ name: 'seen', value: 'set()' }, { name: 'order', value: '[]' }] },
            { line: 18, explain: 'dfs(S) opens the first frame.', scope: 'dfs(S)', vars: [{ name: 'seen', value: 'set()' }, { name: 'order', value: '[]' }] },
            { line: 13, explain: 'S is marked seen (line 12) and appended: order [S].', scope: 'dfs(S)', vars: [{ name: 'seen', value: "{'S'}" }, { name: 'order', value: "['S']" }, { name: 'u', value: "'S'" }] },
            { line: 16, explain: 'v = A is unseen \u2192 recurse: dfs(A) opens one level deeper.', scope: 'dfs(A)', vars: [{ name: 'seen', value: "{'S'}" }, { name: 'order', value: "['S']" }] },
            { line: 13, explain: 'A is marked and appended: order [S, A].', scope: 'dfs(A)', vars: [{ name: 'seen', value: "{'S', 'A'}" }, { name: 'order', value: "['S', 'A']" }, { name: 'u', value: "'A'" }] },
            { line: 16, explain: 'v = S is on the current path (seen) \u2014 skipped. v = C is fresh \u2192 dfs(C) opens.', scope: 'dfs(C)', vars: [{ name: 'seen', value: "{'S', 'A'}" }, { name: 'order', value: "['S', 'A']" }] },
            { line: 13, explain: 'C is marked and appended: order [S, A, C].', scope: 'dfs(C)', vars: [{ name: 'seen', value: "{'S', 'A', 'C'}" }, { name: 'order', value: "['S', 'A', 'C']" }, { name: 'u', value: "'C'" }] },
            { line: 16, explain: 'v = B is fresh \u2192 dfs(B) opens.', scope: 'dfs(B)', vars: [{ name: 'seen', value: "{'S', 'A', 'C'}" }, { name: 'order', value: "['S', 'A', 'C']" }] },
            { line: 13, explain: 'B is marked and appended: order [S, A, C, B].', scope: 'dfs(B)', vars: [{ name: 'seen', value: "{'S', 'A', 'C', 'B'}" }, { name: 'order', value: "['S', 'A', 'C', 'B']" }, { name: 'u', value: "'B'" }] },
            { line: 15, explain: 'B\u2019s neighbors S and C are both seen \u2014 the loop ends and dfs(B) returns: first backtrack.', scope: 'dfs(B)', vars: [{ name: 'seen', value: "{'S', 'A', 'C', 'B'}" }, { name: 'order', value: "['S', 'A', 'C', 'B']" }, { name: 'u', value: "'B'" }] },
            { line: 16, explain: 'Back in dfs(C): the last neighbor D is fresh \u2192 dfs(D) opens.', scope: 'dfs(D)', vars: [{ name: 'seen', value: "{'S', 'A', 'C', 'B'}" }, { name: 'order', value: "['S', 'A', 'C', 'B']" }] },
            { line: 13, explain: 'D is marked and appended: order [S, A, C, B, D] \u2014 all five nodes seen.', scope: 'dfs(D)', vars: [{ name: 'seen', value: "{'S', 'A', 'C', 'B', 'D'}" }, { name: 'order', value: "['S', 'A', 'C', 'B', 'D']" }, { name: 'u', value: "'D'" }] },
            { line: 15, explain: 'D\u2019s only neighbor C is seen \u2192 dfs(D) returns, and every frame unwinds back to module level.', scope: 'dfs(D)', vars: [{ name: 'seen', value: "{'S', 'A', 'C', 'B', 'D'}" }, { name: 'order', value: "['S', 'A', 'C', 'B', 'D']" }, { name: 'u', value: "'D'" }] },
            { line: 19, explain: 'print \u2014 the dive order: deep before wide. BFS gave S A B C D; DFS gives S A C B D.', scope: 'module', vars: [{ name: 'seen', value: "{'S', 'A', 'C', 'B', 'D'}" }, { name: 'order', value: "['S', 'A', 'C', 'B', 'D']" }], out: 'S A C B D' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'DFS dive',
      caption: 'Same six servers, same links \u2014 but DFS pushes deep down one path before it even glances at the rest.',
      preset: 'graph',
      initial: {
        note: 'Same network as the BFS wavefront. DFS asks a different question: how deep can one path go? dfs(S) is about to open.',
        nodes: [
          { id: 'S', label: 'S', x: 50, y: 10 }, { id: 'A', label: 'A', x: 18, y: 40 },
          { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74 },
          { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
        ],
        edges: [
          { from: 'S', to: 'A' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C' },
          { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
          { from: 'D', to: 'E' },
        ],
      },
      steps: [
        {
          note: 'dfs(S) opens \u2014 S is marked seen. Its first neighbor is A.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40 },
            { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74 },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
        },
        {
          note: 'A is unseen \u2192 dive down the S-A link: dfs(A) opens.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74 },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'A skips S (it is on the current path) and dives into C.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74, state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76 },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'C has only one way forward: E. The dive continues.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74, state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70 }, { id: 'E', label: 'E', x: 86, y: 76, state: 'active' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E', state: 'active' },
            { from: 'D', to: 'E' },
          ],
        },
        {
          note: 'From E, D is the last unseen neighbor \u2014 one more level down.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40 }, { id: 'C', label: 'C', x: 10, y: 74, state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76, state: 'active' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D' }, { from: 'C', to: 'E', state: 'active' },
            { from: 'D', to: 'E', state: 'active' },
          ],
        },
        {
          note: 'D tries A (seen), then B \u2014 one final level: dfs(B) opens.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, state: 'active' }, { id: 'C', label: 'C', x: 10, y: 74, state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76, state: 'active' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D', state: 'active' }, { from: 'C', to: 'E', state: 'active' },
            { from: 'D', to: 'E', state: 'active' },
          ],
        },
        {
          note: 'B has nowhere fresh (S and D are both seen) \u2192 return. Depth five reached; now unwind.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, state: 'active' }, { id: 'E', label: 'E', x: 86, y: 76, state: 'active' },
          ],
        },
        {
          note: 'D is finished \u2014 A, B and E are all seen. Its links seal green as we backtrack through E.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, state: 'active' },
            { id: 'D', label: 'D', x: 48, y: 70, state: 'done' }, { id: 'E', label: 'E', x: 86, y: 76, state: 'active' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'active' },
            { from: 'D', to: 'E', state: 'done' },
          ],
        },
        {
          note: 'E and C close out in a row \u2014 pure unwinding, no new nodes.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'active' },
            { id: 'B', label: 'B', x: 82, y: 40, state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, state: 'done' },
            { id: 'D', label: 'D', x: 48, y: 70, state: 'done' }, { id: 'E', label: 'E', x: 86, y: 76, state: 'done' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'active' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'done' },
            { from: 'D', to: 'E', state: 'done' },
          ],
        },
        {
          note: 'A\u2019s last neighbor D was seen mid-dive \u2192 A returns. Only S\u2019s second branch is left.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'active' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, state: 'done' },
            { id: 'D', label: 'D', x: 48, y: 70, state: 'done' }, { id: 'E', label: 'E', x: 86, y: 76, state: 'done' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'done' },
            { from: 'D', to: 'E', state: 'done' },
          ],
        },
        {
          note: 'S\u2019s other neighbor B is already seen \u2014 the faded link is skipped. S closes the traversal.',
          nodes: [
            { id: 'S', label: 'S', x: 50, y: 10, state: 'done' }, { id: 'A', label: 'A', x: 18, y: 40, state: 'done' },
            { id: 'B', label: 'B', x: 82, y: 40, state: 'done' }, { id: 'C', label: 'C', x: 10, y: 74, state: 'done' },
            { id: 'D', label: 'D', x: 48, y: 70, state: 'done' }, { id: 'E', label: 'E', x: 86, y: 76, state: 'done' },
          ],
          edges: [
            { from: 'S', to: 'A', state: 'done' }, { from: 'S', to: 'B', state: 'dim' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'A', to: 'D' }, { from: 'B', to: 'D', state: 'done' }, { from: 'C', to: 'E', state: 'done' },
            { from: 'D', to: 'E', state: 'done' },
          ],
        },
        {
          note: 'Done \u2014 DFS order S A C E D B versus BFS\u2019s S A B C D E. Same nodes, opposite shapes.',
          output: ['DFS: S A C E D B', 'BFS: S A B C D E'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A tiny BFS with a list-queue \u2014 hops dict does double duty.',
      file: 'predict.py',
      hint: 'hops doubles as the visited set \u2014 its keys are exactly the discovered nodes. D is first reached from B at hop 2; C cannot improve it.',
      code: `graph = {'A': ['B', 'C'], 'B': ['D'], 'C': ['D'], 'D': []}
hops = {'A': 0}
queue = ['A']
while queue:
    node = queue.pop(0)
    for nxt in graph[node]:
        if nxt not in hops:
            hops[nxt] = hops[node] + 1
            queue.append(nxt)
print(len(hops), hops['D'])
print(max(hops.values()))`,
      output: ['4 2', '2'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'adjacency dict', right: 'graph["S"] = ["A", "B"] \u2014 one neighbor list per node, O(V + E) space total' },
        { left: 'deque.popleft()', right: 'O(1) removal from the front \u2014 the FIFO move that drives BFS (list.pop(0) is O(n))' },
        { left: 'BFS', right: 'Ripple: source, then 1 hop, then 2 \u2014 first discovery = shortest hop count' },
        { left: 'DFS', right: 'Dive: go deep until stuck, backtrack, try the next branch \u2014 the call stack keeps the path' },
        { left: 'dist[v] = dist[u] + 1', right: 'One more hop than the node we came from \u2014 written exactly when v is first discovered' },
        { left: 'O(V + E)', right: 'Each node dequeued once + each edge scanned once \u2014 6 nodes + 7 edges = 13 units here' },
        { left: 'membership test', right: '"nxt not in dist" is an O(1) dict check that doubles as the visited set' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A graph is just an adjacency dict: keys are nodes, values are direct-neighbor lists \u2014 O(V + E) space.',
        'BFS uses collections.deque: popleft() from the front, append() at the back \u2014 strict FIFO.',
        'A node\u2019s first discovery in BFS is its shortest hop count \u2014 dist fills in wavefront order.',
        'DFS recurses: mark seen, visit, dive into each unseen neighbor, backtrack when stuck.',
        'Both traversals cost O(V + E) \u2014 every node dequeued once, every edge scanned once.',
        'A missing dict key means "never seen" \u2014 the O(1) membership test replaces a separate visited list.',
      ],
    },
  ],
};
