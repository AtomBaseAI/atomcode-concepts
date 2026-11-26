import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'file-handling-in-java',
  title: 'File Handling in Java',
  description:
    'Read and write real files — open streams, loop line by line with BufferedReader and always close what you open.',
  sections: [
    {
      kind: 'intro',
      title: 'Streams to disk and back',
      lead: 'Java treats files as streams of characters. FileWriter pushes text out; BufferedReader pulls it back in, one comfortable line at a time.',
      points: [
        {
          heading: 'FileWriter writes',
          text: 'new FileWriter("note.txt") opens (or creates) a file and hands you a stream to write into.',
        },
        {
          heading: 'BufferedReader reads',
          text: 'readLine() returns the next line, or null at end of file — the natural loop condition.',
        },
        {
          heading: 'Checked exceptions',
          text: 'File operations can fail, so the compiler demands a catch or a throws on the method.',
        },
        {
          heading: 'close() is mandatory',
          text: 'Closing flushes buffers and releases the file handle — always close, even after a crash.',
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Reading a file line by line',
      caption: 'The classic read loop: pull lines until readLine() says null, then close.',
      nodes: [
        { id: 'open', label: 'open file', shape: 'round', x: 60, y: 60 },
        { id: 'ready', label: 'reader ready', shape: 'rect', x: 260, y: 60 },
        { id: 'read', label: 'readLine()', shape: 'rect', x: 460, y: 60 },
        { id: 'd', label: 'line != null?', shape: 'diamond', x: 460, y: 240 },
        { id: 'use', label: 'use the line', shape: 'rect', x: 690, y: 130 },
        { id: 'close', label: 'close()', shape: 'rect', x: 260, y: 400 },
        { id: 'done', label: 'done', shape: 'round', x: 460, y: 400 },
      ],
      edges: [
        { from: 'open', to: 'ready' },
        { from: 'ready', to: 'read' },
        { from: 'read', to: 'd' },
        { from: 'd', to: 'use', label: 'yes' },
        { from: 'use', to: 'read' },
        { from: 'd', to: 'close', label: 'no' },
        { from: 'close', to: 'done' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Write a file, then read it back',
      caption: 'One program, one round trip: write into note.txt, close it, then read the first line back.',
      programs: [
        {
          file: 'NoteDemo.java',
          code: `import java.io.*;

public class NoteDemo {
    public static void main(String[] args) throws IOException {
        FileWriter out = new FileWriter("note.txt");
        out.write("hello file");
        out.close();
        BufferedReader in = new BufferedReader(new FileReader("note.txt"));
        System.out.println(in.readLine());
        in.close();
    }
}`,
          steps: [
            { line: 4, explain: 'main begins — throws IOException says: file operations can fail, and this method passes that problem up.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }] },
            { line: 5, explain: 'new FileWriter("note.txt") opens the file for writing, creating it if it does not exist yet.', scope: 'main', vars: [{ name: 'args', value: 'String[0]' }, { name: 'out', value: 'FileWriter -> note.txt' }] },
            { line: 6, explain: 'write("hello file") sends characters into the stream — they wait in a buffer first.', scope: 'main', vars: [{ name: 'out', value: 'FileWriter -> note.txt' }] },
            { line: 7, explain: 'close() flushes the buffer to disk and releases the file — always close what you open.', scope: 'main', vars: [{ name: 'out', value: 'closed' }] },
            { line: 8, explain: 'A FileReader is wrapped in a BufferedReader — comfortable, efficient line-by-line reading.', scope: 'main', vars: [{ name: 'out', value: 'closed' }, { name: 'in', value: 'BufferedReader' }] },
            { line: 9, explain: 'readLine() returns the first line of the file — null would mean end of file.', scope: 'main', out: 'hello file', vars: [{ name: 'out', value: 'closed' }, { name: 'in', value: 'BufferedReader' }] },
            { line: 10, explain: 'in.close() releases the read side too.', scope: 'main', vars: [{ name: 'in', value: 'closed' }] },
            { line: 11, explain: 'main ends.', scope: 'main' },
            { line: 12, explain: 'The JVM exits — note.txt now holds "hello file" on disk.', scope: 'JVM' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'Readers wrap readers',
      caption: 'A BufferedReader is a wrapper around a FileReader — the arrow shows who actually touches the file.',
      preset: 'pointer',
      labels: ['file reader', 'buffered wrapper'],
      script: [
        { action: 'point', index: 0, note: 'new FileReader("note.txt") — the variable aims at the low-level file reader.' },
        { action: 'point', index: 1, note: 'new BufferedReader(fr) wraps it — readLine() now flows through an efficient buffer.' },
        { action: 'highlight', index: 1, note: 'Calling readLine() on the wrapper fetches a whole line at a time from the wrapped reader.' },
      ],
    },
    {
      kind: 'predict',
      title: 'First line, loudly',
      caption: 'todo.txt on disk contains exactly one line: buy milk',
      file: 'CountDemo.java',
      code: `import java.io.BufferedReader;
import java.io.FileReader;

public class CountDemo {
    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new FileReader("todo.txt"));
        String first = in.readLine();
        in.close();
        System.out.println(first.toUpperCase());
    }
}`,
      output: ['BUY MILK'],
      hint: 'readLine() returns "buy milk"; toUpperCase() returns a NEW string in capitals — strings are immutable.',
    },
    {
      kind: 'match',
      title: 'File toolkit',
      caption: 'Match each piece to its job.',
      pairs: [
        { left: 'FileWriter', right: 'Writes characters out to a file' },
        { left: 'BufferedReader', right: 'Reads text efficiently, line by line' },
        { left: 'readLine()', right: 'Returns the next line, or null at end of file' },
        { left: 'close()', right: 'Flushes buffers and releases the file handle' },
        { left: 'IOException', right: 'Checked exception for file problems — handle or declare it' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'new FileWriter("f.txt") creates or truncates the file and opens it for writing.',
        'BufferedReader.readLine() is the workhorse: next line, or null at end of file.',
        'File APIs throw checked IOException — catch it or declare throws on the method.',
        'Always close your streams; unclosed handles leak files and lose buffered data.',
        'Writers buffer: text reaches the disk when the stream is flushed or closed.',
      ],
    },
  ],
};
