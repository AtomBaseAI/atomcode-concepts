import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'strings-and-character-processing',
  title: 'Strings and Character Processing',
  description:
    'Two pointers patrol racecar from both ends, then a frequency table counts every vowel in beautiful — one scan, no fuss.',
  sections: [
    {
      kind: 'intro',
      title: 'Text as a sequence',
      lead: 'A string is an immutable sequence of characters: indexable, iterable, sliceable — but never editable in place.',
      points: [
        {
          heading: 'Immutable',
          text: 's[0] = "X" raises TypeError. Every “change” — upper(), strip(), + — builds a brand-new string object.',
        },
        {
          heading: 'Index and slice',
          text: 's[0] is the first char, s[-1] the last, s[::-1] the whole string reversed. len(s) is O(1).',
        },
        {
          heading: 'Iterate directly',
          text: 'for ch in s hands you characters one by one — no index bookkeeping needed for most scans.',
        },
        {
          heading: 'Membership',
          text: 'ch in "aeiou" is a clean membership test; "cat" in "catalogue" finds substrings too.',
        },
        {
          heading: 'F-strings',
          text: 'f"{name} has {len(name)} letters" — {} slots run real Python expressions, right inside the text.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Palindrome patrol',
      caption: 'Two pointers squeeze racecar from both ends — and bail out instantly on python.',
      preset: 'array',
      initial: {
        note: 'Is "racecar" a palindrome? left starts at index 0, right at index 6.',
        cells: [
          { value: 'r', sub: '0' },
          { value: 'a', sub: '1' },
          { value: 'c', sub: '2' },
          { value: 'e', sub: '3' },
          { value: 'c', sub: '4' },
          { value: 'a', sub: '5' },
          { value: 'r', sub: '6' },
        ],
        pointers: [
          { index: 0, label: 'left' },
          { index: 6, label: 'right' },
        ],
      },
      steps: [
        {
          note: 'Compare s[0] and s[6]: r vs r — match. Move both pointers inward.',
          cells: [
            { value: 'r', state: 'compare', sub: '0' },
            { value: 'a', sub: '1' },
            { value: 'c', sub: '2' },
            { value: 'e', sub: '3' },
            { value: 'c', sub: '4' },
            { value: 'a', sub: '5' },
            { value: 'r', state: 'compare', sub: '6' },
          ],
        },
        {
          note: 'a vs a — match again.',
          cells: [
            { value: 'r', state: 'done', sub: '0' },
            { value: 'a', state: 'compare', sub: '1' },
            { value: 'c', sub: '2' },
            { value: 'e', sub: '3' },
            { value: 'c', sub: '4' },
            { value: 'a', state: 'compare', sub: '5' },
            { value: 'r', state: 'done', sub: '6' },
          ],
          pointers: [
            { index: 1, label: 'left' },
            { index: 5, label: 'right' },
          ],
        },
        {
          note: 'c vs c — match. One pair left before the middle.',
          cells: [
            { value: 'r', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'c', state: 'compare', sub: '2' },
            { value: 'e', sub: '3' },
            { value: 'c', state: 'compare', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'r', state: 'done', sub: '6' },
          ],
          pointers: [
            { index: 2, label: 'left' },
            { index: 4, label: 'right' },
          ],
        },
        {
          note: 'left and right have crossed paths at index 3 — the middle character pairs with itself.',
          cells: [
            { value: 'r', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'c', state: 'done', sub: '2' },
            { value: 'e', state: 'active', sub: '3' },
            { value: 'c', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'r', state: 'done', sub: '6' },
          ],
          pointers: [{ index: 3, label: 'mid' }],
        },
        {
          note: 'left >= right with zero mismatches: palindrome confirmed in 3 comparisons for 7 letters.',
          cells: [
            { value: 'r', state: 'done', sub: '0' },
            { value: 'a', state: 'done', sub: '1' },
            { value: 'c', state: 'done', sub: '2' },
            { value: 'e', state: 'done', sub: '3' },
            { value: 'c', state: 'done', sub: '4' },
            { value: 'a', state: 'done', sub: '5' },
            { value: 'r', state: 'done', sub: '6' },
          ],
        },
        {
          note: 'Now "python": p vs n — the very first compare already fails.',
          cells: [
            { value: 'p', state: 'compare', sub: '0' },
            { value: 'y', sub: '1' },
            { value: 't', sub: '2' },
            { value: 'h', sub: '3' },
            { value: 'o', sub: '4' },
            { value: 'n', state: 'compare', sub: '5' },
          ],
          pointers: [
            { index: 0, label: 'left' },
            { index: 5, label: 'right' },
          ],
        },
        {
          note: 'Return False after ONE comparison — two-pointer checks bail out at the first mismatch.',
          cells: [
            { value: 'p', state: 'dim', sub: '0' },
            { value: 'y', state: 'dim', sub: '1' },
            { value: 't', state: 'dim', sub: '2' },
            { value: 'h', state: 'dim', sub: '3' },
            { value: 'o', state: 'dim', sub: '4' },
            { value: 'n', state: 'dim', sub: '5' },
          ],
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'What .upper() really does',
      caption: 'Strings cannot edit themselves — every transformation is build-a-new-object, then rebind.',
      stages: [
        {
          id: 'bind',
          label: 's = "code"',
          sub: 'name → object',
          detail: 'The name s points at a string object holding c, o, d, e. String cells are frozen — there is no way to edit them in place.',
        },
        {
          id: 'call',
          label: 's.upper()',
          sub: 'method call',
          detail: 'The method scans all four characters and builds a brand-new object: "CODE". The original object is never touched.',
        },
        {
          id: 'new',
          label: '"CODE"',
          sub: 'a separate object',
          detail: 'The result is a distinct string. Every “modification” in Python is really a copy — immutability, always.',
        },
        {
          id: 'rebind',
          label: 's = s.upper()',
          sub: 're-aim the name',
          detail: 'Assignment does not change the old object; it only re-aims the name s at the new one. s[0] = "X" would fail; rebinding never does.',
        },
        {
          id: 'gc',
          label: 'old object freed',
          sub: 'refcount hits 0',
          detail: 'Nothing references "code" any more, so Python reclaims it. That is the full life cycle of a string operation.',
        },
      ],
      finalLabel: 'CODE',
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'A vowel counter over beautiful, then a username pipeline that chains three string methods.',
      programs: [
        {
          file: 'vowels.py',
          code: `word = "beautiful"
vowels = "aeiou"
count = 0
for ch in word:
    if ch in vowels:
        count += 1
print(count, "vowels")`,
          steps: [
            { line: 1, explain: 'Nine characters to scan.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }] },
            { line: 2, explain: 'vowels is itself a string — membership works on it directly.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'vowels', value: '"aeiou"' }] },
            { line: 3, explain: 'count = 0.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'vowels', value: '"aeiou"' }, { name: 'count', value: '0' }] },
            { line: 4, explain: 'ch = "b".', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'vowels', value: '"aeiou"' }, { name: 'count', value: '0' }, { name: 'ch', value: '"b"' }] },
            { line: 5, explain: '"b" in "aeiou" is False — nothing added.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'vowels', value: '"aeiou"' }, { name: 'count', value: '0' }, { name: 'ch', value: '"b"' }] },
            { line: 4, explain: 'ch = "e".', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'vowels', value: '"aeiou"' }, { name: 'count', value: '0' }, { name: 'ch', value: '"e"' }] },
            { line: 5, explain: '"e" is a vowel.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'vowels', value: '"aeiou"' }, { name: 'count', value: '0' }, { name: 'ch', value: '"e"' }] },
            { line: 6, explain: 'count = 1.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'count', value: '1' }, { name: 'ch', value: '"e"' }] },
            { line: 6, explain: 'a matched at line 5: count = 2.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'count', value: '2' }, { name: 'ch', value: '"a"' }] },
            { line: 6, explain: 'u matched: count = 3.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'count', value: '3' }, { name: 'ch', value: '"u"' }] },
            { line: 6, explain: 'i matched: count = 4 (t and f were skipped at line 5).', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'count', value: '4' }, { name: 'ch', value: '"i"' }] },
            { line: 6, explain: 'The second u matched: count = 5.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'count', value: '5' }, { name: 'ch', value: '"u"' }] },
            { line: 7, explain: 'l is not a vowel; the loop ends with count = 5.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'count', value: '5' }] },
            { line: 7, explain: 'One pass over 9 characters — O(n) time, O(1) extra space.', scope: 'module', vars: [{ name: 'word', value: '"beautiful"' }, { name: 'count', value: '5' }], out: '5 vowels' },
          ],
        },
        {
          file: 'username.py',
          code: `raw = "  Ada Lovelace "
name = raw.strip()
print(name)
handle = name.lower()
handle = handle.replace(" ", "_")
print(handle)
print(len(raw), "->", len(handle))
print(f"hello, {handle}!")`,
          steps: [
            { line: 1, explain: 'Messy input: two leading spaces, one trailing.', scope: 'module', vars: [{ name: 'raw', value: '"  Ada Lovelace "' }] },
            { line: 2, explain: 'strip() trims whitespace from BOTH ends — and returns a new string; raw is untouched.', scope: 'module', vars: [{ name: 'raw', value: '"  Ada Lovelace "' }, { name: 'name', value: '"Ada Lovelace"' }] },
            { line: 3, explain: 'Print the cleaned name.', scope: 'module', vars: [{ name: 'raw', value: '"  Ada Lovelace "' }, { name: 'name', value: '"Ada Lovelace"' }], out: 'Ada Lovelace' },
            { line: 4, explain: 'lower() copies again — all letters down: "ada lovelace".', scope: 'module', vars: [{ name: 'name', value: '"Ada Lovelace"' }, { name: 'handle', value: '"ada lovelace"' }] },
            { line: 5, explain: 'replace swaps every space for an underscore: "ada_lovelace".', scope: 'module', vars: [{ name: 'name', value: '"Ada Lovelace"' }, { name: 'handle', value: '"ada_lovelace"' }] },
            { line: 6, explain: 'Print the handle.', scope: 'module', vars: [{ name: 'handle', value: '"ada_lovelace"' }], out: 'ada_lovelace' },
            { line: 7, explain: 'len counts characters: raw had 15, the handle has 12 — len is O(1).', scope: 'module', vars: [{ name: 'raw', value: '"  Ada Lovelace "' }, { name: 'handle', value: '"ada_lovelace"' }], out: '15 -> 12' },
            { line: 9, explain: 'The f-string interpolates the variable right into the greeting.', scope: 'module', vars: [{ name: 'handle', value: '"ada_lovelace"' }], out: 'hello, ada_lovelace!' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Vowel frequency',
      caption: 'Scan beautiful letter by letter and fill the a-e-i-o-u table as vowels appear.',
      preset: 'grid',
      initial: {
        note: 'Scanning "beautiful" — the table counts a, e, i, o, u as they appear. All zeros so far.',
        rows: [
          [
            { value: '0', state: 'dim' },
            { value: '0', state: 'dim' },
            { value: '0', state: 'dim' },
            { value: '0', state: 'dim' },
            { value: '0', state: 'dim' },
          ],
        ],
        rowHeaders: ['count'],
        colHeaders: ['a', 'e', 'i', 'o', 'u'],
      },
      steps: [
        { note: 'b — consonant, the table does not move.' },
        {
          note: 'e — vowel! e climbs to 1.',
          rows: [
            [
              { value: '0', state: 'dim' },
              { value: '1', state: 'active' },
              { value: '0', state: 'dim' },
              { value: '0', state: 'dim' },
              { value: '0', state: 'dim' },
            ],
          ],
        },
        {
          note: 'a — vowel! a → 1.',
          rows: [
            [
              { value: '1', state: 'active' },
              { value: '1', state: 'done' },
              { value: '0', state: 'dim' },
              { value: '0', state: 'dim' },
              { value: '0', state: 'dim' },
            ],
          ],
        },
        {
          note: 'u — vowel! u → 1.',
          rows: [
            [
              { value: '1', state: 'done' },
              { value: '1', state: 'done' },
              { value: '0', state: 'dim' },
              { value: '0', state: 'dim' },
              { value: '1', state: 'active' },
            ],
          ],
        },
        { note: 't — skip. The scan is O(n): nine letters, one pass.' },
        {
          note: 'i — vowel! i → 1.',
          rows: [
            [
              { value: '1', state: 'done' },
              { value: '1', state: 'done' },
              { value: '1', state: 'active' },
              { value: '0', state: 'dim' },
              { value: '1', state: 'done' },
            ],
          ],
        },
        { note: 'f — skip.' },
        {
          note: 'u again — u → 2. Vowels can repeat; the table just increments.',
          rows: [
            [
              { value: '1', state: 'done' },
              { value: '1', state: 'done' },
              { value: '1', state: 'done' },
              { value: '0', state: 'dim' },
              { value: '2', state: 'active' },
            ],
          ],
        },
        { note: 'l — skip. Scan complete.' },
        {
          note: 'Final tally: a1 e1 i1 o0 u2 — five vowels in nine letters. One pass, constant extra space.',
          rows: [
            [
              { value: '1', state: 'done' },
              { value: '1', state: 'done' },
              { value: '1', state: 'done' },
              { value: '0', state: 'done' },
              { value: '2', state: 'done' },
            ],
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Slices, reversal and the palindrome trick in six lines.',
      file: 'predict.py',
      hint: 's[::-1] walks the whole string backwards. == compares content, and len counts characters.',
      code: `s = "racecar"
print(s[::-1])
print(s == s[::-1])
t = "python"
print(t == t[::-1])
print(len(s), len(t))`,
      output: ['racecar', 'True', 'False', '7 6'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'immutable', right: 'Strings cannot be edited in place — s[0] = "X" raises TypeError' },
        { left: 's[::-1]', right: 'Whole string backwards — the instant palindrome trick' },
        { left: 'f"{name}!"', right: 'F-string: the {} slot evaluates a real Python expression inline' },
        { left: 'len(s)', right: 'Character count, O(1) — stored on the string object' },
        { left: 'ch in "aeiou"', right: 'Membership test — True when ch is one of the vowel characters' },
        { left: 's.strip()', right: 'Trims whitespace from both ends — returns a NEW string' },
        { left: '+ joins', right: '"data" + "base" builds "database" — concatenation makes another object' },
        { left: 's[i]', right: 'One character by index — zero-based, O(1), cannot be assigned to' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Strings are immutable: every “change” builds a new object and the name rebinds.',
        'for ch in s walks characters directly — no index bookkeeping needed.',
        'ch in "aeiou" is the cleanest vowel test; the same membership works for substrings.',
        's[::-1] reverses; s == s[::-1] is the one-line palindrome check.',
        'F-strings interpolate any expression: f"{len(s)} chars".',
        'Method chains read left to right: raw.strip().lower().replace(" ", "_") — each step a new string.',
      ],
    },
  ],
};
