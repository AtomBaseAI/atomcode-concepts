import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'control-flow-in-python',
  title: 'Control Flow (if-else)',
  description:
    'Teach your program to choose — watch if, elif and else route execution down exactly one branch at a time.',
  sections: [
    {
      kind: 'intro',
      title: 'Teaching code to choose',
      lead: 'Real programs react: an if checks a condition and runs one branch while skipping the rest.',
      points: [
        {
          heading: 'if = Gatekeeper',
          text: 'The indented body under if runs only when the condition is True.',
        },
        {
          heading: 'elif = Next Check',
          text: 'Tried only when every earlier check failed — the chain stops at the first match.',
        },
        {
          heading: 'else = Safety Net',
          text: 'Runs when nothing above matched; it has no condition of its own.',
        },
        {
          heading: 'Indentation Rules',
          text: 'Everything indented under the if belongs to it; Python uses 4 spaces by convention.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'One chain, one path',
      caption: 'Follow the token: each diamond is a check, and exactly one branch wins.',
      nodes: [
        { id: 'start', label: 'Start', x: 450, y: 50, shape: 'round' },
        { id: 'd1', label: 'score >= 90 ?', x: 450, y: 160, shape: 'diamond' },
        { id: 'a', label: 'Print "A"', x: 770, y: 160, shape: 'rect' },
        { id: 'd2', label: 'score >= 60 ?', x: 450, y: 300, shape: 'diamond' },
        { id: 'b', label: 'Print "B"', x: 770, y: 300, shape: 'rect' },
        { id: 'c', label: 'Print "C"', x: 450, y: 440, shape: 'rect' },
        { id: 'end', label: 'Done', x: 770, y: 440, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'd1' },
        { from: 'd1', to: 'a', label: 'yes' },
        { from: 'd1', to: 'd2', label: 'no' },
        { from: 'd2', to: 'b', label: 'yes' },
        { from: 'd2', to: 'c', label: 'no' },
        { from: 'a', to: 'end' },
        { from: 'b', to: 'end' },
        { from: 'c', to: 'end' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Watch the branches pick themselves',
      caption: 'Conditions are tested top to bottom — the first True wins and the rest of the chain is skipped.',
      programs: [
        {
          file: 'grades.py',
          code: `score = 74

if score >= 90:
    grade = "A"
elif score >= 60:
    grade = "B"
else:
    grade = "C"

print(f"Score {score} gives grade {grade}")`,
          steps: [
            { line: 1, explain: 'score points to 74.', scope: 'main', vars: [{ name: 'score', value: '74' }] },
            { line: 3, explain: 'First check: is 74 >= 90? False — move down the chain.', scope: 'main', vars: [{ name: 'score', value: '74' }] },
            { line: 5, explain: 'Second check: is 74 >= 60? True — this branch is taken.', scope: 'main', vars: [{ name: 'score', value: '74' }] },
            { line: 6, explain: 'The body runs: grade becomes "B". The else below is skipped entirely.', scope: 'main', vars: [{ name: 'score', value: '74' }, { name: 'grade', value: "'B'" }] },
            { line: 10, explain: 'The f-string fills both values and prints the verdict.', scope: 'main', vars: [{ name: 'score', value: '74' }, { name: 'grade', value: "'B'" }], out: 'Score 74 gives grade B' },
            { line: 10, explain: 'Exactly one branch ran. The chain ends and the program does too.', scope: 'main' },
          ],
        },
        {
          file: 'movie.py',
          code: `age = 15
has_ticket = True

if age >= 12 and has_ticket:
    print("Enjoy the movie!")
else:
    print("Sorry, no entry.")`,
          steps: [
            { line: 1, explain: 'age points to 15.', scope: 'main', vars: [{ name: 'age', value: '15' }] },
            { line: 2, explain: 'has_ticket stores the bool True.', scope: 'main', vars: [{ name: 'age', value: '15' }, { name: 'has_ticket', value: 'True' }] },
            { line: 4, explain: '15 >= 12 is True and has_ticket is True — and needs both, so the whole condition is True.', scope: 'main', vars: [{ name: 'age', value: '15' }, { name: 'has_ticket', value: 'True' }] },
            { line: 5, explain: 'The if body runs and prints the happy message.', scope: 'main', vars: [{ name: 'age', value: '15' }, { name: 'has_ticket', value: 'True' }], out: 'Enjoy the movie!' },
            { line: 5, explain: 'The else body never ran — it only fires when the condition is False.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the branch keywords',
      caption: 'Click a keyword, then click its job in the chain.',
      pairs: [
        { left: 'if', right: 'Runs its indented body when the condition is True' },
        { left: 'elif', right: 'The next check — tried only when earlier ones failed' },
        { left: 'else', right: 'The fallback that runs when every check was False' },
        { left: 'and', right: 'Combines two conditions — both must hold' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Only the first matching branch runs. What does this thermometer print?',
      file: 'weather.py',
      hint: 'Only the FIRST matching branch runs — every later branch is skipped. "done" prints no matter which branch was chosen.',
      code: `temp = 9

if temp > 25:
    print("hot")
elif temp > 15:
    print("warm")
else:
    print("cold")

print("done")`,
      output: ['cold', 'done'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'An if/elif/else chain runs exactly one branch — the first whose condition is True.',
        'elif and else are optional; a plain if also works alone.',
        'The colon and the 4-space indent define what belongs to the branch.',
        'Code after the chain always runs, whichever branch was taken.',
        'Conditions end in a bool: comparisons like score >= 60 feed the if.',
      ],
    },
  ],
};
