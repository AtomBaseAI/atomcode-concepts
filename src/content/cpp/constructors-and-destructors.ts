import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'constructors-and-destructors',
  title: 'Constructors and Destructors',
  description:
    'Objects get born and die: constructors set them up, destructors clean up — automatically, in reverse order.',
  sections: [
    {
      kind: 'intro',
      title: 'Birth and cleanup',
      lead: 'C++ gives every object a birth ritual and a farewell ritual — and runs them without being asked.',
      points: [
        {
          heading: 'Constructor',
          text: 'Same name as the class, no return type, runs automatically the moment an object is created.',
        },
        {
          heading: 'Overloaded constructors',
          text: 'Several constructors can coexist — the compiler picks one that matches the arguments you pass.',
        },
        {
          heading: 'Destructor ~Player()',
          text: 'A tilde before the class name. It runs automatically when the object dies — ideal for cleanup.',
        },
        {
          heading: 'Scope does the work',
          text: 'When a local object goes out of scope, its destructor fires on its own. No manual calls, ever.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Born, playing, gone',
      caption: 'Press play — two constructors build the players, then destructors fire in reverse order.',
      programs: [
        {
          file: 'lifecycle.cpp',
          code: `#include <iostream>
#include <string>

class Player {
public:
    std::string name;
    Player() {
        name = "Guest";
        std::cout << "ctor: " << name << "\\n";
    }
    Player(std::string n) {
        name = n;
        std::cout << "ctor: " << name << "\\n";
    }
    ~Player() {
        std::cout << "bye " << name << "\\n";
    }
};

int main() {
    Player a;
    Player b("Rex");
    std::cout << "playing...\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 2, explain: 'string brings std::string for the name member.', scope: 'preprocess' },
            { line: 20, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 21,
              explain: 'Player a — no arguments, so the default constructor runs: name becomes "Guest" and it prints.',
              scope: 'Player::Player',
              vars: [{ name: 'a.name', value: '"Guest"' }],
              out: 'ctor: Guest',
            },
            {
              line: 22,
              explain: 'Player b("Rex") — we pass a string, so the second constructor is chosen.',
              scope: 'Player::Player',
              vars: [
                { name: 'a.name', value: '"Guest"' },
                { name: 'n', value: '"Rex"' },
                { name: 'b.name', value: '"Rex"' },
              ],
              out: 'ctor: Rex',
            },
            {
              line: 23,
              explain: 'Both players exist — the game would run here.',
              scope: 'main',
              vars: [
                { name: 'a.name', value: '"Guest"' },
                { name: 'b.name', value: '"Rex"' },
              ],
              out: 'playing...',
            },
            { line: 24, explain: 'return 0 — main is ending, so its local objects die.', scope: 'main' },
            {
              line: 25,
              explain: 'b was built last, so it dies first: ~Player runs and prints for b.',
              scope: '~Player',
              vars: [
                { name: 'a.name', value: '"Guest"' },
                { name: 'b.name', value: '"Rex"' },
              ],
              out: 'bye Rex',
            },
            {
              line: 25,
              explain: 'Then a is destroyed — objects clean up in reverse order of creation.',
              scope: '~Player',
              out: 'bye Guest',
            },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The call stack, birth to farewell',
      caption: 'Drag to orbit. Constructors land frames, destructors pop them — watch the stack unwind.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main()', note: 'main starts — its frame sits at the bottom of the stack.' },
        { action: 'push', value: 'Player()', note: 'Creating a runs the default constructor — its frame is pushed.' },
        { action: 'pop', note: 'The constructor returns — a.name is "Guest" now.' },
        { action: 'push', value: 'Player(n)', note: 'Creating b runs the second constructor with n = "Rex".' },
        { action: 'pop', note: 'The constructor returns — b is ready.' },
        { action: 'push', value: '~Player()', note: 'main ends — b dies first, so its destructor is called.' },
        { action: 'pop', note: '~b finishes. Next a dies — cleanup always runs in reverse order.' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two boxes are built, then main ends — in what order do the messages appear?',
      file: 'boxes.cpp',
      hint: 'Constructors run top to bottom; destructors run in reverse order when main ends.',
      code: `#include <iostream>

class Box {
public:
    int id;
    Box(int i) {
        id = i;
        std::cout << "make " << id << "\\n";
    }
    ~Box() {
        std::cout << "drop " << id << "\\n";
    }
};

int main() {
    Box b1(1);
    Box b2(2);
    return 0;
}`,
      output: ['make 1', 'make 2', 'drop 2', 'drop 1'],
    },
    {
      kind: 'match',
      title: 'Match the lifecycle terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'Player()', right: 'Default constructor: sets up an object with no arguments' },
        { left: 'Player(std::string n)', right: 'Parameterized constructor: builds from the given values' },
        { left: 'overloading', right: 'Several constructors, one per way of building' },
        { left: '~Player()', right: 'Destructor: runs automatically when the object dies' },
        { left: 'scope exit', right: 'The moment a local object dies and its destructor fires' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A constructor has the class name, no return type, and runs on creation.',
        'You can overload constructors — the arguments pick the right one.',
        '~ClassName is the destructor; it runs automatically at scope exit.',
        'Objects die in reverse order of construction.',
        'Automatic cleanup is the superpower behind RAII-style C++ code.',
      ],
    },
  ],
};
