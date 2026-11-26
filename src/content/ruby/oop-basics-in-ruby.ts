import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'oop-basics-in-ruby',
  title: 'Object-Oriented Programming Basics',
  description:
    'Classes, objects, initialize and attr_accessor: build your own blueprints and stamp out objects that carry state of their own.',
  sections: [
    {
      kind: 'intro',
      title: 'Blueprints and the objects they build',
      lead: 'A class is a blueprint; new stamps out real objects from it, each carrying its own @state and answering the same method calls.',
      points: [
        {
          heading: 'Classes Are Blueprints',
          text: 'class Dog defines the shape; Dog.new builds real objects from it.',
        },
        {
          heading: 'initialize Sets Up',
          text: 'new always calls initialize — perfect for storing starting state in @variables.',
        },
        {
          heading: '@ Means Instance State',
          text: '@name lives inside one object; each instance keeps its own copy, private to the outside.',
        },
        {
          heading: 'attr_accessor',
          text: 'One line auto-writes getter and setter methods, opening a field up to the world.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'From blueprint to object',
      caption: 'Watch a Dog get built by new and initialize, speak, and then get renamed through its setter.',
      programs: [
        {
          file: 'dog.rb',
          code: `class Dog
  attr_accessor :name

  def initialize(name)
    @name = name
  end

  def speak
    "\#{@name} says Woof!"
  end
end

dog = Dog.new("Rex")
puts dog.speak
dog.name = "Max"
puts dog.speak`,
          steps: [
            { line: 1, explain: 'class Dog opens a blueprint — Ruby executes the class body right away.', scope: 'main', vars: [] },
            { line: 2, explain: 'attr_accessor :name runs NOW and writes two methods: name (read) and name= (write).', scope: 'main', vars: [] },
            { line: 4, explain: 'def initialize stores the setup method that every new Dog will run.', scope: 'main', vars: [] },
            { line: 8, explain: 'def speak stores another method — its last expression becomes the return value.', scope: 'main', vars: [] },
            { line: 13, explain: 'Dog.new("Rex") allocates an object and calls initialize("Rex") — @name becomes "Rex".', scope: 'initialize', vars: [{ name: 'name', value: 'Rex' }] },
            { line: 13, explain: 'The finished object returns to main and dog now points to it.', scope: 'main', vars: [{ name: 'dog', value: '#<Dog @name="Rex">' }] },
            { line: 14, explain: 'dog.speak returns "Rex says Woof!" and puts prints it.', scope: 'main', vars: [{ name: 'dog', value: '#<Dog @name="Rex">' }], out: 'Rex says Woof!' },
            { line: 15, explain: 'The auto-generated setter name= updates @name in place — the object remembers.', scope: 'main', vars: [{ name: 'dog', value: '#<Dog @name="Max">' }] },
            { line: 16, explain: 'speak runs again — same code, new state.', scope: 'main', vars: [{ name: 'dog', value: '#<Dog @name="Max">' }], out: 'Max says Woof!' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'The call stack: new → initialize → speak',
      caption: 'Every method call pushes a frame onto the stack and every return pops it. Play the script, then drag to orbit.',
      preset: 'stack',
      script: [
        { action: 'push', value: 'main', note: 'The script starts running — main sits at the bottom of the stack.' },
        { action: 'push', value: 'Dog.new', note: 'Dog.new("Rex") is called — a frame for the class method new is pushed.' },
        { action: 'push', value: 'initialize', note: 'new immediately calls initialize, which pushes one more frame.' },
        { action: 'pop', note: 'initialize stores @name = "Rex" on the fresh object and returns — its frame pops.' },
        { action: 'pop', note: 'new hands the finished object back to main — its frame pops too.' },
        { action: 'push', value: 'speak', note: 'dog.speak is called — one more frame goes on top.' },
        { action: 'pop', note: 'speak returns the greeting string — back in main.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the OOP tools',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'class Dog', right: 'Opens a blueprint that stamps out Dog objects' },
        { left: '@name', right: 'Instance variable — private state stored per object' },
        { left: 'Dog.new', right: 'Allocates a fresh object and runs initialize on it' },
        { left: 'attr_reader', right: 'Auto-writes only the getter method for a field' },
        { left: 'self', right: 'The object the current method is running on' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A counter that bumps itself — watch what bump returns.',
      file: 'counter.rb',
      hint: 'bump stores the new value in @count, and in Ruby an assignment expression itself evaluates to the assigned value — so each puts prints the freshly updated count.',
      code: `class Counter
  attr_accessor :count

  def initialize
    @count = 0
  end

  def bump
    @count = @count + 1
  end
end

c = Counter.new
puts c.bump
puts c.bump
puts c.count`,
      output: ['1', '2', '2'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'class defines the blueprint; Dog.new builds real objects from it.',
        'new always calls initialize — set up @variables there.',
        '@name is instance state, private to each individual object.',
        'attr_accessor writes getter and setter methods for you in one line.',
        'Same method, different objects: each answers from its own state.',
      ],
    },
  ],
};
