import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'exception-handling-in-ruby',
  title: 'Exception Handling',
  description:
    'Meet begin, rescue, raise and ensure — how Ruby lets a program stumble, clean up after itself and keep going instead of crashing.',
  sections: [
    {
      kind: 'intro',
      title: 'Programs stumble — plan for it',
      lead: 'Files go missing, users type nonsense, nil sneaks in. Ruby turns disasters into catchable objects so your program can recover.',
      points: [
        {
          heading: 'raise Throws',
          text: 'raise births an exception object describing what went wrong and stops the current method.',
        },
        {
          heading: 'rescue Catches',
          text: 'A begin...rescue...end block guards code; rescue runs when an error appears inside.',
        },
        {
          heading: 'ensure Always Runs',
          text: 'Cleanup code that must happen — closing files, printing farewells — belongs in ensure.',
        },
        {
          heading: 'Errors Carry Info',
          text: 'Catch one as e and read e.message to tell the user what actually happened.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The life of an exception',
      caption: 'Press Run and follow one raise from birth to recovery.',
      stages: [
        {
          id: 'raise',
          label: 'raise',
          sub: 'an error is born',
          detail: 'raise "message" creates an exception object carrying the message and the exact spot in the code where things went wrong.',
        },
        {
          id: 'unwind',
          label: 'Unwind',
          sub: 'the call stack',
          detail: 'Ruby stops the current method and starts popping frames, climbing out of every caller while hunting for a rescue.',
        },
        {
          id: 'rescue',
          label: 'rescue',
          sub: 'catch the error',
          detail: 'The first matching rescue clause in some begin block catches the exception; rescue => e binds it to e for inspection.',
        },
        {
          id: 'ensure',
          label: 'ensure',
          sub: 'cleanup, always',
          detail: 'Whether the block succeeded or blew up, ensure runs — close files, release locks, say goodbye.',
        },
        {
          id: 'resume',
          label: 'Next line',
          sub: 'life goes on',
          detail: 'Execution resumes after the begin/end block — the program was interrupted, not killed.',
        },
      ],
      finalLabel: 'Program survives',
    },
    {
      kind: 'stepper',
      title: 'Watch an error get born and caught',
      caption: 'check(5) sails through; check(-1) raises — and the rescue plus ensure team up to land the plane.',
      programs: [
        {
          file: 'rescue_demo.rb',
          code: `def check(age)
  if age < 0
    raise "age cannot be negative"
  end
  "age is \#{age}"
end

begin
  puts check(5)
  puts check(-1)
  puts "after the error"
rescue => e
  puts "Caught: \#{e.message}"
ensure
  puts "check complete"
end`,
          steps: [
            { line: 1, explain: 'def check stores the method — notice the raise waiting patiently inside it.', scope: 'main', vars: [] },
            { line: 3, explain: 'This raise will birth an exception object the day it actually runs. Today it just waits.', scope: 'main', vars: [] },
            { line: 8, explain: 'begin opens the guarded zone — errors raised in here get caught below.', scope: 'main', vars: [] },
            { line: 9, explain: 'check(5) runs: age is 5, the if is skipped, and the last expression returns "age is 5".', scope: 'check', vars: [{ name: 'age', value: '5' }] },
            { line: 9, explain: 'puts prints the returned string.', scope: 'main', vars: [], out: 'age is 5' },
            { line: 10, explain: 'check(-1) is called — this time age < 0 is true.', scope: 'check', vars: [{ name: 'age', value: '-1' }] },
            { line: 10, explain: 'raise fires: an exception object is born and check stops dead, never returning.', scope: 'check', vars: [{ name: 'age', value: '-1' }] },
            { line: 12, explain: 'The call stack unwinds to the nearest rescue — e now holds the caught exception.', scope: 'main', vars: [{ name: 'e', value: '#<RuntimeError>' }] },
            { line: 13, explain: 'e.message reads "age cannot be negative".', scope: 'main', vars: [{ name: 'e', value: '#<RuntimeError>' }], out: 'Caught: age cannot be negative' },
            { line: 11, explain: 'This puts was skipped — the error jumped straight over it on the way to rescue.', scope: 'main', vars: [{ name: 'e', value: '#<RuntimeError>' }] },
            { line: 14, explain: 'The ensure clause runs next — always, on every path.', scope: 'main', vars: [{ name: 'e', value: '#<RuntimeError>' }] },
            { line: 15, explain: 'Its puts prints.', scope: 'main', vars: [{ name: 'e', value: '#<RuntimeError>' }], out: 'check complete' },
            { line: 16, explain: 'end closes the block — the program survived and finishes normally.', scope: 'main', vars: [{ name: 'e', value: '#<RuntimeError>' }] },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'What happens when things go wrong',
      caption: 'Every raise travels this road: search for rescue, then clean up with ensure.',
      nodes: [
        { id: 'run', label: 'Code runs', x: 120, y: 80, shape: 'round' },
        { id: 'raised', label: 'Error raised?', x: 430, y: 80, shape: 'diamond' },
        { id: 'found', label: 'Matching rescue?', sub: 'rescue => e', x: 430, y: 220, shape: 'diamond' },
        { id: 'handle', label: 'Handle the error', sub: 'e.message', x: 740, y: 220, shape: 'rect' },
        { id: 'crash', label: 'No rescue anywhere', sub: 'trace printed, exit', x: 430, y: 360, shape: 'rect' },
        { id: 'ensure', label: 'ensure clause', sub: 'cleanup, always', x: 740, y: 360, shape: 'rect' },
        { id: 'after', label: 'Code after end', sub: 'life goes on', x: 740, y: 470, shape: 'round' },
      ],
      edges: [
        { from: 'run', to: 'raised' },
        { from: 'raised', to: 'found', label: 'yes' },
        { from: 'raised', to: 'ensure', label: 'no' },
        { from: 'found', to: 'handle', label: 'yes' },
        { from: 'found', to: 'crash', label: 'no' },
        { from: 'handle', to: 'ensure' },
        { from: 'ensure', to: 'after' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A safe, a lock and one stubborn line that never runs.',
      file: 'vault.rb',
      hint: 'raise stops the begin block instantly, so "never runs" never prints. rescue handles the error, ensure always runs, and only then does the program continue after end.',
      code: `begin
  puts "open safe"
  raise "locked!"
  puts "never runs"
rescue => e
  puts "alarm: \#{e.message}"
ensure
  puts "door closed"
end
puts "goodnight"`,
      output: ['open safe', 'alarm: locked!', 'door closed', 'goodnight'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'begin/rescue/end is the guarded zone — rescue catches errors raised inside.',
        'raise births an exception; e.message tells you what went wrong.',
        'ensure runs on every path: success, failure, even a re-raise.',
        'Lines after a raise inside the same block are skipped entirely.',
        'With no matching rescue anywhere, Ruby prints the trace and exits.',
      ],
    },
  ],
};
