import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'hashing-and-stl-associative-containers',
  title: 'Hashing and STL Associative Containers',
  description:
    'Watch hash(key) fling keys into buckets, collide and chain — then meet the two STL maps behind the magic.',
  sections: [
    {
      kind: 'intro',
      title: 'Why O(1) lookup',
      lead: 'Searching an array costs O(n) and a balanced tree costs O(log n). Hashing jumps straight to the answer: the key itself computes the slot it lives in.',
      points: [
        {
          heading: 'Index math, not search',
          text: 'A hash function turns any key into a bucket number: hash(key) % buckets. Lookup becomes one jump — no scanning.',
        },
        {
          heading: 'The hash function',
          text: 'Same key must always give the same slot, and different keys should spread out. key % 7 is the classic teaching hash.',
        },
        {
          heading: 'Collisions happen',
          text: '7 buckets cannot hold every key uniquely: 33 % 7 and 12 % 7 both land in slot 5. Chaining and probing are the two classic fixes.',
        },
        {
          heading: 'std::unordered_map',
          text: 'The STL hash table: find, insert and erase in O(1) average. Keys come back in no guaranteed order.',
        },
        {
          heading: 'std::map',
          text: 'The sorted cousin: a balanced tree with O(log n) operations and keys that iterate in order.',
        },
        {
          heading: 'Load factor',
          text: 'size / bucket_count. Let it creep up and chains and probes get long — implementations rehash into a bigger table.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Hashing in motion',
      caption: 'Six keys arrive at a 7-bucket table. hash(key) = key % 7 picks each slot — and one pair of keys collides into a chain.',
      preset: 'array',
      initial: {
        note: 'A hash table with 7 buckets. The hash function is key % 7: any key lands in bucket key % 7. Everything starts empty.',
        cells: [
          { value: '—', sub: 'slot 0' }, { value: '—', sub: 'slot 1' },
          { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
          { value: '—', sub: 'slot 4' }, { value: '—', sub: 'slot 5' },
          { value: '—', sub: 'slot 6' },
        ],
        pointers: [],
      },
      steps: [
        {
          note: 'insert 25: 25 % 7 = 4 — one jump, straight into slot 4. No comparisons at all.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '—', sub: 'slot 1' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'active' }, { value: '—', sub: 'slot 5' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 4, label: 'h(25)=4' }],
        },
        {
          note: 'insert 8: 8 % 7 = 1 → slot 1.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'active' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '—', sub: 'slot 5' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 1, label: 'h(8)=1' }],
        },
        {
          note: 'insert 33: 33 % 7 = 5 → slot 5.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'active' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 5, label: 'h(33)=5' }],
        },
        {
          note: 'insert 12: 12 % 7 = 5 — but slot 5 already holds 33. That is a COLLISION: two keys, one bucket.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'compare' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 5, label: 'h(12)=5', tone: 'bad' }],
        },
        {
          note: 'Chaining: slot 5 grows a tiny linked list — 33 first, and 12 links onto the chain behind it.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33 → 12', sub: 'slot 5', state: 'active' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 5, label: 'chain', tone: 'bad' }],
        },
        {
          note: 'insert 38: 38 % 7 = 3 → slot 3, all to itself.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '38', sub: 'slot 3', state: 'active' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33 → 12', sub: 'slot 5', state: 'done' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 3, label: 'h(38)=3' }],
        },
        {
          note: 'insert 21: 21 % 7 = 0 → slot 0.',
          cells: [
            { value: '21', sub: 'slot 0', state: 'active' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '38', sub: 'slot 3', state: 'done' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33 → 12', sub: 'slot 5', state: 'done' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 0, label: 'h(21)=0' }],
        },
        {
          note: 'find 12: hash first — 12 % 7 = 5 — then walk that chain: 33 is not 12, next… 12! Two checks.',
          cells: [
            { value: '21', sub: 'slot 0', state: 'done' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '38', sub: 'slot 3', state: 'done' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33 → 12', sub: 'slot 5', state: 'compare' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 5, label: 'find 12', tone: 'good' }],
          output: ['found 12 in 2 checks'],
        },
        {
          note: 'Six keys, 7 buckets, one chain of 2. Load factor = 6/7 ≈ 0.86 — near the 1.0 default where a real table grows its bucket array.',
          cells: [
            { value: '21', sub: 'slot 0', state: 'done' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '38', sub: 'slot 3', state: 'done' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33 → 12', sub: 'slot 5', state: 'done' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The lookup flow',
      caption: 'Every unordered_map lookup is this: one hash jump, then a short walk only if the bucket chains.',
      nodes: [
        { id: 'start', label: 'lookup(key)', shape: 'round', x: 450, y: 40 },
        { id: 'hash', label: 'slot = hash(key) % B', shape: 'rect', x: 450, y: 140 },
        { id: 'jump', label: 'jump into bucket[slot]', shape: 'rect', x: 450, y: 245 },
        { id: 'empty', label: 'bucket empty?', shape: 'diamond', x: 450, y: 350 },
        { id: 'miss', label: 'return "not found"', shape: 'rect', x: 775, y: 350 },
        { id: 'match', label: 'entry.key == key?', shape: 'diamond', x: 450, y: 460 },
        { id: 'hit', label: 'return value', shape: 'rect', x: 775, y: 460 },
        { id: 'next', label: 'entry = entry.next', shape: 'rect', x: 140, y: 460 },
      ],
      edges: [
        { from: 'start', to: 'hash' },
        { from: 'hash', to: 'jump' },
        { from: 'jump', to: 'empty' },
        { from: 'empty', to: 'miss', label: 'yes' },
        { from: 'empty', to: 'match', label: 'no' },
        { from: 'match', to: 'hit', label: 'yes' },
        { from: 'match', to: 'next', label: 'no' },
        { from: 'next', to: 'match', label: 'next entry' },
        { from: 'next', to: 'miss', label: 'chain end' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'unordered_map in action — insert, lookup, overwrite, erase — then std::map showing off its sorted keys.',
      programs: [
        {
          file: 'stock.cpp',
          code: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    unordered_map<string, int> stock;
    stock["bolt"] = 40;
    stock["nut"]  = 250;
    stock["washer"] = 75;

    if (stock.count("bolt") == 1) {
        cout << stock["bolt"] << endl;
    }
    stock["nut"] = 90;
    stock.erase("washer");
    cout << stock.size() << endl;
    return 0;
}`,
          steps: [
            { line: 7, explain: 'An empty hash map: string keys, int values. Under the hood — buckets plus a hash function.', scope: 'main', vars: [{ name: 'stock', value: '{}' }] },
            { line: 8, explain: 'stock["bolt"] = 40 — hash("bolt") picks a bucket and 40 lands there. O(1) average.', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40}' }] },
            { line: 9, explain: 'nut = 250 goes into its own bucket.', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 250}' }] },
            { line: 10, explain: 'washer = 75 — three keys, three buckets (usually).', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 250, washer: 75}' }] },
            { line: 12, explain: 'count("bolt") returns 1 — the key exists. count() is the safe membership test, unlike operator[].', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 250, washer: 75}' }] },
            { line: 13, explain: 'Print the value stored at bolt.', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 250, washer: 75}' }], out: '40' },
            { line: 15, explain: 'stock["nut"] = 90 — the key already exists, so [] overwrites instead of inserting.', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 90, washer: 75}' }] },
            { line: 16, explain: 'erase("washer") removes the pair — iterators into it die, everything else stays valid.', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 90}' }] },
            { line: 17, explain: 'size() = 2 — two keys remain.', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 90}' }], out: '2' },
            { line: 18, explain: 'return 0 — insert, lookup, overwrite and erase all finished in O(1) average time.', scope: 'main', vars: [{ name: 'stock', value: '{bolt: 40, nut: 90}' }] },
          ],
        },
        {
          file: 'sortedmap.cpp',
          code: `#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> price;
    price["bolt"] = 3;
    price["apple"] = 12;
    price["kiwi"] = 7;

    for (auto& p : price) {
        cout << p.first << "=" << p.second << endl;
    }
    cout << price.size() << endl;
    return 0;
}`,
          steps: [
            { line: 7, explain: 'map<string, int> — NO hash function. This is a balanced tree (red-black) that keeps keys sorted.', scope: 'main', vars: [{ name: 'price', value: '{}' }] },
            { line: 8, explain: 'price["bolt"] = 3 — the tree finds bolt\u2019s spot in O(log n) comparisons.', scope: 'main', vars: [{ name: 'price', value: '{bolt: 3}' }] },
            { line: 9, explain: 'price["apple"] = 12 — apple sorts BEFORE bolt, so the tree relinks to keep order.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3}' }] },
            { line: 10, explain: 'price["kiwi"] = 7 — three nodes, still perfectly ordered.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }] },
            { line: 12, explain: 'The range-for begins: p = apple — the SMALLEST key, even though bolt was inserted first.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }, { name: 'p', value: '→ apple' }] },
            { line: 13, explain: 'Print the pair: apple=12.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }, { name: 'p', value: '→ apple' }], out: 'apple=12' },
            { line: 12, explain: 'p = bolt — the tree walks in key order, not insertion order.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }, { name: 'p', value: '→ bolt' }] },
            { line: 13, explain: 'Print bolt=3.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }, { name: 'p', value: '→ bolt' }], out: 'bolt=3' },
            { line: 12, explain: 'p = kiwi — the last key in sorted order.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }, { name: 'p', value: '→ kiwi' }] },
            { line: 13, explain: 'Print kiwi=7.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }, { name: 'p', value: '→ kiwi' }], out: 'kiwi=7' },
            { line: 15, explain: 'size() = 3 — three keys, regardless of internal structure.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }], out: '3' },
            { line: 16, explain: 'return 0 — sorted iteration is map\u2019s signature; the price is O(log n) per operation.', scope: 'main', vars: [{ name: 'price', value: '{apple: 12, bolt: 3, kiwi: 7}' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Chains vs probing',
      caption: 'Same keys as before, different collision plan: open addressing keeps every key inside the array and probes rightward on a clash.',
      preset: 'array',
      initial: {
        note: 'Same keys, different collision plan: open addressing keeps every key inside the array itself — no chains, just slots.',
        cells: [
          { value: '—', sub: 'slot 0' }, { value: '—', sub: 'slot 1' },
          { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
          { value: '—', sub: 'slot 4' }, { value: '—', sub: 'slot 5' },
          { value: '—', sub: 'slot 6' },
        ],
        pointers: [],
      },
      steps: [
        {
          note: 'insert 25: 25 % 7 = 4 → slot 4, straight in.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '—', sub: 'slot 1' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'active' }, { value: '—', sub: 'slot 5' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 4, label: 'h(25)=4' }],
        },
        {
          note: 'insert 8: 8 % 7 = 1 → slot 1.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'active' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '—', sub: 'slot 5' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 1, label: 'h(8)=1' }],
        },
        {
          note: 'insert 33: 33 % 7 = 5 → slot 5.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'active' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 5, label: 'h(33)=5' }],
        },
        {
          note: 'insert 12: 12 % 7 = 5 — taken by 33. Linear probing: try the NEXT slot, 6.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'compare' },
            { value: '—', sub: 'slot 6' },
          ],
          pointers: [{ index: 5, label: 'h(12)=5', tone: 'bad' }],
        },
        {
          note: 'slot 6 is free — 12 lands there. One probe instead of the ideal single jump.',
          cells: [
            { value: '—', sub: 'slot 0' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'done' },
            { value: '12', sub: 'slot 6', state: 'active' },
          ],
          pointers: [{ index: 6, label: 'probe+1', tone: 'good' }],
        },
        {
          note: 'insert 21: 21 % 7 = 0 → slot 0, no probing needed.',
          cells: [
            { value: '21', sub: 'slot 0', state: 'active' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'done' },
            { value: '12', sub: 'slot 6', state: 'done' },
          ],
          pointers: [{ index: 0, label: 'h(21)=0' }],
        },
        {
          note: 'find 12: the hash says slot 5 — but it holds 33, not 12. Keep probing rightward.',
          cells: [
            { value: '21', sub: 'slot 0', state: 'done' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'compare' },
            { value: '12', sub: 'slot 6', state: 'done' },
          ],
          pointers: [{ index: 5, label: 'h(12)=5', tone: 'bad' }],
        },
        {
          note: 'slot 6: 12! Found after one probe. Chaining would have walked a list instead.',
          cells: [
            { value: '21', sub: 'slot 0', state: 'done' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'done' },
            { value: '12', sub: 'slot 6', state: 'compare' },
          ],
          pointers: [{ index: 6, label: 'found', tone: 'good' }],
          output: ['found 12 after 1 probe'],
        },
        {
          note: 'The catch: full slots cluster, and clusters stretch the probe walk. std::unordered_map implementations typically chain — probing is the other classic family.',
          cells: [
            { value: '21', sub: 'slot 0', state: 'done' }, { value: '8', sub: 'slot 1', state: 'done' },
            { value: '—', sub: 'slot 2' }, { value: '—', sub: 'slot 3' },
            { value: '25', sub: 'slot 4', state: 'done' }, { value: '33', sub: 'slot 5', state: 'done' },
            { value: '12', sub: 'slot 6', state: 'done' },
          ],
          pointers: [],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A frequency counter with one sneaky line — operator[] has a side effect.',
      file: 'predict.cpp',
      hint: 'operator[] on a missing key silently INSERTS it with value 0 — so freq[\'z\'] both prints 0 AND grows the map. size() counts keys, not characters.',
      code: `#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    string s = "bananas";
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    cout << freq['a'] << endl;
    cout << freq['n'] << endl;
    cout << freq['z'] << endl;
    cout << freq.size() << endl;
    return 0;
}`,
      output: ['3', '2', '0', '5'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'hash(key)', right: 'Key → slot number; here 25 % 7 = 4 puts 25 in bucket 4' },
        { left: 'collision', right: 'Two keys, one bucket — 33 % 7 and 12 % 7 both hit slot 5' },
        { left: 'chaining', right: 'Each bucket holds a linked list of every key that hashes there' },
        { left: 'linear probing', right: 'On a collision, step to the next free slot: 5 is full, try 6' },
        { left: 'O(1) average', right: 'unordered_map find/insert cost when keys spread evenly' },
        { left: 'std::map', right: 'Balanced tree, not a hash table — O(log n) but keys iterate sorted' },
        { left: 'load factor', right: 'size / bucket_count; past ~1.0 a rehash grows the table' },
        { left: 'operator[]', right: 'Reads AND inserts — a missing key silently gets value 0' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A hash table turns key lookup into index math — O(1) on average.',
        'hash(key) must be fast and spread keys evenly; key % buckets is the classic teaching hash.',
        'Collisions are normal: chaining keeps a list per bucket, probing hunts the next free slot.',
        'std::unordered_map: hash table, O(1) average, no guaranteed iteration order.',
        'std::map: balanced tree, O(log n), and iteration is always key-sorted.',
        'operator[] inserts missing keys with 0 — use count() or find() to test membership safely.',
      ],
    },
  ],
};
