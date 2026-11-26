import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'inheritance-in-ruby',
  title: 'Inheritance and Class Design',
  description:
    'Extend a class with class Dog < Animal, override its methods, and let super borrow the parent version exactly when you need it.',
  sections: [
    {
      kind: 'intro',
      title: 'Children learn from parents',
      lead: 'A subclass starts with everything its parent has, then adds or overrides — and super is the trapdoor back up to the parent version.',
      points: [
        {
          heading: '< Inherits',
          text: 'class Dog < Animal gives Dog every method and behavior Animal defines.',
        },
        {
          heading: 'Override by Redefining',
          text: 'Defining speak in Dog replaces Animals speak — the most specific version wins.',
        },
        {
          heading: 'super Reaches Up',
          text: 'Inside an override, super calls the same method one level up with the same receiver.',
        },
        {
          heading: 'is_a? Sees the Family',
          text: 'A Dog is_a? Animal — inheritance models genuine "is a" relationships.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'One call to speak, two methods',
      caption: 'Press Run and watch an override delegate upward with super, then finish the job.',
      stages: [
        {
          id: 'call',
          label: 'pet.speak',
          sub: 'the call',
          detail: 'pet is a Dog object and speak is called on it — the lookup starts at the bottom of the chain.',
        },
        {
          id: 'dog',
          label: 'Dog#speak',
          sub: 'the override',
          detail: 'Dog defines its own speak, so that version runs first — the most specific method wins.',
        },
        {
          id: 'super',
          label: 'super',
          sub: 'delegates upward',
          detail: 'Inside the override, super calls the same method one level up on the same object.',
        },
        {
          id: 'animal',
          label: 'Animal#speak',
          sub: 'the parent',
          detail: 'Animal#speak builds the generic sentence and returns it to the subclass.',
        },
        {
          id: 'combine',
          label: 'Back in Dog',
          sub: 'finish the job',
          detail: 'Dog appends its own flourish to the returned string and hands the result to puts.',
        },
      ],
      finalLabel: 'One string, two methods',
    },
    {
      kind: 'stepper',
      title: 'super in slow motion',
      caption: 'Dog overrides speak, borrows the parent version with super, then adds its own twist.',
      programs: [
        {
          file: 'inherit.rb',
          code: `class Animal
  def initialize(name)
    @name = name
  end

  def speak
    "\#{@name} makes a sound"
  end
end

class Dog < Animal
  def speak
    super + "... and wags!"
  end
end

pet = Dog.new("Rex")
puts pet.speak
puts pet.class
puts pet.is_a?(Animal)`,
          steps: [
            { line: 1, explain: 'class Animal opens the base blueprint.', scope: 'main', vars: [] },
            { line: 2, explain: 'def initialize will set @name for every Animal-shaped object — Dogs included.', scope: 'main', vars: [] },
            { line: 6, explain: 'def speak stores the generic sound in Animal.', scope: 'main', vars: [] },
            { line: 11, explain: 'class Dog < Animal opens the subclass — it starts with everything Animal has.', scope: 'main', vars: [] },
            { line: 12, explain: 'Dog redefines speak: this override wins for Dog objects.', scope: 'main', vars: [] },
            { line: 17, explain: 'Dog.new("Rex") — Dog has no initialize, so the inherited Animal one runs and stores @name = "Rex".', scope: 'initialize', vars: [{ name: 'name', value: 'Rex' }] },
            { line: 17, explain: 'The finished object returns; pet points at a Dog.', scope: 'main', vars: [{ name: 'pet', value: '#<Dog @name="Rex">' }] },
            { line: 18, explain: 'pet.speak — the lookup finds Dog#speak first (most specific wins).', scope: 'Dog#speak', vars: [{ name: 'pet', value: '#<Dog @name="Rex">' }] },
            { line: 18, explain: 'Inside the override, super calls Animal#speak — same receiver, one level up.', scope: 'Animal#speak', vars: [{ name: 'pet', value: '#<Dog @name="Rex">' }] },
            { line: 18, explain: 'The parent string comes back, Dog appends "... and wags!", and puts prints the result.', scope: 'main', vars: [{ name: 'pet', value: '#<Dog @name="Rex">' }], out: 'Rex makes a sound... and wags!' },
            { line: 19, explain: 'pet.class answers Dog — the subclass itself.', scope: 'main', vars: [{ name: 'pet', value: '#<Dog @name="Rex">' }], out: 'Dog' },
            { line: 20, explain: 'is_a?(Animal) is true — every Dog is also an Animal.', scope: 'main', vars: [{ name: 'pet', value: '#<Dog @name="Rex">' }], out: 'true' },
          ],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'The method lookup climb',
      caption: 'Ruby always checks the most specific class first, then climbs — the first hit runs.',
      nodes: [
        { id: 'call', label: 'pet.speak', sub: 'the message', x: 120, y: 80, shape: 'round' },
        { id: 'dog', label: 'Defined in Dog?', x: 430, y: 80, shape: 'diamond' },
        { id: 'rundog', label: 'Run Dog#speak', sub: 'most specific', x: 740, y: 80, shape: 'rect' },
        { id: 'animal', label: 'Defined in Animal?', x: 430, y: 220, shape: 'diamond' },
        { id: 'runanimal', label: 'Run Animal#speak', sub: 'from the parent', x: 740, y: 220, shape: 'rect' },
        { id: 'object', label: 'Defined in Object?', x: 430, y: 360, shape: 'diamond' },
        { id: 'runobject', label: 'Run it there', sub: 'last resort', x: 740, y: 360, shape: 'rect' },
        { id: 'error', label: 'NoMethodError', sub: 'found nowhere', x: 430, y: 470, shape: 'rect' },
      ],
      edges: [
        { from: 'call', to: 'dog' },
        { from: 'dog', to: 'rundog', label: 'yes' },
        { from: 'dog', to: 'animal', label: 'no' },
        { from: 'animal', to: 'runanimal', label: 'yes' },
        { from: 'animal', to: 'object', label: 'no' },
        { from: 'object', to: 'runobject', label: 'yes' },
        { from: 'object', to: 'error', label: 'no' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'super as a value — the parent answer becomes part of the child answer.',
      file: 'shapes.rb',
      hint: 'super calls the same method in the superclass and evaluates to its return value, so Circle splices it into its own sentence. Shape.new never touches Circle at all.',
      code: `class Shape
  def describe
    "a shape"
  end
end

class Circle < Shape
  def describe
    "a circle (super says: " + super + ")"
  end
end

c = Circle.new
puts c.describe
puts Shape.new.describe`,
      output: ['a circle (super says: a shape)', 'a shape'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'class Dog < Animal makes Dog inherit every method Animal defines.',
        'Override a method by defining the same name in the subclass.',
        'super calls the parent version from inside an override — it evaluates to its return value.',
        'Inherited initialize works too: subclasses reuse parent setup for free.',
        'class checks the exact type; is_a? checks the whole family tree.',
        'Keep hierarchies shallow — prefer small focused classes over deep trees.',
      ],
    },
  ],
};
