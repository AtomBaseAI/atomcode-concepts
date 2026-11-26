import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'arrays-in-java',
  title: '1D Arrays',
  description:
    'One name, many values — create an array, fill its numbered cells, and loop through them without losing track.',
  sections: [
    {
      kind: 'intro',
      title: 'Many values, one name',
      lead: 'An array is a row of typed cells under one name, numbered from 0 — visit any cell instantly by its index.',
      points: [
        {
          heading: 'A row of boxes',
          text: 'An array stores many values of ONE type under a single name, numbered from 0.',
        },
        {
          heading: 'Create with new',
          text: 'int[] scores = new int[5] makes 5 cells in one block — all starting at 0.',
        },
        {
          heading: 'Index access',
          text: 'scores[0] reads the first cell; scores.length is how many cells exist.',
        },
        {
          heading: 'Loop through it',
          text: 'for (int i = 0; i < scores.length; i++) visits every cell in order.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Life of an array',
      caption: 'Press Run to walk an array through its whole life, from declaration to iteration.',
      stages: [
        {
          id: 'declare',
          label: 'Declare',
          sub: 'int[] scores',
          detail: 'Declare the array variable — it will hold a reference to a row of ints.',
        },
        {
          id: 'create',
          label: 'Create',
          sub: 'new int[5]',
          detail: 'new int[5] allocates 5 cells in one block on the heap and fills them with 0.',
        },
        {
          id: 'fill',
          label: 'Fill',
          sub: 'scores[0] = 10',
          detail: 'Assign each cell by index — indexes run from 0 to length - 1.',
        },
        {
          id: 'read',
          label: 'Read & use',
          sub: 'scores[2]',
          detail: 'Read any cell instantly by its index — no searching needed.',
        },
        {
          id: 'loop',
          label: 'Iterate',
          sub: 'for loop',
          detail: 'A for loop from 0 to scores.length - 1 touches every element.',
        },
      ],
      finalLabel: 'one array, many values',
    },
    {
      kind: 'stepper',
      title: 'Fill an array, then sum it',
      caption: 'Press play: three cells get values, then the for loop collects them into a total.',
      programs: [
        {
          file: 'Scores.java',
          code: `public class Scores {
    public static void main(String[] args) {
        int[] scores = new int[3];
        scores[0] = 8;
        scores[1] = 9;
        scores[2] = 6;
        int sum = 0;
        for (int i = 0; i < 3; i++) {
            sum = sum + scores[i];
        }
        System.out.println("Total: " + sum);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the Scores class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'new int[3] creates three cells, all holding 0 — scores points at the block.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{0, 0, 0}' }] },
            { line: 4, explain: 'scores[0] = 8 — the first cell is filled.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 0, 0}' }] },
            { line: 5, explain: 'scores[1] = 9.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 0}' }] },
            { line: 6, explain: 'scores[2] = 6 — the last cell; indexes run 0 to 2.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }] },
            { line: 7, explain: 'sum starts at 0 — the running total.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '0' }] },
            { line: 8, explain: 'The loop starts: i = 0, and 0 < 3 is true.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '0' }, { name: 'i', value: '0' }] },
            { line: 9, explain: 'sum = 0 + scores[0] = 8.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '8' }, { name: 'i', value: '0' }] },
            { line: 8, explain: 'i++ makes i = 1; 1 < 3 is true — another round.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '8' }, { name: 'i', value: '1' }] },
            { line: 9, explain: 'sum = 8 + scores[1] = 17.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '17' }, { name: 'i', value: '1' }] },
            { line: 8, explain: 'i becomes 2; 2 < 3 is true.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '17' }, { name: 'i', value: '2' }] },
            { line: 9, explain: 'sum = 17 + scores[2] = 23.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '23' }, { name: 'i', value: '2' }] },
            { line: 8, explain: 'i becomes 3; 3 < 3 is false — the loop ends.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'scores', value: '{8, 9, 6}' }, { name: 'sum', value: '23' }, { name: 'i', value: '3' }] },
            { line: 11, explain: 'The final total prints.', scope: 'main', out: 'Total: 23' },
            { line: 12, explain: 'main is done — the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Linear search, drawn out',
      caption: 'Search walks the array cell by cell — the loop guard and the match test are two diamonds working together.',
      nodes: [
        { id: 'start', label: 'Start', sub: 'search begins', x: 80, y: 240, shape: 'round' },
        { id: 'init', label: 'i = 0', x: 230, y: 240, shape: 'rect' },
        { id: 'bound', label: 'i < length?', x: 400, y: 240, shape: 'diamond' },
        { id: 'match', label: 'a[i] == key?', x: 620, y: 240, shape: 'diamond' },
        { id: 'next', label: 'i = i + 1', sub: 'try next cell', x: 400, y: 400, shape: 'rect' },
        { id: 'found', label: 'Found at i', x: 800, y: 130, shape: 'round' },
        { id: 'missing', label: 'Not found', x: 800, y: 350, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'init' },
        { from: 'init', to: 'bound' },
        { from: 'bound', to: 'match', label: 'yes' },
        { from: 'bound', to: 'missing', label: 'no' },
        { from: 'match', to: 'found', label: 'yes' },
        { from: 'match', to: 'next', label: 'no' },
        { from: 'next', to: 'bound' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the array words',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'index', right: 'The position of a cell — the first one is 0' },
        { left: 'scores.length', right: 'How many cells the array has' },
        { left: 'new int[5]', right: 'Creates 5 cells, all starting at 0' },
        { left: 'scores[2]', right: 'Reads or writes the third cell' },
        { left: 'OutOfBoundsException', right: 'The error when you touch a cell past the last index' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'An array holds many values of one type under a single name.',
        'Indexes start at 0 and run to length - 1 — going past throws ArrayIndexOutOfBoundsException.',
        'new int[5] creates the cells and fills them all with 0.',
        'A for loop from 0 to length - 1 is the standard way to visit every element.',
      ],
    },
  ],
};
