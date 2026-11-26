import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'threads-in-ruby',
  title: 'Threads and Concurrency',
  description:
    'Threads run code side by side — spawn them with Thread.new, wait with join, and see why their console output can interleave.',
  sections: [
    {
      kind: 'intro',
      title: 'Two lines of execution, one program',
      lead: 'A thread is a second line of execution inside the same process — it shares your objects and prints to the same console.',
      points: [
        {
          heading: 'Thread.new Spawns',
          text: 'Thread.new { ... } starts the block immediately on its own line of execution.',
        },
        {
          heading: 'join Waits',
          text: 't.join blocks the caller until that thread has completely finished.',
        },
        {
          heading: 'Everything Is Shared',
          text: 'Threads see the same objects and globals — shared state needs care.',
        },
        {
          heading: 'Timing Is Real',
          text: 'Without sleeps or joins, which thread prints first can change from run to run.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Main and worker take turns',
      caption: 'One run of this program: the sleep makes this order reliable — without it, the two prints could swap.',
      programs: [
        {
          file: 'threads.rb',
          code: `t = Thread.new do
  puts "worker: starting"
  sleep(0.1)
  puts "worker: done"
end

puts "main: working meanwhile"
t.join
puts "main: all finished"`,
          steps: [
            { line: 1, explain: 'Thread.new starts the block on a second line of execution; t holds that thread.', scope: 'main', vars: [{ name: 't', value: '#<Thread>' }] },
            { line: 2, explain: 'The worker thread grabs the console first and prints.', scope: 'worker', vars: [{ name: 't', value: '#<Thread>' }], out: 'worker: starting' },
            { line: 3, explain: 'sleep(0.1) pauses the worker for a tenth of a second — the interpreter is free for main.', scope: 'worker', vars: [{ name: 't', value: '#<Thread>' }] },
            { line: 4, explain: 'The nap ends and the worker prints its last line — main has been running meanwhile.', scope: 'worker', vars: [{ name: 't', value: '#<Thread>' }], out: 'worker: done' },
            { line: 7, explain: 'This is the moment main printed — right inside the workers nap.', scope: 'main', vars: [{ name: 't', value: '#<Thread>' }], out: 'main: working meanwhile' },
            { line: 8, explain: 't.join makes main wait for the worker — it already finished, so this returns right away.', scope: 'main', vars: [{ name: 't', value: '#<Thread>' }] },
            { line: 9, explain: 'Both lines of execution are back together and the script ends.', scope: 'main', vars: [{ name: 't', value: '#<Thread>' }], out: 'main: all finished' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The life of a thread',
      caption: 'A thread is born running, dozes when it waits, and dies when its block ends.',
      nodes: [
        { id: 'born', label: 'Thread.new', sub: 'a worker is born', x: 120, y: 80, shape: 'round' },
        { id: 'run', label: 'Running', sub: 'block executes', x: 420, y: 80, shape: 'rect' },
        { id: 'waitq', label: 'Waiting?', sub: 'sleep or IO', x: 420, y: 220, shape: 'diamond' },
        { id: 'sleep', label: 'Sleeping', sub: 'paused, not dead', x: 720, y: 220, shape: 'rect' },
        { id: 'dead', label: 'Dead', sub: 'block finished', x: 420, y: 360, shape: 'round' },
        { id: 'join', label: 'join returns', sub: 'main moves on', x: 720, y: 360, shape: 'rect' },
      ],
      edges: [
        { from: 'born', to: 'run' },
        { from: 'run', to: 'waitq' },
        { from: 'waitq', to: 'sleep', label: 'yes' },
        { from: 'sleep', to: 'run', label: 'wake up' },
        { from: 'waitq', to: 'dead', label: 'no' },
        { from: 'dead', to: 'join', label: 'join called' },
      ],
    },
    {
      kind: 'pipeline',
      title: 'A timeline of one run',
      caption: 'Press Run to replay the exact interleaving the stepper showed.',
      stages: [
        {
          id: 'spawn',
          label: 'Thread.new',
          sub: 'worker born',
          detail: 'Thread.new do ... end immediately starts the block on a second line of execution; main keeps going.',
        },
        {
          id: 'wprint',
          label: 'worker prints',
          sub: 'its first line',
          detail: 'The worker wins the console first: "worker: starting" appears.',
        },
        {
          id: 'nap',
          label: 'sleep(0.1)',
          sub: 'worker pauses',
          detail: 'The worker naps for a tenth of a second, handing the interpreter a free window.',
        },
        {
          id: 'mprint',
          label: 'main prints',
          sub: 'both alive',
          detail: 'main slips its message into the window while the worker is still sleeping.',
        },
        {
          id: 'join',
          label: 'join',
          sub: 'main waits',
          detail: 't.join blocks main until the worker thread has completely finished.',
        },
        {
          id: 'last',
          label: 'worker done',
          sub: 'then main',
          detail: 'The worker prints "done", join returns, and main prints the final line.',
        },
      ],
      finalLabel: 'Two lines, one console',
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'The worker naps first — main slips in while it sleeps.',
      file: 'nap.rb',
      hint: 'The worker sleeps for 50 milliseconds before printing, so main comfortably prints its line during the nap. join then holds main until the worker is finished, and only then prints the last line.',
      code: `t = Thread.new do
  sleep(0.05)
  puts "T-done"
end

puts "main-1"
t.join
puts "main-2"`,
      output: ['main-1', 'T-done', 'main-2'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Thread.new { } starts a second line of execution immediately.',
        'join waits for a thread to finish before the caller moves on.',
        'Threads share memory — the same objects, the same globals.',
        'sleep yields the interpreter so other threads get their turns.',
        'Unjoined threads can be cut off when the main script exits.',
      ],
    },
  ],
};
