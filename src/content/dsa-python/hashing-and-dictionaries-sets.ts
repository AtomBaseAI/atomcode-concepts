import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'hashing-and-dictionaries-sets',
  title: 'Hashing and Dictionaries/Sets',
  description:
    'Follow one key through hash, bucket and chain — then watch a set intersect two lists in O(1) probes per item.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the hash table',
      lead: 'A dict finds any value in one hop: the key is hashed, the hash picks a bucket, and the walk is short. That trick powers half of Python problem solving.',
      points: [
        {
          heading: 'The hash table',
          text: 'dict is a hash table: key → hash → bucket → value. Average lookup, insert and delete are all O(1).',
        },
        {
          heading: 'Collisions happen',
          text: 'Two keys can land in one bucket. Python chains them — the walk gets longer, but lookups stay correct.',
        },
        {
          heading: 'dict idioms',
          text: 'counts.get(ch, 0) + 1, "k" in d and d.items() — the everyday frequency-counting toolkit.',
        },
        {
          heading: 'Sets = keys only',
          text: 'A set is a dict without values: unique items, O(1) membership, union |, intersection &.',
        },
        {
          heading: 'Hashable rules',
          text: 'Keys must be immutable: strings, numbers and tuples qualify — lists and dicts are not hashable.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Buckets & collisions',
      caption: 'Five buckets, seven keys — watch key % 5 assign homes and chaining absorb the pile-up in bucket 2.',
      preset: 'array',
      initial: {
        note: 'A hash table with 5 buckets. A key\u2019s home is key % 5 — hashing is just arithmetic.',
        cells: [
          { value: '—', state: 'dim', sub: 'bucket 0' },
          { value: '—', state: 'dim', sub: 'bucket 1' },
          { value: '—', state: 'dim', sub: 'bucket 2' },
          { value: '—', state: 'dim', sub: 'bucket 3' },
          { value: '—', state: 'dim', sub: 'bucket 4' },
        ],
      },
      steps: [
        {
          note: 'Insert 12: 12 % 5 = 2 → bucket 2. One hash, one write — O(1).',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '—', state: 'dim', sub: 'bucket 1' },
            { value: '12', state: 'active', sub: 'bucket 2' },
            { value: '—', state: 'dim', sub: 'bucket 3' },
            { value: '—', state: 'dim', sub: 'bucket 4' },
          ],
        },
        {
          note: 'Insert 7: 7 % 5 = 2 → collision! The bucket chains them: 12 → 7.',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '—', state: 'dim', sub: 'bucket 1' },
            { value: '12 → 7', state: 'compare', sub: 'bucket 2' },
            { value: '—', state: 'dim', sub: 'bucket 3' },
            { value: '—', state: 'dim', sub: 'bucket 4' },
          ],
        },
        {
          note: 'Insert 22: 22 % 5 = 2 again — third tenant. Chain: 12 → 7 → 22.',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '—', state: 'dim', sub: 'bucket 1' },
            { value: '12 → 7 → 22', state: 'compare', sub: 'bucket 2' },
            { value: '—', state: 'dim', sub: 'bucket 3' },
            { value: '—', state: 'dim', sub: 'bucket 4' },
          ],
        },
        {
          note: 'Insert 41: 41 % 5 = 1 → bucket 1 gets its first key.',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '41', state: 'active', sub: 'bucket 1' },
            { value: '12 → 7 → 22', state: 'idle', sub: 'bucket 2' },
            { value: '—', state: 'dim', sub: 'bucket 3' },
            { value: '—', state: 'dim', sub: 'bucket 4' },
          ],
        },
        {
          note: 'Insert 19: 19 % 5 = 4 → bucket 4.',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '41', state: 'idle', sub: 'bucket 1' },
            { value: '12 → 7 → 22', state: 'idle', sub: 'bucket 2' },
            { value: '—', state: 'dim', sub: 'bucket 3' },
            { value: '19', state: 'active', sub: 'bucket 4' },
          ],
        },
        {
          note: 'Insert 8: 8 % 5 = 3 → bucket 3. Only bucket 0 is still empty.',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '41', state: 'idle', sub: 'bucket 1' },
            { value: '12 → 7 → 22', state: 'idle', sub: 'bucket 2' },
            { value: '8', state: 'active', sub: 'bucket 3' },
            { value: '19', state: 'idle', sub: 'bucket 4' },
          ],
        },
        {
          note: 'Lookup 22: hash to bucket 2, walk the chain: 12? no. 7? no. 22? yes — found in 3 steps.',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '41', state: 'idle', sub: 'bucket 1' },
            { value: '12 → 7 → 22', state: 'compare', sub: 'bucket 2' },
            { value: '8', state: 'idle', sub: 'bucket 3' },
            { value: '19', state: 'idle', sub: 'bucket 4' },
          ],
          output: ['22 found in bucket 2 (3 hops)'],
        },
        {
          note: 'Lookup 5: 5 % 5 = 0 → bucket 0 is empty — a miss costs exactly one look.',
          cells: [
            { value: '—', state: 'compare', sub: 'bucket 0' },
            { value: '41', state: 'idle', sub: 'bucket 1' },
            { value: '12 → 7 → 22', state: 'idle', sub: 'bucket 2' },
            { value: '8', state: 'idle', sub: 'bucket 3' },
            { value: '19', state: 'idle', sub: 'bucket 4' },
          ],
          output: ['22 found in bucket 2 (3 hops)', '5 missing — bucket 0 empty'],
        },
        {
          note: 'Average O(1): one hash plus a short walk. Worst case — every key collides into one bucket — degrades to O(n).',
          cells: [
            { value: '—', state: 'dim', sub: 'bucket 0' },
            { value: '41', state: 'done', sub: 'bucket 1' },
            { value: '12 → 7 → 22', state: 'done', sub: 'bucket 2' },
            { value: '8', state: 'done', sub: 'bucket 3' },
            { value: '19', state: 'done', sub: 'bucket 4' },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'One lookup, staged',
      caption: 'What happens between d[key] and the answer — five stages, mostly arithmetic.',
      stages: [
        {
          id: 'hash',
          label: 'Hash the key',
          sub: '"mi" → 190',
          detail: 'A hash function turns any key into a big integer — same key, same integer, every time.',
        },
        {
          id: 'mod',
          label: 'Fold to a bucket',
          sub: '190 % 5 = 0',
          detail: 'The modulo pins the huge number into table range: bucket = hash(key) % table_size.',
        },
        {
          id: 'probe',
          label: 'Probe the bucket',
          sub: 'walk the chain',
          detail: 'If several keys landed here (a collision), the bucket chains them — compare keys one by one.',
        },
        {
          id: 'cmp',
          label: 'Compare keys',
          sub: 'equal? found',
          detail: 'The hash gets you to the neighbourhood; the key comparison confirms the exact entry.',
        },
        {
          id: 'ret',
          label: 'Return — O(1)*',
          sub: '* average case',
          detail: 'One hash plus a short walk. If all n keys collide into one bucket, the walk degrades to O(n).',
        },
      ],
      finalLabel: 'value',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A frequency counter built on dict.get — then the classic seen-dict that finds a pair in one pass.',
      programs: [
        {
          file: 'freq.py',
          code: `word = "mammal"

counts = {}
for ch in word:
    counts[ch] = counts.get(ch, 0) + 1

print(counts)
print(max(counts, key=counts.get))`,
          steps: [
            { line: 1, scope: 'main', explain: 'word = "mammal" — six letters to count.', vars: [{ name: 'word', value: '"mammal"' }] },
            { line: 3, scope: 'main', explain: 'counts starts as an empty hash table: letter → frequency.', vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: '{}' }] },
            { line: 4, scope: 'main', explain: "ch = 'm' — first letter.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: '{}' }, { name: 'ch', value: "'m'" }] },
            { line: 5, scope: 'main', explain: "get('m', 0) finds nothing → 0 + 1 = 1. A missing key is free with get.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 1}" }, { name: 'ch', value: "'m'" }] },
            { line: 4, scope: 'main', explain: "ch = 'a'.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 1}" }, { name: 'ch', value: "'a'" }] },
            { line: 5, scope: 'main', explain: "'a' is new too → 1.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 1, 'a': 1}" }, { name: 'ch', value: "'a'" }] },
            { line: 4, scope: 'main', explain: "ch = 'm' again — the key already exists.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 1, 'a': 1}" }, { name: 'ch', value: "'m'" }] },
            { line: 5, scope: 'main', explain: "get('m', 0) returns 1 this time → 1 + 1 = 2.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 2, 'a': 1}" }, { name: 'ch', value: "'m'" }] },
            { line: 4, scope: 'main', explain: "ch = 'm' — third 'm'.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 2, 'a': 1}" }, { name: 'ch', value: "'m'" }] },
            { line: 5, scope: 'main', explain: "'m' climbs to 3.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 3, 'a': 1}" }, { name: 'ch', value: "'m'" }] },
            { line: 4, scope: 'main', explain: "ch = 'a' — second 'a'.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 3, 'a': 1}" }, { name: 'ch', value: "'a'" }] },
            { line: 5, scope: 'main', explain: "'a' climbs to 2.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 3, 'a': 2}" }, { name: 'ch', value: "'a'" }] },
            { line: 4, scope: 'main', explain: "ch = 'l' — the last letter.", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 3, 'a': 2}" }, { name: 'ch', value: "'l'" }] },
            { line: 5, scope: 'main', explain: "'l' lands at 1. Every letter was hashed, counted, done — O(n).", vars: [{ name: 'word', value: '"mammal"' }, { name: 'counts', value: "{'m': 3, 'a': 2, 'l': 1}" }, { name: 'ch', value: "'l'" }] },
            { line: 7, scope: 'main', explain: 'Printing preserves insertion order (Python 3.7+).', vars: [{ name: 'counts', value: "{'m': 3, 'a': 2, 'l': 1}" }], out: "{'m': 3, 'a': 2, 'l': 1}" },
            { line: 8, scope: 'main', explain: 'max() ranked by counts.get — the most frequent key wins.', vars: [{ name: 'counts', value: "{'m': 3, 'a': 2, 'l': 1}" }], out: 'm' },
          ],
        },
        {
          file: 'pairs.py',
          code: `bills = [8, 13, 4, 7, 11]
target = 15

seen = {}
for i, x in enumerate(bills):
    if target - x in seen:
        print(seen[target - x], i)
        break
    seen[x] = i`,
          steps: [
            { line: 1, scope: 'main', explain: 'Five bill amounts — looking for two that sum to the target.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }] },
            { line: 2, scope: 'main', explain: 'target = 15.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }] },
            { line: 4, scope: 'main', explain: 'seen maps value → index of an entry already walked past.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{}' }] },
            { line: 5, scope: 'main', explain: 'i = 0, x = 8 — first entry.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{}' }, { name: 'i', value: '0' }, { name: 'x', value: '8' }] },
            { line: 6, scope: 'main', explain: '15 - 8 = 7 — is 7 in seen? Not yet.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{}' }, { name: 'i', value: '0' }, { name: 'x', value: '8' }] },
            { line: 9, scope: 'main', explain: 'Remember 8 with its index — O(1) dict write.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0}' }, { name: 'i', value: '0' }, { name: 'x', value: '8' }] },
            { line: 5, scope: 'main', explain: 'i = 1, x = 13.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0}' }, { name: 'i', value: '1' }, { name: 'x', value: '13' }] },
            { line: 6, scope: 'main', explain: '15 - 13 = 2 — 2 in seen? No.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0}' }, { name: 'i', value: '1' }, { name: 'x', value: '13' }] },
            { line: 9, scope: 'main', explain: 'Remember 13.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1}' }, { name: 'i', value: '1' }, { name: 'x', value: '13' }] },
            { line: 5, scope: 'main', explain: 'i = 2, x = 4.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1}' }, { name: 'i', value: '2' }, { name: 'x', value: '4' }] },
            { line: 6, scope: 'main', explain: '15 - 4 = 11 — 11 in seen? No.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1}' }, { name: 'i', value: '2' }, { name: 'x', value: '4' }] },
            { line: 9, scope: 'main', explain: 'Remember 4. Three entries seen, still no partner.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1, 4: 2}' }, { name: 'i', value: '2' }, { name: 'x', value: '4' }] },
            { line: 5, scope: 'main', explain: 'i = 3, x = 7.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1, 4: 2}' }, { name: 'i', value: '3' }, { name: 'x', value: '7' }] },
            { line: 6, scope: 'main', explain: '15 - 7 = 8 — and 8 IS in seen! The partner was found before it was needed.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1, 4: 2}' }, { name: 'i', value: '3' }, { name: 'x', value: '7' }] },
            { line: 7, scope: 'main', explain: 'seen[8] is index 0, current index is 3 — print the pair.', vars: [{ name: 'bills', value: '[8, 13, 4, 7, 11]' }, { name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1, 4: 2}' }, { name: 'i', value: '3' }, { name: 'x', value: '7' }], out: '0 3' },
            { line: 8, scope: 'main', explain: 'break — indexes 0 and 3 give 8 + 7 = 15, found in one O(n) pass.', vars: [{ name: 'target', value: '15' }, { name: 'seen', value: '{8: 0, 13: 1, 4: 2}' }, { name: 'i', value: '3' }, { name: 'x', value: '7' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Set intersection',
      caption: 'Two grocery lists as sets — the intersection is one O(1) probe per item of the smaller scan.',
      preset: 'grid',
      initial: {
        note: 'Two grocery lists as sets. Intersection = items present in BOTH. Scan set A and probe set B for each item.',
        rows: [
          [
            { value: 'milk', state: 'idle' },
            { value: 'eggs', state: 'idle' },
            { value: 'bread', state: 'idle' },
            { value: 'jam', state: 'idle' },
          ],
          [
            { value: 'bread', state: 'idle' },
            { value: 'jam', state: 'idle' },
            { value: 'tea', state: 'idle' },
            { value: 'rice', state: 'idle' },
          ],
          [
            { value: '—', state: 'dim' },
            { value: '—', state: 'dim' },
            { value: '—', state: 'dim' },
            { value: '—', state: 'dim' },
          ],
        ],
        rowHeaders: ['set A', 'set B', 'A & B'],
        colHeaders: ['slot 0', 'slot 1', 'slot 2', 'slot 3'],
      },
      steps: [
        {
          note: 'milk — is it in set B? B = {bread, jam, tea, rice}: no. One probe, one miss.',
          rows: [
            [
              { value: 'milk', state: 'compare' },
              { value: 'eggs', state: 'idle' },
              { value: 'bread', state: 'idle' },
              { value: 'jam', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'idle' },
              { value: 'jam', state: 'idle' },
              { value: 'tea', state: 'idle' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'eggs — not in B either. Two probes, two misses, zero cost so far.',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'compare' },
              { value: 'bread', state: 'idle' },
              { value: 'jam', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'idle' },
              { value: 'jam', state: 'idle' },
              { value: 'tea', state: 'idle' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'bread — yes! Set membership is a single O(1) hash probe.',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'dim' },
              { value: 'bread', state: 'compare' },
              { value: 'jam', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'compare' },
              { value: 'jam', state: 'idle' },
              { value: 'tea', state: 'idle' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'bread lands in A & B.',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'dim' },
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'idle' },
              { value: 'tea', state: 'idle' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'jam — in B too!',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'dim' },
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'compare' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'compare' },
              { value: 'tea', state: 'idle' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'jam joins the intersection.',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'dim' },
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: 'tea', state: 'idle' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'Scan of A complete: A & B = {bread, jam} — 4 probes, 2 hits, O(len(A)) total.',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'dim' },
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: 'tea', state: 'idle' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
          output: ['A & B = {bread, jam}'],
        },
        {
          note: 'Sanity check from B\u2019s side: tea — is it in A? No — correctly excluded.',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'dim' },
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: 'tea', state: 'compare' },
              { value: 'rice', state: 'idle' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
        },
        {
          note: 'rice — in A? No. Both stay out; the intersection holds at {bread, jam}.',
          rows: [
            [
              { value: 'milk', state: 'dim' },
              { value: 'eggs', state: 'dim' },
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: 'tea', state: 'dim' },
              { value: 'rice', state: 'dim' },
            ],
            [
              { value: 'bread', state: 'done' },
              { value: 'jam', state: 'done' },
              { value: '—', state: 'dim' },
              { value: '—', state: 'dim' },
            ],
          ],
          output: ['A & B = {bread, jam}', '4 probes, 2 hits — O(len(A))'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Overwrites, dedupe and a safe lookup — trace each line.',
      file: 'predict.py',
      hint: 'Assigning to an existing key overwrites, never duplicates. A set keeps one copy of each value. get() never raises.',
      code: `d = {1: "a", 2: "b"}
d[2] = "c"
d[3] = "d"
s = {1, 2, 2, 3, 3}
print(len(d))
print(len(s))
print(1 in s)
print(d.get(9, "none"))`,
      output: ['3', '3', 'True', 'none'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'hash(key)', right: 'Any key → a big stable integer — the address finder' },
        { left: 'key % buckets', right: 'Folds the hash into a slot inside the table' },
        { left: 'collision', right: 'Two keys landing in one bucket — chaining keeps both' },
        { left: 'd.get(k, dflt)', right: 'Lookup with a default — no KeyError on a miss' },
        { left: 'O(1) average', right: 'One hash plus a short walk per lookup' },
        { left: 'set', right: 'A dict without values — unique items, pure membership' },
        { left: '[1, 2] as key', right: 'Unhashable — lists cannot be dict keys, tuples can' },
        { left: 'x in s', right: 'Membership test: O(1) on a set, O(n) on a list' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'dict and set give O(1) average lookups — the workhorse of Python problem solving.',
        'key % buckets (or hash(key)) picks the slot; collisions chain inside the same bucket.',
        'counts.get(ch, 0) + 1 is the idiom for frequency counting without KeyError.',
        'A seen-set or seen-dict finds duplicates, pairs and cycles in a single pass.',
        'Keys must be hashable: strings, numbers, tuples — not lists or dicts.',
        'Worst case, all keys collide into one bucket and lookups degrade to O(n).',
      ],
    },
  ],
};
