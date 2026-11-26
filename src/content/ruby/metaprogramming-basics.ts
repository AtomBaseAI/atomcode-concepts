import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'metaprogramming-basics',
  title: 'Metaprogramming Basics',
  description:
    'Peek under the hood: call methods by name with send, write methods at runtime with define_method, and catch unknown calls with method_missing.',
  sections: [
    {
      kind: 'intro',
      title: 'Code that writes code',
      lead: 'Metaprogramming means the program treats its own methods as data — looking them up by name, building them on the fly, and fielding calls that were never defined.',
      points: [
        {
          heading: 'Messages and Methods',
          text: 'Every call is a message sent to an object — Ruby just normally resolves it immediately.',
        },
        {
          heading: 'send Calls by Name',
          text: 'obj.send(:name) invokes the method named by a Symbol you computed at runtime.',
        },
        {
          heading: 'define_method Builds',
          text: 'define_method(:hi) { } installs a brand-new method while the program is running.',
        },
        {
          heading: 'method_missing Catches',
          text: 'When nothing matches the message, method_missing gets one last chance to answer.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'What happens to a method call',
      caption: 'Follow one message from arrival to answer — including the safety net at the bottom.',
      nodes: [
        { id: 'call', label: 'robot.say_hi', sub: 'the message', x: 120, y: 80, shape: 'round' },
        { id: 'lookup', label: 'Method exists?', x: 430, y: 80, shape: 'diamond' },
        { id: 'run', label: 'Run the method', sub: 'normal path', x: 740, y: 80, shape: 'rect' },
        { id: 'mm', label: 'method_missing', sub: 'the fallback hook', x: 430, y: 230, shape: 'rect' },
        { id: 'handled', label: 'Handled there?', x: 430, y: 370, shape: 'diamond' },
        { id: 'custom', label: 'Custom reply', sub: 'return a value', x: 740, y: 370, shape: 'rect' },
        { id: 'err', label: 'NoMethodError', sub: 'trace printed, crash', x: 120, y: 370, shape: 'rect' },
      ],
      edges: [
        { from: 'call', to: 'lookup' },
        { from: 'lookup', to: 'run', label: 'yes' },
        { from: 'lookup', to: 'mm', label: 'no' },
        { from: 'mm', to: 'handled' },
        { from: 'handled', to: 'custom', label: 'yes' },
        { from: 'handled', to: 'err', label: 'no' },
      ],
    },
    {
      kind: 'stepper',
      title: 'send, method_missing and define_method',
      caption: 'Program one dispatches by name; program two writes methods into a class while it runs.',
      programs: [
        {
          file: 'dispatch.rb',
          code: `class Robot
  def say_hi
    "beep!"
  end

  def method_missing(name)
    "unknown: \#{name}"
  end
end

bot = Robot.new
puts bot.send(:say_hi)
puts bot.send(:dance)
puts bot.respond_to?(:say_hi)`,
          steps: [
            { line: 1, explain: 'class Robot gets one real method and one safety net.', scope: 'main', vars: [] },
            { line: 6, explain: 'method_missing runs whenever a message finds no matching method anywhere.', scope: 'main', vars: [] },
            { line: 11, explain: 'Robot.new builds the object; bot points at it.', scope: 'main', vars: [{ name: 'bot', value: '#<Robot>' }] },
            { line: 12, explain: 'send(:say_hi) looks up the method named by the Symbol :say_hi and calls it.', scope: 'say_hi', vars: [{ name: 'bot', value: '#<Robot>' }] },
            { line: 12, explain: 'It returns "beep!" and puts prints it.', scope: 'main', vars: [{ name: 'bot', value: '#<Robot>' }], out: 'beep!' },
            { line: 13, explain: 'send(:dance) — there is no dance method anywhere in the chain.', scope: 'method_missing', vars: [{ name: 'name', value: ':dance' }] },
            { line: 13, explain: 'method_missing catches :dance and answers "unknown: dance" instead of crashing.', scope: 'main', vars: [{ name: 'bot', value: '#<Robot>' }], out: 'unknown: dance' },
            { line: 14, explain: 'respond_to? asks whether :say_hi is a defined method — true.', scope: 'main', vars: [{ name: 'bot', value: '#<Robot>' }], out: 'true' },
          ],
        },
        {
          file: 'define.rb',
          code: `class Greeter
  [:hi, :yo].each do |word|
    define_method(word) do
      "\#{word} there!"
    end
  end
end

g = Greeter.new
puts g.hi
puts g.yo`,
          steps: [
            { line: 1, explain: 'A class body is ordinary code — Ruby runs it top to bottom right now.', scope: 'main', vars: [] },
            { line: 2, explain: 'The each loop walks the list of names; word catches :hi.', scope: 'block', vars: [{ name: 'word', value: ':hi' }] },
            { line: 3, explain: 'define_method(:hi) writes a brand-new method named hi into the class — while the program runs.', scope: 'block', vars: [{ name: 'word', value: ':hi' }] },
            { line: 2, explain: 'Loop again — word is now :yo.', scope: 'block', vars: [{ name: 'word', value: ':yo' }] },
            { line: 3, explain: 'define_method(:yo) writes the second method the same way.', scope: 'block', vars: [{ name: 'word', value: ':yo' }] },
            { line: 9, explain: 'Greeter.new — both generated methods are already in place.', scope: 'main', vars: [{ name: 'g', value: '#<Greeter>' }] },
            { line: 10, explain: 'g.hi runs the generated method and returns "hi there!".', scope: 'main', vars: [{ name: 'g', value: '#<Greeter>' }], out: 'hi there!' },
            { line: 11, explain: 'g.yo runs the other one — two methods, zero copy-paste.', scope: 'main', vars: [{ name: 'g', value: '#<Greeter>' }], out: 'yo there!' },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the metaprogramming kit',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'send(:hi)', right: 'Calls the method named by a Symbol at runtime' },
        { left: 'define_method', right: 'Writes a brand-new method while the program runs' },
        { left: 'method_missing', right: 'Runs when a receiver gets a message nothing else handles' },
        { left: 'respond_to?', right: 'Checks whether a method exists before calling it' },
        { left: 'Symbol', right: 'An immutable name like :hi, often used for lookups' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A wizard answers every call — but respond_to? plays by different rules.',
      file: 'wizard.rb',
      hint: 'respond_to? only reports defined methods — a method_missing fallback does not count. But a direct call like w.fly still lands in method_missing and gets a spell.',
      code: `class Wizard
  def method_missing(name)
    "casting \#{name}!"
  end
end

w = Wizard.new
puts w.send(:fireball)
puts w.respond_to?(:fly)
puts w.fly`,
      output: ['casting fireball!', 'false', 'casting fly!'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'send(:name, args) calls a method whose name you only know at runtime.',
        'define_method builds methods from data — loops over names replace copy-paste.',
        'method_missing is the catch-all for messages nothing else handled.',
        'respond_to? asks before calling — pair it with send for safe dispatch.',
        'Rails dynamic finders and ActiveRecord attributes are powered by exactly these tools.',
      ],
    },
  ],
};
