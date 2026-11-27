import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'graph-algorithms',
  title: 'Graph Algorithms',
  description:
    'Poll the cheapest offer, relax, repeat: Dijkstra locks exact prices from A — then Prim rewires the very same map for a total of 18.',
  sections: [
    {
      kind: 'intro',
      title: 'Priced graph toolkit',
      lead: 'Give every edge a price and graphs start bargain-hunting: Dijkstra settles the exact cheapest route to every hub, while Prim and Kruskal wire the whole map for the least total spend.',
      points: [
        {
          heading: 'Weights change the question',
          text: 'A weight is a price: kilometres, milliseconds, dollars. “Can we reach F?” becomes “what does F cost?” — and here a 15 express cable loses to two cheap hops totalling 14.',
        },
        {
          heading: 'Dijkstra\u2019s greedy bet',
          text: 'Settle the cheapest unsettled hub every round — its price can never improve again. Non-negative weights are what make the bet safe.',
        },
        {
          heading: 'Relaxation',
          text: 'One comparison drives it all: dist[u] + w < dist[v] means the route through u is cheaper — B fell 7 → 6 through C\u2019s 2-cable, F fell 19 → 14 through E\u2019s 4-cable.',
        },
        {
          heading: 'PriorityQueue picks',
          text: 'Java\u2019s min-heap polls the cheapest offer in O(log V). Improvements just push a second offer; stale ones are skipped at poll time. Total: O((V + E) log V).',
        },
        {
          heading: 'MST: cheapest wiring',
          text: 'n − 1 edges connecting every hub at least total weight. Prim grows from a seed, Kruskal sorts edges and unions components. Wiring-cheap ≠ travel-cheap: the MST routes A→E in 14, not 10.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Dijkstra settles prices',
      caption: 'Green = settled at a final price, amber = frontier offer. Watch two prices improve and two stale offers get skipped.',
      preset: 'graph',
      initial: {
        note: 'A priced network — each number is a cable cost. Dijkstra starts at A: dist 0; every other hub sits at ∞.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '∞' },
          { id: 'C', label: 'C', x: 86, y: 34, sub: '∞' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '∞' },
          { id: 'E', label: 'E', x: 86, y: 74, sub: '∞' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '∞' },
        ],
        edges: [
          { from: 'A', to: 'B', label: '7' }, { from: 'A', to: 'C', label: '4' },
          { from: 'B', to: 'C', label: '2' }, { from: 'B', to: 'D', label: '5' },
          { from: 'C', to: 'E', label: '6' }, { from: 'C', to: 'F', label: '15' },
          { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' },
        ],
      },
      steps: [
        { note: 'Round 1: A at 0 is the cheapest unsettled hub — poll it and settle. Its price is locked forever.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '∞' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '∞' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '∞' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '∞' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '∞' }] },
        { note: 'Relax A\u2019s cables: C = 0+4 = 4, B = 0+7 = 7 — two offers land in the priority queue.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '7', state: 'active' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'active' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '∞' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '∞' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '∞' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'active' }, { from: 'A', to: 'C', label: '4', state: 'active' }, { from: 'B', to: 'C', label: '2' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6' }, { from: 'C', to: 'F', label: '15' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Round 2: poll {C,4} — the cheapest offer wins. Settle C at 4; no later detour can beat a direct 4.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '7', state: 'active' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '∞' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '∞' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '∞' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'active' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6' }, { from: 'C', to: 'F', label: '15' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Relax C: B drops 7 → 6 (4+2 beats the direct cable), E = 4+6 = 10, F = 4+15 = 19. The A–B cable is now dead for prices.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '6', state: 'active' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '∞' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '10', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '19', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'active' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6', state: 'active' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Round 3: poll {B,6} — the improved offer outranks the leftover {B,7}. Settle B at 6.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: 'd=6', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '∞' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '10', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '19', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6', state: 'active' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Relax B: D = 6+5 = 11 is new. A via B = 13 and C via B = 8 lose to 0 and 4 — settled hubs never improve.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: 'd=6', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '11', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '10', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '19', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'active' }, { from: 'C', to: 'E', label: '6', state: 'active' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Round 4: poll {E,10} — it beats D\u2019s 11. Settle E at 10.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: 'd=6', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '11', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 74, sub: 'd=10', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '19', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'active' }, { from: 'C', to: 'E', label: '6', state: 'done' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Relax E: F drops 19 → 14 (10+4). D via E = 13 is worse than 11, so the 3-cable fails for prices — and C\u2019s 19-offer dies too.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: 'd=6', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '11', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 74, sub: 'd=10', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '14', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'active' }, { from: 'C', to: 'E', label: '6', state: 'done' }, { from: 'C', to: 'F', label: '15', state: 'dim' }, { from: 'D', to: 'E', label: '3', state: 'dim' }, { from: 'E', to: 'F', label: '4', state: 'active' }] },
        { note: 'Round 5: poll {D,11} — settle D at 11. Every hub on the left side is now locked.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: 'd=6', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: 'd=11', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: 'd=10', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '14', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'done' }, { from: 'C', to: 'F', label: '15', state: 'dim' }, { from: 'D', to: 'E', label: '3', state: 'dim' }, { from: 'E', to: 'F', label: '4', state: 'active' }] },
        { note: 'Relax D: B via D = 16 is worse than 6, E via D = 14 is worse than 10 — nothing improves. Settled hubs and worse costs change nothing.' },
        { note: 'Round 6: poll {F,14} — settle F. The direct 15-cable from C lost to two cheap hops through E.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: 'd=6', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: 'd=11', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: 'd=10', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: 'd=14', state: 'done' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'done' }, { from: 'C', to: 'F', label: '15', state: 'dim' }, { from: 'D', to: 'E', label: '3', state: 'dim' }, { from: 'E', to: 'F', label: '4', state: 'done' }] },
        { note: 'Relax F: 14+15 = 29 and 14+4 = 18 improve nothing. The stale offer {F,19} polls out and is skipped — the queue is empty and the loop ends.' },
        { note: 'Final prices from A: C=4, B=6, E=10, D=11, F=14 — six settles, two improvements (7→6 and 19→14), two stale skips.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: 'd=6', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: 'd=4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: 'd=11', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: 'd=10', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: 'd=14', state: 'done' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'done' }, { from: 'C', to: 'F', label: '15', state: 'dim' }, { from: 'D', to: 'E', label: '3', state: 'dim' }, { from: 'E', to: 'F', label: '4', state: 'done' }], output: ['A→C = 4', 'A→B = 6', 'A→E = 10', 'A→D = 11', 'A→F = 14'] },
      ],
    },
    {
      kind: 'flow',
      title: 'The poll–relax loop',
      caption: 'One lap of the while loop — poll, settle, stale-check, relax — until the heap drains.',
      nodes: [
        { id: 'seed', label: 'Seed dist[A] = 0', sub: 'every other hub = ∞', x: 430, y: 42, shape: 'rect' },
        { id: 'check', label: 'Priority queue empty?', x: 430, y: 150, shape: 'diamond' },
        { id: 'finish', label: 'All distances final', sub: 'exact cheapest prices', x: 780, y: 150, shape: 'round' },
        { id: 'poll', label: 'Poll cheapest offer {v, d}', sub: 'settle v — done[v] = true', x: 430, y: 268, shape: 'rect' },
        { id: 'stale', label: 'v already settled?', x: 430, y: 385, shape: 'diamond' },
        { id: 'toss', label: 'Stale — discard it', sub: 'continue', x: 140, y: 385, shape: 'rect' },
        { id: 'relax', label: 'Relax v\u2019s edges', sub: 'push improved offers', x: 430, y: 478, shape: 'rect' },
      ],
      edges: [
        { from: 'seed', to: 'check' },
        { from: 'check', to: 'finish', label: 'yes' },
        { from: 'check', to: 'poll', label: 'no' },
        { from: 'poll', to: 'stale' },
        { from: 'stale', to: 'toss', label: 'yes' },
        { from: 'toss', to: 'check', label: 'retry' },
        { from: 'stale', to: 'relax', label: 'no' },
        { from: 'relax', to: 'check', label: 'next poll' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Dijkstra with a PriorityQueue over the priced map — then lazy Prim costing the MST on the very same graph.',
      programs: [
        {
          file: 'Dijkstra.java',
          code: `import java.util.*;

public class Dijkstra {
    public static void main(String[] args) {
        int[][][] adj = { {{1,7},{2,4}}, {{0,7},{2,2},{3,5}}, {{0,4},{1,2},{4,6},{5,15}},
            {{1,5},{4,3}}, {{2,6},{3,3},{5,4}}, {{2,15},{4,4}} };
        int n = 6, src = 0, INF = 1000000;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        boolean[] done = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
        pq.add(new int[]{src, 0});
        while (!pq.isEmpty()) {
            int u = pq.poll()[0];
            if (done[u]) continue;
            done[u] = true;
            for (int[] e : adj[u])
                if (dist[u] + e[1] < dist[e[0]]) {
                    dist[e[0]] = dist[u] + e[1];
                    pq.add(new int[]{e[0], dist[e[0]]});
                }
        }
        for (int i = 0; i < n; i++)
            System.out.print((char) ('A' + i) + "=" + dist[i] + " ");
    }
}`,
          steps: [
            { line: 7, explain: 'Six hubs, source A (index 0), INF = 1000000 playing ∞. Above sits the weighted adjacency list — every entry is {neighbor, cost}.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'n', value: '6' }, { name: 'src', value: '0' }, { name: 'INF', value: '1000000' }] },
            { line: 10, explain: 'Lines 8–9 filled dist with INF everywhere; the source now sits at 0.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'n', value: '6' }, { name: 'src', value: '0' }, { name: 'INF', value: '1000000' }, { name: 'dist', value: '[0, INF, INF, INF, INF, INF]' }] },
            { line: 13, explain: 'done[] tracks settled hubs; the heap orders offers {hub, cost} cheapest-first — seed it with {A, 0}.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, INF, INF, INF, INF, INF]' }, { name: 'done', value: '[F, F, F, F, F, F]' }, { name: 'pq', value: '[{0, 0}]' }] },
            { line: 17, explain: 'Poll {A,0} → u = 0; done[0] is false, so no skip — settle A: its 0 is final.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, INF, INF, INF, INF, INF]' }, { name: 'done', value: '[T, F, F, F, F, F]' }, { name: 'u', value: '0 (A)' }, { name: 'pq', value: '[]' }] },
            { line: 20, explain: 'Relax A\u2019s cables: dist[1] = 0+7 = 7 → offer {1,7}; dist[2] = 0+4 = 4 → offer {2,4}.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 7, 4, INF, INF, INF]' }, { name: 'done', value: '[T, F, F, F, F, F]' }, { name: 'u', value: '0 (A)' }, { name: 'pq', value: '[{2, 4}, {1, 7}]' }] },
            { line: 17, explain: 'Poll {2,4} → u = 2, the cheapest offer. Settle C at 4.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 7, 4, INF, INF, INF]' }, { name: 'done', value: '[T, F, T, F, F, F]' }, { name: 'u', value: '2 (C)' }, { name: 'pq', value: '[{1, 7}]' }] },
            { line: 20, explain: 'Relax C: A fails (4+4 = 8 vs 0). B improves: 4+2 = 6 < 7 → dist[1] = 6, offer {1,6}. E = 10 → {4,10}; F = 19 → {5,15}.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, INF, 10, 19]' }, { name: 'done', value: '[T, F, T, F, F, F]' }, { name: 'u', value: '2 (C)' }, { name: 'pq', value: '[{1, 6}, {1, 7}, {4, 10}, {5, 15}]' }] },
            { line: 17, explain: 'Poll {1,6} → u = 1 — the improved offer outranks the old {1,7}. Settle B at 6.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, INF, 10, 19]' }, { name: 'done', value: '[T, T, T, F, F, F]' }, { name: 'u', value: '1 (B)' }, { name: 'pq', value: '[{1, 7}, {4, 10}, {5, 15}]' }] },
            { line: 20, explain: 'Relax B: D = 6+5 = 11 → offer {3,11}. A (13 vs 0) and C (8 vs 4) fail.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, 11, 10, 19]' }, { name: 'done', value: '[T, T, T, F, F, F]' }, { name: 'u', value: '1 (B)' }, { name: 'pq', value: '[{1, 7}, {3, 11}, {4, 10}, {5, 15}]' }] },
            { line: 16, explain: 'Poll {1,7} → u = 1, but done[1] is true — a STALE offer: continue discards it. This skip is what keeps lazy Dijkstra honest.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, 11, 10, 19]' }, { name: 'done', value: '[T, T, T, F, F, F]' }, { name: 'u', value: '1 (B) — stale' }, { name: 'pq', value: '[{3, 11}, {4, 10}, {5, 15}]' }] },
            { line: 17, explain: 'Poll {4,10} → u = 4. Settle E at 10.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, 11, 10, 19]' }, { name: 'done', value: '[T, T, T, F, T, F]' }, { name: 'u', value: '4 (E)' }, { name: 'pq', value: '[{3, 11}, {5, 15}]' }] },
            { line: 20, explain: 'Relax E: F improves 19 → 14 (10+4) → offer {5,14}. D via E = 13 is worse than 11; C = 16 is worse than 4.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, 11, 10, 14]' }, { name: 'done', value: '[T, T, T, F, T, F]' }, { name: 'u', value: '4 (E)' }, { name: 'pq', value: '[{3, 11}, {5, 14}, {5, 15}]' }] },
            { line: 17, explain: 'Poll {3,11} → u = 3. Settle D at 11; its relaxes fail (16 vs 6, 14 vs 10).', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, 11, 10, 14]' }, { name: 'done', value: '[T, T, T, T, T, F]' }, { name: 'u', value: '3 (D)' }, { name: 'pq', value: '[{5, 14}, {5, 15}]' }] },
            { line: 17, explain: 'Poll {5,14} → u = 5. Settle F at 14 — the detour beat the 15-cable; its relaxes fail too (29 and 18).', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, 11, 10, 14]' }, { name: 'done', value: '[T, T, T, T, T, T]' }, { name: 'u', value: '5 (F)' }, { name: 'pq', value: '[{5, 15}]' }] },
            { line: 16, explain: 'Poll {5,15} — stale again, skipped. The heap is now empty, so the while loop exits.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'dist', value: '[0, 6, 4, 11, 10, 14]' }, { name: 'done', value: '[T, T, T, T, T, T]' }, { name: 'pq', value: '[]' }] },
            { line: 25, explain: 'Print every hub\u2019s final price — six settles, two improvements, two stale skips.', scope: 'main', vars: [{ name: 'dist', value: '[0, 6, 4, 11, 10, 14]' }, { name: 'done', value: '[T, T, T, T, T, T]' }], out: 'A=0 B=6 C=4 D=11 E=10 F=14 ' },
          ],
        },
        {
          file: 'Prim.java',
          code: `import java.util.*;

public class Prim {
    public static void main(String[] args) {
        int[][][] adj = { {{1,7},{2,4}}, {{0,7},{2,2},{3,5}}, {{0,4},{1,2},{4,6},{5,15}},
            {{1,5},{4,3}}, {{2,6},{3,3},{5,4}}, {{2,15},{4,4}} };
        boolean[] inTree = new boolean[6];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
        pq.add(new int[]{0, 0});
        int total = 0, picked = 0;
        while (picked < 6) {
            int[] top = pq.poll();
            if (inTree[top[0]]) continue;
            inTree[top[0]] = true;
            total += top[1];
            picked++;
            for (int[] e : adj[top[0]])
                if (!inTree[e[0]]) pq.add(new int[]{e[0], e[1]});
        }
        System.out.println("MST cost " + total);
    }
}`,
          steps: [
            { line: 5, explain: 'The same six-hub map — but Prim\u2019s mission differs: pick cables so every hub connects for the least TOTAL cost.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }] },
            { line: 9, explain: 'The heap holds offers {hub, price}. A gets a free seed offer {0,0} so it joins first at cost 0.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'inTree', value: '[F, F, F, F, F, F]' }, { name: 'pq', value: '[{0, 0}]' }] },
            { line: 15, explain: 'Poll {0,0} → A joins for free. total = 0, picked = 1; its cables offer B for 7 and C for 4.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'top', value: '{0, 0}' }, { name: 'inTree', value: '[T, F, F, F, F, F]' }, { name: 'total', value: '0' }, { name: 'picked', value: '1' }, { name: 'pq', value: '[{2, 4}, {1, 7}]' }] },
            { line: 15, explain: 'Poll {2,4} → C joins through the 4-cable. total = 4; C re-offers B for 2, E for 6, F for 15.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'top', value: '{2, 4}' }, { name: 'inTree', value: '[T, F, T, F, F, F]' }, { name: 'total', value: '4' }, { name: 'picked', value: '2' }, { name: 'pq', value: '[{1, 2}, {1, 7}, {4, 6}, {5, 15}]' }] },
            { line: 15, explain: 'Poll {1,2} → B joins via the 2-cable. total = 6; B\u2019s one fresh cable offers D for 5.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'top', value: '{1, 2}' }, { name: 'inTree', value: '[T, T, T, F, F, F]' }, { name: 'total', value: '6' }, { name: 'picked', value: '3' }, { name: 'pq', value: '[{3, 5}, {1, 7}, {4, 6}, {5, 15}]' }] },
            { line: 15, explain: 'Poll {3,5} → D joins. total = 11; D offers E for 3 — an instant bargain.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'top', value: '{3, 5}' }, { name: 'inTree', value: '[T, T, T, T, F, F]' }, { name: 'total', value: '11' }, { name: 'picked', value: '4' }, { name: 'pq', value: '[{4, 3}, {1, 7}, {4, 6}, {5, 15}]' }] },
            { line: 15, explain: 'Poll {4,3} → E joins via the 3-cable. total = 14; E offers F for 4 — C\u2019s 15-offer is doomed.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'top', value: '{4, 3}' }, { name: 'inTree', value: '[T, T, T, T, T, F]' }, { name: 'total', value: '14' }, { name: 'picked', value: '5' }, { name: 'pq', value: '[{5, 4}, {1, 7}, {2, 6}, {4, 6}, {5, 15}]' }] },
            { line: 15, explain: 'Poll {5,4} → F joins via the 4-cable. total = 18, picked = 6 — every hub is wired; the stale offers never even get polled.', scope: 'main', vars: [{ name: 'adj', value: '0:{1:7, 2:4} 1:{0:7, 2:2, 3:5} 2:{0:4, 1:2, 4:6, 5:15} 3:{1:5, 4:3} 4:{2:6, 3:3, 5:4} 5:{2:15, 4:4}' }, { name: 'top', value: '{5, 4}' }, { name: 'inTree', value: '[T, T, T, T, T, T]' }, { name: 'total', value: '18' }, { name: 'picked', value: '6' }, { name: 'pq', value: '[{4, 4}, {1, 7}, {2, 6}, {4, 6}, {5, 15}, {2, 15}]' }] },
            { line: 20, explain: 'Print the bill — five cables at 4+2+5+3+4.', scope: 'main', vars: [{ name: 'total', value: '18' }, { name: 'picked', value: '6' }, { name: 'inTree', value: '[T, T, T, T, T, T]' }], out: 'MST cost 18' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Prim wires the MST',
      caption: 'One tree, five cables, total 18 — the cheapest way to link every hub on the map.',
      preset: 'graph',
      initial: {
        note: 'Same priced map, new mission: link all six hubs for the least TOTAL cable. Prim grows one tree from A.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10 }, { id: 'B', label: 'B', x: 14, y: 34 },
          { id: 'C', label: 'C', x: 86, y: 34 }, { id: 'D', label: 'D', x: 14, y: 74 },
          { id: 'E', label: 'E', x: 86, y: 74 }, { id: 'F', label: 'F', x: 50, y: 55 },
        ],
        edges: [
          { from: 'A', to: 'B', label: '7' }, { from: 'A', to: 'C', label: '4' },
          { from: 'B', to: 'C', label: '2' }, { from: 'B', to: 'D', label: '5' },
          { from: 'C', to: 'E', label: '6' }, { from: 'C', to: 'F', label: '15' },
          { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' },
        ],
      },
      steps: [
        { note: 'A joins the tree for free (the {A,0} seed). Its cables make the first offers: C for 4, B for 7.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '7', state: 'active' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'active' }, { id: 'D', label: 'D', x: 14, y: 74 }, { id: 'E', label: 'E', x: 86, y: 74 }, { id: 'F', label: 'F', x: 50, y: 55 }], edges: [{ from: 'A', to: 'B', label: '7', state: 'active' }, { from: 'A', to: 'C', label: '4', state: 'active' }, { from: 'B', to: 'C', label: '2' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6' }, { from: 'C', to: 'F', label: '15' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Cheapest crossing cable: A–C at 4 — it joins. Running total: 4.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '7', state: 'active' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74 }, { id: 'E', label: 'E', x: 86, y: 74 }, { id: 'F', label: 'F', x: 50, y: 55 }], edges: [{ from: 'A', to: 'B', label: '7', state: 'active' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6' }, { from: 'C', to: 'F', label: '15' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'C re-offers through the tree: B drops 7 → 2, E for 6, F for 15. The direct A–B cable fades.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'active' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74 }, { id: 'E', label: 'E', x: 86, y: 74, sub: '6', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '15', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'active' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6', state: 'active' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Cheapest offer: B at 2 — cable C–B joins. Running total: 6.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74 }, { id: 'E', label: 'E', x: 86, y: 74, sub: '6', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '15', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5' }, { from: 'C', to: 'E', label: '6', state: 'active' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'B\u2019s one fresh cable: D for 5. Frontier prices: D 5, E 6, F 15.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '5', state: 'active' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '6', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '15', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'active' }, { from: 'C', to: 'E', label: '6', state: 'active' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Cheapest offer: D at 5 — cable B–D joins. Running total: 11.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '5', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '6', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '15', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'active' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'D re-offers E at 3 — cheaper than C\u2019s 6, so the C–E cable fades too.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '5', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '3', state: 'active' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '15', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'dim' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3', state: 'active' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'Cheapest offer: E at 3 — cable D–E joins. Running total: 14.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '5', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '3', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '15', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'dim' }, { from: 'C', to: 'F', label: '15', state: 'active' }, { from: 'D', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'F', label: '4' }] },
        { note: 'E re-offers F at 4 — the 15-cable from C never stood a chance.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '5', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '3', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '4', state: 'active' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'dim' }, { from: 'C', to: 'F', label: '15', state: 'dim' }, { from: 'D', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'F', label: '4', state: 'active' }] },
        { note: 'Last offer: F at 4 — cable E–F joins. Running total: 18. All six hubs are wired with five cables.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '5', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '3', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '4', state: 'done' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'dim' }, { from: 'C', to: 'F', label: '15', state: 'dim' }, { from: 'D', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'F', label: '4', state: 'done' }] },
        { note: 'Five cables, total 4+2+5+3+4 = 18. But this is NOT the shortest-path tree: A→E over the MST costs 14, not 10. Wiring-cheap ≠ travel-cheap.', nodes: [{ id: 'A', label: 'A', x: 50, y: 10, state: 'done' }, { id: 'B', label: 'B', x: 14, y: 34, sub: '2', state: 'done' }, { id: 'C', label: 'C', x: 86, y: 34, sub: '4', state: 'done' }, { id: 'D', label: 'D', x: 14, y: 74, sub: '5', state: 'done' }, { id: 'E', label: 'E', x: 86, y: 74, sub: '3', state: 'done' }, { id: 'F', label: 'F', x: 50, y: 55, sub: '4', state: 'done' }], edges: [{ from: 'A', to: 'B', label: '7', state: 'dim' }, { from: 'A', to: 'C', label: '4', state: 'done' }, { from: 'B', to: 'C', label: '2', state: 'done' }, { from: 'B', to: 'D', label: '5', state: 'done' }, { from: 'C', to: 'E', label: '6', state: 'dim' }, { from: 'C', to: 'F', label: '15', state: 'dim' }, { from: 'D', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'F', label: '4', state: 'done' }], output: ['A–C 4', 'C–B 2', 'B–D 5', 'D–E 3', 'E–F 4', 'MST total = 18'] },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A compact four-hub Dijkstra — no settled set, just improve-or-skip. What prints?',
      file: 'Predict.java',
      hint: 'C polls at 3 before B\u2019s 10-offer can win: 3+2 = 5 beats 10 into B, then 5+4 = 9 beats 12 into D. The 10-cable into B never improves anything.',
      code: `import java.util.*;

public class Predict {
    public static void main(String[] args) {
        int[][][] adj = { {{1,10},{2,3}}, {{3,4}}, {{1,2},{3,9}}, {} };
        int[] dist = {0, 1000000, 1000000, 1000000};
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
        pq.add(new int[]{0, 0});
        while (!pq.isEmpty()) {
            int u = pq.poll()[0];
            for (int[] e : adj[u])
                if (dist[u] + e[1] < dist[e[0]]) {
                    dist[e[0]] = dist[u] + e[1]; pq.add(new int[]{e[0], dist[e[0]]});
                }
        }
        System.out.println("B=" + dist[1] + " C=" + dist[2] + " D=" + dist[3]);
    }
}`,
      output: ['B=5 C=3 D=9'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'relaxation', right: 'The one test that runs everything: dist[u] + w < dist[v] → improve — 4+2 = 6 beats B\u2019s 7' },
        { left: 'settled', right: 'Polled at its final price — done[u] = true, never improved again' },
        { left: 'stale offer', right: 'A heap entry for an already-settled hub — skipped by the done check, never deleted' },
        { left: 'PriorityQueue', right: 'Java\u2019s min-heap: (a, b) -> a[1] - b[1] polls the cheapest offer in O(log V)' },
        { left: 'O((V + E) log V)', right: 'Heap-Dijkstra\u2019s total cost — each edge pushes at most one improved offer' },
        { left: 'MST', right: 'n − 1 edges joining all hubs at least total weight — 4+2+5+3+4 = 18 here' },
        { left: 'Prim', right: 'Grow one tree from a seed — always add the cheapest cable crossing the cut' },
        { left: 'Kruskal', right: 'Sort every edge, take it unless both ends already share a component' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Dijkstra = greedy pick + relaxation: settle the cheapest unsettled hub, then try to improve its neighbors.',
        'dist[u] + w < dist[v] is the whole algorithm — 4+2 = 6 beating 7 is relaxation in action.',
        'Non-negative weights are mandatory: one negative edge can retroactively break a settled distance.',
        'The PriorityQueue hands you the cheapest offer in O(log V); stale entries are skipped at poll time, not deleted.',
        'Prim grows the cheapest crossing cable each round (total 18 here); Kruskal sorts all edges and unions components.',
        'MST ≠ shortest-path tree: the MST drops C–E (6) for D–E (3), so A→E over the tree costs 14, not 10.',
      ],
    },
  ],
};
