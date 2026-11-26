import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'control-flow-in-ruby',
  title: 'Control Flow',
  description:
    'Teach programs to decide: if, elsif, unless and case turn true/false questions into different paths.',
  sections: [
    {
      kind: 'intro',
      title: 'Code that chooses',
      lead: 'So far every line ran. Control flow lets your program pick a path: run this, skip that, depending on the answers to true/false questions.',
      points: [
        {
          heading: 'if / elsif / else',
          text: 'Ruby checks each condition top to bottom and runs the first true branch — exactly one.',
        },
        {
          heading: 'unless',
          text: 'Reads like English: run this unless the condition is true.',
        },
        {
          heading: 'case / when',
          text: 'Compare one value against a list of options and run the matching branch.',
        },
        {
          heading: 'Conditions are questions',
          text: 'Every condition boils down to true or false — comparisons and && || ! build them.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Branches in action',
      caption: 'Two programs: one climbs the if/elsif ladder, one tries unless and case/when.',
      programs: [
        {
          file: 'grade.rb',
          code: `score = 78

if score >= 90
  puts "A"
elsif score >= 80
  puts "B"
elsif score >= 70
  puts "C"
else
  puts "Keep trying!"
end

puts "Done"`,
          steps: [
            { line: 1, explain: 'score gets 78.', scope: 'main', vars: [{ name: 'score', value: '78' }] },
            { line: 3, explain: 'First check: 78 >= 90 is false — skip to the next elsif.', scope: 'main', vars: [{ name: 'score', value: '78' }] },
            { line: 5, explain: 'Second check: 78 >= 80 is false — keep climbing down.', scope: 'main', vars: [{ name: 'score', value: '78' }] },
            { line: 7, explain: 'Third check: 78 >= 70 is true — this branch wins.', scope: 'main', vars: [{ name: 'score', value: '78' }] },
            { line: 8, explain: 'The matching body runs and prints C. The remaining branches are skipped entirely.', scope: 'main', vars: [{ name: 'score', value: '78' }], out: 'C' },
            { line: 13, explain: 'Control flow rejoins the main road after end — the script finishes.', scope: 'main', vars: [{ name: 'score', value: '78' }], out: 'Done' },
          ],
        },
        {
          file: 'weather.rb',
          code: `raining = false

unless raining
  puts "No umbrella needed"
end

day = "sat"

case day
when "mon"
  puts "Work day"
when "sat"
  puts "Weekend!"
else
  puts "Just another day"
end`,
          steps: [
            { line: 1, explain: 'raining holds false.', scope: 'main', vars: [{ name: 'raining', value: 'false' }] },
            { line: 3, explain: 'unless runs its body only when the condition is false — and it is, so we step in.', scope: 'main', vars: [{ name: 'raining', value: 'false' }] },
            { line: 4, explain: 'The unless body runs.', scope: 'main', vars: [{ name: 'raining', value: 'false' }], out: 'No umbrella needed' },
            { line: 7, explain: 'day gets the String "sat".', scope: 'main', vars: [{ name: 'raining', value: 'false' }, { name: 'day', value: 'sat' }] },
            { line: 10, explain: 'case compares day with "mon" — no match, keep looking.', scope: 'main', vars: [{ name: 'raining', value: 'false' }, { name: 'day', value: 'sat' }] },
            { line: 12, explain: 'Next when: "sat" matches day!', scope: 'main', vars: [{ name: 'raining', value: 'false' }, { name: 'day', value: 'sat' }] },
            { line: 13, explain: 'The matching body prints Weekend! — the else branch never runs.', scope: 'main', vars: [{ name: 'raining', value: 'false' }, { name: 'day', value: 'sat' }], out: 'Weekend!' },
            { line: 16, explain: 'case is finished — exactly one when branch ran.', scope: 'main', vars: [{ name: 'raining', value: 'false' }, { name: 'day', value: 'sat' }] },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Walking the if ladder',
      caption: 'Each diamond is a question. Ruby stops asking as soon as one answer is yes.',
      nodes: [
        { id: 'start', label: 'Start', x: 100, y: 60, shape: 'round' },
        { id: 'check1', label: 'Score >= 90?', x: 400, y: 60, shape: 'diamond' },
        { id: 'gradeA', label: 'Grade A', x: 720, y: 60, shape: 'rect' },
        { id: 'check2', label: 'Score >= 70?', x: 400, y: 230, shape: 'diamond' },
        { id: 'gradeC', label: 'Grade C', x: 720, y: 230, shape: 'rect' },
        { id: 'retry', label: 'Keep trying!', x: 400, y: 400, shape: 'rect' },
        { id: 'done', label: 'Next code', x: 720, y: 400, shape: 'round' },
      ],
      edges: [
        { from: 'start', to: 'check1' },
        { from: 'check1', to: 'gradeA', label: 'yes' },
        { from: 'check1', to: 'check2', label: 'no' },
        { from: 'check2', to: 'gradeC', label: 'yes' },
        { from: 'check2', to: 'retry', label: 'no' },
        { from: 'gradeA', to: 'done' },
        { from: 'gradeC', to: 'done' },
        { from: 'retry', to: 'done' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the decision keywords',
      caption: 'Click a keyword, then click its job to lock the pair.',
      pairs: [
        { left: 'if / elsif / else', right: 'Run the first branch whose condition is true' },
        { left: 'unless', right: 'Runs the branch when the condition is false' },
        { left: 'case / when', right: 'Compare one value against many options' },
        { left: '&&', right: 'Both sides must be true' },
        { left: '||', right: 'At least one side must be true' },
        { left: '!', right: 'Flips true to false and back again' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Three kinds of branches, one number — read each question carefully.',
      file: 'choices.rb',
      hint: '12 > 10 and 12 < 20 are both true, so && lets the first branch through. unless runs only when the condition is false — 12 == 12 is true, so nothing prints. And 12 is not in 1, 2, 3, so the else branch catches it.',
      code: `n = 12

if n > 10 && n < 20
  puts "teen zone"
end

unless n == 12
  puts "not twelve"
end

case n
when 1, 2, 3
  puts "small"
else
  puts "bigger"
end`,
      output: ['teen zone', 'bigger'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'if/elsif checks top to bottom and runs exactly one branch.',
        'unless runs when the condition is false — the opposite of if.',
        'case/when compares one value against many options.',
        '&& needs both sides true; || needs one; ! flips.',
        'Every condition is just a true/false question.',
      ],
    },
  ],
};
