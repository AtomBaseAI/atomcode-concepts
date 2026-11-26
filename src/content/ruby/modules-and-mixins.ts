import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'modules-and-mixins',
  title: 'Modules and Mixins',
  description:
    'Bundle reusable methods into a module and mix them into any class with include — sharing behavior without inheritance.',
  sections: [
    {
      kind: 'intro',
      title: 'Bundles of behavior',
      lead: 'A module is a named bag of methods and constants. Mix it into a class and every instance gains those methods — no family tree required.',
      points: [
        {
          heading: 'Modules Hold Code',
          text: 'module Name ... end groups methods and constants under one name.',
        },
        {
          heading: 'include Mixes In',
          text: 'include Greetable inside a class makes every instance method of the module available.',
        },
        {
          heading: 'Many Modules, One Class',
          text: 'A class can include several modules — behavior composes like building blocks.',
        },
        {
          heading: 'Famous Mixins',
          text: 'Comparable and Enumerable power <, ==, map and select across all of Ruby.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'Where does Ruby find greet?',
      caption: 'Press Run to follow one method call up the ancestor chain.',
      stages: [
        {
          id: 'call',
          label: 'bot.greet',
          sub: 'the message',
          detail: 'You call greet on a Robot object. Ruby must now find code named greet somewhere in the ancestor chain.',
        },
        {
          id: 'klass',
          label: 'Robot class',
          sub: 'own methods',
          detail: 'First stop: methods defined inside class Robot itself. No greet here this time.',
        },
        {
          id: 'mixin',
          label: 'Greetable',
          sub: 'the module',
          detail: 'Not found? Ruby checks the modules the class includes — Greetable#greet is the winner.',
        },
        {
          id: 'super',
          label: 'Superclasses',
          sub: 'climb toward Object',
          detail: 'Still nothing? The search climbs every superclass on the way up to Object and BasicObject.',
        },
        {
          id: 'found',
          label: 'Method runs',
          sub: 'self = bot',
          detail: 'The first match runs, with self set to the receiver — so the mixin can read the objects own instance variables.',
        },
      ],
      finalLabel: 'First match wins',
    },
    {
      kind: 'stepper',
      title: 'A module meets a class',
      caption: 'Greetable has no objects of its own — but every Robot gains greet the moment the module is included.',
      programs: [
        {
          file: 'mixin.rb',
          code: `module Greetable
  def greet
    "Hi, I am \#{@name}"
  end
end

class Robot
  include Greetable
  def initialize(name)
    @name = name
  end
end

bot = Robot.new("Bolt")
puts bot.greet
puts bot.is_a?(Greetable)`,
          steps: [
            { line: 1, explain: 'module Greetable opens a bundle of reusable methods — no objects can be made from it.', scope: 'main', vars: [] },
            { line: 2, explain: 'def greet stores the method inside the module, just waiting to be mixed in.', scope: 'main', vars: [] },
            { line: 6, explain: 'class Robot opens its blueprint.', scope: 'main', vars: [] },
            { line: 7, explain: 'include Greetable splices the module into Robots ancestor chain, right after the class.', scope: 'main', vars: [] },
            { line: 13, explain: 'Robot.new("Bolt") allocates an object and calls initialize — @name becomes "Bolt".', scope: 'initialize', vars: [{ name: 'name', value: 'Bolt' }] },
            { line: 13, explain: 'The finished Robot returns to main; bot points at it.', scope: 'main', vars: [{ name: 'bot', value: '#<Robot @name="Bolt">' }] },
            { line: 14, explain: 'bot.greet — Robot itself has no greet, so the lookup walks into Greetable and finds it.', scope: 'greet', vars: [{ name: 'bot', value: '#<Robot @name="Bolt">' }] },
            { line: 14, explain: 'greet reads @name from the receiver and returns "Hi, I am Bolt" — puts prints it.', scope: 'main', vars: [{ name: 'bot', value: '#<Robot @name="Bolt">' }], out: 'Hi, I am Bolt' },
            { line: 15, explain: 'is_a?(Greetable) is true — the module is now part of every Robots make-up.', scope: 'main', vars: [{ name: 'bot', value: '#<Robot @name="Bolt">' }], out: 'true' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The call stack while a mixin runs',
      caption: 'A mixin method pushes its frame like any other — it just lives in a module. Play the script, then drag to orbit.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main', note: 'The script starts running — main sits at the bottom of the stack.' },
        { action: 'push', value: 'Robot.new', note: 'Robot.new("Bolt") is called to build a fresh Robot.' },
        { action: 'push', value: 'initialize', note: 'new immediately calls initialize, which sets @name = "Bolt".' },
        { action: 'pop', note: 'initialize is done — the frame pops and the object is ready.' },
        { action: 'pop', note: 'new hands the finished Robot back to main, which stores it in bot.' },
        { action: 'push', value: 'greet', note: 'bot.greet pushes a frame — the method lives in the Greetable module.' },
        { action: 'pop', note: 'greet returns the greeting string and main prints it.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the mixin vocabulary',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'module', right: 'A named bundle of methods and constants — no objects of its own' },
        { left: 'include', right: 'Mixes module methods into a class as instance methods' },
        { left: 'ancestors', right: 'The lookup chain: class, its modules, then superclasses' },
        { left: 'Comparable', right: 'Built-in mixin — define <=> and get <, ==, > for free' },
        { left: 'Enumerable', right: 'Built-in mixin — define each and gain map, select and friends' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'A module bundles methods and constants; it cannot be instantiated.',
        'include splices the module into the ancestor chain of the class.',
        'Method lookup order: the class first, then its modules, then superclasses.',
        'Mixins share behavior across unrelated classes — no deep hierarchy needed.',
        'Comparable and Enumerable are stdlib mixins worth studying.',
      ],
    },
  ],
};
