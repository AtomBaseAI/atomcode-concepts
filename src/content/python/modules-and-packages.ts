import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'modules-and-packages',
  title: 'Modules and Packages',
  description:
    'Split code into files you can reuse: import math and random, then write a module of your own and import it back.',
  sections: [
    {
      kind: 'intro',
      title: 'One file, many tools',
      lead: 'A module is just a .py file — Python lets you pull any file of tools into any other file with a single word: import.',
      points: [
        {
          heading: 'One Job per File',
          text: 'A module is a plain .py file; group related functions and constants in it and import them anywhere.',
        },
        {
          heading: 'Batteries Included',
          text: 'math, random, datetime, re — the standard library ships hundreds of ready-made modules.',
        },
        {
          heading: 'Dot Access',
          text: 'import math gives you a namespace: math.sqrt, math.pi — no clashes with your own names.',
        },
        {
          heading: 'Import Once',
          text: 'A module runs only the first time it is imported; after that Python reuses the cached copy.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'What happens at import?',
      caption: 'Press Run and follow import mytools — a lot happens before the first tool is usable.',
      stages: [
        {
          id: 'see',
          label: 'import line',
          detail: 'Python reaches import math or from mytools import greet and needs the named module right away.',
        },
        {
          id: 'find',
          label: 'Find module',
          detail: 'Python searches sys.path: the current folder first, then the standard library, then installed packages.',
        },
        {
          id: 'run',
          label: 'Run once',
          detail: 'The module file executes top to bottom — its defs and constants are created. This happens only the FIRST time.',
        },
        {
          id: 'cache',
          label: 'Cache it',
          detail: 'The finished module object is stored in sys.modules, so a second import never re-runs the file.',
        },
        {
          id: 'bind',
          label: 'Bind name',
          detail: 'The name (math, or just greet) is bound in your file — ready for dot access or direct calls.',
        },
      ],
      finalLabel: 'one module, one run',
    },
    {
      kind: 'stepper',
      title: 'Write a module, then import it',
      caption: 'Tab one is a module you wrote; tab two imports it. Watch mytools.py run exactly once, on import.',
      programs: [
        {
          file: 'mytools.py',
          code: `# mytools.py — your first module
PI = 3.14

def area(radius):
    return PI * radius * radius

def greet(name):
    return "Hello, " + name + "!"`,
          steps: [
            { line: 1, explain: 'A comment names the file — modules are ordinary .py files you can open and read.', scope: 'mytools', vars: [] },
            { line: 2, explain: 'PI = 3.14 creates a module-level constant — anything imported can read mytools.PI.', scope: 'mytools', vars: [{ name: 'PI', value: '3.14' }] },
            { line: 4, explain: 'def area stores the function for later — the body does not run during import.', scope: 'mytools', vars: [{ name: 'PI', value: '3.14' }, { name: 'area', value: 'function' }] },
            { line: 7, explain: 'def greet is stored the same way — every top-level def becomes a module attribute.', scope: 'mytools', vars: [{ name: 'PI', value: '3.14' }, { name: 'area', value: 'function' }, { name: 'greet', value: 'function' }] },
            { line: 7, explain: 'The file is fully loaded: mytools.PI, mytools.area and mytools.greet now exist for importers.', scope: 'mytools', vars: [{ name: 'PI', value: '3.14' }, { name: 'area', value: 'function' }, { name: 'greet', value: 'function' }] },
          ],
        },
        {
          file: 'app.py',
          code: `import math
from mytools import greet

score = math.sqrt(16)
print(score)
hello = greet("Ada")
print(hello)
print(math.pi)`,
          steps: [
            { line: 1, explain: 'import math — Python finds the standard-library module and binds the name math here.', scope: 'main', vars: [] },
            { line: 2, explain: 'from mytools import greet — mytools.py runs top to bottom ONCE, then just greet is bound.', scope: 'main', vars: [] },
            { line: 4, explain: 'math.sqrt(16) computes 4.0 — the module name is the prefix, the dot reaches inside.', scope: 'main', vars: [{ name: 'score', value: '4.0' }] },
            { line: 5, explain: 'print shows the computed square root.', scope: 'main', vars: [{ name: 'score', value: '4.0' }], out: '4.0' },
            { line: 6, explain: 'greet("Ada") — the imported function runs exactly like a local one.', scope: 'greet', vars: [{ name: 'name', value: "'Ada'" }] },
            { line: 7, explain: 'Back in main, print(hello) shows the greeting from your own module.', scope: 'main', vars: [{ name: 'score', value: '4.0' }, { name: 'hello', value: "'Hello, Ada!'" }], out: 'Hello, Ada!' },
            { line: 8, explain: 'math carries many tools — pi is one of its constants, printed at full precision.', scope: 'main', vars: [{ name: 'score', value: '4.0' }, { name: 'hello', value: "'Hello, Ada!'" }], out: '3.141592653589793' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the import forms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'import math', right: 'Loads the whole module — call tools as math.sqrt(...)' },
        { left: 'from math import sqrt', right: 'Brings one tool in, callable as sqrt(...) directly' },
        { left: 'import random', right: 'Adds dice rolls, shuffles and other chance tools' },
        { left: 'mytools.py', right: 'Any .py file next to yours can be imported by its name' },
        { left: '__pycache__', right: 'Folder where Python caches imported modules as bytecode' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One import for chance, one for math — and a seed that fixes the dice.',
      file: 'dice.py',
      hint: 'random.seed(1) locks the dice: the same seed always produces the same rolls. Then sqrt of that number is printed at full precision.',
      code: `import random
import math

random.seed(1)
roll = random.randint(1, 6)
print(roll)
print(math.sqrt(roll))`,
      output: ['2', '1.4142135623730951'],
    },
    {
      kind: 'flow',
      title: 'Where does import look?',
      caption: 'Python checks its cache before touching the disk — and never re-runs a module it already loaded.',
      nodes: [
        { id: 'start', label: 'import mytools', x: 450, y: 60, shape: 'round' },
        { id: 'check', label: 'in sys.modules?', x: 450, y: 190, shape: 'diamond' },
        { id: 'cached', label: 'reuse cached copy', x: 740, y: 190, shape: 'rect' },
        { id: 'search', label: 'search sys.path', x: 450, y: 330, shape: 'rect' },
        { id: 'load', label: 'run file, cache it', x: 450, y: 450, shape: 'rect' },
        { id: 'bind', label: 'bind the name', x: 740, y: 330, shape: 'rect' },
        { id: 'end', label: 'ready to use', x: 740, y: 450, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'check' },
        { from: 'check', to: 'cached', label: 'yes' },
        { from: 'check', to: 'search', label: 'no' },
        { from: 'cached', to: 'bind' },
        { from: 'search', to: 'load' },
        { from: 'load', to: 'bind' },
        { from: 'bind', to: 'end' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A module is any .py file; import it by its file name, without the .py.',
        'import math keeps tools namespaced under math. — from math import sqrt brings one tool in directly.',
        'Module code runs exactly once, on the first import; later imports reuse the sys.modules cache.',
        'random.seed(n) makes chance deterministic: same seed, same rolls.',
        'Your own files are importable too — bundles of modules in folders are called packages.',
      ],
    },
  ],
};
