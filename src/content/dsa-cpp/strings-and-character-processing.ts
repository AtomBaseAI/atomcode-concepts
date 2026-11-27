import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'strings-and-character-processing',
  title: 'Strings and Character Processing',
  description:
    'Walk two pointers into a palindrome and shift every letter of zyx three steps to land on cab.',
  sections: [
    {
      kind: 'intro',
      title: 'Meet the chars',
      lead: 'A string is a sequence of characters you can index, compare and mutate — and each character is secretly a small number.',
      points: [
        {
          heading: 'A string is a sequence',
          text: 'word[0] is the first character — indexes run 0 to size() - 1, exactly like arrays.',
        },
        {
          heading: 'std::string manages itself',
          text: 'It grows, knows its length and copies deeply. No manual memory, unlike C-style char arrays.',
        },
        {
          heading: 'Characters are numbers',
          text: 'a is 97, b is 98 — so c - a gives 0..25, the trick behind ciphers and letter counting.',
        },
        {
          heading: 'The char toolkit',
          text: 'isalpha, isdigit, tolower and toupper classify and reshape one character at a time.',
        },
        {
          heading: 'Two-pointer walks',
          text: 'lo at the start, hi at the end, walking inward — the palindrome pattern below.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Palindrome pointers',
      caption: 'malayalam — 9 letters. lo and hi walk inward and compare one mirror pair at a time.',
      preset: 'array',
      initial: {
        note: 'malayalam — 9 letters. lo starts at index 0, hi at index 8; both walk inward.',
        cells: [
          { value: 'm', sub: '0' },
          { value: 'a', sub: '1' },
          { value: 'l', sub: '2' },
          { value: 'a', sub: '3' },
          { value: 'y', sub: '4' },
          { value: 'a', sub: '5' },
          { value: 'l', sub: '6' },
          { value: 'a', sub: '7' },
          { value: 'm', sub: '8' },
        ],
        pointers: [
          { index: 0, label: 'lo' },
          { index: 8, label: 'hi' },
        ],
      },
      steps: [
        {
          note: 's[0] = m and s[8] = m — the outer pair matches.',
          cells: [
            { value: 'm', state: 'compare', sub: '0' },
            { value: 'a', sub: '1' },
            { value: 'l', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', sub: '5' },
            { value: 'l', sub: '6' },
            { value: 'a', sub: '7' },
            { value: 'm', state: 'compare', sub: '8' },
          ],
          pointers: [
            { index: 0, label: 'lo' },
            { index: 8, label: 'hi' },
          ],
        },
        {
          note: 'lo++ and hi-- — next pair is a vs a.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', sub: '1' },
            { value: 'l', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', sub: '5' },
            { value: 'l', sub: '6' },
            { value: 'a', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [
            { index: 1, label: 'lo' },
            { index: 7, label: 'hi' },
          ],
        },
        {
          note: 's[1] = a, s[7] = a — match again.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'compare', sub: '1' },
            { value: 'l', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', sub: '5' },
            { value: 'l', sub: '6' },
            { value: 'a', state: 'compare', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [
            { index: 1, label: 'lo' },
            { index: 7, label: 'hi' },
          ],
        },
        {
          note: 'Both advance — now l against l at indexes 2 and 6.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'l', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', sub: '5' },
            { value: 'l', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [
            { index: 2, label: 'lo' },
            { index: 6, label: 'hi' },
          ],
        },
        {
          note: 's[2] = l, s[6] = l — still mirrored.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'l', state: 'compare', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', sub: '5' },
            { value: 'l', state: 'compare', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [
            { index: 2, label: 'lo' },
            { index: 6, label: 'hi' },
          ],
        },
        {
          note: 'Advance again — a vs a at indexes 3 and 5.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'l', state: 'done', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', sub: '5' },
            { value: 'l', state: 'done', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [
            { index: 3, label: 'lo' },
            { index: 5, label: 'hi' },
          ],
        },
        {
          note: 's[3] = a, s[5] = a — the fourth pair agrees.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'l', state: 'done', sub: '2' },
            { value: 'a', state: 'compare', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', state: 'compare', sub: '5' },
            { value: 'l', state: 'done', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [
            { index: 3, label: 'lo' },
            { index: 5, label: 'hi' },
          ],
        },
        {
          note: 'One more advance — lo and hi meet at index 4, the middle.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'l', state: 'done', sub: '2' },
            { value: 'a', state: 'done', sub: '3' },
            { value: 'y', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'l', state: 'done', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [
            { index: 4, label: 'lo' },
            { index: 4, label: 'hi' },
          ],
        },
        {
          note: 'A single middle character always matches itself — no pairs remain to compare.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'l', state: 'done', sub: '2' },
            { value: 'a', state: 'done', sub: '3' },
            { value: 'y', state: 'active', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'l', state: 'done', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [{ index: 4, label: 'mid' }],
        },
        {
          note: 'Every outer pair matched on the walk in — one pass, four comparisons.',
          cells: [
            { value: 'm', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'l', state: 'done', sub: '2' },
            { value: 'a', state: 'done', sub: '3' },
            { value: 'y', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'l', state: 'done', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
            { value: 'm', state: 'done', sub: '8' },
          ],
          pointers: [{ index: 4, label: 'mid', tone: 'good' }],
          output: ['malayalam is a palindrome'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Palindrome flow',
      caption: 'Two pointers, one comparison per iteration — the whole check fits in five boxes.',
      nodes: [
        { id: 'start', label: 'lo = 0, hi = n-1', shape: 'round', x: 450, y: 40 },
        { id: 'cond', label: 'lo < hi?', shape: 'diamond', x: 450, y: 150 },
        { id: 'yes', label: 'palindrome!', shape: 'round', x: 770, y: 150 },
        { id: 'cmp', label: 's[lo] == s[hi]?', shape: 'diamond', x: 450, y: 280 },
        { id: 'no', label: 'not a palindrome', shape: 'rect', x: 770, y: 280 },
        { id: 'adv', label: 'lo++, hi--', shape: 'rect', x: 450, y: 400 },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'cmp', label: 'yes' },
        { from: 'cond', to: 'yes', label: 'no' },
        { from: 'cmp', to: 'adv', label: 'match' },
        { from: 'cmp', to: 'no', label: 'mismatch' },
        { from: 'adv', to: 'cond' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A vowel counter first, then a Caesar cipher with the % 26 wraparound.',
      programs: [
        {
          file: 'vowelCount.cpp',
          code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string word = "top";
    int vowels = 0;

    for (int i = 0; i < (int)word.size(); i++) {
        char c = word[i];
        if (c=='a' || c=='e' || c=='i' || c=='o' || c=='u') {
            vowels++;
        }
    }

    cout << "vowels = " << vowels << endl;
    return 0;
}`,
          steps: [
            { line: 6, explain: 'word = "top" — three characters to classify.', scope: 'main', vars: [{ name: 'word', value: '"top"' }] },
            { line: 7, explain: 'vowels starts at 0.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '0' }] },
            { line: 9, explain: 'i = 0; 0 < 3 — enter the loop.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '0' }] },
            { line: 10, explain: 'c = word[0] — the character t.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '0' }, { name: 'c', value: "'t'" }] },
            { line: 11, explain: 't is none of a e i o u — the condition is false, nothing increments.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '0' }, { name: 'c', value: "'t'" }] },
            { line: 9, explain: 'i becomes 1.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'c = word[1] — the character o.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '1' }, { name: 'c', value: "'o'" }] },
            { line: 11, explain: 'o IS a vowel — the condition is true this time.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '1' }, { name: 'c', value: "'o'" }] },
            { line: 12, explain: 'vowels++ — the counter reaches 1.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '1' }, { name: 'i', value: '1' }, { name: 'c', value: "'o'" }] },
            { line: 9, explain: 'i becomes 2.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '1' }, { name: 'i', value: '2' }] },
            { line: 10, explain: 'c = word[2] — the character p.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '1' }, { name: 'i', value: '2' }, { name: 'c', value: "'p'" }] },
            { line: 11, explain: 'p is not a vowel.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '1' }, { name: 'i', value: '2' }, { name: 'c', value: "'p'" }] },
            { line: 9, explain: 'i becomes 3; 3 < 3 is false — the loop exits after one pass per character.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '1' }, { name: 'i', value: '3' }] },
            { line: 16, explain: 'Print the tally — a linear O(n) scan.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '1' }], out: 'vowels = 1' },
            { line: 17, explain: 'return 0 — character classification is just comparisons on tiny integers.', scope: 'main', vars: [{ name: 'word', value: '"top"' }, { name: 'vowels', value: '1' }] },
          ],
        },
        {
          file: 'caesar.cpp',
          code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "az";
    string out = "";

    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        char shifted = (char)((c - 'a' + 3) % 26 + 'a');
        out += shifted;
    }

    cout << out << endl;
    return 0;
}`,
          steps: [
            { line: 6, explain: 's = "az" — the message to shift by 3.', scope: 'main', vars: [{ name: 's', value: '"az"' }] },
            { line: 7, explain: 'out starts empty — the cipher text collects here.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '""' }] },
            { line: 9, explain: 'i = 0; 0 < 2 — begin with the first letter.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '""' }, { name: 'i', value: '0' }] },
            { line: 10, explain: 'c = s[0] — the letter a.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '""' }, { name: 'i', value: '0' }, { name: 'c', value: "'a'" }] },
            { line: 11, explain: "((c - 'a') + 3) % 26 + 'a' = 3 + 'a' = 'd' — no wrap needed for a.", scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '""' }, { name: 'i', value: '0' }, { name: 'c', value: "'a'" }, { name: 'shifted', value: "'d'" }] },
            { line: 12, explain: 'out += shifted — the cipher text is now "d".', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"d"' }, { name: 'i', value: '0' }, { name: 'shifted', value: "'d'" }] },
            { line: 9, explain: 'i becomes 1.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"d"' }, { name: 'i', value: '1' }] },
            { line: 10, explain: 'c = s[1] — the letter z.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"d"' }, { name: 'i', value: '1' }, { name: 'c', value: "'z'" }] },
            { line: 11, explain: "z is index 25: 25 + 3 = 28, and 28 % 26 = 2 → 'c'. The modulo wrap keeps the cipher inside a..z.", scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"d"' }, { name: 'i', value: '1' }, { name: 'c', value: "'z'" }, { name: 'shifted', value: "'c'" }] },
            { line: 12, explain: 'out += shifted — the cipher text is now "dc".', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"dc"' }, { name: 'i', value: '1' }, { name: 'shifted', value: "'c'" }] },
            { line: 9, explain: 'i becomes 2; 2 < 2 is false — both letters processed.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"dc"' }, { name: 'i', value: '2' }] },
            { line: 15, explain: 'Print the cipher text.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"dc"' }], out: 'dc' },
            { line: 16, explain: 'return 0 — char arithmetic turns letters into numbers and back.', scope: 'main', vars: [{ name: 's', value: '"az"' }, { name: 'out', value: '"dc"' }] },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Caesar shift live',
      caption: 'zyx shifts by 3 — every letter wraps through the % 26 gate and lands on cab.',
      preset: 'array',
      initial: {
        note: 'zyx shifts by 3 to become cab. Formula per letter: ((c - a) + 3) % 26 + a.',
        cells: [
          { value: 'z', sub: '0' },
          { value: 'y', sub: '1' },
          { value: 'x', sub: '2' },
        ],
        pointers: [{ index: 0, label: 'i' }],
      },
      steps: [
        {
          note: 'Take c = z — letter by letter, left to right.',
          cells: [
            { value: 'z', state: 'active', sub: '0' },
            { value: 'y', sub: '1' },
            { value: 'x', sub: '2' },
          ],
          pointers: [{ index: 0, label: 'i' }],
        },
        {
          note: "z is index 25 — 25 + 3 = 28, three steps past the end of the alphabet.",
          cells: [
            { value: 'z', state: 'compare', sub: '0' },
            { value: 'y', sub: '1' },
            { value: 'x', sub: '2' },
          ],
          pointers: [{ index: 0, label: 'i' }],
        },
        {
          note: "28 % 26 = 2 → 'c'. The modulo gate wraps z around — the first cipher letter is c.",
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'y', sub: '1' },
            { value: 'x', sub: '2' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: 'c = y — the second letter.',
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'y', state: 'active', sub: '1' },
            { value: 'x', sub: '2' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: "y is index 24 — 24 + 3 = 27, just past a.",
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'y', state: 'compare', sub: '1' },
            { value: 'x', sub: '2' },
          ],
          pointers: [{ index: 1, label: 'i' }],
        },
        {
          note: "27 % 26 = 1 → 'b'. One wrap, one small step past a.",
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'b', state: 'done', sub: '1' },
            { value: 'x', sub: '2' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'c = x — the last letter.',
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'b', state: 'done', sub: '1' },
            { value: 'x', state: 'active', sub: '2' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: "x is index 23 — 23 + 3 = 26 → 26 % 26 = 0 → 'a'. Exactly one lap around the alphabet.",
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'b', state: 'done', sub: '1' },
            { value: 'x', state: 'compare', sub: '2' },
          ],
          pointers: [{ index: 2, label: 'i' }],
        },
        {
          note: 'All three letters shifted — read the cells left to right.',
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'b', state: 'done', sub: '1' },
            { value: 'a', state: 'done', sub: '2' },
          ],
          pointers: [],
        },
        {
          note: 'Same letters in, same formula each time — zyx became cab in one linear pass.',
          cells: [
            { value: 'c', state: 'done', sub: '0' },
            { value: 'b', state: 'done', sub: '1' },
            { value: 'a', state: 'done', sub: '2' },
          ],
          pointers: [],
          output: ['zyx -> cab'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A string copy, one edit through the copy — does the original flinch?',
      file: 'predict.cpp',
      hint: 'string t = s makes a deep copy. Editing t cannot touch s.',
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "abc";
    string t = s;
    t[0] = 'X';

    cout << s << endl;
    cout << t << endl;
    cout << s.size() << endl;
    return 0;
}`,
      output: ['abc', 'Xbc', '3'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 's[0]', right: 'The FIRST character — C++ indexes from zero, not one' },
        { left: 'size() / length()', right: 'Same number, two names — how many characters the string holds' },
        { left: 'palindrome', right: 'Reads the same forwards and backwards: racecar' },
        { left: 'substr(1, 3)', right: 'Copy starting at index 1 taking 3 characters — the original never changes' },
        { left: 's == t', right: 'Compares content character by character — not addresses' },
        { left: "c - 'a'", right: 'Alphabet position: z - a is 25' },
        { left: 'tolower', right: 'A becomes a — normalize before comparing letters' },
        { left: 'copy independence', right: 'Editing a copy never touches the original string' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Strings index from 0; the last valid index is size() - 1.',
        'std::string copies deeply — editing a copy leaves the original intact.',
        'Characters are small integers: c - a maps letters to 0..25.',
        'Shift ciphers wrap with % 26 so z rolls around to c.',
        'Two pointers (lo, hi) walking inward check palindromes in one pass.',
        'size() and length() are the same function with two names.',
      ],
    },
  ],
};
