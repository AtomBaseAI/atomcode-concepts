import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-c',
  title: 'Introduction to C Programming',
  description: 'Meet the mother of modern languages — and watch exactly how your source code becomes a running program.',
  sections: [
    {
      kind: 'intro',
      title: 'Why start with C?',
      lead: 'C is small, fast and close to the hardware. Learning it teaches you how computers really work.',
      points: [
        { heading: 'Fast & Lean', text: 'C compiles directly to machine code — no interpreter, no runtime overhead.' },
        { heading: 'Close to Hardware', text: 'You control memory directly with pointers — great for understanding machines.' },
        { heading: 'The Mother Tongue', text: 'Python, Java, C++ and Linux itself are built in C or inspired by it.' },
        { heading: 'Everywhere', text: 'Operating systems, embedded devices, games engines — C runs the world quietly.' },
      ],
      timeline: [
        { tag: '1972', title: 'Born at Bell Labs', text: 'Dennis Ritchie creates C while rebuilding UNIX.' },
        { tag: '1978', title: 'The K&R Book', text: '"The C Programming Language" becomes the classic reference.' },
        { tag: '1989', title: 'ANSI C', text: 'C is standardized as C89 — portable across compilers.' },
        { tag: '1999', title: 'C99', text: 'Comments with //, new types and inline functions arrive.' },
        { tag: '2011', title: 'C11', text: 'Modern memory model and threading support.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'From source to binary',
      caption: 'Press Run and watch how gcc turns your text file into a program the CPU can execute.',
      stages: [
        { id: 'src', label: 'Source Code', sub: 'hello.c', detail: 'You write plain text C code in hello.c. To the computer it is just characters — it cannot run yet.' },
        { id: 'cpp', label: 'Preprocessor', sub: 'expands #include', detail: 'The preprocessor pastes header files (like stdio.h) into your code and expands #define macros.' },
        { id: 'gcc', label: 'Compiler', sub: 'gcc', detail: 'The compiler checks syntax and translates your C into assembly language for the CPU.' },
        { id: 'as', label: 'Assembler', sub: 'object file', detail: 'The assembler turns assembly into machine code stored in an object file (hello.o).' },
        { id: 'ld', label: 'Linker', sub: 'links libraries', detail: 'The linker glues your object file with libraries (like printf) into one executable.' },
        { id: 'exe', label: 'Executable', sub: './hello', detail: 'The final binary is ready. The OS loads it into memory and the CPU executes it instruction by instruction.' },
      ],
      finalLabel: 'hello runs on the CPU',
    },
    {
      kind: 'flow',
      title: 'Execution flow of hello.c',
      caption: 'Every C program follows this simple path through the operating system.',
      nodes: [
        { id: 'start', label: 'OS loads program', x: 450, y: 60, shape: 'round' },
        { id: 'main', label: 'main() starts', sub: 'entry point', x: 450, y: 180, shape: 'rect' },
        { id: 'stmts', label: 'Statements run', sub: 'printf, math...', x: 450, y: 300, shape: 'rect' },
        { id: 'ret', label: 'return 0', sub: 'success', x: 450, y: 420, shape: 'rect' },
      ],
      edges: [
        { from: 'start', to: 'main' },
        { from: 'main', to: 'stmts' },
        { from: 'stmts', to: 'ret' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Run your first C program',
      caption: 'Press play — watch each line execute, variables appear in memory and printf writes to the console.',
      programs: [
        {
          file: 'hello.c',
          code: `#include <stdio.h>

int main(void) {
    int age = 20;
    printf("Hello, C World!\\n");
    printf("Age next year: %d\\n", age + 1);
    return 0;
}`,
          steps: [
            { line: 1, explain: 'Before compiling, the preprocessor pastes in stdio.h — it declares printf.', scope: 'preprocess' },
            { line: 3, explain: 'The OS calls main() — every C program starts here.', scope: 'main', vars: [] },
            { line: 4, explain: 'An int box named age is allocated on the stack and filled with 20.', scope: 'main', vars: [{ name: 'age', value: '20' }] },
            { line: 5, explain: 'printf writes the text to the console. \\n moves the cursor to a new line.', scope: 'main', out: 'Hello, C World!' },
            { line: 6, explain: 'The %d placeholder is replaced by age + 1 = 21 before printing.', scope: 'main', vars: [{ name: 'age', value: '20' }], out: 'Age next year: 21' },
            { line: 7, explain: 'main returns 0 to the operating system — the code for "success".', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'What will this program print? Type your guess, then check.',
      file: 'warmup.c',
      hint: 'Each %d is filled left-to-right with the values after the comma.',
      code: `#include <stdio.h>

int main(void) {
    int apples = 3;
    int price = 2;
    printf("Apples: %d\\n", apples);
    printf("Total cost: %d dollars\\n", apples * price);
    return 0;
}`,
      output: ['Apples: 3', 'Total cost: 6 dollars'],
    },
    {
      kind: 'match',
      title: 'Match the C building blocks',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: '#include <stdio.h>', right: 'Brings in printf and scanf declarations' },
        { left: 'main()', right: 'The function where every C program starts' },
        { left: 'printf', right: 'Prints formatted text to the console' },
        { left: 'return 0', right: 'Signals success back to the operating system' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'C programs are compiled: source → preprocessor → compiler → assembler → linker → executable.',
        'main() is the entry point; return 0 signals success.',
        'Variables are typed boxes in memory, like int age = 20.',
        'printf uses %d placeholders to inject values into text.',
      ],
    },
  ],
};
