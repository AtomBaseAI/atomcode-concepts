import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'functions-in-java',
  title: 'Functions and Modular Programming',
  description:
    'Chop big problems into named, reusable methods — pass values in, get results back, and keep main short and sweet.',
  sections: [
    {
      kind: 'intro',
      title: 'One job per method',
      lead: 'A method is a named mini-program: values come in through parameters, a result comes out through return.',
      points: [
        {
          heading: 'One job per method',
          text: 'A method packages a named task — greet(), add(), printLine() — and you can call it anywhere, any number of times.',
        },
        {
          heading: 'Parameters feed it',
          text: 'Values passed in (arguments) let one method work on many different inputs.',
        },
        {
          heading: 'Return sends back',
          text: 'return hands a result to the caller; void methods just do their job and end.',
        },
        {
          heading: 'Modular programs',
          text: 'Big problems split into small methods are easier to write, test and fix.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Anatomy of a method call',
      caption: 'Press Run to follow one call from the moment main hits it to the moment the result lands back.',
      stages: [
        {
          id: 'call',
          label: 'Call',
          sub: 'greet("Ava")',
          detail: 'The program hits greet("Ava") — execution pauses in main and jumps to the method, carrying the argument.',
        },
        {
          id: 'frame',
          label: 'Stack frame',
          sub: 'new on the stack',
          detail: 'Java pushes a fresh frame on the stack for the call — its parameters and local variables live here.',
        },
        {
          id: 'run',
          label: 'Run body',
          sub: 'line by line',
          detail: 'The statements inside the method execute, using the parameter values received from the caller.',
        },
        {
          id: 'return',
          label: 'Return',
          sub: 'send result back',
          detail: 'return sends the result back to the exact spot the call came from — a void method simply ends.',
        },
        {
          id: 'resume',
          label: 'Resume main',
          sub: 'frame popped',
          detail: 'The frame is popped, the returned value replaces the call, and main continues where it left off.',
        },
      ],
      finalLabel: 'main continues',
    },
    {
      kind: 'stepper',
      title: 'Calls that return and calls that act',
      caption: 'Two tabs: greet() returns a value main prints, and buyTicket() is a void method that updates a static field.',
      programs: [
        {
          file: 'Greeter.java',
          code: `public class Greeter {
    public static void main(String[] args) {
        String who = "Ava";
        System.out.println("Ready...");
        System.out.println(greet(who));
    }

    static String greet(String name) {
        return "Hi, " + name + "!";
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads Greeter — main and the greet helper live in one class.', scope: 'JVM' },
            { line: 2, explain: 'main begins.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 3, explain: 'who stores "Ava" — the value that greet will receive.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'who', value: '"Ava"' }] },
            { line: 4, explain: 'A warm-up print so you can see main run before the call.', scope: 'main', out: 'Ready...' },
            { line: 5, explain: 'greet(who) is called — a new frame is pushed and execution jumps down into greet.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'who', value: '"Ava"' }] },
            { line: 8, explain: 'greet starts: its parameter name receives "Ava".', scope: 'Greeter.greet', vars: [{ name: 'name', value: '"Ava"' }] },
            { line: 9, explain: 'return builds "Hi, Ava!" and hands it back to the call site in main.', scope: 'Greeter.greet', vars: [{ name: 'name', value: '"Ava"' }] },
            { line: 10, explain: 'The frame of greet is popped — println in main prints the returned value.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'who', value: '"Ava"' }], out: 'Hi, Ava!' },
            { line: 11, explain: 'main is done — the stack is empty and the JVM exits.', scope: 'JVM' },
          ],
        },
        {
          file: 'Ticket.java',
          code: `public class Ticket {
    static double balance = 40.0;

    public static void main(String[] args) {
        System.out.println("Trip started");
        buyTicket(12.5);
    }

    static void buyTicket(double price) {
        balance = balance - price;
        System.out.println("Balance: " + balance);
    }
}`,
          steps: [
            { line: 1, explain: 'The JVM loads Ticket — balance is one static field shared by the whole class.', scope: 'JVM' },
            { line: 4, explain: 'main begins; the static field balance starts at 40.0.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'balance', value: '40.0' }] },
            { line: 5, explain: 'The trip announcement prints.', scope: 'main', out: 'Trip started' },
            { line: 6, explain: 'buyTicket(12.5) is called — a new frame is pushed and execution jumps down into the method.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'balance', value: '40.0' }] },
            { line: 9, explain: 'buyTicket starts: its parameter price receives 12.5.', scope: 'Ticket.buyTicket', vars: [{ name: 'balance', value: '40.0' }, { name: 'price', value: '12.5' }] },
            { line: 10, explain: 'balance = 40.0 - 12.5 = 27.5 — the static field is updated.', scope: 'Ticket.buyTicket', vars: [{ name: 'balance', value: '27.5' }, { name: 'price', value: '12.5' }] },
            { line: 11, explain: 'The new balance prints.', scope: 'Ticket.buyTicket', out: 'Balance: 27.5' },
            { line: 12, explain: 'buyTicket ends — its frame is popped and main has nothing left to run.', scope: 'Ticket.buyTicket', vars: [{ name: 'balance', value: '27.5' }] },
            { line: 13, explain: 'main is done — the stack is empty and the JVM exits.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One method, two calls — the second call feeds on the result of the first.',
      file: 'Doubler.java',
      hint: 'twice(3) returns 6. Then twice(a) doubles that again before the + 1.',
      code: `public class Doubler {
    static int twice(int n) {
        return n * 2;
    }

    public static void main(String[] args) {
        int a = twice(3);
        int b = twice(a) + 1;
        System.out.println(a);
        System.out.println(b);
    }
}`,
      output: ['6', '13'],
    },
    {
      kind: 'match',
      title: 'Match the method words',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'method', right: 'A named block of code you can call again and again' },
        { left: 'parameter', right: 'The input slot a method declares, like (int n)' },
        { left: 'argument', right: 'The real value you pass when calling: add(5)' },
        { left: 'return', right: 'Sends a result back to the caller and ends the method' },
        { left: 'void', right: 'Marks a method that gives nothing back' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Methods give a name to a task so main stays short and readable.',
        'Parameters carry values in; return carries the result out.',
        'void methods do their work without returning a value.',
        'Every call pushes a stack frame; every return pops it.',
        'Static methods belong to the class — no object needed to call them.',
      ],
    },
  ],
};
