import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'graph-algorithms',
  title: 'Graph Algorithms',
  description:
    'Follow Dijkstra settle the cheapest routes on a priced map — then watch Prim wire the same map for less.',
  sections: [
    {
      kind: 'intro',
      title: 'Weighted world',
      lead: 'Put a number on every edge and the questions change: not "can we get there" but "how cheaply". Dijkstra, MST and topo sort answer them.',
      points: [
        {
          heading: 'Weights change it all',
          text: 'A weight is a price or a distance. The cheapest route to D can skip the direct cable and detour through two cheap ones.',
        },
        {
          heading: 'Dijkstra\u2019s greedy bet',
          text: 'Settle the cheapest unsettled node each round — its distance is final. Non-negative weights make the bet safe.',
        },
        {
          heading: 'Relaxation',
          text: 'If dist[u] + w < dist[v], the route through u is cheaper — lower dist[v]. One comparison drives the whole algorithm.',
        },
        {
          heading: 'Minimum spanning tree',
          text: 'n − 1 edges that connect every node for the least total weight. Prim grows it from a seed; Kruskal sorts edges and unions.',
        },
        {
          heading: 'Order from dependencies',
          text: 'Directed acyclic graphs give build orders: Kahn\u2019s algorithm keeps outputting tasks with in-degree 0. Leftovers = cycle.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Dijkstra settles',
      caption: 'Green = settled, distance locked. Amber = frontier with a tentative price. Watch 12 beat 14.',
      preset: 'graph',
      initial: {
        note: 'A priced map — the number on each cable is its cost. Dijkstra starts at A: dist 0; everyone else sits at ∞.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '∞' },
          { id: 'C', label: 'C', x: 82, y: 40, sub: '∞' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '∞' },
          { id: 'E', label: 'E', x: 66, y: 80, sub: '∞' },
        ],
        edges: [
          { from: 'A', to: 'B', label: '8' }, { from: 'A', to: 'C', label: '2' },
          { from: 'B', to: 'C', label: '9' }, { from: 'B', to: 'D', label: '6' },
          { from: 'C', to: 'E', label: '3' }, { from: 'E', to: 'D', label: '7' },
        ],
      },
      steps: [
        {
          note: 'Round 1 pick: A at 0 is the cheapest unsettled node — settle it. Its distance is locked forever.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '∞' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '∞' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '∞' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '∞' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8' }, { from: 'A', to: 'C', label: '2' },
            { from: 'B', to: 'C', label: '9' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'Relax A\u2019s cables: C = 0+2 = 2, B = 0+8 = 8. Frontier: C at 2, B at 8.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8', state: 'active' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'active' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '∞' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '∞' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'active' },
            { from: 'B', to: 'C', label: '9' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'Round 2 pick: C at 2 — settle it. No detour can beat a 2-cost direct hop.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8', state: 'active' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '∞' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '∞' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'Relax C: E = 2+3 = 5 is new. B via C = 2+9 = 11 — worse than its 8, so the 9-cable fades away.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8', state: 'active' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '∞' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '5', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'active' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'Round 3 pick: E at 5 beats B at 8 — settle E.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8', state: 'active' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '∞' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: 'd=5', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'Relax E: D gets its first finite price — 5+7 = 12.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8', state: 'active' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '12', state: 'active' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: 'd=5', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'active' },
          ],
        },
        {
          note: 'Round 4 pick: B at 8 beats D at 12 — settle B. Its route is the direct A–B cable.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: 'd=8', state: 'done' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '12', state: 'active' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: 'd=5', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'done' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'active' },
          ],
        },
        {
          note: 'Relax B: D via B = 8+6 = 14 — still worse than 12. Even the cheap 6-cable cannot help from here.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: 'd=8', state: 'done' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '12', state: 'active' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: 'd=5', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'done' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6', state: 'dim' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'active' },
          ],
        },
        {
          note: 'Round 5 pick: D at 12 — settle it. All five nodes are locked.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: 'd=8', state: 'done' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: 'd=12', state: 'done' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: 'd=5', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'done' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6', state: 'dim' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'done' },
          ],
        },
        {
          note: 'Cheapest costs from A: C=2, E=5, B=8, D=12. The bargain 6-cable B–D was worthless for shortest routes — remember it for Prim.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: 'd=8', state: 'done' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: 'd=2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: 'd=12', state: 'done' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: 'd=5', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'done' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6', state: 'dim' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'done' },
          ],
          output: ['A→C = 2', 'A→E = 5', 'A→B = 8', 'A→D = 12'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The Dijkstra loop',
      caption: 'Five stages, V rounds — the whole algorithm in five boxes.',
      stages: [
        {
          id: 'seed',
          label: 'Seed the distances',
          sub: 'dist[src] = 0, rest ∞',
          detail: 'Every node starts at infinity except the source. INF = 1000000 plays ∞ so the integer math stays simple.',
        },
        {
          id: 'pick',
          label: 'Pick cheapest unsettled',
          sub: 'the greedy heart',
          detail: 'Scan every not-yet-settled node and take the smallest tentative distance. With non-negative weights that distance cannot be improved later — the pick is final.',
        },
        {
          id: 'settle',
          label: 'Settle it',
          sub: 'done[u] = true',
          detail: 'The winner turns green: its distance is locked forever. One node settles per round — five nodes means five rounds.',
        },
        {
          id: 'relax',
          label: 'Relax its edges',
          sub: 'dist[u] + w < dist[v]?',
          detail: 'If the route through u is cheaper than v\u2019s current estimate, lower dist[v]. 5+7 = 12 beating 14 is exactly this test.',
        },
        {
          id: 'loop',
          label: 'Repeat V rounds',
          sub: 'or use a priority queue',
          detail: 'The array scan makes Dijkstra O(V²); swapping the pick for a min-heap gives O((V + E) log V).',
        },
      ],
      finalLabel: 'exact shortest routes',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Array-scan Dijkstra over the priced map — then Kahn\u2019s build-order sort.',
      programs: [
        {
          file: 'dijkstra.cpp',
          code: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    vector<vector<pair<int,int>>> adj = {
        {{2,2},{1,8}}, {{0,8},{2,9},{3,6}}, {{0,2},{4,3},{1,9}}, {{4,7},{1,6}}, {{2,3},{3,7}}
    };
    int n = 5, src = 0, INF = 1000000;
    vector<int> dist(n, INF);
    vector<bool> done(n, false);
    dist[src] = 0;
    for (int r = 0; r < n; r++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (u == -1 || dist[i] < dist[u])) u = i;
        done[u] = true;
        for (auto [v, w] : adj[u])
            if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
    for (int i = 0; i < n; i++) cout << i << "=" << dist[i] << " ";
    return 0;
}`,
          steps: [
            { line: 5, explain: 'A weighted adjacency list — every entry is {neighbor, weight}. Node 0 reaches 2 for price 2 and 1 for price 8.', scope: 'main', vars: [{ name: 'adj', value: '0:{(2,2),(1,8)} 1:{(0,8),(2,9),(3,6)} 2:{(0,2),(4,3),(1,9)} 3:{(4,7),(1,6)} 4:{(2,3),(3,7)}' }] },
            { line: 8, explain: 'n = 5 nodes, src = 0, and INF = 1000000 plays the role of ∞.', scope: 'main', vars: [{ name: 'adj', value: '0:{(2,2),(1,8)} 1:{(0,8),(2,9),(3,6)} 2:{(0,2),(4,3),(1,9)} 3:{(4,7),(1,6)} 4:{(2,3),(3,7)}' }, { name: 'n', value: '5' }, { name: 'src', value: '0' }, { name: 'INF', value: '1000000' }] },
            { line: 9, explain: 'dist starts at INF everywhere — nothing is reachable yet.', scope: 'main', vars: [{ name: 'adj', value: '0:{(2,2),(1,8)} 1:{(0,8),(2,9),(3,6)} 2:{(0,2),(4,3),(1,9)} 3:{(4,7),(1,6)} 4:{(2,3),(3,7)}' }, { name: 'n', value: '5' }, { name: 'INF', value: '1000000' }, { name: 'dist', value: '[INF, INF, INF, INF, INF]' }] },
            { line: 10, explain: 'done tracks the settled set — nobody is locked in yet.', scope: 'main', vars: [{ name: 'n', value: '5' }, { name: 'INF', value: '1000000' }, { name: 'dist', value: '[INF, INF, INF, INF, INF]' }, { name: 'done', value: '[F, F, F, F, F]' }] },
            { line: 11, explain: 'dist[0] = 0 — the source seeds the frontier.', scope: 'main', vars: [{ name: 'INF', value: '1000000' }, { name: 'dist', value: '[0, INF, INF, INF, INF]' }, { name: 'done', value: '[F, F, F, F, F]' }] },
            { line: 16, explain: 'Round 1: the scan (lines 13–15) picks u = 0, the only finite distance — settle it.', scope: 'main', vars: [{ name: 'dist', value: '[0, INF, INF, INF, INF]' }, { name: 'done', value: '[T, F, F, F, F]' }, { name: 'u', value: '0' }] },
            { line: 18, explain: 'Relax adj[0]: dist[2] = 0+2 = 2, dist[1] = 0+8 = 8. Frontier: C at 2, B at 8.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, INF, INF]' }, { name: 'done', value: '[T, F, F, F, F]' }, { name: 'u', value: '0' }] },
            { line: 16, explain: 'Round 2: cheapest unsettled is node 2 (2 beats 8) — settle it.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, INF, INF]' }, { name: 'done', value: '[T, F, T, F, F]' }, { name: 'u', value: '2' }] },
            { line: 18, explain: 'Relax adj[2]: E = 2+3 = 5 is new; B via C = 2+9 = 11 — worse than 8, no change.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, INF, 5]' }, { name: 'done', value: '[T, F, T, F, F]' }, { name: 'u', value: '2' }] },
            { line: 16, explain: 'Round 3: node 4 at 5 beats node 1 at 8 — settle E.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, INF, 5]' }, { name: 'done', value: '[T, F, T, F, T]' }, { name: 'u', value: '4' }] },
            { line: 18, explain: 'Relax adj[4]: D gets its first finite price — 5+7 = 12.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, 12, 5]' }, { name: 'done', value: '[T, F, T, F, T]' }, { name: 'u', value: '4' }] },
            { line: 16, explain: 'Round 4: node 1 at 8 beats node 3 at 12 — settle B.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, 12, 5]' }, { name: 'done', value: '[T, T, T, F, T]' }, { name: 'u', value: '1' }] },
            { line: 18, explain: 'Relax adj[1]: D via B = 8+6 = 14 — even the cheap 6-cable loses to 12. No change.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, 12, 5]' }, { name: 'done', value: '[T, T, T, F, T]' }, { name: 'u', value: '1' }] },
            { line: 16, explain: 'Round 5: node 3 at 12 is last — settle it. Every node is done.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, 12, 5]' }, { name: 'done', value: '[T, T, T, T, T]' }, { name: 'u', value: '3' }] },
            { line: 20, explain: 'Print the final table of shortest costs from node 0.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, 12, 5]' }], out: '0=0 1=8 2=2 3=12 4=5 ' },
            { line: 21, explain: 'return 0 — five rounds, five settles, exact shortest costs.', scope: 'main', vars: [{ name: 'dist', value: '[0, 8, 2, 12, 5]' }] },
          ],
        },
        {
          file: 'kahn.cpp',
          code: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;
int main() {
    // edge a -> b means: task a must finish before b starts
    vector<vector<int>> adj = {{2}, {2}, {3}, {4}, {}};
    int n = 5;
    vector<int> indeg(n, 0);
    for (int u = 0; u < n; u++)
        for (int v : adj[u]) indeg[v]++;
    queue<int> q;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return 0;
}`,
          steps: [
            { line: 7, explain: 'adj encodes prerequisites: task 0 must run before 2, task 1 before 2, 2 before 3, 3 before 4. Task 4 blocks nothing.', scope: 'main', vars: [{ name: 'adj', value: '{2}, {2}, {3}, {4}, {}' }] },
            { line: 9, explain: 'indeg starts at zero for every task — about to count incoming edges.', scope: 'main', vars: [{ name: 'adj', value: '{2}, {2}, {3}, {4}, {}' }, { name: 'n', value: '5' }, { name: 'indeg', value: '[0, 0, 0, 0, 0]' }] },
            { line: 11, explain: 'Count incoming edges: task 2 gets 2 (from 0 and 1); tasks 3 and 4 get 1 each.', scope: 'main', vars: [{ name: 'n', value: '5' }, { name: 'indeg', value: '[0, 0, 2, 1, 1]' }] },
            { line: 13, explain: 'Tasks with no prerequisites go straight into the queue: q = [0, 1].', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 2, 1, 1]' }, { name: 'q', value: '[0, 1]' }] },
            { line: 16, explain: 'u = 0 comes off the queue — schedule it (print).', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 2, 1, 1]' }, { name: 'q', value: '[]' }, { name: 'u', value: '0' }], out: '0 ' },
            { line: 17, explain: 'Task 0\u2019s only heir is 2: indeg[2] drops 2 → 1 — still waiting on task 1.', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 1, 1, 1]' }, { name: 'u', value: '0' }] },
            { line: 16, explain: 'u = 1 comes off; schedule it.', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 1, 1, 1]' }, { name: 'q', value: '[]' }, { name: 'u', value: '1' }], out: '1 ' },
            { line: 17, explain: 'indeg[2] drops 1 → 0 — all prerequisites met, so 2 is enqueued. q = [2].', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 1, 1]' }, { name: 'q', value: '[2]' }, { name: 'u', value: '1' }] },
            { line: 16, explain: 'u = 2 comes off; schedule it.', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 1, 1]' }, { name: 'q', value: '[]' }, { name: 'u', value: '2' }], out: '2 ' },
            { line: 17, explain: 'indeg[3] drops to 0 — enqueue 3. q = [3].', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 0, 1]' }, { name: 'q', value: '[3]' }, { name: 'u', value: '2' }] },
            { line: 16, explain: 'u = 3 comes off; schedule it.', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 0, 1]' }, { name: 'q', value: '[]' }, { name: 'u', value: '3' }], out: '3 ' },
            { line: 17, explain: 'indeg[4] drops to 0 — enqueue 4. q = [4].', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 0, 0]' }, { name: 'q', value: '[4]' }, { name: 'u', value: '3' }] },
            { line: 16, explain: 'u = 4 comes off; schedule it. adj[4] is empty — nothing new.', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 0, 0]' }, { name: 'q', value: '[]' }, { name: 'u', value: '4' }], out: '4 ' },
            { line: 14, explain: 'Queue empty — the while loop ends. All five tasks ran exactly once; leftovers here would expose a cycle.', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 0, 0]' }] },
            { line: 19, explain: 'return 0 — build order: 0 1 2 3 4.', scope: 'main', vars: [{ name: 'indeg', value: '[0, 0, 0, 0, 0]' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Prim wires it cheap',
      caption: 'The tree grows one cheapest crossing cable at a time until all five nodes are wired.',
      preset: 'graph',
      initial: {
        note: 'Same priced map, new mission: connect every node for the least total cost. Prim grows one tree from A.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 12 }, { id: 'B', label: 'B', x: 18, y: 44 },
          { id: 'C', label: 'C', x: 82, y: 40 }, { id: 'D', label: 'D', x: 22, y: 78 },
          { id: 'E', label: 'E', x: 66, y: 80 },
        ],
        edges: [
          { from: 'A', to: 'B', label: '8' }, { from: 'A', to: 'C', label: '2' },
          { from: 'B', to: 'C', label: '9' }, { from: 'B', to: 'D', label: '6' },
          { from: 'C', to: 'E', label: '3' }, { from: 'E', to: 'D', label: '7' },
        ],
      },
      steps: [
        {
          note: 'A joins the tree. Its cables make the first offers: C for 2, B for 8.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2' }, { id: 'D', label: 'D', x: 22, y: 78 },
            { id: 'E', label: 'E', x: 66, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'active' },
            { from: 'B', to: 'C', label: '9' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'Cheapest offer: C at 2 — cable A–C joins the tree (running total 2).',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78 },
            { id: 'E', label: 'E', x: 66, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'C adds offers: E for 3; B via C would cost 9 — worse than its current 8, so the 9-cable fades.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78 },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '3' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'active' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'Cheapest offer: E at 3 — cable C–E joins (running total 5).',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78 },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '3', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7' },
          ],
        },
        {
          note: 'E offers D its first price: 7. The offer table now reads B at 8, D at 7.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '7' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '3', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'active' },
          ],
        },
        {
          note: 'Cheapest offer: D at 7 — cable E–D joins (running total 12).',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '8' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '7', state: 'done' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '3', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'active' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'done' },
          ],
        },
        {
          note: 'Only B is left outside — and its best offer just changed: D–B at 6 beats the direct A–B at 8!',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '6' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '7', state: 'done' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '3', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'dim' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6', state: 'active' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'done' },
          ],
        },
        {
          note: 'B joins via D–B at 6 (running total 18). All five nodes are wired.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '6', state: 'done' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '7', state: 'done' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '3', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'dim' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6', state: 'done' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'done' },
          ],
        },
        {
          note: 'The cheapest wiring: A–C 2 + C–E 3 + E–D 7 + D–B 6 = 18. Dijkstra\u2019s routes used A–B (8) instead — cheapest wiring and shortest routes are different questions!',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 18, y: 44, sub: '6', state: 'done' },
            { id: 'C', label: 'C', x: 82, y: 40, sub: '2', state: 'done' }, { id: 'D', label: 'D', x: 22, y: 78, sub: '7', state: 'done' },
            { id: 'E', label: 'E', x: 66, y: 80, sub: '3', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', label: '8', state: 'dim' }, { from: 'A', to: 'C', label: '2', state: 'done' },
            { from: 'B', to: 'C', label: '9', state: 'dim' }, { from: 'B', to: 'D', label: '6', state: 'done' },
            { from: 'C', to: 'E', label: '3', state: 'done' }, { from: 'E', to: 'D', label: '7', state: 'done' },
          ],
          output: ['MST: A–C 2 + C–E 3 + E–D 7 + D–B 6', 'total = 18'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The relax test in isolation — one comparison decides everything.',
      file: 'predict.cpp',
      hint: 'The relax rule: dist[u] + w versus dist[v]. Here 5 + 7 = 12 undercuts 14, so dist[3] is lowered.',
      code: `#include <iostream>
using namespace std;

int main() {
    int dist[5] = {0, 8, 2, 14, 5};
    int u = 4, v = 3, w = 7;
    if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        cout << "improved to " << dist[v] << endl;
    } else {
        cout << "kept " << dist[v] << endl;
    }
    cout << "dist[3] = " << dist[3] << endl;
    return 0;
}`,
      output: ['improved to 12', 'dist[3] = 12'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'weight', right: 'A cost riding on an edge — km, price or minutes' },
        { left: 'relax', right: 'If dist[u] + w < dist[v], the route through u is cheaper — update dist[v]' },
        { left: 'settled', right: 'Dijkstra\u2019s green nodes — distance locked, never improved again' },
        { left: 'greedy', right: 'Dijkstra takes the cheapest unsettled node every round — provably safe' },
        { left: 'MST', right: 'n − 1 edges connecting everything at the least total weight' },
        { left: 'Prim', right: 'Grows one tree outward, always via the cheapest crossing edge' },
        { left: 'Kruskal', right: 'Sorts every edge, keeps the ones that merge two different components' },
        { left: 'in-degree 0', right: 'Kahn\u2019s go signal — a task with no unmet prerequisites runs now' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Dijkstra settles the cheapest unsettled node each round — exact for non-negative weights.',
        'The relax rule: dist[u] + w < dist[v] means the route through u wins — lower dist[v].',
        'Array-scan Dijkstra is O(V²); a priority queue brings it down to O((V + E) log V).',
        'A spanning tree has exactly n − 1 edges; the MST is the cheapest such set.',
        'Prim grows from a seed node; Kruskal sorts edges and unions components.',
        'Shortest routes and cheapest wiring are different questions — our map answers 12 vs a 6-cable.',
        'Kahn\u2019s topo sort outputs zero-in-degree tasks; anything left over proves a cycle.',
      ],
    },
  ],
};
