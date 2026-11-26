import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'file-handling-in-python',
  title: 'File Handling',
  description:
    'Open, write and read text files — and see why the with statement closes every file for you, every time.',
  sections: [
    {
      kind: 'intro',
      title: 'Files: data that outlives the program',
      lead: 'open() hands you a handle to a file on disk; write and read move text through it, and with makes sure it is always closed.',
      points: [
        {
          heading: 'Handles, Not Files',
          text: 'open() gives you a handle — a remote control aimed at a file on disk.',
        },
        {
          heading: 'Modes Matter',
          text: '"w" wipes, "a" appends, "r" reads — the mode letter decides the superpowers.',
        },
        {
          heading: 'with = No Leaks',
          text: 'The with statement closes the file the instant its block ends — even on errors.',
        },
        {
          heading: 'Text In, Text Out',
          text: 'write() sends strings; read() returns one big string with \\n markers inside.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'A file, from bits to text',
      caption: 'Press Run to follow diary.txt from creation to its first full read.',
      stages: [
        {
          id: 'openw',
          label: 'open "w"',
          detail: 'Creates the file if needed — or wipes an existing one — and returns a handle for writing.',
        },
        {
          id: 'write',
          label: 'f.write',
          detail: 'Text flows into the file in order; each write continues right after the last.',
        },
        {
          id: 'close',
          label: 'f.close',
          detail: 'Flushes every byte to disk and releases the handle — required in manual mode.',
        },
        {
          id: 'openr',
          label: 'open "r"',
          detail: 'Reopens for reading; a missing file raises FileNotFoundError.',
        },
        {
          id: 'read',
          label: 'f.read',
          detail: 'Returns the entire content as one string, \\n newlines and all.',
        },
      ],
      finalLabel: 'diary.txt saved',
    },
    {
      kind: 'stepper',
      title: 'Write a diary, then read it back',
      caption: 'Tab one writes and appends by hand; tab two reads the same file with the with statement.',
      programs: [
        {
          file: 'write.py',
          code: `f = open("diary.txt", "w")
f.write("day 1: sunny\\n")
f.write("day 2: rainy")
f.close()

f = open("diary.txt", "a")
f.write("\\nday 3: foggy")
f.close()`,
          steps: [
            { line: 1, explain: 'Mode "w" CREATES the file (or wipes it) and hands back a handle for writing.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }] },
            { line: 2, explain: 'The first line streams into the file — the \\n marks the end of the line.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }, { name: 'diary', value: "'day 1: sunny\\n'" }] },
            { line: 3, explain: 'The second write continues exactly where the first stopped — writes append to the handle.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }, { name: 'diary', value: "'day 1: sunny\\nday 2: rainy'" }] },
            { line: 4, explain: 'close() flushes everything to disk — the handle is finished for now.', scope: 'main', vars: [{ name: 'f', value: 'file handle (closed)' }, { name: 'diary', value: "'day 1: sunny\\nday 2: rainy'" }] },
            { line: 6, explain: 'Mode "a" APPENDS: the file is reopened without erasing a single byte.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }, { name: 'diary', value: "'day 1: sunny\\nday 2: rainy'" }] },
            { line: 7, explain: 'The \\n starts a fresh line, then day 3 joins the diary.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }, { name: 'diary', value: "'day 1: sunny\\nday 2: rainy\\nday 3: foggy'" }] },
            { line: 8, explain: 'Closed again — three lines now live in diary.txt on disk.', scope: 'main', vars: [{ name: 'f', value: 'file handle (closed)' }, { name: 'diary', value: "'day 1: sunny\\nday 2: rainy\\nday 3: foggy'" }] },
          ],
        },
        {
          file: 'read.py',
          code: `with open("diary.txt", "r") as f:
    text = f.read()
    print(len(text))

print(f.closed)
print(text.split("\\n")[0])`,
          steps: [
            { line: 1, explain: 'with open(...) as f — opens for reading and promises to close the file when the block ends.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }] },
            { line: 2, explain: 'read() slurps the WHOLE file into one string — newlines included.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }, { name: 'text', value: '38 chars' }] },
            { line: 3, explain: '38 characters — count the invisible \\n marks too.', scope: 'main', vars: [{ name: 'f', value: 'file handle' }, { name: 'text', value: '38 chars' }], out: '38' },
            { line: 5, explain: 'The block ended at the dedent: the file closed ITSELF. f.closed confirms it.', scope: 'main', vars: [{ name: 'f', value: 'file handle (closed)' }, { name: 'text', value: '38 chars' }], out: 'True' },
            { line: 6, explain: 'split("\\n") cuts at every newline; [0] keeps the first diary line.', scope: 'main', vars: [{ name: 'f', value: 'file handle (closed)' }, { name: 'text', value: '38 chars' }], out: 'day 1: sunny' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Reading walks the file',
      caption: 'f.read() starts at the top, and the cursor moves forward as text is consumed.',
      preset: 'array',
      labels: ['day 1: sunny', 'day 2: rainy', 'day 3: foggy', 'EOF'],
      script: [
        { action: 'highlight', index: 0, note: 'The cursor starts before the first line — reading begins here.' },
        { action: 'highlight', index: 1, note: 'Text is consumed in order and the cursor slides forward.' },
        { action: 'highlight', index: 2, note: 'One more line read — the diary is nearly finished.' },
        { action: 'highlight', index: 3, note: 'End of file: further reads return empty strings, never errors.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the file tools',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'open("f.txt", "w")', right: 'Write mode: creates the file or wipes it clean' },
        { left: 'open("f.txt", "a")', right: 'Append mode: adds to the end, keeps everything' },
        { left: 'open("f.txt", "r")', right: 'Read mode: the file must exist or you get an error' },
        { left: 'f.read()', right: 'The whole file as one string, newlines included' },
        { left: 'with open(...) as f:', right: 'Closes the file automatically when the block ends' },
        { left: 'f.close()', right: 'Flushes to disk and frees the handle' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Three writes, one read — what lands in the file?',
      file: 'nums.py',
      hint: 'Each write continues where the last stopped — three digits make "123". read() returns them as one string, so len is 3.',
      code: `f = open("nums.txt", "w")
f.write("1")
f.write("2")
f.write("3")
f.close()

f = open("nums.txt", "r")
data = f.read()
f.close()

print(data)
print(len(data))`,
      output: ['123', '3'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'open("f.txt", "w") creates or wipes; "a" appends; "r" reads an existing file.',
        'Writes continue exactly where the previous one stopped.',
        'f.close() flushes and releases — always pair every open with a close.',
        'with open(...) as f: closes automatically when the block ends.',
        'read() returns the entire content as one string; len counts the invisible \\n marks too.',
      ],
    },
  ],
};
