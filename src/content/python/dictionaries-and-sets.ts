import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'dictionaries-and-sets',
  title: 'Dictionaries and Sets',
  description:
    'Store data under meaningful keys and collect unique items — the two structures Python reaches for daily.',
  sections: [
    {
      kind: 'intro',
      title: 'Look things up by name',
      lead: 'Dictionaries map keys to values for instant lookups; sets store each unique item exactly once.',
      points: [
        {
          heading: 'Dict = Key to Value',
          text: '{"Ada": 36} stores a pair; ages["Ada"] fetches the value in one hop.',
        },
        {
          heading: 'Keys Are Unique',
          text: 'Writing to an existing key overwrites it; a brand-new key is simply added.',
        },
        {
          heading: 'in Checks Membership',
          text: '"Ben" in ages asks if the key exists — sets answer the same question for their items.',
        },
        {
          heading: 'Sets Deduplicate',
          text: '{1, 2, 2, 3} collapses to {1, 2, 3} — duplicates are impossible in a set.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Dicts grow, sets deduplicate',
      caption: 'Add and overwrite dict keys, then watch a set swallow duplicates without growing.',
      programs: [
        {
          file: 'dict.py',
          code: `ages = {"Ada": 36, "Ben": 19}

ages["Cleo"] = 7
print(ages["Ada"])
print("Ben" in ages)

ages["Ben"] = 20
print(ages["Ben"])
print(len(ages))`,
          steps: [
            { line: 1, explain: 'ages starts with two key-value pairs — each key maps to one value.', scope: 'main', vars: [{ name: 'ages', value: "{'Ada': 36, 'Ben': 19}" }] },
            { line: 3, explain: 'The key "Cleo" is not in the dict yet, so a new pair is added.', scope: 'main', vars: [{ name: 'ages', value: "{'Ada': 36, 'Ben': 19, 'Cleo': 7}" }] },
            { line: 4, explain: 'Reading by key is a one-hop lookup: ages["Ada"] gives 36.', scope: 'main', vars: [{ name: 'ages', value: "{'Ada': 36, 'Ben': 19, 'Cleo': 7}" }], out: '36' },
            { line: 5, explain: 'in asks whether the KEY exists — "Ben" does, so True.', scope: 'main', vars: [{ name: 'ages', value: "{'Ada': 36, 'Ben': 19, 'Cleo': 7}" }], out: 'True' },
            { line: 7, explain: 'Assigning to an existing key overwrites: Ben is now 20.', scope: 'main', vars: [{ name: 'ages', value: "{'Ada': 36, 'Ben': 20, 'Cleo': 7}" }] },
            { line: 8, explain: 'The lookup returns the updated value.', scope: 'main', vars: [{ name: 'ages', value: "{'Ada': 36, 'Ben': 20, 'Cleo': 7}" }], out: '20' },
            { line: 9, explain: 'len counts pairs — three keys, three values.', scope: 'main', vars: [{ name: 'ages', value: "{'Ada': 36, 'Ben': 20, 'Cleo': 7}" }], out: '3' },
            { line: 9, explain: 'The program ends.', scope: 'main' },
          ],
        },
        {
          file: 'tags.py',
          code: `tags = {"py", "web"}
tags.add("fun")
tags.add("py")

print(len(tags))
print("web" in tags)`,
          steps: [
            { line: 1, explain: 'tags starts as a set with two unique items.', scope: 'main', vars: [{ name: 'tags', value: "{'py', 'web'}" }] },
            { line: 2, explain: 'add("fun") inserts a new item — the set grows.', scope: 'main', vars: [{ name: 'tags', value: "{'py', 'web', 'fun'}" }] },
            { line: 3, explain: 'add("py") finds "py" already present — the set stays exactly the same.', scope: 'main', vars: [{ name: 'tags', value: "{'py', 'web', 'fun'}" }] },
            { line: 5, explain: 'len counts unique items: three.', scope: 'main', vars: [{ name: 'tags', value: "{'py', 'web', 'fun'}" }], out: '3' },
            { line: 6, explain: 'Membership check on a set: "web" is in there.', scope: 'main', vars: [{ name: 'tags', value: "{'py', 'web', 'fun'}" }], out: 'True' },
            { line: 6, explain: 'The program ends.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'A dictionary lookup',
      caption: 'Before reading ages[key], good code asks whether the key exists — follow the two paths.',
      nodes: [
        { id: 'start', label: 'Start lookup', x: 450, y: 55, shape: 'round' },
        { id: 'haskey', label: 'key in ages ?', x: 450, y: 170, shape: 'diamond' },
        { id: 'read', label: 'Read the value', x: 770, y: 170, shape: 'rect' },
        { id: 'add', label: 'Add default', sub: 'ages[key] = 0', x: 130, y: 170, shape: 'rect' },
        { id: 'use', label: 'Use the value', x: 450, y: 320, shape: 'rect' },
        { id: 'end', label: 'Done', x: 450, y: 440, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'haskey' },
        { from: 'haskey', to: 'read', label: 'yes' },
        { from: 'haskey', to: 'add', label: 'no' },
        { from: 'read', to: 'use' },
        { from: 'add', to: 'use' },
        { from: 'use', to: 'end' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the dict and set tools',
      caption: 'Click a snippet, then click what it gives you.',
      pairs: [
        { left: '{"a": 1}', right: 'A dict — each key maps to one value' },
        { left: 'ages["Ada"]', right: 'Reads the value stored under the key "Ada"' },
        { left: '"x" in ages', right: 'True only if "x" is an existing key' },
        { left: '{1, 2, 3}', right: 'A set — unique items, duplicates removed' },
        { left: 'len(d)', right: 'Counts pairs in a dict or items in a set' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'An overwrite and a collapsing set — what survives?',
      file: 'stock.py',
      hint: 'Writing to an existing key overwrites it. A set keeps each value once — three identical "pen"s collapse into one.',
      code: `stock = {"pen": 4, "book": 2}
stock["pen"] = stock["pen"] + 3

bag = {"pen", "pen", "pen"}
print(stock["pen"])
print(len(bag))
print("pen" in bag)`,
      output: ['7', '1', 'True'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A dict maps each key to one value; ages["Ada"] is a one-hop lookup.',
        'Assigning to a new key adds it; assigning to an existing key overwrites.',
        'KeyError is what you get for reading a key that was never added.',
        'Sets keep unique items only — adding a duplicate changes nothing.',
        'in works on both: keys of a dict, items of a set.',
      ],
    },
  ],
};
