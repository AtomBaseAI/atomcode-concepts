import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'strings-and-stringbuilder',
  title: 'Strings and StringBuilder',
  description:
    'Append a StringBuilder to watch its buffer grow, then see why Strings refuse to change and copies pile up.',
  sections: [
    {
      kind: 'intro',
      title: 'Immutable vs builder',
      lead: 'A Java String is carved in stone — every edit builds a new object. StringBuilder is the chisel: one mutable buffer you can grow, reverse and rewrite.',
      points: [
        {
          heading: 'Immutable Strings',
          text: '"cat".toUpperCase() does nothing on its own — the new string is discarded unless you assign it. s = s + "!" creates a fresh object.',
        },
        {
          heading: 'Reads are cheap',
          text: 's.charAt(i), s.length() and s.indexOf(x) are O(1) or a quick scan — reading never mutates anything.',
        },
        {
          heading: 'The concat trap',
          text: 's.concat(t) returns a new string. Ignore the return value and your change evaporates — the classic bug.',
        },
        {
          heading: 'StringBuilder',
          text: 'A resizable char buffer. append() writes into spare capacity — amortized O(1) — and reverse() flips it in place.',
        },
        {
          heading: 'Equality rules',
          text: 's1 == s2 compares references; s1.equals(s2) compares characters. Use .equals for text, always.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'StringBuilder live',
      caption: 'One buffer, spare slots, zero copies — appends fill the gaps until a grow is unavoidable.',
      preset: 'array',
      initial: {
        note: 'A StringBuilder built from "Hi": size 2, capacity 4 — two spare slots waiting.',
        cells: [
          { value: 'H', sub: '0' },
          { value: 'i', sub: '1' },
          { value: '—', state: 'dim', sub: '2' },
          { value: '—', state: 'dim', sub: '3' },
        ],
      },
      steps: [
        {
          note: 'append(\u0027!\u0027) writes straight into slot 2 — no copy, O(1).',
          cells: [
            { value: 'H', sub: '0' },
            { value: 'i', sub: '1' },
            { value: '!', state: 'active', sub: '2' },
            { value: '—', state: 'dim', sub: '3' },
          ],
        },
        {
          note: 'append(\u0027 \u0027) takes slot 3 — capacity 4 is now completely full.',
          cells: [
            { value: 'H', sub: '0' },
            { value: 'i', sub: '1' },
            { value: '!', state: 'done', sub: '2' },
            { value: ' ', state: 'active', sub: '3' },
          ],
        },
        {
          note: 'append(\u0027J\u0027) needs slot 4 — no room → allocate 8 slots, copy the four, write J.',
          cells: [
            { value: 'H', state: 'done', sub: '0' },
            { value: 'i', state: 'done', sub: '1' },
            { value: '!', state: 'done', sub: '2' },
            { value: ' ', state: 'done', sub: '3' },
            { value: 'J', state: 'active', sub: '4' },
            { value: '—', state: 'dim', sub: '5' },
            { value: '—', state: 'dim', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'append(\u0027a\u0027) fills slot 5 — back to cheap single writes.',
          cells: [
            { value: 'H', state: 'done', sub: '0' },
            { value: 'i', state: 'done', sub: '1' },
            { value: '!', state: 'done', sub: '2' },
            { value: ' ', state: 'done', sub: '3' },
            { value: 'J', state: 'done', sub: '4' },
            { value: 'a', state: 'active', sub: '5' },
            { value: '—', state: 'dim', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'append(\u0027v\u0027) — slot 6.',
          cells: [
            { value: 'H', state: 'done', sub: '0' },
            { value: 'i', state: 'done', sub: '1' },
            { value: '!', state: 'done', sub: '2' },
            { value: ' ', state: 'done', sub: '3' },
            { value: 'J', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'v', state: 'active', sub: '6' },
            { value: '—', state: 'dim', sub: '7' },
          ],
        },
        {
          note: 'append(\u0027a\u0027) — slot 7. The buffer reads "Hi! Java": size 8, capacity 8.',
          cells: [
            { value: 'H', state: 'done', sub: '0' },
            { value: 'i', state: 'done', sub: '1' },
            { value: '!', state: 'done', sub: '2' },
            { value: ' ', state: 'done', sub: '3' },
            { value: 'J', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'v', state: 'done', sub: '6' },
            { value: 'a', state: 'active', sub: '7' },
          ],
        },
        {
          note: 'Five appends, exactly ONE copy — plain String + would have built four discarded intermediates.',
          cells: [
            { value: 'H', state: 'done', sub: '0' },
            { value: 'i', state: 'done', sub: '1' },
            { value: '!', state: 'done', sub: '2' },
            { value: ' ', state: 'done', sub: '3' },
            { value: 'J', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'v', state: 'done', sub: '6' },
            { value: 'a', state: 'done', sub: '7' },
          ],
        },
        {
          note: 'reverse() mirrors the buffer in place — slot 0 swaps with slot 7, and so on. Zero new objects.',
          cells: [
            { value: 'a', state: 'active', sub: '0' },
            { value: 'v', state: 'active', sub: '1' },
            { value: 'a', state: 'active', sub: '2' },
            { value: 'J', state: 'active', sub: '3' },
            { value: ' ', state: 'active', sub: '4' },
            { value: '!', state: 'active', sub: '5' },
            { value: 'i', state: 'active', sub: '6' },
            { value: 'H', state: 'active', sub: '7' },
          ],
        },
        {
          note: 'Both printlns: the buffer printed, then the same buffer after its in-place flip.',
          cells: [
            { value: 'a', state: 'done', sub: '0' },
            { value: 'v', state: 'done', sub: '1' },
            { value: 'a', state: 'done', sub: '2' },
            { value: 'J', state: 'done', sub: '3' },
            { value: ' ', state: 'done', sub: '4' },
            { value: '!', state: 'done', sub: '5' },
            { value: 'i', state: 'done', sub: '6' },
            { value: 'H', state: 'done', sub: '7' },
          ],
          output: ['Hi! Java', 'avaJ !iH'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Palindrome flow',
      caption: 'Two pointers walk inward and compare — "level" survives every check, "lever" dies at the middle.',
      nodes: [
        { id: 'start', label: 'left = 0, right = len - 1', shape: 'round', x: 450, y: 35 },
        { id: 'meet', label: 'left >= right?', shape: 'diamond', x: 450, y: 135 },
        { id: 'win', label: 'palindrome', shape: 'round', x: 760, y: 135 },
        { id: 'cmp', label: 's[left] == s[right]?', shape: 'diamond', x: 450, y: 250 },
        { id: 'fail', label: 'not a palindrome', shape: 'rect', x: 760, y: 250 },
        { id: 'move', label: 'left++, right--', shape: 'rect', x: 450, y: 355 },
      ],
      edges: [
        { from: 'start', to: 'meet' },
        { from: 'meet', to: 'win', label: 'yes' },
        { from: 'meet', to: 'cmp', label: 'no' },
        { from: 'cmp', to: 'fail', label: 'no' },
        { from: 'cmp', to: 'move', label: 'yes' },
        { from: 'move', to: 'meet' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'Counting vowels with charAt, then building and flipping a greeting with StringBuilder.',
      programs: [
        {
          file: 'VowelCount.java',
          code: `public class VowelCount {
    public static void main(String[] args) {
        String word = "education";
        int vowels = 0;
        for (int i = 0; i < word.length(); i++) {
            char c = word.charAt(i);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                vowels++;
            }
        }
        System.out.println(vowels + " vowels");
    }
}`,
          steps: [
            { line: 3, explain: 'word = "education" — 9 characters, indexes 0..8.', scope: 'main', vars: [{ name: 'word', value: '"education"' }] },
            { line: 4, explain: 'vowels = 0 — the counter.', scope: 'main', vars: [{ name: 'word', value: '"education"' }, { name: 'vowels', value: '0' }] },
            { line: 5, explain: 'i = 0 — the scan begins.', scope: 'main', vars: [{ name: 'word', value: '"education"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '0' }] },
            { line: 6, explain: 'c = word.charAt(0) = \u0027e\u0027.', scope: 'main', vars: [{ name: 'word', value: '"education"' }, { name: 'vowels', value: '0' }, { name: 'i', value: '0' }, { name: 'c', value: "'e'" }] },
            { line: 7, explain: '\u0027e\u0027 matches the a-e-i-o-u test.', scope: 'main', vars: [{ name: 'i', value: '0' }, { name: 'c', value: "'e'" }] },
            { line: 8, explain: 'vowels = 1.', scope: 'main', vars: [{ name: 'vowels', value: '1' }, { name: 'c', value: "'e'" }] },
            { line: 5, explain: 'i = 2 — \u0027d\u0027 at index 1 failed the test silently; consonants just fall through.', scope: 'main', vars: [{ name: 'word', value: '"education"' }, { name: 'vowels', value: '1' }, { name: 'i', value: '2' }] },
            { line: 6, explain: 'c = \u0027u\u0027.', scope: 'main', vars: [{ name: 'vowels', value: '1' }, { name: 'i', value: '2' }, { name: 'c', value: "'u'" }] },
            { line: 7, explain: '\u0027u\u0027 is a vowel too.', scope: 'main', vars: [{ name: 'i', value: '2' }, { name: 'c', value: "'u'" }] },
            { line: 8, explain: 'vowels = 2.', scope: 'main', vars: [{ name: 'vowels', value: '2' }, { name: 'c', value: "'u'" }] },
            { line: 5, explain: 'i = 6 — c at 3 was skipped, a at 4 made it 3, t at 5 skipped.', scope: 'main', vars: [{ name: 'word', value: '"education"' }, { name: 'vowels', value: '3' }, { name: 'i', value: '6' }] },
            { line: 6, explain: 'c = \u0027i\u0027.', scope: 'main', vars: [{ name: 'vowels', value: '3' }, { name: 'i', value: '6' }, { name: 'c', value: "'i'" }] },
            { line: 8, explain: 'vowels = 4.', scope: 'main', vars: [{ name: 'vowels', value: '4' }, { name: 'c', value: "'i'" }] },
            { line: 5, explain: 'i = 9 — o at 7 made it 5, n at 8 skipped, and 9 < 9 is false: done.', scope: 'main', vars: [{ name: 'word', value: '"education"' }, { name: 'vowels', value: '5' }, { name: 'i', value: '9' }] },
            { line: 11, explain: 'e, u, a, i, o — five vowels in one O(n) pass.', scope: 'main', vars: [{ name: 'vowels', value: '5' }], out: '5 vowels' },
          ],
        },
        {
          file: 'BuildGreeting.java',
          code: `public class BuildGreeting {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        sb.append("Hello");
        sb.append(", ");
        sb.append("Atom");
        sb.append("!");
        System.out.println(sb);
        sb.reverse();
        System.out.println(sb);
        System.out.println(sb.length());
    }
}`,
          steps: [
            { line: 3, explain: 'sb starts empty — size 0, spare capacity waiting.', scope: 'main', vars: [{ name: 'sb', value: '""' }] },
            { line: 4, explain: 'append("Hello") — five chars written into the buffer.', scope: 'main', vars: [{ name: 'sb', value: '"Hello"' }] },
            { line: 5, explain: 'append(", ") — still one object; no String churn.', scope: 'main', vars: [{ name: 'sb', value: '"Hello, "' }] },
            { line: 6, explain: 'append("Atom") — the buffer grows only if it must.', scope: 'main', vars: [{ name: 'sb', value: '"Hello, Atom"' }] },
            { line: 7, explain: 'append("!") — "Hello, Atom!" complete, 12 chars.', scope: 'main', vars: [{ name: 'sb', value: '"Hello, Atom!"' }] },
            { line: 8, explain: 'println(sb) prints the buffer\u2019s current contents.', scope: 'main', vars: [{ name: 'sb', value: '"Hello, Atom!"' }], out: 'Hello, Atom!' },
            { line: 9, explain: 'reverse() flips all 12 chars in place — slot 0 swaps with slot 11.', scope: 'main', vars: [{ name: 'sb', value: '"!motA ,olleH"' }] },
            { line: 10, explain: 'The same object now reads backwards.', scope: 'main', vars: [{ name: 'sb', value: '"!motA ,olleH"' }], out: '!motA ,olleH' },
            { line: 11, explain: 'length() counts chars — reversing changed none of them: 12.', scope: 'main', vars: [{ name: 'sb', value: '"!motA ,olleH"' }], out: '12' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'String surgery',
      caption: 'charAt, indexOf, substring — all read-only. Watch "banana" get examined without ever being touched.',
      preset: 'array',
      initial: {
        note: 'Strings are read-only treasure. We will scan, slice and read — and the original never changes.',
        cells: [
          { value: 'b', sub: '0' },
          { value: 'a', sub: '1' },
          { value: 'n', sub: '2' },
          { value: 'a', sub: '3' },
          { value: 'n', sub: '4' },
          { value: 'a', sub: '5' },
        ],
        pointers: [{ index: 0, label: 'scan' }],
      },
      steps: [
        {
          note: 'indexOf(\u0027n\u0027) starts scanning: s[0] = \u0027b\u0027 — no.',
          cells: [
            { value: 'b', state: 'compare', sub: '0' },
            { value: 'a', sub: '1' },
            { value: 'n', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'n', sub: '4' },
            { value: 'a', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'scan' }],
        },
        {
          note: 's[1] = \u0027a\u0027 — not \u0027n\u0027 either.',
          cells: [
            { value: 'b', state: 'dim', sub: '0' },
            { value: 'a', state: 'compare', sub: '1' },
            { value: 'n', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'n', sub: '4' },
            { value: 'a', sub: '5' },
          ],
          pointers: [{ index: 1, label: 'scan' }],
        },
        {
          note: 's[2] = \u0027n\u0027 — first hit. indexOf stops at the first match.',
          cells: [
            { value: 'b', state: 'dim', sub: '0' },
            { value: 'a', state: 'dim', sub: '1' },
            { value: 'n', state: 'compare', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'n', sub: '4' },
            { value: 'a', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'scan' }],
        },
        {
          note: 'Found in 3 reads — and the string is completely untouched.',
          cells: [
            { value: 'b', state: 'dim', sub: '0' },
            { value: 'a', state: 'dim', sub: '1' },
            { value: 'n', state: 'done', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'n', sub: '4' },
            { value: 'a', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'scan', tone: 'good' }],
          output: ['indexOf("n") = 2'],
        },
        {
          note: 'substring(2) hands back a NEW string built by copying cells 2..5.',
          cells: [
            { value: 'b', state: 'dim', sub: '0' },
            { value: 'a', state: 'dim', sub: '1' },
            { value: 'n', state: 'active', sub: '2' },
            { value: 'a', state: 'active', sub: '3' },
            { value: 'n', state: 'active', sub: '4' },
            { value: 'a', state: 'active', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'substring' }],
        },
        {
          note: 'The copy "nana" is independent — edit it and "banana" never notices.',
          cells: [
            { value: 'b', state: 'dim', sub: '0' },
            { value: 'a', state: 'dim', sub: '1' },
            { value: 'n', state: 'done', sub: '2' },
            { value: 'a', state: 'done', sub: '3' },
            { value: 'n', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
          ],
          pointers: [{ index: 2, label: 'substring', tone: 'good' }],
          output: ['indexOf("n") = 2', '"nana"'],
        },
        {
          note: 'charAt(0) is \u0027b\u0027 — reading any single cell is free and non-destructive.',
          cells: [
            { value: 'b', state: 'compare', sub: '0' },
            { value: 'a', state: 'dim', sub: '1' },
            { value: 'n', state: 'done', sub: '2' },
            { value: 'a', state: 'done', sub: '3' },
            { value: 'n', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'charAt' }],
        },
        {
          note: 'Writing is impossible: s.toUpperCase() without assignment changes nothing — the classic immutability bug.',
          cells: [
            { value: 'b', sub: '0' },
            { value: 'a', sub: '1' },
            { value: 'n', sub: '2' },
            { value: 'a', sub: '3' },
            { value: 'n', sub: '4' },
            { value: 'a', sub: '5' },
          ],
          pointers: [],
        },
        {
          note: 'Every "edit" you have ever done on a String built a new object. StringBuilder is the fix when edits pile up.',
          cells: [
            { value: 'b', state: 'dim', sub: '0' },
            { value: 'a', state: 'dim', sub: '1' },
            { value: 'n', state: 'dim', sub: '2' },
            { value: 'a', state: 'dim', sub: '3' },
            { value: 'n', state: 'dim', sub: '4' },
            { value: 'a', state: 'dim', sub: '5' },
          ],
          pointers: [{ index: 0, label: 'new String()' }],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Immutability strikes: one ignored return value, one honest reassignment, one buffer that plays by different rules.',
      file: 'Predict.java',
      hint: 'concat returns a NEW string — without assignment it vanishes. StringBuilder actually mutates, and reverse() flips in place.',
      code: `public class Predict {
    public static void main(String[] args) {
        String s = "java";
        s.concat("rocks");
        System.out.println(s);
        s = s + "!";
        System.out.println(s);
        System.out.println(s.length());
        StringBuilder sb = new StringBuilder("hi");
        sb.append("!");
        System.out.println(sb.reverse());
    }
}`,
      output: ['java', 'java!', '5', '!ih'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'immutable', right: 'A String can never change — every edit builds a new object' },
        { left: '.equals()', right: 'Compares characters — the right way to compare text' },
        { left: '==', right: 'Compares references — unreliable for Strings' },
        { left: 'charAt(i)', right: 'Reads the char at index i — O(1), non-destructive' },
        { left: 'substring(2, 5)', right: 'Copies chars 2..4 into a new string — end index exclusive' },
        { left: 'StringBuilder', right: 'A mutable char buffer — append is amortized O(1)' },
        { left: 'reverse()', right: 'Flips the buffer in place — zero new objects' },
        { left: 'concat trap', right: 's.concat(t) without assignment changes nothing' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Strings are immutable: s + t and s.concat(t) both build new objects — assign the result or lose it.',
        'Use .equals() to compare text; == compares references and lies across objects.',
        'charAt, length and indexOf are cheap reads; substring copies — remember the exclusive end index.',
        'StringBuilder.append writes into spare capacity — amortized O(1), one copy per growth.',
        'reverse() mutates in place — calling it twice restores the original.',
        'Building a string in a loop? StringBuilder is not optional — it is the difference between linear and quadratic.',
      ],
    },
  ],
};
