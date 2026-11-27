import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'graph-algorithms',
  title: 'Graph Algorithms',
  description:
    'Race a min-heap across weighted links to settle cheapest paths, then grow Prim\u2019s cable tree one greedy edge at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'Weighted graphs need more than hop counting: settle the cheapest node first, relax its edges, and let a min-heap do the sorting for you.',
      points: [
        {
          heading: 'Weights change everything',
          text: 'BFS counts hops; a weighted map needs cheapest totals. A 2-hop route costing 2 + 7 = 9 can lose to three cheap hops.',
        },
        {
          heading: 'Dijkstra\u2019s bet',
          text: 'The smallest unfinished distance is already final \u2014 settle that node, relax its edges, repeat until the heap is dry.',
        },
        {
          heading: 'heapq is the engine',
          text: 'A Python min-heap pops the cheapest (dist, node) tuple in O(log V); beaten, stale entries get skipped by a done check.',
        },
        {
          heading: 'Relaxation',
          text: 'dist[v] = min(dist[v], dist[u] + w) \u2014 one line that lets better paths overwrite worse guesses, e.g. 3 + 1 = 4 beats 6.',
        },
        {
          heading: 'MST in one sentence',
          text: 'Pick V \u2212 1 edges linking every node at minimum total weight \u2014 Prim grows one tree; Kruskal sorts all edges.',
        },
        {
          heading: 'The fine print',
          text: 'Negative weights break Dijkstra\u2019s settlement guarantee \u2014 a shorter total can appear after a node settles. That is Bellman-Ford territory.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Dijkstra live',
      caption: 'Green = settled (final cost), amber = frontier. The heap always pops the cheapest unfinished node.',
      preset: 'graph',
      initial: {
        note: 'Five routers, weighted links. Mission: cheapest cost from A to every node. dist = {A: 0}, heap = [(0, A)] \u2014 everything else unknown.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0' }, { id: 'B', label: 'B', x: 15, y: 40 },
          { id: 'C', label: 'C', x: 50, y: 45 }, { id: 'D', label: 'D', x: 22, y: 75 },
          { id: 'E', label: 'E', x: 80, y: 70 },
        ],
        edges: [
          { from: 'A', to: 'B', label: '4' }, { from: 'A', to: 'C', label: '2' }, { from: 'B', to: 'C', label: '3' },
          { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1' }, { from: 'C', to: 'E', label: '7' },
          { from: 'D', to: 'E', label: '5' },
        ],
      },
      steps: [
        {
          note: 'Pop (0, A): not stale \u2192 A settles. Its distance can never improve again.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40 },
            { id: 'C', label: 'C', x: 50, y: 45 }, { id: 'D', label: 'D', x: 22, y: 75 },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
        },
        {
          note: 'Relax A\u2019s edges: B is fresh \u2192 dist 4; C is fresh \u2192 dist 2. Heap: [(2, C), (4, B)].',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'active' }, { id: 'D', label: 'D', x: 22, y: 75 },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'active' }, { from: 'B', to: 'C', label: '3' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1' }, { from: 'C', to: 'E', label: '7' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'Pop (2, C): the cheapest unfinished node \u2192 C settles.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75 },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1' }, { from: 'C', to: 'E', label: '7' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'Relax from C: D is fresh \u2192 2 + 1 = 3. dist[D] = 3; edge C-D lights up.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'active' },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1', state: 'active' }, { from: 'C', to: 'E', label: '7' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'Relax from C: B would cost 2 + 3 = 5 \u2014 worse than the 4 it already holds. Edge B-C fades.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'active' },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'dim' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1', state: 'active' }, { from: 'C', to: 'E', label: '7' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'E is fresh via C: 2 + 7 = 9 \u2192 dist[E] = 9. Edge C-E joins the frontier.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'active' },
            { id: 'E', label: 'E', x: 80, y: 70, sub: 'd=9', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'dim' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1', state: 'active' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'Pop (3, D): cheaper than B\u2019s 4 \u2192 D settles.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70, sub: 'd=9', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'dim' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'Relax from D: E improves 9 \u2192 3 + 5 = 8. dist[E] = 8; the D-E route takes over.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70, sub: 'd=8', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'dim' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'dim' },
            { from: 'D', to: 'E', label: '5', state: 'active' },
          ],
        },
        {
          note: 'B at 4 would reach D at 4 + 3 = 7 \u2014 no improvement over 3. Edge B-D fades.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'active' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70, sub: 'd=8', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'dim' },
            { from: 'B', to: 'D', label: '3', state: 'dim' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'dim' },
            { from: 'D', to: 'E', label: '5', state: 'active' },
          ],
        },
        {
          note: 'Pop (4, B): B settles \u2014 the direct A-B edge at 4 stands; every detour through C and D costs more.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'done' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70, sub: 'd=8', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'done' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'dim' },
            { from: 'B', to: 'D', label: '3', state: 'dim' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'dim' },
            { from: 'D', to: 'E', label: '5', state: 'active' },
          ],
        },
        {
          note: 'Pop (8, E): E settles. One stale entry still lurks in the heap.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'd=4', state: 'done' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'd=3', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70, sub: 'd=8', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'done' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'dim' },
            { from: 'B', to: 'D', label: '3', state: 'dim' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'dim' },
            { from: 'D', to: 'E', label: '5', state: 'done' },
          ],
        },
        {
          note: 'Pop (9, E) \u2014 stale: E is already done. The done check skips it; this is exactly why line 14 exists in the code.',
        },
        {
          note: 'Heap drained \u2014 cheapest costs from A: B 4, C 2, D 3, E 8. The path to E is A \u2192 C \u2192 D \u2192 E.',
          output: ['dist: A0 C2 D3 B4 E8', 'to E: A-C-D-E'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Dijkstra pipeline',
      caption: 'Every pass of the while-loop runs the same four beats \u2014 pop, settle, relax, repeat.',
      stages: [
        {
          id: 'model',
          label: 'Model the weights',
          sub: 'adj dict of (node, cost) tuples',
          detail: 'Each edge appears in both endpoints\u2019 lists with its cost. BFS\u2019s plain neighbor lists become pairs \u2014 the graph now carries prices.',
        },
        {
          id: 'seed',
          label: 'Seed the heap',
          sub: 'push (0, source)',
          detail: 'The min-heap orders (distance, node) tuples. Everything starts with just the source at cost 0; every other dist is "unknown".',
        },
        {
          id: 'pop',
          label: 'Pop the cheapest',
          sub: 'heappop \u2192 smallest dist first',
          detail: 'The heap\u2019s head is the cheapest unfinished node. Dijkstra\u2019s whole bet: its distance is already final, so no re-check is needed.',
        },
        {
          id: 'settle',
          label: 'Settle or skip',
          sub: 'done check catches stale entries',
          detail: 'Fresh node? Mark it done \u2014 its cost can never improve again. Stale duplicate (an old, beaten entry)? continue straight past it.',
        },
        {
          id: 'relax',
          label: 'Relax the edges',
          sub: 'shorter? overwrite + push',
          detail: 'For each edge u\u2192v: if d + w beats dist[v], overwrite it and push the better entry. Old guesses linger in the heap as stale.',
        },
        {
          id: 'drain',
          label: 'Drain and report',
          sub: 'heap empties \u2192 dists final',
          detail: 'When the heap runs dry, every reachable node holds its cheapest cost \u2014 rebuild any route by walking dists backwards.',
        },
      ],
      finalLabel: 'dist table',
    },
    {
      kind: 'stepper',
      title: 'heapq walkthrough',
      caption: 'Dijkstra popping cheapest-first, then Prim collecting the minimum spanning tree \u2014 both on heapq.',
      programs: [
        {
          file: 'dijkstra.py',
          code: `import heapq
graph = {
    'A': [('B', 2), ('C', 5)],
    'B': [('C', 1), ('D', 4)],
    'C': [('D', 1)],
    'D': [],
}
dist = {'A': 0}
done = set()
heap = [(0, 'A')]

while heap:
    d, u = heapq.heappop(heap)
    if u in done:
        continue
    done.add(u)
    for v, w in graph[u]:
        if v not in dist or d + w < dist[v]:
            dist[v] = d + w
            heapq.heappush(heap, (dist[v], v))

print(sorted(dist.items()))`,
          steps: [
            { line: 2, explain: 'The weighted adjacency dict: each edge is a (neighbor, weight) tuple. A ships to B at cost 2 and C at cost 5.', scope: 'module', vars: [{ name: 'graph', value: 'A:[(B,2), (C,5)] | B:[(C,1), (D,4)] | C:[(D,1)] | D:[]' }] },
            { line: 8, explain: 'dist starts with only the source \u2014 A costs 0. A missing key means "no path guessed yet".', scope: 'module', vars: [{ name: 'graph', value: 'A:[(B,2), (C,5)] | B:[(C,1), (D,4)] | C:[(D,1)] | D:[]' }, { name: 'dist', value: "{'A': 0}" }] },
            { line: 10, explain: 'done (line 9) is empty; the min-heap is seeded with (0, A) \u2014 (distance, node) tuples.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0}" }, { name: 'done', value: 'set()' }, { name: 'heap', value: "[(0, 'A')]" }] },
            { line: 13, explain: 'Pop (0, A) \u2014 the heap hands back the smallest distance first. d = 0, u = A.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0}" }, { name: 'done', value: 'set()' }, { name: 'heap', value: '[]' }, { name: 'd', value: '0' }, { name: 'u', value: "'A'" }] },
            { line: 16, explain: 'A is not stale \u2192 it settles: done = {A}. Its cost is now permanent.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0}" }, { name: 'done', value: "{'A'}" }, { name: 'heap', value: '[]' }, { name: 'd', value: '0' }, { name: 'u', value: "'A'" }] },
            { line: 20, explain: 'Edge A\u2192B: B has no dist yet \u2192 dist[B] = 0 + 2 = 2, and (2, B) joins the heap.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2}" }, { name: 'done', value: "{'A'}" }, { name: 'heap', value: "[(2, 'B')]" }, { name: 'd', value: '0' }, { name: 'u', value: "'A'" }] },
            { line: 20, explain: 'Edge A\u2192C: dist[C] = 5 \u2192 heap [(2, B), (5, C)]. A is fully relaxed.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 5}" }, { name: 'done', value: "{'A'}" }, { name: 'heap', value: "[(2, 'B'), (5, 'C')]" }, { name: 'd', value: '0' }, { name: 'u', value: "'A'" }] },
            { line: 13, explain: 'Pop (2, B) \u2014 cheapest unfinished node.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 5}" }, { name: 'done', value: "{'A'}" }, { name: 'heap', value: "[(5, 'C')]" }, { name: 'd', value: '2' }, { name: 'u', value: "'B'" }] },
            { line: 16, explain: 'B settles \u2192 done = {A, B}.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 5}" }, { name: 'done', value: "{'A', 'B'}" }, { name: 'heap', value: "[(5, 'C')]" }, { name: 'd', value: '2' }, { name: 'u', value: "'B'" }] },
            { line: 19, explain: 'Edge B\u2192C: 2 + 1 = 3 beats the old 5 \u2192 dist[C] drops to 3. That is relaxation in action.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 3}" }, { name: 'done', value: "{'A', 'B'}" }, { name: 'heap', value: "[(5, 'C')]" }, { name: 'd', value: '2' }, { name: 'u', value: "'B'" }] },
            { line: 20, explain: 'The improved (3, C) is pushed \u2014 the stale (5, C) stays in the heap for now.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 3}" }, { name: 'done', value: "{'A', 'B'}" }, { name: 'heap', value: "[(3, 'C'), (5, 'C')]" }, { name: 'd', value: '2' }, { name: 'u', value: "'B'" }] },
            { line: 19, explain: 'Edge B\u2192D: fresh \u2192 dist[D] = 2 + 4 = 6, pushed.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 3, 'D': 6}" }, { name: 'done', value: "{'A', 'B'}" }, { name: 'heap', value: "[(3, 'C'), (5, 'C'), (6, 'D')]" }, { name: 'd', value: '2' }, { name: 'u', value: "'B'" }] },
            { line: 13, explain: 'Pop (3, C) \u2014 the improved entry wins over the stale 5. C settles.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 3, 'D': 6}" }, { name: 'done', value: "{'A', 'B', 'C'}" }, { name: 'heap', value: "[(5, 'C'), (6, 'D')]" }, { name: 'd', value: '3' }, { name: 'u', value: "'C'" }] },
            { line: 19, explain: 'Edge C\u2192D: 3 + 1 = 4 < 6 \u2192 dist[D] = 4, pushed. The 6 becomes stale.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 3, 'D': 4}" }, { name: 'done', value: "{'A', 'B', 'C'}" }, { name: 'heap', value: "[(4, 'D'), (5, 'C'), (6, 'D')]" }, { name: 'd', value: '3' }, { name: 'u', value: "'C'" }] },
            { line: 13, explain: 'Pop (4, D): D settles with no out-edges. The stale (5, C) and (6, D) pop next and are skipped by the continue.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 3, 'D': 4}" }, { name: 'done', value: "{'A', 'B', 'C', 'D'}" }, { name: 'heap', value: "[(5, 'C'), (6, 'D')]" }, { name: 'd', value: '4' }, { name: 'u', value: "'D'" }] },
            { line: 22, explain: 'Heap drained \u2014 print the table: A 0, B 2, C 3, D 4.', scope: 'module', vars: [{ name: 'dist', value: "{'A': 0, 'B': 2, 'C': 3, 'D': 4}" }], out: "[('A', 0), ('B', 2), ('C', 3), ('D', 4)]" },
          ],
        },
        {
          file: 'prim_mst.py',
          code: `import heapq
graph = {
    'A': [('B', 4), ('C', 2)], 'B': [('A', 4), ('C', 3), ('D', 3)],
    'C': [('A', 2), ('B', 3), ('D', 1)], 'D': [('B', 3), ('C', 1)],
}
in_tree = {'A'}
heap = [(w, 'A', v) for v, w in graph['A']]
heapq.heapify(heap)
total = 0

while len(in_tree) < 4:
    w, u, v = heapq.heappop(heap)
    if v in in_tree:
        continue
    in_tree.add(v)
    total += w
    print(u, '-', v, 'w', w)
    for nxt, wt in graph[v]:
        if nxt not in in_tree:
            heapq.heappush(heap, (wt, v, nxt))

print('MST weight:', total)`,
          steps: [
            { line: 2, explain: 'A four-node weighted graph \u2014 every edge listed in both directions, so the dict is undirected.', scope: 'module', vars: [{ name: 'graph', value: 'A:[(B,4), (C,2)] | B:[(A,4), (C,3), (D,3)] | C:[(A,2), (B,3), (D,1)] | D:[(B,3), (C,1)]' }] },
            { line: 6, explain: 'in_tree starts with just A \u2014 the tree is one lonely node.', scope: 'module', vars: [{ name: 'graph', value: 'A:[(B,4), (C,2)] | B:[(A,4), (C,3), (D,3)] | C:[(A,2), (B,3), (D,1)] | D:[(B,3), (C,1)]' }, { name: 'in_tree', value: "{'A'}" }] },
            { line: 8, explain: 'A\u2019s edges are heapified: [(2, A, C), (4, A, B)] \u2014 (weight, from, to) tuples. total (line 9) is 0.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A'}" }, { name: 'heap', value: "[(2, 'A', 'C'), (4, 'A', 'B')]" }, { name: 'total', value: '0' }] },
            { line: 12, explain: 'Pop (2, A, C) \u2014 the cheapest edge anywhere in the frontier.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A'}" }, { name: 'heap', value: "[(4, 'A', 'B')]" }, { name: 'total', value: '0' }, { name: 'w', value: '2' }, { name: 'u', value: "'A'" }, { name: 'v', value: "'C'" }] },
            { line: 15, explain: 'C is not in the tree \u2192 it joins: in_tree = {A, C}, total = 2.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C'}" }, { name: 'heap', value: "[(4, 'A', 'B')]" }, { name: 'total', value: '2' }, { name: 'w', value: '2' }, { name: 'u', value: "'A'" }, { name: 'v', value: "'C'" }] },
            { line: 17, explain: 'Print the tree edge.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C'}" }, { name: 'heap', value: "[(4, 'A', 'B')]" }, { name: 'total', value: '2' }], out: 'A - C w 2' },
            { line: 20, explain: 'C\u2019s out-edges to non-tree nodes are pushed: (3, C, B) and (1, C, D).', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C'}" }, { name: 'heap', value: "[(1, 'C', 'D'), (4, 'A', 'B'), (3, 'C', 'B')]" }, { name: 'total', value: '2' }] },
            { line: 12, explain: 'Pop (1, C, D) \u2014 even cheaper than anything A offered.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C'}" }, { name: 'heap', value: "[(3, 'C', 'B'), (4, 'A', 'B')]" }, { name: 'total', value: '2' }, { name: 'w', value: '1' }, { name: 'u', value: "'C'" }, { name: 'v', value: "'D'" }] },
            { line: 15, explain: 'D joins: in_tree = {A, C, D}, total = 3.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C', 'D'}" }, { name: 'heap', value: "[(3, 'C', 'B'), (4, 'A', 'B')]" }, { name: 'total', value: '3' }] },
            { line: 17, explain: 'Print the second tree edge.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C', 'D'}" }, { name: 'heap', value: "[(3, 'C', 'B'), (4, 'A', 'B')]" }, { name: 'total', value: '3' }], out: 'C - D w 1' },
            { line: 20, explain: 'D\u2019s only non-tree neighbor is B \u2192 push (3, D, B).', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C', 'D'}" }, { name: 'heap', value: "[(3, 'C', 'B'), (4, 'A', 'B'), (3, 'D', 'B')]" }, { name: 'total', value: '3' }] },
            { line: 12, explain: 'Pop (3, C, B) \u2014 a tie at 3: C sorts before D, so C-B comes out first. B joins: in_tree holds all four nodes, total = 6.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C', 'D', 'B'}" }, { name: 'heap', value: "[(4, 'A', 'B'), (3, 'D', 'B')]" }, { name: 'total', value: '6' }] },
            { line: 17, explain: 'Print the third tree edge \u2014 the tree now spans everything.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C', 'D', 'B'}" }, { name: 'heap', value: "[(4, 'A', 'B'), (3, 'D', 'B')]" }, { name: 'total', value: '6' }], out: 'C - B w 3' },
            { line: 11, explain: 'len(in_tree) = 4 \u2192 the loop ends. B\u2019s edges push nothing (every neighbor is in the tree).', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C', 'D', 'B'}" }, { name: 'heap', value: "[(4, 'A', 'B'), (3, 'D', 'B')]" }, { name: 'total', value: '6' }] },
            { line: 22, explain: 'Print the total \u2014 2 + 1 + 3 = 6 links everything at minimum cost.', scope: 'module', vars: [{ name: 'in_tree', value: "{'A', 'C', 'D', 'B'}" }, { name: 'total', value: '6' }], out: 'MST weight: 6' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Prim grows the MST',
      caption: 'Same five routers, new mission: link them all with least total cable. Tree edges go green, redundant ones fade.',
      preset: 'graph',
      initial: {
        note: 'Same network as the Dijkstra run \u2014 new question: connect all five nodes with minimum total weight. Prim grows one tree from A; frontier edges are amber.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10 }, { id: 'B', label: 'B', x: 15, y: 40 },
          { id: 'C', label: 'C', x: 50, y: 45 }, { id: 'D', label: 'D', x: 22, y: 75 },
          { id: 'E', label: 'E', x: 80, y: 70 },
        ],
        edges: [
          { from: 'A', to: 'B', label: '4' }, { from: 'A', to: 'C', label: '2' }, { from: 'B', to: 'C', label: '3' },
          { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1' }, { from: 'C', to: 'E', label: '7' },
          { from: 'D', to: 'E', label: '5' },
        ],
      },
      steps: [
        {
          note: 'Start at A \u2014 its two edges hit the heap: A-B (4), A-C (2).',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40 },
            { id: 'C', label: 'C', x: 50, y: 45 }, { id: 'D', label: 'D', x: 22, y: 75 },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'active' }, { from: 'B', to: 'C', label: '3' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1' }, { from: 'C', to: 'E', label: '7' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'Cheapest: A-C (2) \u2192 C joins the tree.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40 },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'via A (2)', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75 },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1' }, { from: 'C', to: 'E', label: '7' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'C pushes its own edges: C-B (3), C-D (1), C-E (7) all join the frontier.',
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'active' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1', state: 'active' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'Cheapest frontier edge: C-D (1) \u2192 D joins the tree.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40 },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'via A (2)', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'via C (1)', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'active' },
            { from: 'B', to: 'D', label: '3' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5' },
          ],
        },
        {
          note: 'D pushes D-B (3) and D-E (5) \u2014 the frontier now reaches everywhere.',
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'active' },
            { from: 'B', to: 'D', label: '3', state: 'active' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5', state: 'active' },
          ],
        },
        {
          note: 'C-B (3) undercuts A-B (4) \u2192 B joins via C.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'via C (3)', state: 'done' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'via A (2)', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'via C (1)', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'done' },
            { from: 'B', to: 'D', label: '3', state: 'active' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5', state: 'active' },
          ],
        },
        {
          note: 'D-B (3) pops next \u2014 but both ends are already in the tree. Skip: it would close a cycle.',
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'done' },
            { from: 'B', to: 'D', label: '3', state: 'dim' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5', state: 'active' },
          ],
        },
        {
          note: 'A-B (4) is stale too \u2014 B is already linked through C.',
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'dim' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'done' },
            { from: 'B', to: 'D', label: '3', state: 'dim' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5', state: 'active' },
          ],
        },
        {
          note: 'Cheapest edge reaching the outside: D-E (5) \u2192 E joins. All five nodes are linked.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 15, y: 40, sub: 'via C (3)', state: 'done' },
            { id: 'C', label: 'C', x: 50, y: 45, sub: 'via A (2)', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 75, sub: 'via C (1)', state: 'done' },
            { id: 'E', label: 'E', x: 80, y: 70, sub: 'via D (5)', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'dim' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'done' },
            { from: 'B', to: 'D', label: '3', state: 'dim' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'active' },
            { from: 'D', to: 'E', label: '5', state: 'done' },
          ],
        },
        {
          note: 'C-E (7) never mattered \u2014 the tree was complete before it came up.',
          edges: [
            { from: 'A', to: 'B', label: '4', state: 'dim' }, { from: 'A', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'C', label: '3', state: 'done' },
            { from: 'B', to: 'D', label: '3', state: 'dim' }, { from: 'C', to: 'D', label: '1', state: 'done' }, { from: 'C', to: 'E', label: '7', state: 'dim' },
            { from: 'D', to: 'E', label: '5', state: 'done' },
          ],
        },
        {
          note: 'MST: A-C + C-D + C-B + D-E = 2 + 1 + 3 + 5 = 11 \u2014 four edges for five nodes, the cheapest possible web.',
          output: ['MST weight: 11', 'edges: A-C C-D C-B D-E'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Three heapq moves \u2014 tuples compare left to right.',
      file: 'predict.py',
      hint: 'heapify orders by the first tuple element; ties break on the second. Re-pushing a better distance leaves the old entry inside \u2014 the stale one Dijkstra must skip.',
      code: `import heapq

heap = [(2, 'B'), (1, 'A'), (3, 'C')]
heapq.heapify(heap)
d, node = heapq.heappop(heap)
heapq.heappush(heap, (0, node))
d2, node2 = heapq.heappop(heap)

print(node, d)
print(node2, d2)
print(heap[0])`,
      output: ['A 1', 'A 0', "(2, 'B')"],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'heapq', right: 'Python\u2019s min-heap: heappop() always returns the smallest tuple \u2014 Dijkstra\u2019s cheapest-first engine' },
        { left: '(dist, node)', right: 'Tuples compare left to right \u2014 a distance tie breaks by node name: (3, "C") < (3, "D")' },
        { left: 'relaxation', right: 'd + w < dist[v]? Overwrite dist[v] and push the better entry \u2014 3 + 1 = 4 beat the old 6' },
        { left: 'stale entry', right: 'A beaten distance still in the heap \u2014 popped later and skipped by the done check' },
        { left: 'settled', right: 'Once a node lands in done, its cost is final \u2014 Dijkstra never revisits it' },
        { left: 'MST', right: 'V \u2212 1 edges spanning every node at minimum total weight \u2014 4 edges for 5 nodes' },
        { left: 'negative weight', right: 'Breaks the settlement guarantee \u2014 switch to Bellman-Ford when edges can go negative' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Dijkstra = settle the cheapest unfinished node, relax its edges, repeat \u2014 heapq pops in O(log V).',
        'dist[v] = min(dist[v], dist[u] + w): the one line that lets better paths overwrite worse guesses.',
        'Stale heap entries are normal \u2014 the done check skips them; never settle a node twice.',
        'BFS counts hops, Dijkstra counts cost \u2014 on an unweighted graph the two agree exactly.',
        'MST = V \u2212 1 edges at minimum total weight: Prim grows a tree, Kruskal sorts all edges.',
        'Negative weights void Dijkstra\u2019s guarantee \u2014 reach for Bellman-Ford instead.',
      ],
    },
  ],
};
