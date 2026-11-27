import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'hashing-and-hashmap',
  title: 'Hashing and HashMap',
  description:
    'Follow a key through hashCode into its bucket, watch chains grow on collisions, and see a rehash in action.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the hash map',
      lead: 'A hash map turns a key into a number, a number into a bucket, and a bucket into O(1) lookups — on average. Collisions and load factor are the two things that keep it honest.',
      points: [
        {
          heading: 'The hash idea',
          text: 'key.hashCode() gives a spread-out 32-bit int; the map folds it into a bucket with (n - 1) & hash. Same key, same bucket, every time.',
        },
        {
          heading: 'Buckets & chains',
          text: 'Two keys can land in one bucket — a collision. Java chains them in a list inside the bucket and compares with equals().',
        },
        {
          heading: 'Cost math',
          text: 'One hash plus one short chain is O(1) on average. If every key collides into one bucket, lookups degrade to O(n).',
        },
        {
          heading: 'Load factor 0.75',
          text: 'When size passes capacity × 0.75, HashMap resizes to double the buckets and re-hashes every key.',
        },
        {
          heading: 'Map vs Set',
          text: 'HashMap stores key → value pairs; HashSet is the same machinery with only keys. Both rely on hashCode and equals.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Buckets & collisions',
      caption: 'h(k) = k % 7 — watch keys scatter, chains absorb collisions, and a lookup walk a chain.',
      preset: 'array',
      initial: {
        note: 'Seven buckets, h(k) = k % 7, all empty. Keys 49, 15, 8, 30, 23, 41, 12 are waiting to be inserted.',
        cells: [
          { value: '·', sub: '0' },
          { value: '·', sub: '1' },
          { value: '·', sub: '2' },
          { value: '·', sub: '3' },
          { value: '·', sub: '4' },
          { value: '·', sub: '5' },
          { value: '·', sub: '6' },
        ],
      },
      steps: [
        { note: 'put(49): 49 % 7 = 0 — bucket 0. One hash, one slot, done.', cells: [{ value: '49', state: 'active', sub: '0' }, { value: '·', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '·', sub: '6' }] },
        { note: 'put(15): 15 % 7 = 1 — bucket 1.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15', state: 'active', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '·', sub: '6' }] },
        { note: 'put(8): 8 % 7 = 1 too — COLLISION. The chain becomes 15 → 8.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'compare', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '·', sub: '6' }] },
        { note: 'put(30): 30 % 7 = 2 — bucket 2.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'done', sub: '1' }, { value: '30', state: 'active', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '·', sub: '6' }] },
        { note: 'put(23): 23 % 7 = 2 — another collision, chain 30 → 23.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'done', sub: '1' }, { value: '30 · 23', state: 'compare', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '·', sub: '6' }] },
        { note: 'put(41): 41 % 7 = 6 — bucket 6.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'done', sub: '1' }, { value: '30 · 23', state: 'done', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '41', state: 'active', sub: '6' }] },
        { note: 'put(12): 12 % 7 = 5 — bucket 5.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'done', sub: '1' }, { value: '30 · 23', state: 'done', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '12', state: 'active', sub: '5' }, { value: '41', state: 'done', sub: '6' }] },
        { note: '7 keys in 7 buckets — load factor 1.0 is past the 0.75 trigger; a real HashMap would resize (next tab shows how).', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'done', sub: '1' }, { value: '30 · 23', state: 'done', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '12', state: 'done', sub: '5' }, { value: '41', state: 'done', sub: '6' }] },
        { note: 'get(23): 23 % 7 = 2 → open bucket 2 and walk its chain.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'done', sub: '1' }, { value: '30 · 23', state: 'compare', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '12', state: 'done', sub: '5' }, { value: '41', state: 'done', sub: '6' }] },
        { note: 'First entry 30 fails equals(); second entry 23 matches — found after 2 comparisons.', cells: [{ value: '49', state: 'done', sub: '0' }, { value: '15 · 8', state: 'done', sub: '1' }, { value: '30 · 23', state: 'done', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '12', state: 'done', sub: '5' }, { value: '41', state: 'done', sub: '6' }], output: ['23 found after 2 equals checks'] },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Key to bucket path',
      caption: 'Every get() and put() walks the same five-step road from key to value.',
      stages: [
        {
          id: 'key',
          label: 'Key "cat"',
          sub: 'the lookup key',
          detail: 'Everything starts with the key you want to store or find.',
        },
        {
          id: 'hash',
          label: 'hashCode()',
          sub: '32-bit int',
          detail: 'Java computes cat.hashCode() — a large, well-spread integer. The same key always produces the same code.',
        },
        {
          id: 'compress',
          label: '(n - 1) & hash',
          sub: 'fold into range',
          detail: 'The huge hash is masked down to a bucket number between 0 and n - 1.',
        },
        {
          id: 'bucket',
          label: 'Bucket [2]',
          sub: 'array slot',
          detail: 'The index picks one bucket of the backing array — normally a single O(1) hop.',
        },
        {
          id: 'equals',
          label: 'equals() check',
          sub: 'walk the chain',
          detail: 'If several keys collided here, each entry is compared with equals() until the right one matches.',
        },
      ],
      finalLabel: 'value 42',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Frequency counting with HashMap — then a duplicate scan with HashSet.',
      programs: [
        {
          file: 'FrequencyMap.java',
          code: `import java.util.HashMap;
import java.util.Map;

public class FrequencyMap {
    public static void main(String[] args) {
        String[] words = {"cat", "dog", "cat", "bat", "cat"};
        Map<String, Integer> count = new HashMap<>();

        for (String w : words) {
            int seen = count.getOrDefault(w, 0);
            count.put(w, seen + 1);
        }
        System.out.println(count.get("cat"));
        System.out.println(count.get("bat"));
        System.out.println(count.get("fox"));
    }
}`,
          steps: [
            { line: 6, explain: 'words has 5 strings — "cat" appears three times.', scope: 'main', vars: [{ name: 'words', value: '{cat, dog, cat, bat, cat}' }] },
            { line: 7, explain: 'count starts empty: no keys yet.', scope: 'main', vars: [{ name: 'words', value: '{cat, dog, cat, bat, cat}' }, { name: 'count', value: '{}' }] },
            { line: 9, explain: 'w = "cat" — first word.', scope: 'main', vars: [{ name: 'w', value: '"cat"' }, { name: 'count', value: '{}' }] },
            { line: 11, explain: 'getOrDefault returned 0 (not present yet), so put("cat", 1).', scope: 'main', vars: [{ name: 'w', value: '"cat"' }, { name: 'count', value: '{cat=1}' }] },
            { line: 9, explain: 'w = "dog".', scope: 'main', vars: [{ name: 'w', value: '"dog"' }, { name: 'count', value: '{cat=1}' }] },
            { line: 11, explain: 'Default 0 again → count = {cat=1, dog=1}.', scope: 'main', vars: [{ name: 'w', value: '"dog"' }, { name: 'count', value: '{cat=1, dog=1}' }] },
            { line: 9, explain: 'w = "cat" — the second visit.', scope: 'main', vars: [{ name: 'w', value: '"cat"' }, { name: 'count', value: '{cat=1, dog=1}' }] },
            { line: 10, explain: 'getOrDefault finds cat=1 — no default needed this time. seen = 1.', scope: 'main', vars: [{ name: 'w', value: '"cat"' }, { name: 'seen', value: '1' }, { name: 'count', value: '{cat=1, dog=1}' }] },
            { line: 11, explain: 'put("cat", 2) — the value is overwritten, keys never duplicate.', scope: 'main', vars: [{ name: 'w', value: '"cat"' }, { name: 'count', value: '{cat=2, dog=1}' }] },
            { line: 9, explain: 'w = "bat".', scope: 'main', vars: [{ name: 'w', value: '"bat"' }, { name: 'count', value: '{cat=2, dog=1}' }] },
            { line: 11, explain: 'put("bat", 1).', scope: 'main', vars: [{ name: 'w', value: '"bat"' }, { name: 'count', value: '{cat=2, dog=1, bat=1}' }] },
            { line: 9, explain: 'w = "cat" — the last word.', scope: 'main', vars: [{ name: 'w', value: '"cat"' }, { name: 'count', value: '{cat=2, dog=1, bat=1}' }] },
            { line: 11, explain: 'seen was 2 → put("cat", 3).', scope: 'main', vars: [{ name: 'w', value: '"cat"' }, { name: 'count', value: '{cat=3, dog=1, bat=1}' }] },
            { line: 13, explain: 'Look up "cat" → 3.', scope: 'main', vars: [{ name: 'count', value: '{cat=3, dog=1, bat=1}' }], out: '3' },
            { line: 14, explain: 'Look up "bat" → 1.', scope: 'main', vars: [{ name: 'count', value: '{cat=3, dog=1, bat=1}' }], out: '1' },
            { line: 15, explain: '"fox" was never inserted → get returns null, not an error.', scope: 'main', vars: [{ name: 'count', value: '{cat=3, dog=1, bat=1}' }], out: 'null' },
          ],
        },
        {
          file: 'FirstDuplicate.java',
          code: `import java.util.HashSet;
import java.util.Set;

public class FirstDuplicate {
    public static void main(String[] args) {
        int[] ids = {7, 3, 9, 3, 5, 7};
        Set<Integer> seen = new HashSet<>();

        for (int id : ids) {
            if (!seen.add(id)) {
                System.out.println("dup " + id);
                return;
            }
        }
        System.out.println("all unique");
    }
}`,
          steps: [
            { line: 6, explain: 'ids = {7, 3, 9, 3, 5, 7} — there is a duplicate hiding in here.', scope: 'main', vars: [{ name: 'ids', value: '{7, 3, 9, 3, 5, 7}' }] },
            { line: 7, explain: 'seen is an empty HashSet — O(1) membership tests.', scope: 'main', vars: [{ name: 'ids', value: '{7, 3, 9, 3, 5, 7}' }, { name: 'seen', value: '[]' }] },
            { line: 9, explain: 'id = 7.', scope: 'main', vars: [{ name: 'id', value: '7' }, { name: 'seen', value: '[]' }] },
            { line: 10, explain: 'add(7) returns true — 7 was new, so no duplicate.', scope: 'main', vars: [{ name: 'id', value: '7' }, { name: 'seen', value: '[7]' }] },
            { line: 9, explain: 'id = 3.', scope: 'main', vars: [{ name: 'id', value: '3' }, { name: 'seen', value: '[7]' }] },
            { line: 10, explain: 'add(3) → true; seen = [7, 3].', scope: 'main', vars: [{ name: 'id', value: '3' }, { name: 'seen', value: '[7, 3]' }] },
            { line: 9, explain: 'id = 9.', scope: 'main', vars: [{ name: 'id', value: '9' }, { name: 'seen', value: '[7, 3]' }] },
            { line: 10, explain: 'add(9) → true; seen = [7, 3, 9].', scope: 'main', vars: [{ name: 'id', value: '9' }, { name: 'seen', value: '[7, 3, 9]' }] },
            { line: 9, explain: 'id = 3 — we have been here before!', scope: 'main', vars: [{ name: 'id', value: '3' }, { name: 'seen', value: '[7, 3, 9]' }] },
            { line: 10, explain: 'add(3) returns FALSE — 3 is already in the set. The if fires.', scope: 'main', vars: [{ name: 'id', value: '3' }, { name: 'seen', value: '[7, 3, 9]' }] },
            { line: 11, explain: 'Print the culprit.', scope: 'main', vars: [{ name: 'id', value: '3' }, { name: 'seen', value: '[7, 3, 9]' }], out: 'dup 3' },
            { line: 12, explain: 'return exits main early — "all unique" never prints. One pass, O(n).', scope: 'main', vars: [{ name: 'seen', value: '[7, 3, 9]' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Resize & rehash',
      caption: 'Load 1.0 crosses the 0.75 line — the table doubles and every key finds a new home.',
      preset: 'array',
      initial: {
        note: 'Four buckets holding three entries (49, 30, 15) — load factor 3/4 = 0.75, right at the trigger.',
        cells: [
          { value: '·', sub: '0' },
          { value: '49', state: 'done', sub: '1' },
          { value: '30', state: 'done', sub: '2' },
          { value: '15', state: 'done', sub: '3' },
        ],
      },
      steps: [
        { note: 'put(22): 22 % 4 = 2 → chains onto 30. Size is now 4 of 4 — load 1.0 > 0.75 → resize!', cells: [{ value: '·', sub: '0' }, { value: '49', state: 'done', sub: '1' }, { value: '30 · 22', state: 'compare', sub: '2' }, { value: '15', state: 'done', sub: '3' }] },
        { note: 'resize(): allocate 8 buckets and re-hash every key from scratch.', cells: [{ value: '·', sub: '0' }, { value: '·', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '·', sub: '6' }, { value: '·', sub: '7' }] },
        { note: '49 % 8 = 1 — bucket 1 in the new table.', cells: [{ value: '·', sub: '0' }, { value: '49', state: 'active', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '·', sub: '6' }, { value: '·', sub: '7' }] },
        { note: '30 % 8 = 6 — a different home than before.', cells: [{ value: '·', sub: '0' }, { value: '49', state: 'done', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '30', state: 'active', sub: '6' }, { value: '·', sub: '7' }] },
        { note: '15 % 8 = 7 — bucket 7.', cells: [{ value: '·', sub: '0' }, { value: '49', state: 'done', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '30', state: 'done', sub: '6' }, { value: '15', state: 'active', sub: '7' }] },
        { note: '22 % 8 = 6 — lands beside 30 again, but now chains stay short.', cells: [{ value: '·', sub: '0' }, { value: '49', state: 'done', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '30 · 22', state: 'compare', sub: '6' }, { value: '15', state: 'done', sub: '7' }] },
        { note: 'Four entries over eight buckets — load 0.5, well under the 0.75 line.', cells: [{ value: '·', sub: '0' }, { value: '49', state: 'done', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '30 · 22', state: 'done', sub: '6' }, { value: '15', state: 'done', sub: '7' }] },
        { note: 'Same keys, new homes. Rehashing is O(n) but it buys back O(1) lookups.', cells: [{ value: '·', sub: '0' }, { value: '49', state: 'done', sub: '1' }, { value: '·', sub: '2' }, { value: '·', sub: '3' }, { value: '·', sub: '4' }, { value: '·', sub: '5' }, { value: '30 · 22', state: 'done', sub: '6' }, { value: '15', state: 'done', sub: '7' }] },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'put overwrites, get returns null for missing keys — trace each call.',
      file: 'Predict.java',
      hint: 'Putting the same key twice overwrites the value (keys stay unique). get on a missing key yields null, and size counts keys, not puts.',
      code: `import java.util.HashMap;
import java.util.Map;

public class Predict {
    public static void main(String[] args) {
        Map<String, Integer> m = new HashMap<>();
        m.put("a", 1);
        m.put("b", 2);
        m.put("a", 5);
        System.out.println(m.get("a"));
        System.out.println(m.get("c"));
        System.out.println(m.size());
    }
}`,
      output: ['5', 'null', '2'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'hashCode()', right: 'Turns a key into a spread-out int — same key, same code' },
        { left: 'bucket', right: 'One slot of the backing array, chosen by the folded hash' },
        { left: 'collision', right: 'Two keys in one bucket — resolved by chaining and equals()' },
        { left: 'load factor 0.75', right: 'Resize trigger: size > 0.75 × capacity → double the buckets' },
        { left: 'getOrDefault', right: 'Read a count with a fallback: getOrDefault(w, 0)' },
        { left: 'containsKey', right: 'O(1) membership test before you trust a lookup' },
        { left: 'add() on Set', right: 'Returns false when the element was already present' },
        { left: 'O(1) average', right: 'One hash, one bucket, one short chain' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'HashMap = hash code, fold to a bucket, compare with equals — O(1) on average.',
        'Collisions are normal; separate chaining keeps them cheap.',
        'Past load factor 0.75 the table doubles and re-hashes every key.',
        'put on an existing key overwrites; keys are always unique.',
        'get returns null (not an exception) for missing keys — containsKey avoids ambiguity.',
        'The frequency-count idiom: map.put(w, map.getOrDefault(w, 0) + 1).',
      ],
    },
  ],
};
