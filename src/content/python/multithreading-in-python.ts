import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'multithreading-in-python',
  title: 'Multithreading and Concurrency',
  description:
    'Start real threads, tame them with join, and watch two call stacks share one interpreter step by step.',
  sections: [
    {
      kind: 'intro',
      title: 'Two workers, one room',
      lead: 'A thread is an independent line of execution with its own call stack — started in one line, coordinated with join.',
      points: [
        {
          heading: 'Two Call Stacks',
          text: 'A thread runs its own stack inside the same process, sharing the same memory.',
        },
        {
          heading: 'target = The Job',
          text: 'Thread(target=func) packages a function; start() runs it on a new stack.',
        },
        {
          heading: 'join = The Rendezvous',
          text: 'join() blocks the caller until that thread finishes — perfect for ordering output.',
        },
        {
          heading: 'The GIL',
          text: 'CPython lets only one thread run Python bytecode at a time; threads shine while waiting on I/O.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'One second, two threads',
      caption: 'Press Run for the timeline of a main thread that starts a worker and waits properly.',
      stages: [
        {
          id: 'start',
          label: 't.start()',
          detail: 'The main thread starts the worker; a second call stack appears in the same process.',
        },
        {
          id: 'work',
          label: 'worker runs',
          detail: 'The worker walks its own loop, printing as it goes — independent of main.',
        },
        {
          id: 'join',
          label: 'main joins',
          detail: 'join() parks main until the worker finishes — a clean hand-off point.',
        },
        {
          id: 'end',
          label: 'worker ends',
          detail: 'The worker function returns and its stack disappears.',
        },
        {
          id: 'resume',
          label: 'main resumes',
          detail: 'join() returns and main continues from the very next line.',
        },
      ],
      finalLabel: 'one process, two threads',
    },
    {
      kind: 'stepper',
      title: 'Start a worker, then join it',
      caption: 'join() makes this run deterministic — without it, main and worker could interleave in any order.',
      programs: [
        {
          file: 'threads.py',
          code: `import threading

def worker():
    for i in range(2):
        print("worker", i)

t = threading.Thread(target=worker)
t.start()
t.join()
print("main done")`,
          steps: [
            { line: 1, explain: 'threading ships with Python — it starts real threads inside one process.', scope: 'main', vars: [] },
            { line: 7, explain: 'Thread(target=worker) wraps the function into a thread object. Nothing runs yet.', scope: 'main', vars: [{ name: 't', value: 'Thread' }] },
            { line: 8, explain: 't.start() flips the switch: a SECOND call stack appears and starts running worker(). Two threads share the interpreter now.', scope: 'main', vars: [{ name: 't', value: 'Thread (running)' }] },
            { line: 9, explain: 'Main parks itself at t.join() — frozen until the worker finishes. Meanwhile the worker prints.', scope: 'worker', vars: [{ name: 't', value: 'Thread (running)' }], out: 'worker 0' },
            { line: 9, explain: 'The worker keeps going on its own stack — its loop is independent of main.', scope: 'worker', vars: [{ name: 't', value: 'Thread (running)' }], out: 'worker 1' },
            { line: 9, explain: 'The worker is done — join() unblocks and main resumes.', scope: 'main', vars: [{ name: 't', value: 'Thread (finished)' }] },
            { line: 10, explain: 'print runs on the main thread. join() guaranteed the worker went first.', scope: 'main', vars: [{ name: 't', value: 'Thread (finished)' }], out: 'main done' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the threading vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'threading.Thread', right: 'A worker object; start() brings it to life' },
        { left: 't.start()', right: 'Runs the target on a brand-new call stack' },
        { left: 't.join()', right: 'Blocks the caller until that thread finishes' },
        { left: 'GIL', right: 'CPython switch: one thread runs Python code at a time' },
        { left: 'race condition', right: 'Threads share data and the result depends on timing' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Two threads — but the joins chain them into a fully ordered run.',
      file: 'relay.py',
      hint: 'join() waits for one thread to finish before the next starts — sequential joins make the output fully ordered.',
      code: `import threading

def stamp(name):
    print(name, "start")
    print(name, "end")

a = threading.Thread(target=stamp, args=("A",))
b = threading.Thread(target=stamp, args=("B",))
a.start()
a.join()
b.start()
b.join()
print("both done")`,
      output: ['A start', 'A end', 'B start', 'B end', 'both done'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'threading.Thread(target=fn) plus t.start() runs fn on a second call stack.',
        't.join() waits for the worker — use it whenever output order matters.',
        'Without join, main and worker can interleave unpredictably run to run.',
        'Threads share memory; unsynchronized writes can cause race conditions.',
        'Because of the GIL, Python threads take turns — great for I/O, not for CPU speed-ups.',
      ],
    },
  ],
};
