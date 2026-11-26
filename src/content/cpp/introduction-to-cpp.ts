import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'introduction-to-cpp',
  title: 'Introduction to C++',
  description:
    'C grows up: meet cout, classes and the STL toolbox, and watch hello.cpp travel from source text to a running program.',
  sections: [
    {
      kind: 'intro',
      title: 'Why learn C++?',
      lead: "C++ keeps all of C's raw power and adds classes, objects and a giant standard library.",
      points: [
        { heading: 'C, supercharged', text: 'Almost every C program is valid C++. C++ keeps the speed and adds features on top.' },
        { heading: 'Objects & classes', text: 'Bundle data and behaviour into your own types — the heart of this course.' },
        { heading: 'The STL toolbox', text: 'Containers like vector and algorithms like sort ship with every compiler.' },
        { heading: 'Runs everywhere', text: 'Game engines, browsers, databases — C++ dominates performance-critical software.' },
      ],
      timeline: [
        { tag: '1979', title: 'C with Classes', text: 'Bjarne Stroustrup starts adding classes to C at Bell Labs.' },
        { tag: '1985', title: 'C++ is born', text: 'The first official release ships — and the name sticks.' },
        { tag: '1998', title: 'ISO standard', text: 'C++98 becomes the first internationally standardized version.' },
        { tag: '2011', title: 'C++11', text: 'auto, lambdas and range-for drag the language into the modern era.' },
        { tag: '2014+', title: 'C++14 / 17', text: 'The language now evolves in steady three-year waves.' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How g++ builds your code',
      caption: 'Press Run and follow hello.cpp on its journey from text file to running program.',
      stages: [
        { id: 'src', label: 'Source Code', sub: 'hello.cpp', detail: 'You write plain text C++ in hello.cpp. Humans read it; the computer cannot run it yet.' },
        { id: 'pre', label: 'Preprocessor', sub: 'expands #include', detail: 'Lines starting with # are handled first — iostream and string are pasted into the file.' },
        { id: 'cc', label: 'Compiler (g++)', sub: 'checks types', detail: 'g++ checks every type and syntax rule, then translates your C++ into machine-level object code.' },
        { id: 'ld', label: 'Linker', sub: 'glues libraries', detail: 'The linker connects your code with the standard library — this is where std::cout actually lives.' },
        { id: 'exe', label: 'Executable', sub: './hello', detail: 'The finished binary. The OS loads it, main() runs and the output appears.' },
      ],
      finalLabel: './hello runs',
    },
    {
      kind: 'stepper',
      title: 'Run your first C++ program',
      caption: 'Press play — watch cout stream values out and variables appear in memory.',
      programs: [
        {
          file: 'hello.cpp',
          code: `#include <iostream>
#include <string>

int main() {
    std::string name = "Ada";
    std::cout << "Hello, " << name << "!\\n";
    int year = 1985;
    std::cout << "C++ since " << year << std::endl;
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream — it declares cout and endl.', scope: 'preprocess' },
            { line: 2, explain: 'string brings std::string, the C++ text type that manages its own memory.', scope: 'preprocess' },
            { line: 4, explain: 'The OS calls main() — every C++ program starts here.', scope: 'main', vars: [] },
            { line: 5, explain: 'name is a std::string holding "Ada" — no manual character arrays needed.', scope: 'main', vars: [{ name: 'name', value: '"Ada"' }] },
            { line: 6, explain: 'Each << streams one piece into cout, left to right.', scope: 'main', out: 'Hello, Ada!' },
            { line: 7, explain: 'year is an int — exactly like C.', scope: 'main', vars: [{ name: 'name', value: '"Ada"' }, { name: 'year', value: '1985' }] },
            { line: 8, explain: '<< chains text and numbers freely; endl ends the line.', scope: 'main', out: 'C++ since 1985' },
            { line: 9, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match C to its C++ cousin',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'printf', right: "C's formatted print — C++ prefers std::cout" },
        { left: 'struct', right: 'Data grouping in C; C++ structs can also have methods' },
        { left: 'malloc / free', right: "C's manual memory tools — C++ adds new / delete" },
        { left: 'std::cout', right: 'C++ streamed output, chained with <<' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two cout lines — what do they print? Type your guess, then check.',
      file: 'warmup.cpp',
      hint: 'age becomes 20 first. The second line adds 1 more while printing.',
      code: `#include <iostream>

int main() {
    int age = 18;
    age = age + 2;
    std::cout << "Age: " << age << "\\n";
    std::cout << "Next: " << age + 1 << "\\n";
    return 0;
}`,
      output: ['Age: 20', 'Next: 21'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'C++ = C plus classes, objects and the STL toolbox.',
        'g++ builds: source → preprocessor → compiler → linker → executable.',
        'std::cout << streams values — chain as many << as you like.',
        'std:: is the standard library namespace — cout, string and vector all live there.',
      ],
    },
  ],
};
