import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-dsa-and-python-setup',
  title: 'Introduction to DSA and Python Setup',
  description:
    'Watch an accumulator turn three marks into an average, then follow CPython from source to bytecode to running code.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'DSA is two decisions at once: the steps (algorithm) and the container (data structure). Python gives you both with the least ceremony.',
      points: [
        {
          heading: 'Why DSA matters',
          text: 'A 10,000-name contact list: a linear scan checks 10,000 names; sorted data + binary search needs 14. Same data, different structure — hundreds of times less work.',
        },
        {
          heading: 'Python’s slot',
          text: 'Readable syntax keeps the focus on the algorithm: lists, dicts and sets ship built in — no headers, no manual memory.',
        },
        {
          heading: 'Dynamic typing',
          text: 'marks = 90 then marks = "great" — no complaint. The type rides with the value, not the name; checks happen at run time.',
        },
        {
          heading: 'How CPython runs it',
          text: 'Source compiles to bytecode; the Python virtual machine executes it. The first run caches bytecode in __pycache__ so later imports start faster.',
        },
        {
          heading: 'Two ways to run',
          text: 'The REPL answers one-liners instantly; anything you will run twice belongs in a .py file you can edit and re-run.',
        },
      ],
      timeline: [
        { tag: 'source', title: 'you type it', text: 'Plain UTF-8 text — statements and expressions. No braces: indentation is the grammar.' },
        { tag: 'bytecode', title: 'CPython compiles', text: 'The .py file becomes compact bytecode; a cached .pyc lands in __pycache__.' },
        { tag: 'runtime', title: 'the PVM loops', text: 'The virtual machine executes bytecode instructions one by one — this is the “interpreter” doing real work.' },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Average, step by step',
      caption: 'One accumulator, three marks — the loop shape behind most list algorithms.',
      preset: 'array',
      initial: {
        note: 'Three exam marks sit in a Python list. total starts at 0 — the accumulator is empty. We want the average.',
        cells: [
          { value: '70', sub: '0' },
          { value: '80', sub: '1' },
          { value: '90', sub: '2' },
        ],
        pointers: [{ index: 0, label: 'm' }],
      },
      steps: [
        {
          note: 'The loop grabs the first mark: m = 70.',
          cells: [
            { value: '70', state: 'active', sub: '0' },
            { value: '80', sub: '1' },
            { value: '90', sub: '2' },
          ],
        },
        {
          note: 'total = 0 + 70 = 70. One element down.',
          cells: [
            { value: '70', state: 'done', sub: '0' },
            { value: '80', sub: '1' },
            { value: '90', sub: '2' },
          ],
          output: ['total = 70'],
        },
        {
          note: 'Next mark: m = 80.',
          cells: [
            { value: '70', state: 'done', sub: '0' },
            { value: '80', state: 'active', sub: '1' },
            { value: '90', sub: '2' },
          ],
          pointers: [{ index: 1, label: 'm' }],
        },
        {
          note: 'total = 70 + 80 = 150. The accumulator just remembers.',
          cells: [
            { value: '70', state: 'done', sub: '0' },
            { value: '80', state: 'done', sub: '1' },
            { value: '90', sub: '2' },
          ],
          output: ['total = 70', 'total = 150'],
        },
        {
          note: 'Last mark: m = 90.',
          cells: [
            { value: '70', state: 'done', sub: '0' },
            { value: '80', state: 'done', sub: '1' },
            { value: '90', state: 'active', sub: '2' },
          ],
          pointers: [{ index: 2, label: 'm' }],
        },
        {
          note: 'total = 150 + 90 = 240 — every cell visited exactly once.',
          cells: [
            { value: '70', state: 'done', sub: '0' },
            { value: '80', state: 'done', sub: '1' },
            { value: '90', state: 'done', sub: '2' },
          ],
          output: ['total = 70', 'total = 150', 'total = 240'],
        },
        {
          note: 'len(marks) is 3 — the list stores its own length, no terminator to hunt for.',
        },
        {
          note: 'average = total / len(marks) = 240 / 3 = 80.0. Python answers with a float even when the division is clean.',
          output: ['total = 70', 'total = 150', 'total = 240', 'average = 80.0'],
        },
        {
          note: 'One clean pass: each cell touched once, O(n). Every list algorithm you meet this course starts from this shape.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Inside CPython',
      caption: 'From the text you typed to values on the screen — five stages, all automatic.',
      stages: [
        {
          id: 'source',
          label: 'source.py',
          sub: 'UTF-8 text',
          detail: 'It all starts as text: names, numbers, indentation. Nothing runs yet — syntax errors are caught in the next two stages.',
        },
        {
          id: 'tokens',
          label: 'tokenize',
          sub: 'names, keywords, literals',
          detail: 'The lexer chops the file into tokens: NAME marks, OP =, NUMBER 70. Indentation is measured here and becomes block structure.',
        },
        {
          id: 'ast',
          label: 'parse → AST',
          sub: 'a tree of statements',
          detail: 'Tokens assemble into an abstract syntax tree. A for-loop becomes a node; its body hangs off it as children. Syntax errors die at this door.',
        },
        {
          id: 'bytecode',
          label: 'compile',
          sub: 'bytecode + .pyc cache',
          detail: 'The AST compiles to compact bytecode. CPython caches a .pyc file in __pycache__, so the next run of an unchanged module skips ahead.',
        },
        {
          id: 'pvm',
          label: 'PVM executes',
          sub: 'the evaluation loop',
          detail: 'The Python virtual machine pops instructions, pushes values and calls built-ins. This loop — not line-by-line re-parsing — is what “interpreted” really means.',
        },
      ],
      finalLabel: 'output',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A first real program twice over: an accumulator for the average, then a receipt with a conditional.',
      programs: [
        {
          file: 'average.py',
          code: `marks = [70, 80, 90]
total = 0
for m in marks:
    total = total + m
average = total / len(marks)
print("total:", total)
print("average:", average)`,
          steps: [
            { line: 1, explain: 'A list literal: three marks, indexed 0, 1, 2.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }] },
            { line: 2, explain: 'total starts at 0 — the accumulator pattern.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }, { name: 'total', value: '0' }] },
            { line: 3, explain: 'First turn of the loop: m = 70.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }, { name: 'total', value: '0' }, { name: 'm', value: '70' }] },
            { line: 4, explain: 'total = 0 + 70 = 70.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }, { name: 'total', value: '70' }, { name: 'm', value: '70' }] },
            { line: 3, explain: 'The loop hands us the next mark: m = 80.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }, { name: 'total', value: '70' }, { name: 'm', value: '80' }] },
            { line: 4, explain: 'total = 70 + 80 = 150.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }, { name: 'total', value: '150' }, { name: 'm', value: '80' }] },
            { line: 3, explain: 'Last mark: m = 90.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }, { name: 'total', value: '150' }, { name: 'm', value: '90' }] },
            { line: 4, explain: 'total = 150 + 90 = 240 — every element visited once.', scope: 'module', vars: [{ name: 'marks', value: '[70, 80, 90]' }, { name: 'total', value: '240' }, { name: 'm', value: '90' }] },
            { line: 5, explain: 'average = 240 / 3 = 80.0. One / always returns a float in Python 3.', scope: 'module', vars: [{ name: 'total', value: '240' }, { name: 'm', value: '90' }, { name: 'average', value: '80.0' }] },
            { line: 6, explain: 'print takes two arguments and joins them with a space.', scope: 'module', vars: [{ name: 'total', value: '240' }, { name: 'average', value: '80.0' }], out: 'total: 240' },
            { line: 7, explain: '80.0 prints with the .0 — floats keep their costume.', scope: 'module', vars: [{ name: 'total', value: '240' }, { name: 'average', value: '80.0' }], out: 'average: 80.0' },
          ],
        },
        {
          file: 'checkout.py',
          code: `item = "coffee"
qty = 3
price = 4
subtotal = qty * price
if subtotal > 10:
    discount = 2
    subtotal = subtotal - discount
print(qty, item, subtotal)`,
          steps: [
            { line: 1, explain: 'A string value — the type lives with the value, not the name.', scope: 'module', vars: [{ name: 'item', value: '"coffee"' }] },
            { line: 2, explain: 'qty = 3 — rebind the same style, any type allowed.', scope: 'module', vars: [{ name: 'item', value: '"coffee"' }, { name: 'qty', value: '3' }] },
            { line: 3, explain: 'price = 4.', scope: 'module', vars: [{ name: 'item', value: '"coffee"' }, { name: 'qty', value: '3' }, { name: 'price', value: '4' }] },
            { line: 4, explain: 'subtotal = 3 * 4 = 12.', scope: 'module', vars: [{ name: 'item', value: '"coffee"' }, { name: 'qty', value: '3' }, { name: 'price', value: '4' }, { name: 'subtotal', value: '12' }] },
            { line: 5, explain: '12 > 10 is True — the if-branch runs.', scope: 'module', vars: [{ name: 'qty', value: '3' }, { name: 'price', value: '4' }, { name: 'subtotal', value: '12' }] },
            { line: 6, explain: 'discount = 2.', scope: 'module', vars: [{ name: 'qty', value: '3' }, { name: 'price', value: '4' }, { name: 'subtotal', value: '12' }, { name: 'discount', value: '2' }] },
            { line: 7, explain: 'subtotal = 12 - 2 = 10.', scope: 'module', vars: [{ name: 'qty', value: '3' }, { name: 'price', value: '4' }, { name: 'subtotal', value: '10' }, { name: 'discount', value: '2' }] },
            { line: 9, explain: 'print with commas joins everything with single spaces.', scope: 'module', vars: [{ name: 'qty', value: '3' }, { name: 'subtotal', value: '10' }], out: '3 coffee 10' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'A list in memory',
      caption: 'Python lists are ordered slots of references — write, read, overwrite in place.',
      preset: 'array',
      labels: ['?', '?', '?'],
      script: [
        { action: 'write', index: 0, value: '70', note: 'marks[0] = 70 — the first mark lands in slot 0. Indexing starts at 0.' },
        { action: 'write', index: 1, value: '80', note: 'marks[1] = 80 — the list object keeps its references in one contiguous row.' },
        { action: 'write', index: 2, value: '90', note: 'marks[2] = 90 — three slots, one list object, name marks pointing at it.' },
        { action: 'highlight', index: 1, note: 'marks[1] reads straight back by index — no scanning needed, access is O(1).' },
        { action: 'write', index: 1, value: '85', note: 'Lists are mutable: marks[1] = 85 overwrites the slot in place — no new list required.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Arithmetic, a conditional and print — trace it before you run it.',
      file: 'predict.py',
      hint: '3 * 4.5 is 13.5, the if shaves 2 off, and / vs // is not involved here. print(qty, "items") joins with a space.',
      code: `qty = 3
price = 4.5
total = qty * price
if total > 10:
    total = total - 2
print(total)
print(qty, "items")`,
      output: ['11.5', '3 items'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'algorithm', right: 'Step-by-step recipe: input → rules → output' },
        { left: 'data structure', right: 'How data is organised so the operations you need are cheap' },
        { left: 'dynamic typing', right: 'A name can hold 90 today and "great" tomorrow — the type rides with the value' },
        { left: 'venv', right: 'python -m venv .venv, then activate — an isolated interpreter per project' },
        { left: 'bytecode', right: 'Compact instructions CPython compiles source into; cached as .pyc in __pycache__' },
        { left: 'REPL', right: 'Read-Eval-Print Loop — type a line, see the result instantly' },
        { left: 'list', right: 'Ordered, mutable sequence indexed from 0 — Python’s everyday container' },
        { left: 'accumulator', right: 'Start at 0, add each element in the loop — total = total + m' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'An algorithm is the steps; a data structure is the container — DSA is choosing both deliberately.',
        'Python is dynamically typed: values carry types, names do not.',
        'CPython compiles source to bytecode, then a virtual machine runs it — interpreted does not mean re-read line by line.',
        'A virtual environment keeps each project’s dependencies isolated; activate it before you work.',
        'REPL for experiments, .py files for anything you will run twice.',
        'The accumulator loop — start at 0, add each element — is the seed of nearly every list algorithm ahead.',
      ],
    },
  ],
};
