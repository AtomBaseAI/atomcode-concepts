import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'operators-in-java',
  title: 'Operators',
  description:
    'Variables hold the data; operators put it to work — add, compare, decide. Master the symbols every Java program leans on.',
  sections: [
    {
      kind: 'intro',
      title: 'Variables + operators = work',
      lead: 'A variable is a typed box; an operator is the action performed on what is inside. Together they do all the real work.',
      points: [
        {
          heading: 'Typed boxes',
          text: 'int count, double price, boolean ok, String name — declare the type once and Java enforces it forever.',
        },
        {
          heading: 'Arithmetic',
          text: '+ - * / % compute numbers. Careful: 7 / 2 is 3 when both sides are ints — the fraction is dropped.',
        },
        {
          heading: 'Compare and combine',
          text: '== != < > <= >= produce booleans; && || ! combine or flip them.',
        },
        {
          heading: 'Assign shortcuts',
          text: '= stores a value; +=, -= and ++ update in place: total += 5 is total = total + 5.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Operators in action',
      caption: 'Press play and watch arithmetic, remainder, division and logic compute one by one.',
      programs: [
        {
          file: 'OpsDemo.java',
          code: `public class OpsDemo {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;
        int sum = a + b;
        int rem = a % b;
        double avg = sum / 2.0;
        boolean both = a > 10 && b < 10;

        System.out.println("Sum: " + sum);
        System.out.println("Remainder: " + rem);
        System.out.println("Average: " + avg);
        System.out.println("Both true: " + both);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the OpsDemo class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main begins — the operator showcase starts here.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'An int box named a stores 17.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'a', value: '17' }] },
            { line: 4, explain: 'An int box named b stores 5.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'a', value: '17' }, { name: 'b', value: '5' }] },
            { line: 5, explain: 'The + operator adds: sum = 17 + 5 = 22.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'a', value: '17' }, { name: 'b', value: '5' }, { name: 'sum', value: '22' }] },
            { line: 6, explain: 'The % operator keeps the remainder after division: 17 % 5 = 2.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'a', value: '17' }, { name: 'b', value: '5' }, { name: 'sum', value: '22' }, { name: 'rem', value: '2' }] },
            { line: 7, explain: 'Dividing by the double 2.0 keeps the fraction: avg = 11.0.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'a', value: '17' }, { name: 'b', value: '5' }, { name: 'sum', value: '22' }, { name: 'rem', value: '2' }, { name: 'avg', value: '11.0' }] },
            { line: 8, explain: '&& needs both sides true: 17 > 10 is true AND 5 < 10 is true, so both is true.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'a', value: '17' }, { name: 'b', value: '5' }, { name: 'sum', value: '22' }, { name: 'rem', value: '2' }, { name: 'avg', value: '11.0' }, { name: 'both', value: 'true' }] },
            { line: 10, explain: 'Concatenation joins the text with the number and prints it.', scope: 'main', out: 'Sum: 22' },
            { line: 11, explain: 'The remainder result prints.', scope: 'main', out: 'Remainder: 2' },
            { line: 12, explain: 'A double prints with its decimal part.', scope: 'main', out: 'Average: 11.0' },
            { line: 13, explain: 'Booleans print as the text true or false.', scope: 'main', out: 'Both true: true' },
            { line: 14, explain: 'main is done — its frame is removed and the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Deciding with && and >=',
      caption: 'This pass/fail check is the expression marks >= 40 && attend >= 75 drawn as a flowchart — both sides must say yes.',
      nodes: [
        { id: 'input', label: 'Input marks', sub: 'and attendance', x: 90, y: 210, shape: 'io' },
        { id: 'd1', label: 'marks >= 40?', x: 330, y: 210, shape: 'diamond' },
        { id: 'd2', label: 'attend >= 75?', x: 570, y: 210, shape: 'diamond' },
        { id: 'pass', label: 'Pass!', x: 790, y: 110, shape: 'round' },
        { id: 'retake', label: 'Retake exam', x: 790, y: 310, shape: 'rect' },
        { id: 'fail', label: 'Fail', x: 570, y: 400, shape: 'rect' },
      ],
      edges: [
        { from: 'input', to: 'd1' },
        { from: 'd1', to: 'd2', label: 'yes' },
        { from: 'd1', to: 'fail', label: 'no' },
        { from: 'd2', to: 'pass', label: 'yes' },
        { from: 'd2', to: 'retake', label: 'no' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the operators',
      caption: 'Click an operator, then click what it does to lock the pair.',
      pairs: [
        { left: '%', right: 'Remainder after division: 17 % 5 is 2' },
        { left: '/', right: 'Integer division: 7 / 2 is 3 — the fraction is dropped' },
        { left: '&&', right: 'True only when BOTH sides are true' },
        { left: '||', right: 'True when AT LEAST one side is true' },
        { left: '++', right: 'Adds 1 to a variable: i++ means i = i + 1' },
        { left: '==', right: 'Compares two values — = stores instead' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two classic traps in one program: integer division and operator precedence.',
      file: 'Divide.java',
      hint: 'When both sides of / are ints, Java throws away the fraction. And * runs before -.',
      code: `public class Divide {
    public static void main(String[] args) {
        int total = 7;
        int parts = 2;
        System.out.println(total / parts);
        System.out.println(total % parts);
        double fixed = total / 2.0;
        System.out.println(fixed);
        System.out.println(10 - 4 * 2);
    }
}`,
      output: ['3', '1', '3.5', '2'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Operators compute: + - * / % for numbers, with % giving the remainder.',
        'int / int throws away the fraction — 7 / 2 is 3, not 3.5.',
        'Comparisons produce booleans: == != < > <= >=.',
        '&& needs both sides true; || needs at least one; ! flips a boolean.',
        '+=, -= and ++ are shortcuts for updating a variable in place.',
      ],
    },
  ],
};
