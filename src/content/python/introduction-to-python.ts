import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-python',
  title: 'Introduction to Python',
  description:
    'Meet the language that reads like plain English — then watch your very first program run, line by line.',
  sections: [
    {
      kind: 'intro',
      title: 'Why learn Python?',
      lead: 'Python is the friendliest on-ramp into programming — clear code that runs anywhere, from laptops to supercomputers.',
      points: [
        {
          heading: 'Readable First',
          text: 'Python code looks like clear instructions — no curly braces, no semicolons; indentation does the work.',
        },
        {
          heading: 'Batteries Included',
          text: 'The standard library ships with tools for math, files, web and more — you rarely start from zero.',
        },
        {
          heading: 'Versatile',
          text: 'The same language scripts servers, trains AI models and automates boring daily chores.',
        },
        {
          heading: 'Huge Community',
          text: 'Millions of developers share libraries and answers, so help is always one search away.',
        },
      ],
      timeline: [
        { tag: '1989', title: 'A Christmas project', text: 'Guido van Rossum starts coding Python as a hobby during the holidays.' },
        { tag: '1991', title: 'Version 0.9.0', text: 'The first public release already has functions, exceptions and classes.' },
        { tag: '2000', title: 'Python 2', text: 'List comprehensions and a garbage collector arrive; Python goes mainstream.' },
        { tag: '2008', title: 'Python 3', text: 'A cleaner, redesigned language — today every beginner starts here.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How Python code runs',
      caption: 'Press Run and follow hello.py on its journey — notice there is no separate compile step like in C or Java.',
      stages: [
        {
          id: 'source',
          label: 'Source Code',
          sub: 'hello.py',
          detail: 'You write plain-text Python in a .py file. Nothing needs to be built before you can run it.',
        },
        {
          id: 'interp',
          label: 'Interpreter',
          sub: 'python3 hello.py',
          detail: 'The python3 command reads your file top to bottom. There is no separate compile step to run — Python handles it for you.',
        },
        {
          id: 'bytecode',
          label: 'Bytecode',
          sub: '.pyc cache',
          detail: 'Behind the scenes your code is compiled into bytecode, a compact intermediate form. Imported modules are cached as .pyc files in __pycache__ folders.',
        },
        {
          id: 'pvm',
          label: 'Python VM',
          sub: 'PVM executes',
          detail: 'The Python Virtual Machine (PVM) executes the bytecode instruction by instruction — this loop is the heart of CPython.',
        },
        {
          id: 'output',
          label: 'Output',
          sub: 'console',
          detail: 'print writes to the console and the script ends. No .exe or binary was ever produced — just source in, output out.',
        },
      ],
      finalLabel: 'No build step needed',
    },
    {
      kind: 'stepper',
      title: 'Run your first program',
      caption: 'Press play and watch every line execute — variables appear in memory and output builds in the console.',
      programs: [
        {
          file: 'hello.py',
          code: `# my first Python program
name = "Ada"
age = 36
pi = 3.14159

print("Hello, Python!")
print(f"{name} is {age} years old")
print(f"pi is about {pi:.2f}")`,
          steps: [
            { line: 1, explain: 'Comments starting with # are skipped — the interpreter ignores this line.', scope: 'main', vars: [] },
            { line: 2, explain: 'A name is born: name now points to the text "Ada" — a str.', scope: 'main', vars: [{ name: 'name', value: "'Ada'" }] },
            { line: 3, explain: 'age points to the whole number 36 — an int.', scope: 'main', vars: [{ name: 'name', value: "'Ada'" }, { name: 'age', value: '36' }] },
            { line: 4, explain: 'pi points to 3.14159 — a float, for numbers with a decimal point.', scope: 'main', vars: [{ name: 'name', value: "'Ada'" }, { name: 'age', value: '36' }, { name: 'pi', value: '3.14159' }] },
            { line: 6, explain: 'print writes the text and moves the cursor to a new line.', scope: 'main', vars: [{ name: 'name', value: "'Ada'" }, { name: 'age', value: '36' }, { name: 'pi', value: '3.14159' }], out: 'Hello, Python!' },
            { line: 7, explain: 'The f-string fills {name} and {age} with the current values before printing.', scope: 'main', vars: [{ name: 'name', value: "'Ada'" }, { name: 'age', value: '36' }, { name: 'pi', value: '3.14159' }], out: 'Ada is 36 years old' },
            { line: 8, explain: 'The format {pi:.2f} rounds pi to two decimal places.', scope: 'main', vars: [{ name: 'name', value: "'Ada'" }, { name: 'age', value: '36' }, { name: 'pi', value: '3.14159' }], out: 'pi is about 3.14' },
            { line: 8, explain: 'No closing brace, no return — when Python reaches the bottom of the file, the program simply ends.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the Python tools',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'python3', right: 'The command that runs your .py files with the interpreter' },
        { left: '.py file', right: 'A plain-text source file you edit — no build step needed' },
        { left: 'PEP 8', right: 'The official style guide that keeps Python code readable' },
        { left: 'REPL', right: 'The interactive shell (type python3 alone) for quick experiments' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'What will this program print? Type your guess — one line per line — then check yourself.',
      file: 'guess.py',
      hint: 'An f-string fills its braces with the current values. Multiplying a string by 3 repeats it three times.',
      code: `language = "Python"
year = 1991
age = 2025 - year

print(f"{language} turns {age} this year!")
print(language * 3)`,
      output: ['Python turns 34 this year!', 'PythonPythonPython'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'python3 runs your .py file directly — there is no separate compile step.',
        'Internally: source → bytecode (.pyc) → executed by the Python VM (PVM).',
        'Variables need no type declarations: name = "Ada" just works.',
        'f-strings like f"Hi {name}" inject values into text.',
        'Typing python3 with no file opens the REPL for quick experiments; PEP 8 keeps your style clean.',
      ],
    },
  ],
};
