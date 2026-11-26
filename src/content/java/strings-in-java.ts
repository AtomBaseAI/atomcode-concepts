import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'strings-in-java',
  title: 'Strings',
  description:
    'Strings look simple but never change — learn their favorite methods and when StringBuilder saves the day.',
  sections: [
    {
      kind: 'intro',
      title: 'Text with superpowers',
      lead: 'Strings are objects packed with helpers — and one big surprise: they can never be changed, only replaced.',
      points: [
        {
          heading: 'Strings are objects',
          text: 'A String is a sequence of characters with built-in helpers: length(), charAt(i), equals(...).',
        },
        {
          heading: 'Immutable',
          text: 'A String can never change — every "modification" builds a brand-new String.',
        },
        {
          heading: 'StringBuilder changes',
          text: 'StringBuilder is the editable cousin — append, insert and reverse text in place.',
        },
        {
          heading: 'equals, not ==',
          text: 'Compare text with s.equals(t); == compares references, not letters.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Why strings never change',
      caption: 'Any edit to a String builds a new object in memory — the original text stays untouched.',
      nodes: [
        { id: 'lit', label: '"Java" in memory', sub: 'the original text', x: 90, y: 250, shape: 'rect' },
        { id: 'ask', label: 'Change text?', sub: 'toUpperCase, + ...', x: 320, y: 250, shape: 'diamond' },
        { id: 'keep', label: 'Original untouched', x: 320, y: 430, shape: 'rect' },
        { id: 'build', label: 'Build new String', sub: 'a fresh object', x: 550, y: 250, shape: 'rect' },
        { id: 'old', label: 'Old one still exists', x: 550, y: 430, shape: 'rect' },
        { id: 're', label: 's now uses new text', x: 790, y: 250, shape: 'round' },
      ],
      edges: [
        { from: 'lit', to: 'ask' },
        { from: 'ask', to: 'build', label: 'yes' },
        { from: 'ask', to: 'keep', label: 'no' },
        { from: 'build', to: 'old' },
        { from: 'build', to: 're' },
      ],
    },
    {
      kind: 'stepper',
      title: 'String methods at work',
      caption: 'Press play: length counts, charAt grabs, toUpperCase copies — and word itself never changes.',
      programs: [
        {
          file: 'StrDemo.java',
          code: `public class StrDemo {
    public static void main(String[] args) {
        String word = "java";
        int len = word.length();
        char first = word.charAt(0);
        String up = word.toUpperCase();

        System.out.println("Length: " + len);
        System.out.println("First: " + first);
        System.out.println("Upper: " + up);
        System.out.println(word);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the StrDemo class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'word stores the text "java".', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'word', value: '"java"' }] },
            { line: 4, explain: 'length() counts the characters: len = 4.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'word', value: '"java"' }, { name: 'len', value: '4' }] },
            { line: 5, explain: 'charAt(0) grabs the character at index 0 — the letter j.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'word', value: '"java"' }, { name: 'len', value: '4' }, { name: 'first', value: "'j'" }] },
            { line: 6, explain: 'toUpperCase() builds a brand-new String "JAVA" — word itself is untouched.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'word', value: '"java"' }, { name: 'len', value: '4' }, { name: 'first', value: "'j'" }, { name: 'up', value: '"JAVA"' }] },
            { line: 8, explain: 'The length prints.', scope: 'main', out: 'Length: 4' },
            { line: 9, explain: 'The first character prints.', scope: 'main', out: 'First: j' },
            { line: 10, explain: 'The uppercase copy prints.', scope: 'main', out: 'Upper: JAVA' },
            { line: 11, explain: 'word prints unchanged — proof that the original String was never modified.', scope: 'main', out: 'java' },
            { line: 12, explain: 'main is done — the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'StringBuilder grows in place — follow its appends before you guess.',
      file: 'BuildUp.java',
      hint: 'append glues text onto the end. length() counts every character. toString() freezes the text into a String.',
      code: `public class BuildUp {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("ab");
        sb.append("cd");
        sb.append("e");
        System.out.println(sb);
        System.out.println(sb.length());
        String frozen = sb.toString();
        System.out.println(frozen + "!");
    }
}`,
      output: ['abcde', '5', 'abcde!'],
    },
    {
      kind: 'match',
      title: 'Match the string tools',
      caption: 'Click a term, then click what it does to lock the pair.',
      pairs: [
        { left: 'Immutability', right: 'A String never changes; edits create a new object' },
        { left: 'StringBuilder', right: 'Editable text that appends without new copies' },
        { left: 's.length()', right: 'Counts the characters in s' },
        { left: 's.equals(t)', right: 'Compares the letters of two Strings safely' },
        { left: 's.charAt(0)', right: 'The first character of s' },
        { left: 's.substring(1)', right: 'Everything from index 1 onward' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A String is an object full of helpers: length(), charAt(), equals(), toUpperCase().',
        'Strings are immutable — "changing" one really builds a new String.',
        'StringBuilder appends in place — ideal inside loops.',
        'Compare text with equals(), never with ==.',
        'word.toUpperCase() does not change word — catch the return value.',
      ],
    },
  ],
};
