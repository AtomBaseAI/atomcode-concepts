import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'graph-fundamentals-and-traversals',
  title: 'Graph Fundamentals and Traversals',
  description:
    'Watch BFS flood a five-server network in hops — then send DFS diving down one cable at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'Graphs everywhere',
      lead: 'A graph is the shape of every network — servers, friendships, road maps. Two traversals, BFS and DFS, walk it in two very different ways.',
      points: [
        {
          heading: 'Nodes + edges',
          text: 'Dots and the lines joining them. Five servers and five cables already make a graph you can traverse.',
        },
        {
          heading: 'Adjacency list',
          text: 'One vector of neighbors per node: adj[0] = {1, 2} means node 0 plugs into 1 and 2. Space cost: O(V + E).',
        },
        {
          heading: 'BFS — the ripple',
          text: 'A queue drives it: visit the source, then everything 1 hop away, then 2. Nearest first, so hop counts come out shortest.',
        },
        {
          heading: 'DFS — the dive',
          text: 'Recursion drives it: follow one edge to the end, backtrack, repeat. The call stack remembers the path for free.',
        },
        {
          heading: 'Same price',
          text: 'Both touch every node and edge at most once: O(V + E). Same visit set, very different order.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'BFS wavefront',
      caption: 'A queue drives the wavefront: dequeued nodes turn amber, then green with their cables.',
      preset: 'graph',
      initial: {
        note: 'Five servers, five cables. BFS starts at hub A — the queue holds [A], and A is 0 hops from itself.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0' }, { id: 'B', label: 'B', x: 22, y: 44 },
          { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76 },
          { id: 'E', label: 'E', x: 50, y: 80 },
        ],
        edges: [
          { from: 'A', to: 'B' }, { from: 'A', to: 'C' },
          { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
          { from: 'C', to: 'E' },
        ],
      },
      steps: [
        {
          note: 'Dequeue A — it becomes the current wavefront. Scan its adjacency list: B, then C.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44 },
            { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76 },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'B and C are undiscovered — dist 1 each, both enqueued. Queue: [B, C].',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'active' }, { id: 'D', label: 'D', x: 12, y: 76 },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'active' }, { from: 'A', to: 'C', state: 'active' },
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'A is fully explored → done. Its two cables turn green: they are part of the BFS tree.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'active' }, { id: 'D', label: 'D', x: 12, y: 76 },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'Dequeue B — dist 1. Its neighbors: A is already seen; D and E are fresh.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'active' }, { id: 'D', label: 'D', x: 12, y: 76 },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'D and E enter at dist 2. The queue grows: [C, D, E].',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'active' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'active' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'active' }, { from: 'B', to: 'E', state: 'active' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'B is fully explored → done. Both of its new cables turn green. Queue: [C, D, E].',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'active' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'active' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'Dequeue C — dist 1. Its neighbor E was already discovered by B…',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'active' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'active' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: '…so C finishes with nothing new to enqueue. BFS never revisits — the faded cable was skipped. Queue: [D, E].',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'active' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'dim' },
          ],
        },
        {
          note: 'Dequeue D — dist 2. Its only neighbor B is seen; nothing new. Queue: [E].',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'active' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'dim' },
          ],
        },
        {
          note: 'D is done on the spot. Queue: [E].',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'dim' },
          ],
        },
        {
          note: 'Dequeue E — dist 2. Neighbors B and C are both seen. The queue is now empty.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'dim' },
          ],
        },
        {
          note: 'Queue empty — every server reached. BFS order A B C D E, and each hop count is the shortest possible.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, sub: 'd=0', state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, sub: 'd=1', state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, sub: 'd=1', state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, sub: 'd=2', state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, sub: 'd=2', state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'done' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'dim' },
          ],
          output: ['order: A B C D E', 'hops: 0 1 1 2 2'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'BFS control flow',
      caption: 'One queue, one question — does this neighbor already have a distance? That is all BFS is.',
      nodes: [
        { id: 'start', label: 'queue = [source]', sub: 'dist[source] = 0', shape: 'round', x: 450, y: 42 },
        { id: 'empty', label: 'queue empty?', shape: 'diamond', x: 450, y: 148 },
        { id: 'fin', label: 'traversal complete', sub: 'every reachable node visited', shape: 'rect', x: 780, y: 148 },
        { id: 'dq', label: 'u = dequeue front', shape: 'rect', x: 450, y: 252 },
        { id: 'nb', label: 'unseen neighbor v of u?', shape: 'diamond', x: 450, y: 362 },
        { id: 'enq', label: 'dist[v] = dist[u] + 1', sub: 'mark v seen, enqueue it', shape: 'rect', x: 165, y: 362 },
      ],
      edges: [
        { from: 'start', to: 'empty' },
        { from: 'empty', to: 'fin', label: 'yes' },
        { from: 'empty', to: 'dq', label: 'no' },
        { from: 'dq', to: 'nb' },
        { from: 'nb', to: 'enq', label: 'yes' },
        { from: 'enq', to: 'nb', label: 'next neighbor' },
        { from: 'nb', to: 'empty', label: 'none left' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'BFS with a queue and hop counts — then recursive DFS over the very same network.',
      programs: [
        {
          file: 'bfs.cpp',
          code: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;
int main() {
    vector<vector<int>> adj = {
        {1, 2}, {0, 3, 4}, {0, 4}, {1}, {1, 2}
    };
    int n = 5, src = 0;
    vector<int> dist(n, -1);
    queue<int> q;
    dist[src] = 0;
    q.push(src);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u])
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
    cout << "| dist to 4 = " << dist[4] << endl;
    return 0;
}`,
          steps: [
            { line: 6, explain: 'adj is a vector of vectors — row i lists the direct neighbors of node i. Node 0 plugs into 1 and 2.', scope: 'main', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }] },
            { line: 9, explain: 'n = 5 nodes; the traversal starts from src = 0 (node A).', scope: 'main', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }, { name: 'n', value: '5' }, { name: 'src', value: '0' }] },
            { line: 10, explain: 'dist starts as five -1 values — the "not reached yet" flag.', scope: 'main', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }, { name: 'n', value: '5' }, { name: 'src', value: '0' }, { name: 'dist', value: '[-1, -1, -1, -1, -1]' }] },
            { line: 12, explain: 'dist[0] = 0 — the source is zero hops from itself.', scope: 'main', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }, { name: 'n', value: '5' }, { name: 'src', value: '0' }, { name: 'dist', value: '[0, -1, -1, -1, -1]' }] },
            { line: 13, explain: 'Seed the queue with the source: q = [0].', scope: 'main', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }, { name: 'src', value: '0' }, { name: 'dist', value: '[0, -1, -1, -1, -1]' }, { name: 'q', value: '[0]' }] },
            { line: 14, explain: 'q.empty() is false — the wave begins.', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, -1, -1, -1, -1]' }, { name: 'q', value: '[0]' }] },
            { line: 16, explain: 'u = 0 comes off the queue (line 15) and gets printed — the visit order starts.', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, -1, -1, -1, -1]' }, { name: 'q', value: '[]' }, { name: 'u', value: '0' }], out: '0 ' },
            { line: 18, explain: 'adj[0] = {1, 2}: both unseen → dist[1] = dist[0] + 1 = 1 and dist[2] = 1. Queue: [1, 2].', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, 1, 1, -1, -1]' }, { name: 'q', value: '[1, 2]' }, { name: 'u', value: '0' }] },
            { line: 16, explain: 'u = 1 comes off; print it.', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, 1, 1, -1, -1]' }, { name: 'q', value: '[2]' }, { name: 'u', value: '1' }], out: '1 ' },
            { line: 18, explain: 'adj[1] = {0, 3, 4}: 0 is seen; 3 and 4 are new → dist 2 each. Queue: [2, 3, 4].', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, 1, 1, 2, 2]' }, { name: 'q', value: '[2, 3, 4]' }, { name: 'u', value: '1' }] },
            { line: 16, explain: 'u = 2 comes off; print it. Its neighbors 0 and 4 are both already seen.', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, 1, 1, 2, 2]' }, { name: 'q', value: '[3, 4]' }, { name: 'u', value: '2' }], out: '2 ' },
            { line: 16, explain: 'u = 3 comes off; print it. Its only neighbor 1 is seen — nothing to enqueue.', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, 1, 1, 2, 2]' }, { name: 'q', value: '[4]' }, { name: 'u', value: '3' }], out: '3 ' },
            { line: 16, explain: 'u = 4 comes off; print it. Neighbors 1 and 2 are seen — the queue empties.', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, 1, 1, 2, 2]' }, { name: 'q', value: '[]' }, { name: 'u', value: '4' }], out: '4 ' },
            { line: 20, explain: 'Queue empty — the loop ends. Print the payoff: node 4 sits 2 hops from the source.', scope: 'main', vars: [{ name: 'src', value: '0' }, { name: 'dist', value: '[0, 1, 1, 2, 2]' }], out: '| dist to 4 = 2' },
            { line: 21, explain: 'return 0 — five nodes visited in 0 1 2 3 4 order, every hop count minimal.', scope: 'main', vars: [{ name: 'dist', value: '[0, 1, 1, 2, 2]' }] },
          ],
        },
        {
          file: 'dfs.cpp',
          code: `#include <iostream>
#include <vector>
using namespace std;
vector<vector<int>> adj = {
    {1, 2}, {0, 3, 4}, {0, 4}, {1}, {1, 2}
};
vector<bool> seen(5, false);
void dfs(int u) {
    seen[u] = true;
    cout << u << " ";
    for (int v : adj[u])
        if (!seen[v]) dfs(v);
}
int main() {
    dfs(0);
    cout << "| done" << endl;
    return 0;
}`,
          steps: [
            { line: 4, explain: 'The same five-node network as the BFS program — global this time, so dfs can see it.', scope: 'global', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }] },
            { line: 7, explain: 'seen starts as five false values.', scope: 'global', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }, { name: 'seen', value: '[F, F, F, F, F]' }] },
            { line: 15, explain: 'main calls dfs(0) — the first frame opens for u = 0.', scope: 'dfs(0)', vars: [{ name: 'adj', value: '0:{1,2} 1:{0,3,4} 2:{0,4} 3:{1} 4:{1,2}' }, { name: 'seen', value: '[F, F, F, F, F]' }, { name: 'u', value: '0' }] },
            { line: 10, explain: 'seen[0] = true (line 9), then print 0.', scope: 'dfs(0)', vars: [{ name: 'seen', value: '[T, F, F, F, F]' }, { name: 'u', value: '0' }], out: '0 ' },
            { line: 12, explain: 'adj[0] = {1, 2}: v = 1 is unseen — recurse. A new frame opens for u = 1.', scope: 'dfs(1)', vars: [{ name: 'seen', value: '[T, F, F, F, F]' }, { name: 'u', value: '1' }] },
            { line: 10, explain: 'seen[1] = true (line 9), then print 1.', scope: 'dfs(1)', vars: [{ name: 'seen', value: '[T, T, F, F, F]' }, { name: 'u', value: '1' }], out: '1 ' },
            { line: 12, explain: 'v = 0 is on the current path — skip. v = 3 is unseen: recurse into dfs(3).', scope: 'dfs(3)', vars: [{ name: 'seen', value: '[T, T, F, F, F]' }, { name: 'u', value: '3' }] },
            { line: 10, explain: 'seen[3] = true (line 9), then print 3.', scope: 'dfs(3)', vars: [{ name: 'seen', value: '[T, T, F, T, F]' }, { name: 'u', value: '3' }], out: '3 ' },
            { line: 12, explain: 'adj[3] = {1} — already seen. The loop ends and dfs(3) returns: first backtrack.', scope: 'dfs(3)', vars: [{ name: 'seen', value: '[T, T, F, T, F]' }, { name: 'u', value: '3' }] },
            { line: 12, explain: 'Back in dfs(1): the next neighbor v = 4 is unseen — recurse into dfs(4).', scope: 'dfs(4)', vars: [{ name: 'seen', value: '[T, T, F, T, F]' }, { name: 'u', value: '4' }] },
            { line: 10, explain: 'seen[4] = true (line 9), then print 4.', scope: 'dfs(4)', vars: [{ name: 'seen', value: '[T, T, F, T, T]' }, { name: 'u', value: '4' }], out: '4 ' },
            { line: 12, explain: 'v = 1 is seen; v = 2 is unseen — recurse into dfs(2).', scope: 'dfs(2)', vars: [{ name: 'seen', value: '[T, T, F, T, T]' }, { name: 'u', value: '2' }] },
            { line: 10, explain: 'seen[2] = true (line 9), then print 2.', scope: 'dfs(2)', vars: [{ name: 'seen', value: '[T, T, T, T, T]' }, { name: 'u', value: '2' }], out: '2 ' },
            { line: 12, explain: 'Neighbors 0 and 4 are both seen — dfs(2) returns and every frame unwinds to main.', scope: 'dfs(2)', vars: [{ name: 'seen', value: '[T, T, T, T, T]' }, { name: 'u', value: '2' }] },
            { line: 16, explain: 'All frames popped — print the closing marker.', scope: 'main', vars: [{ name: 'seen', value: '[T, T, T, T, T]' }], out: '| done' },
            { line: 17, explain: 'return 0 — DFS order was 0 1 3 4 2: deep before wide.', scope: 'main', vars: [{ name: 'seen', value: '[T, T, T, T, T]' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'DFS in motion',
      caption: 'Recursion dives to the deepest node, hits a dead end, and backtracks.',
      preset: 'graph',
      initial: {
        note: 'Same five-server network, new explorer: DFS dives down one path as far as it can, then backs up. It starts at A.',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 12 }, { id: 'B', label: 'B', x: 22, y: 44 },
          { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76 },
          { id: 'E', label: 'E', x: 50, y: 80 },
        ],
        edges: [
          { from: 'A', to: 'B' }, { from: 'A', to: 'C' },
          { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
          { from: 'C', to: 'E' },
        ],
      },
      steps: [
        {
          note: 'Visit A — its frame opens. adj[A] = {B, C}: try B first.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44 },
            { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76 },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B' }, { from: 'A', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'Follow cable A–B into B. Path: A → B. B checks its neighbors: A is behind us, D is fresh.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76 },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' },
            { from: 'B', to: 'D' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'Dive to D. Path: A → B → D.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76, state: 'active' },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'adj[D] = {B} — already on the path. dfs(D) returns: dead end. Backtrack to B.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76, state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80 },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'Back in B, the next neighbor is E — dive again. Path: A → B → E.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44 }, { id: 'D', label: 'D', x: 12, y: 76, state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E' },
          ],
        },
        {
          note: 'E skips B (seen) and finds C fresh — dive. Path: A → B → E → C.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'active' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'active' },
            { id: 'C', label: 'C', x: 78, y: 44, state: 'active' }, { id: 'D', label: 'D', x: 12, y: 76, state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, state: 'active' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'done' },
          ],
        },
        {
          note: 'adj[C] = {A, E} — both seen. dfs(C) returns and every frame pops, back to main. The faded A–C cable is the one DFS never took.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'dim' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'done' },
          ],
        },
        {
          note: 'DFS order: A → B → D → E → C — one long dive with a single backtrack at the dead end.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'dim' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'done' },
          ],
          output: ['DFS order: A B D E C'],
        },
        {
          note: 'Compare with BFS: BFS rang out in rings (A, then B and C, then D and E); DFS walked one road to its end. Same nodes, different journey.',
          nodes: [
            { id: 'A', label: 'A', x: 50, y: 12, state: 'done' }, { id: 'B', label: 'B', x: 22, y: 44, state: 'done' },
            { id: 'C', label: 'C', x: 78, y: 44, state: 'done' }, { id: 'D', label: 'D', x: 12, y: 76, state: 'done' },
            { id: 'E', label: 'E', x: 50, y: 80, state: 'done' },
          ],
          edges: [
            { from: 'A', to: 'B', state: 'done' }, { from: 'A', to: 'C', state: 'dim' },
            { from: 'B', to: 'D', state: 'done' }, { from: 'B', to: 'E', state: 'done' },
            { from: 'C', to: 'E', state: 'done' },
          ],
          output: ['DFS order: A B D E C', 'BFS order: A B C D E'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Adjacency-list arithmetic — degrees and the handshake the edges make.',
      file: 'predict.cpp',
      hint: 'adj[u].size() is the degree of node u. Every cable lives in two lists — one per endpoint — so the degree sum is exactly twice the edge count.',
      code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> adj = {
        {1, 2}, {0, 3}, {0, 3, 4}, {1, 2}, {2}
    };
    int total = 0;
    for (int u = 0; u < 5; u++) total += adj[u].size();
    cout << adj[2].size() << " neighbors of node 2" << endl;
    cout << total / 2 << " cables" << endl;
    return 0;
}`,
      output: ['3 neighbors of node 2', '5 cables'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'node / edge', right: 'Dots and the lines joining them — the two parts of every graph' },
        { left: 'adjacency list', right: 'One vector of neighbors per node — space O(V + E)' },
        { left: 'adjacency matrix', right: 'A V × V grid — instant edge lookup but O(V²) space' },
        { left: 'queue', right: 'BFS\u2019s engine — nearest nodes leave first' },
        { left: 'recursion', right: 'DFS\u2019s engine — the call stack remembers the path' },
        { left: 'degree', right: 'Edges touching a node — adj[u].size() in a list' },
        { left: 'dist[v] = dist[u] + 1', right: 'How BFS stamps hop counts when it discovers v' },
        { left: 'O(V + E)', right: 'Cost of BFS or DFS — every node and edge touched once' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A graph is nodes plus edges; an adjacency list stores neighbors in O(V + E) space.',
        'BFS uses a queue and rings outward — its dist[] values are shortest hop counts.',
        'DFS uses recursion and dives deep, backtracking when a path dead-ends.',
        'Mark nodes seen when they are discovered, not when processed — duplicates die there.',
        'Undirected edges live in both endpoint lists: the degree sum is twice the edge count.',
        'Both traversals touch every node and edge at most once — O(V + E) is the floor for visiting a graph.',
      ],
    },
  ],
};
