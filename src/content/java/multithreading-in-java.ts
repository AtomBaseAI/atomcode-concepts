import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'multithreading-in-java',
  title: 'Multithreading and Concurrency',
  description:
    'Two call stacks, one program — start threads, watch their output interleave, and learn join, sleep and races.',
  sections: [
    {
      kind: 'intro',
      title: 'Two call stacks at once',
      lead: 'A thread is an independent call stack that the JVM runs alongside main. start() sets one loose; run() is the code it carries.',
      points: [
        {
          heading: 'Two ways in',
          text: 'extends Thread, or implement Runnable and hand it to a Thread — Runnable wins when you also need extends.',
        },
        {
          heading: 'start(), not run()',
          text: 'start() asks the JVM to run run() on a NEW call stack. Calling run() directly just runs it on yours.',
        },
        {
          heading: 'Interleaving',
          text: 'Two threads interleave their prints unpredictably — the exact order can differ every run.',
        },
        {
          heading: 'join() = wait here',
          text: 't.join() makes the caller pause until t finishes — the simplest cure for racing output.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The life of a thread',
      caption: 'From birth to termination — with pauses for sleep and join along the way.',
      nodes: [
        { id: 'new', label: 'new Thread()', shape: 'round', x: 70, y: 60 },
        { id: 'start', label: 'start()', shape: 'rect', x: 260, y: 60 },
        { id: 'run', label: 'RUNNABLE', shape: 'rect', sub: 'running run()', x: 460, y: 60 },
        { id: 'd', label: 'run() done?', shape: 'diamond', x: 460, y: 240 },
        { id: 'wait', label: 'sleep / join', shape: 'rect', sub: 'paused', x: 230, y: 240 },
        { id: 'dead', label: 'TERMINATED', shape: 'rect', x: 700, y: 240 },
      ],
      edges: [
        { from: 'new', to: 'start' },
        { from: 'start', to: 'run' },
        { from: 'run', to: 'd' },
        { from: 'd', to: 'wait', label: 'no' },
        { from: 'wait', to: 'run' },
        { from: 'd', to: 'dead', label: 'yes' },
      ],
    },
    {
      kind: 'stepper',
      title: 'One start(), two call stacks',
      caption: 'This narration shows one possible order (main prints first, then the worker) — with real threads the order can vary.',
      programs: [
        {
          file: 'ThreadDemo.java',
          code: `public class ThreadDemo {
    public static void main(String[] args) {
        Worker w = new Worker();
        System.out.println("main: about to start");
        w.start();
    }
}

class Worker extends Thread {
    public void run() {
        System.out.println("worker: running");
    }
}`,
          steps: [
            { line: 1, explain: 'Two classes: the demo, and a Worker that extends Thread and overrides run().', scope: 'JVM' },
            { line: 2, explain: 'main begins — this is the FIRST call stack.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'new Worker() creates a thread object — nothing is running yet; it is just a loaded spring.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'w', value: 'a Worker thread (not started)' }] },
            { line: 4, explain: 'main prints its line — the worker has not been started, so ordering here is still certain.', scope: 'main', out: 'main: about to start', vars: [{ name: 'w', value: 'a Worker thread (not started)' }] },
            { line: 5, explain: 'w.start() does NOT call run() itself — it asks the JVM to execute Worker.run() on a brand-new call stack. Two stacks now advance in parallel.', scope: 'main', vars: [{ name: 'w', value: 'a Worker thread (started)' }] },
            { line: 11, explain: 'On the worker stack, run() prints its line. In this narration the worker prints after main — real threads may interleave differently.', scope: 'worker', out: 'worker: running' },
            { line: 12, explain: 'run() ends — the worker call stack disappears and the thread is TERMINATED.', scope: 'worker' },
            { line: 13, explain: 'Both stacks finish — the JVM exits once every thread is done.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Thread vocabulary',
      caption: 'Match each term to its meaning.',
      pairs: [
        { left: 'new Thread()', right: 'A thread object created but not running yet' },
        { left: 'start()', right: 'Asks the JVM to run run() on a new call stack' },
        { left: 'run()', right: 'The code the thread executes — start it, never call run directly' },
        { left: 'join()', right: 'Wait until that thread finishes before moving on' },
        { left: 'race condition', right: 'Two threads write shared data and the result depends on timing' },
      ],
    },
    {
      kind: 'predict',
      title: 'join() to the rescue',
      caption: 'Without join the order would be a coin flip — here it is not.',
      file: 'JoinDemo.java',
      code: `public class JoinDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Job());
        t.start();
        t.join();
        System.out.println("main done");
    }
}
class Job implements Runnable {
    public void run() {
        System.out.println("worker");
    }
}`,
      output: ['worker', 'main done'],
      hint: 'join() makes main WAIT until t finishes — so the worker line always prints first, every single run.',
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A thread is its own call stack running beside main.',
        'start() spawns the stack and runs run() on it; calling run() directly runs nothing new.',
        'Implements Runnable when you want to extend something else too.',
        'Thread output interleaves unpredictably — never assume an order without join().',
        'join() turns "whenever" into "after that thread finishes".',
      ],
    },
  ],
};
