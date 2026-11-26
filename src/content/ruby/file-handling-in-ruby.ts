import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'file-handling-in-ruby',
  title: 'File Handling',
  description:
    'Read, write and walk through files the Ruby way — open with a block and the handle closes itself, errors or not.',
  sections: [
    {
      kind: 'intro',
      title: 'Files are just text',
      lead: 'Ruby treats files as ordinary strings and iterators: write one, slurp one, or walk it line by line — and let blocks handle the cleanup.',
      points: [
        {
          heading: 'One-Line I/O',
          text: 'File.write(path, text) and File.read(path) cover whole-file jobs in a single call.',
        },
        {
          heading: 'Open With a Block',
          text: 'File.open(path) { |f| ... } closes the handle automatically when the block ends.',
        },
        {
          heading: 'Line by Line',
          text: 'each_line yields the file one line at a time — no giant slurp for big files.',
        },
        {
          heading: 'Plan for Absence',
          text: 'Files can be missing: check File.exist? or rescue the error it raises.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'The life of a file handle',
      caption: 'Press Run and follow one handle from birth to automatic close.',
      stages: [
        {
          id: 'open',
          label: 'File.open',
          sub: 'ask the OS',
          detail: 'File.open("notes.txt") asks the operating system for a handle — a little ticket to read or write the file.',
        },
        {
          id: 'work',
          label: 'Read / write',
          sub: 'the real work',
          detail: 'read, each_line or write move bytes between Ruby strings and the file while the handle is open.',
        },
        {
          id: 'blockend',
          label: 'Block ends',
          sub: 'close is automatic',
          detail: 'When the block finishes, Ruby closes the handle for you — even if an exception tore through the block.',
        },
        {
          id: 'return',
          label: 'Return value',
          sub: 'the block result',
          detail: 'The last expression of the block becomes the value of the whole File.open call.',
        },
      ],
      finalLabel: 'Closed and safe',
    },
    {
      kind: 'stepper',
      title: 'Write it, read it, walk it',
      caption: 'One file, three techniques: a one-line write, a full read, and each_line measuring every line.',
      programs: [
        {
          file: 'files.rb',
          code: `File.write("notes.txt", "milk\\nbread\\neggs")
text = File.read("notes.txt")
puts text
puts "---"

File.open("notes.txt") do |file|
  file.each_line do |line|
    puts line.length
  end
end`,
          steps: [
            { line: 1, explain: 'File.write creates notes.txt in one call and returns 15 — the number of bytes it stored.', scope: 'main', vars: [] },
            { line: 2, explain: 'File.read slurps the whole file back into one string.', scope: 'main', vars: [{ name: 'text', value: '"milk\\nbread\\neggs"' }] },
            { line: 3, explain: 'puts prints it — the two embedded newlines split it into three console lines.', scope: 'main', vars: [{ name: 'text', value: '"milk\\nbread\\neggs"' }], out: 'milk\nbread\neggs' },
            { line: 4, explain: 'A separator line for the console.', scope: 'main', vars: [{ name: 'text', value: '"milk\\nbread\\neggs"' }], out: '---' },
            { line: 6, explain: 'File.open asks the OS for a handle and runs the block with it bound to file.', scope: 'block', vars: [{ name: 'text', value: '"milk\\nbread\\neggs"' }] },
            { line: 7, explain: 'each_line yields the first line: "milk\\n" — the newline rides along.', scope: 'block', vars: [{ name: 'line', value: '"milk\\n"' }] },
            { line: 8, explain: 'Its length is 5 — the newline counts as a character.', scope: 'block', vars: [{ name: 'line', value: '"milk\\n"' }], out: '5' },
            { line: 7, explain: 'Next yield: "bread\\n".', scope: 'block', vars: [{ name: 'line', value: '"bread\\n"' }] },
            { line: 8, explain: 'Length 6.', scope: 'block', vars: [{ name: 'line', value: '"bread\\n"' }], out: '6' },
            { line: 7, explain: 'Last yield: "eggs" — no trailing newline this time.', scope: 'block', vars: [{ name: 'line', value: '"eggs"' }] },
            { line: 8, explain: 'Length 4.', scope: 'block', vars: [{ name: 'line', value: '"eggs"' }], out: '4' },
            { line: 10, explain: 'The block ends — Ruby closes the handle automatically, no close call anywhere.', scope: 'main', vars: [{ name: 'text', value: '"milk\\nbread\\neggs"' }] },
          ],
        },
      ],
    },
    {
      kind: 'match',
      title: 'Match the file toolkit',
      caption: 'Click a tool, then click its job to lock the pair.',
      pairs: [
        { left: 'File.read(path)', right: 'Slurps the entire file into one string' },
        { left: 'File.write(path, s)', right: 'Creates or overwrites the file with string s' },
        { left: 'File.open(path) { |f| }', right: 'Opens with a block that auto-closes the handle' },
        { left: 'each_line', right: 'Yields the file one line at a time' },
        { left: 'File.exist?(path)', right: 'Checks whether the file is there before you open it' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Counting, splitting and shouting — all one-liners.',
      file: 'list.rb',
      hint: 'length counts characters including newlines (5). lines splits into an array of 3 strings. upcase returns an ALL-CAPS copy, and puts prints each embedded newline as a new line.',
      code: `File.write("list.txt", "a\\nb\\nc")
n = File.read("list.txt").length
puts n
lines = File.read("list.txt").lines
puts lines.length
puts File.read("list.txt").upcase`,
      output: ['5', '3', 'A', 'B', 'C'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'File.write and File.read are one-liners for whole-file jobs.',
        'File.open with a block closes the handle automatically, even on errors.',
        'each_line processes a file line by line without slurping it all.',
        'Always plan for missing files — File.exist? or rescue the error.',
        'The lines method turns file text into an array of line strings.',
      ],
    },
  ],
};
