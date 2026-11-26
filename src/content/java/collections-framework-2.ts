import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'collections-framework-2',
  title: 'Collections Framework 2',
  description:
    'Keys, buckets and no duplicates — put and get your way through HashMap and HashSet in one interactive tour.',
  sections: [
    {
      kind: 'intro',
      title: 'Look things up by key',
      lead: 'A HashMap maps each key to exactly one value; a HashSet is the same machinery holding keys only — and never a duplicate.',
      points: [
        {
          heading: 'HashMap = dictionary',
          text: 'put(key, value) stores, get(key) looks up — no scanning, the key decides where to look.',
        },
        {
          heading: 'Keys are unique',
          text: 'put with an existing key REPLACES its value. One key, one entry, always.',
        },
        {
          heading: 'hashCode finds buckets',
          text: 'The key is hashed into a bucket index; equals() settles ties inside the bucket.',
        },
        {
          heading: 'HashSet = keys only',
          text: 'add(x) quietly does nothing if x is already present — duplicates simply cannot exist.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Inside one put() call',
      caption: 'What map.put("pen", 9) does under the hood, stage by stage.',
      stages: [
        {
          id: 'hash',
          label: 'hashCode()',
          sub: 'key to int',
          detail: 'The key object turns into an int: "pen".hashCode() spreads keys across the map.',
        },
        {
          id: 'index',
          label: 'bucket index',
          sub: 'hash & 15',
          detail: 'The hash is folded onto the table size to pick one of the internal buckets.',
        },
        {
          id: 'bucket',
          label: 'bucket',
          sub: 'a labelled drawer',
          detail: 'Each bucket holds entries whose hashes landed there — most buckets stay tiny.',
        },
        {
          id: 'equals',
          label: 'equals()',
          sub: 'same key?',
          detail: 'If the bucket already contains an equal key, its value is replaced instead of added.',
        },
        {
          id: 'store',
          label: 'store',
          sub: 'key + value',
          detail: 'Otherwise the new key-value pair joins the bucket — put returns the old value or null.',
        },
      ],
      finalLabel: 'map updated',
    },
    {
      kind: 'stepper',
      title: 'Scores and a picky set',
      caption: 'Tab one: replacing a value under an existing key. Tab two: a HashSet swallowing a duplicate.',
      programs: [
        {
          file: 'ScoreDemo.java',
          code: `import java.util.HashMap;

public class ScoreDemo {
    public static void main(String[] args) {
        HashMap<String, Integer> scores = new HashMap<>();
        scores.put("Ana", 90);
        scores.put("Bo", 85);
        scores.put("Ana", 95);
        System.out.println(scores.get("Ana"));
        System.out.println(scores.size());
    }
}`,
          steps: [
            { line: 4, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 5, explain: 'An empty HashMap — String keys on the left, Integer values on the right.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{}' }] },
            { line: 6, explain: 'put("Ana", 90) — "Ana" is hashed to find its bucket, then the pair is stored.', scope: 'main', vars: [{ name: 'scores', value: '{Ana=90}' }] },
            { line: 7, explain: 'put("Bo", 85) — a second key lands in its own bucket.', scope: 'main', vars: [{ name: 'scores', value: '{Ana=90, Bo=85}' }] },
            { line: 8, explain: 'put("Ana", 95) — the key already exists, so its value is REPLACED, not duplicated.', scope: 'main', vars: [{ name: 'scores', value: '{Ana=95, Bo=85}' }] },
            { line: 9, explain: 'get("Ana") hashes the key, jumps to its bucket and returns the stored value.', scope: 'main', out: '95', vars: [{ name: 'scores', value: '{Ana=95, Bo=85}' }] },
            { line: 10, explain: 'size() counts entries — replacing a value never adds one.', scope: 'main', out: '2', vars: [{ name: 'scores', value: '{Ana=95, Bo=85}' }] },
            { line: 11, explain: 'main ends.', scope: 'main' },
            { line: 12, explain: 'The JVM exits.', scope: 'JVM' },
          ],
        },
        {
          file: 'PickDemo.java',
          code: `import java.util.HashSet;

public class PickDemo {
    public static void main(String[] args) {
        HashSet<Integer> picks = new HashSet<>();
        picks.add(1);
        picks.add(2);
        picks.add(2);
        System.out.println(picks);
        System.out.println(picks.size());
    }
}`,
          steps: [
            { line: 4, explain: 'A second demo: a HashSet keeps unique values only.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 5, explain: 'An empty set.', scope: 'main', vars: [{ name: 'picks', value: '[]' }] },
            { line: 6, explain: 'add(1) — 1 is new, so it joins the set.', scope: 'main', vars: [{ name: 'picks', value: '[1]' }] },
            { line: 7, explain: 'add(2) — also new, also joins.', scope: 'main', vars: [{ name: 'picks', value: '[1, 2]' }] },
            { line: 8, explain: 'add(2) again — the set already holds 2, so nothing changes. No error, no duplicate.', scope: 'main', vars: [{ name: 'picks', value: '[1, 2]' }] },
            { line: 9, explain: 'Printing the set shows each value exactly once.', scope: 'main', out: '[1, 2]', vars: [{ name: 'picks', value: '[1, 2]' }] },
            { line: 10, explain: 'size() says 2 — three add() calls, two survivors.', scope: 'main', out: '2', vars: [{ name: 'picks', value: '[1, 2]' }] },
            { line: 11, explain: 'main ends.', scope: 'main' },
            { line: 12, explain: 'The JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Map and set moves',
      caption: 'Match each call to its job.',
      pairs: [
        { left: 'map.put(k, v)', right: 'Store v under key k; replace if k already exists' },
        { left: 'map.get(k)', right: 'Look up the value stored under key k' },
        { left: 'set.add(x)', right: 'Add x only if it is not already present' },
        { left: 'keySet()', right: 'All keys of the map, returned as a Set' },
        { left: 'containsKey(k)', right: 'True if the map has an entry for k' },
      ],
    },
    {
      kind: 'predict',
      title: 'The replacement pen',
      caption: 'One key, written twice — what survives?',
      file: 'StockDemo.java',
      code: `import java.util.HashMap;

public class StockDemo {
    public static void main(String[] args) {
        HashMap<String, Integer> stock = new HashMap<>();
        stock.put("pen", 4);
        stock.put("pen", 9);
        stock.put("bag", 2);
        System.out.println(stock.get("pen"));
        System.out.println(stock.size());
    }
}`,
      output: ['9', '2'],
      hint: 'The second put("pen", ...) REPLACES the 4 — the map still holds exactly two entries.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'HashMap gives instant lookup because the key decides where its entry lives.',
        'putting an existing key replaces its value — keys are always unique.',
        'HashSet is a HashMap without the values: unique elements, fast contains.',
        'Printing a map or set shows its contents, but never rely on the order.',
        'Your keys should have good hashCode() and equals() — String and Integer already do.',
      ],
    },
  ],
};
