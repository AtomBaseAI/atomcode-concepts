import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-dsa-and-c-setup',
  title: 'Introduction to DSA and C++ Setup',
  description:
    'Meet data structures and algorithms, compile your first C++ program, and watch a max-scan sweep six quiz scores.',
  sections: [
    {
      kind: 'intro',
      title: 'The big picture',
      lead: 'A data structure organizes data, an algorithm works on it, and C++ is the language that lets you touch both directly.',
      points: [
        {
          heading: 'Data structure',
          text: 'A way to organize data so questions get answered fast. An array keeps scores side by side; a linked list chains them node by node.',
        },
        {
          heading: 'Algorithm',
          text: 'A precise recipe of steps. Finding the largest of six scores takes exactly five comparisons — countable and predictable.',
        },
        {
          heading: 'Why C++',
          text: 'You control the memory: arrays, pointers and references have no interpreter hiding the cost. Contests and interviews love that.',
        },
        {
          heading: 'The build cycle',
          text: 'Edit, preprocess, compile, link, run — five stages between your text file and a running program. The pipeline below animates each one.',
        },
        {
          heading: 'Course arc',
          text: 'Twenty topics from arrays to graphs. Each one pairs a structure with the algorithms that make it shine.',
        },
      ],
      timeline: [
        { tag: '1843', title: 'First algorithm', text: 'Ada Lovelace writes a step-by-step routine for the Analytical Engine — before any computer exists.' },
        { tag: '1972', title: 'C is born', text: 'Dennis Ritchie creates C at Bell Labs — fast, close to the metal, and soon everywhere.' },
        { tag: '1985', title: 'C++ arrives', text: 'Bjarne Stroustrup ships "C with Classes" as C++ — objects, references and later the STL.' },
        { tag: 'today', title: 'Interview gatekeeper', text: 'DSA is still the standard filter in tech interviews, and C++ is the lingua franca of contests.' },
      ],
    },
    {
      kind: 'algoviz',
      title: 'First algorithm: max',
      caption: 'One pointer walks, one pointer remembers the champion — the simplest algorithm you will ever write.',
      preset: 'array',
      initial: {
        note: 'Six quiz scores and one question: which is biggest? max starts as a[0] = 64 and i starts at 1.',
        cells: [
          { value: '64', sub: '0' },
          { value: '71', sub: '1' },
          { value: '58', sub: '2' },
          { value: '90', sub: '3' },
          { value: '77', sub: '4' },
          { value: '83', sub: '5' },
        ],
        pointers: [
          { index: 0, label: 'max' },
          { index: 1, label: 'i' },
        ],
      },
      steps: [
        {
          note: 'i = 1 — peek at a[1] = 71.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'compare', sub: '1' },
            { value: '58', sub: '2' },
            { value: '90', sub: '3' },
            { value: '77', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'max' },
            { index: 1, label: 'i' },
          ],
        },
        {
          note: '71 > 64 — a new champion. max = 71.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', sub: '2' },
            { value: '90', sub: '3' },
            { value: '77', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'max' },
            { index: 2, label: 'i' },
          ],
        },
        {
          note: 'i = 2 — peek at a[2] = 58.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'compare', sub: '2' },
            { value: '90', sub: '3' },
            { value: '77', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'max' },
            { index: 2, label: 'i' },
          ],
        },
        {
          note: '58 < 71 — the champion keeps its crown.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', sub: '3' },
            { value: '77', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'max' },
            { index: 3, label: 'i' },
          ],
        },
        {
          note: 'i = 3 — peek at a[3] = 90.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', state: 'compare', sub: '3' },
            { value: '77', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 1, label: 'max' },
            { index: 3, label: 'i' },
          ],
        },
        {
          note: '90 > 71 — new champion! max = 90 at index 3.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', state: 'done', sub: '3' },
            { value: '77', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 3, label: 'max' },
            { index: 4, label: 'i' },
          ],
        },
        {
          note: 'i = 4 — peek at a[4] = 77.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', state: 'done', sub: '3' },
            { value: '77', state: 'compare', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 3, label: 'max' },
            { index: 4, label: 'i' },
          ],
        },
        {
          note: '77 < 90 — no change.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', state: 'done', sub: '3' },
            { value: '77', state: 'done', sub: '4' },
            { value: '83', sub: '5' },
          ],
          pointers: [
            { index: 3, label: 'max' },
            { index: 5, label: 'i' },
          ],
        },
        {
          note: 'i = 5 — peek at a[5] = 83, the last candidate.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', state: 'done', sub: '3' },
            { value: '77', state: 'done', sub: '4' },
            { value: '83', state: 'compare', sub: '5' },
          ],
          pointers: [
            { index: 3, label: 'max' },
            { index: 5, label: 'i' },
          ],
        },
        {
          note: '83 < 90 — no change. Every cell has now been examined.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', state: 'done', sub: '3' },
            { value: '77', state: 'done', sub: '4' },
            { value: '83', state: 'done', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'max' }],
        },
        {
          note: 'One pass, six looks, five comparisons — a linear algorithm. The largest score is 90 at index 3.',
          cells: [
            { value: '64', state: 'done', sub: '0' },
            { value: '71', state: 'done', sub: '1' },
            { value: '58', state: 'done', sub: '2' },
            { value: '90', state: 'done', sub: '3' },
            { value: '77', state: 'done', sub: '4' },
            { value: '83', state: 'done', sub: '5' },
          ],
          pointers: [{ index: 3, label: 'found', tone: 'good' }],
          output: ['max = 90'],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From code to run',
      caption: 'Five stages sit between the text you type and the program that runs — click each stage for its job.',
      stages: [
        {
          id: 'edit',
          label: 'Edit',
          sub: 'main.cpp',
          detail: 'You write source code in a text editor. The compiler has not seen it yet — nothing executes.',
        },
        {
          id: 'prep',
          label: 'Preprocess',
          sub: '#include <iostream>',
          detail: 'Every #include pastes the header text in place, and macros expand. One translation unit comes out.',
        },
        {
          id: 'compile',
          label: 'Compile',
          sub: 'main.cpp → main.o',
          detail: 'The compiler checks syntax and translates your C++ into machine code for this one file — the object file.',
        },
        {
          id: 'link',
          label: 'Link',
          sub: 'main.o + libraries',
          detail: 'The linker stitches your object files together with library code (like cout) into one executable.',
        },
        {
          id: 'run',
          label: 'Run',
          sub: './a.out',
          detail: 'The operating system loads the executable into memory and hands control to main(). Output appears.',
        },
      ],
      finalLabel: 'output',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A first program that reads and computes, then a swap that shows C++ references in action.',
      programs: [
        {
          file: 'average.cpp',
          code: `#include <iostream>
using namespace std;

int main() {
    double a, b, c;
    cout << "enter three numbers: ";
    cin >> a >> b >> c;
    double sum = a + b + c;
    double avg = sum / 3;

    cout << "sum = " << sum << endl;
    cout << "avg = " << avg << endl;
    return 0;
}`,
          steps: [
            { line: 4, explain: 'main begins — execution always starts here.', scope: 'main', vars: [] },
            { line: 5, explain: 'Three double slots are reserved, all uninitialized for now.', scope: 'main', vars: [{ name: 'a', value: '?' }, { name: 'b', value: '?' }, { name: 'c', value: '?' }] },
            { line: 6, explain: 'A prompt is printed — no endl, so the cursor stays on the same line.', scope: 'main', vars: [{ name: 'a', value: '?' }, { name: 'b', value: '?' }, { name: 'c', value: '?' }], out: 'enter three numbers: ' },
            { line: 7, explain: 'The user types 7.5 10.5 9 — cin >> fills all three doubles in one statement.', scope: 'main', vars: [{ name: 'a', value: '7.5' }, { name: 'b', value: '10.5' }, { name: 'c', value: '9' }] },
            { line: 8, explain: 'sum = 7.5 + 10.5 + 9 = 27 — doubles add with full precision.', scope: 'main', vars: [{ name: 'a', value: '7.5' }, { name: 'b', value: '10.5' }, { name: 'c', value: '9' }, { name: 'sum', value: '27' }] },
            { line: 9, explain: 'avg = 27 / 3 = 9 — because sum is a double, this is real division, not chopped.', scope: 'main', vars: [{ name: 'a', value: '7.5' }, { name: 'b', value: '10.5' }, { name: 'c', value: '9' }, { name: 'sum', value: '27' }, { name: 'avg', value: '9' }] },
            { line: 11, explain: 'Print the sum. A double holding a whole number prints without a decimal point.', scope: 'main', vars: [{ name: 'sum', value: '27' }, { name: 'avg', value: '9' }], out: 'sum = 27' },
            { line: 12, explain: 'Print the average.', scope: 'main', vars: [{ name: 'sum', value: '27' }, { name: 'avg', value: '9' }], out: 'avg = 9' },
            { line: 13, explain: 'return 0 tells the operating system the program succeeded.', scope: 'main', vars: [{ name: 'sum', value: '27' }, { name: 'avg', value: '9' }] },
          ],
        },
        {
          file: 'swap.cpp',
          code: `#include <iostream>
using namespace std;

void swapVals(int &x, int &y) {
    int temp = x;
    x = y;
    y = temp;
}

int main() {
    int pens = 3, books = 7;
    swapVals(pens, books);
    cout << pens << " " << books << endl;
    return 0;
}`,
          steps: [
            { line: 4, explain: 'The & in the parameters makes x and y references — aliases of the caller variables, not copies.', scope: 'global', vars: [] },
            { line: 11, explain: 'pens = 3 and books = 7 — the values we want exchanged.', scope: 'main', vars: [{ name: 'pens', value: '3' }, { name: 'books', value: '7' }] },
            { line: 12, explain: 'swapVals(pens, books) — a frame opens where x IS pens and y IS books.', scope: 'swapVals', vars: [{ name: 'x', value: '3 (pens)' }, { name: 'y', value: '7 (books)' }] },
            { line: 5, explain: 'temp = x = 3 — hold the old value before it is overwritten.', scope: 'swapVals', vars: [{ name: 'x', value: '3 (pens)' }, { name: 'y', value: '7 (books)' }, { name: 'temp', value: '3' }] },
            { line: 6, explain: 'x = y — writing through the reference changes pens itself to 7.', scope: 'swapVals', vars: [{ name: 'x', value: '7 (pens)' }, { name: 'y', value: '7 (books)' }, { name: 'temp', value: '3' }] },
            { line: 7, explain: 'y = temp — books becomes 3. The exchange is complete.', scope: 'swapVals', vars: [{ name: 'x', value: '7 (pens)' }, { name: 'y', value: '3 (books)' }, { name: 'temp', value: '3' }] },
            { line: 13, explain: 'Back in main the caller variables really changed — prints 7 then 3.', scope: 'main', vars: [{ name: 'pens', value: '7' }, { name: 'books', value: '3' }], out: '7 3' },
            { line: 14, explain: 'return 0 — references made a two-way street out of a function call.', scope: 'main', vars: [{ name: 'pens', value: '7' }, { name: 'books', value: '3' }] },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Memory & pointers',
      caption: 'A pointer does not hold a value — it holds an address. Spin the scene and watch the arrow retarget.',
      preset: 'pointer',
      labels: ['x = 42', 'y = 17'],
      script: [
        { action: 'point', index: 0, note: 'ptr = &x — the pointer stores the ADDRESS of x, not a copy of 42.' },
        { action: 'point', index: 1, note: 'ptr = &y — one assignment retargets the arrow to y = 17.' },
        { action: 'point', index: 0, note: '*ptr follows the arrow and reads 42 — that is dereferencing.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Integer division and modulo split 130 seconds into clock parts.',
      file: 'predict.cpp',
      hint: '130 / 60 is 2 — integer division chops the fraction. % keeps the leftover: 130 % 60 is 10.',
      code: `#include <iostream>
using namespace std;

int main() {
    int total = 130;
    int minutes = total / 60;
    int seconds = total % 60;

    cout << minutes << ":" << seconds << endl;
    cout << "diff = " << seconds - minutes << endl;
    return 0;
}`,
      output: ['2:10', 'diff = 8'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: ';', right: 'Every C++ statement ends with one — miss it and the compiler stops' },
        { left: 'cout <<', right: 'The output operator — streams values out to the console' },
        { left: 'main()', right: 'The entry point — execution always starts here' },
        { left: 'double', right: 'Floating-point type: 7.5 keeps its half where int would chop it' },
        { left: '& reference', right: 'A nickname for an existing variable — writing through it edits the original' },
        { left: 'pointer', right: 'Stores the memory ADDRESS of another variable, e.g. p = &x' },
        { left: 'compile', right: 'Translate C++ text into machine code before anything can run' },
        { left: 'algorithm', right: 'A finite, precise sequence of steps that solves a problem' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A data structure organizes data; an algorithm is the recipe that works on it.',
        'C++ compiles straight to machine code — you pay only for what you write.',
        'Edit → preprocess → compile → link → run is the full build cycle.',
        'cout << streams values out; cin >> streams values in.',
        'References (&) are aliases — a swap through them changes the caller variables.',
        'Every statement ends with a semicolon; every program starts at main().',
      ],
    },
  ],
};
