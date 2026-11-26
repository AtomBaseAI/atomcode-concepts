import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'control-statements-in-java',
  title: 'Control Statements',
  description:
    'Teach your programs to choose: steer execution through if-else ladders and switch cases without a single wrong turn.',
  sections: [
    {
      kind: 'intro',
      title: 'Choices, choices',
      lead: 'Programs get smart when they choose. if/else tests conditions; switch matches one value against fixed cases.',
      points: [
        {
          heading: 'if / else if / else',
          text: 'Conditions are tested top to bottom — the first true branch runs and the rest are skipped.',
        },
        {
          heading: 'switch',
          text: 'One value, many cases: a cleaner ladder when you are matching fixed options like menu choices.',
        },
        {
          heading: 'break stops it',
          text: 'Without break, a matching case falls through into the next one — usually a bug.',
        },
        {
          heading: 'default catches all',
          text: 'The case that runs when nothing else matched — a safety net for surprise values.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'An if-else ladder picks a grade',
      caption: 'Press play and follow score 78 as each condition is tested top to bottom until one says true.',
      programs: [
        {
          file: 'Grader.java',
          code: `public class Grader {
    public static void main(String[] args) {
        int score = 78;
        char grade;
        if (score >= 90) {
            grade = 'A';
        } else if (score >= 70) {
            grade = 'B';
        } else {
            grade = 'C';
        }
        System.out.println("Score: " + score);
        System.out.println("Grade: " + grade);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads the Grader class into memory.', scope: 'JVM' },
            { line: 2, explain: 'main begins — the grading decision starts here.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'score stores 78.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'score', value: '78' }] },
            { line: 4, explain: 'grade is declared but holds no value yet — a branch will fill it.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'score', value: '78' }, { name: 'grade', value: '(unset)' }] },
            { line: 5, explain: 'First check: 78 >= 90 is false — the A branch is skipped.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'score', value: '78' }, { name: 'grade', value: '(unset)' }] },
            { line: 7, explain: 'Next check: 78 >= 70 is true — this branch runs.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'score', value: '78' }, { name: 'grade', value: '(unset)' }] },
            { line: 8, explain: 'grade becomes B — the ladder stops here.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'score', value: '78' }, { name: 'grade', value: "'B'" }] },
            { line: 12, explain: 'The score prints.', scope: 'main', out: 'Score: 78' },
            { line: 13, explain: 'The chosen grade prints.', scope: 'main', out: 'Grade: B' },
            { line: 14, explain: 'main is done — the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Inside a switch',
      caption: 'A switch jumps straight to the matching case — and every break stops the fall-through before the next case.',
      nodes: [
        { id: 'start', label: 'switch (day)', sub: 'test one value', x: 450, y: 60, shape: 'rect' },
        { id: 'c1', label: 'day == 1?', x: 220, y: 180, shape: 'diamond' },
        { id: 'c2', label: 'day == 2?', x: 450, y: 180, shape: 'diamond' },
        { id: 'def', label: 'default case', x: 680, y: 180, shape: 'rect' },
        { id: 'a1', label: 'Print Monday', x: 220, y: 320, shape: 'rect' },
        { id: 'a2', label: 'Print Tuesday', x: 450, y: 320, shape: 'rect' },
        { id: 'end', label: 'break → done', x: 450, y: 445, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'c1' },
        { from: 'c1', to: 'a1', label: 'yes' },
        { from: 'c1', to: 'c2', label: 'no' },
        { from: 'c2', to: 'a2', label: 'yes' },
        { from: 'c2', to: 'def', label: 'no' },
        { from: 'a1', to: 'end' },
        { from: 'a2', to: 'end' },
        { from: 'def', to: 'end' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the control keywords',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'if', right: 'Runs its block only when the condition is true' },
        { left: 'else if', right: 'Next check when the previous condition failed' },
        { left: 'switch', right: 'Picks one case to run based on a single value' },
        { left: 'break', right: 'Exits the switch so no fall-through happens' },
        { left: 'default', right: 'Runs when no case matched the value' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A switch with a missing break — trace where execution falls before you guess.',
      file: 'Levels.java',
      hint: 'case 1 has no break — execution falls through into the next case until a break stops it.',
      code: `public class Levels {
    public static void main(String[] args) {
        int level = 1;
        switch (level) {
            case 1:
                System.out.println("Bronze");
            case 2:
                System.out.println("Silver");
                break;
            case 3:
                System.out.println("Gold");
                break;
            default:
                System.out.println("Unknown");
        }
    }
}`,
      output: ['Bronze', 'Silver'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'if/else if/else tests conditions top to bottom — the first true branch wins.',
        'switch matches one value against fixed cases — cleaner than long ladders.',
        'Every case needs a break, or execution falls into the next case.',
        'default catches every value that no case handled.',
      ],
    },
  ],
};
