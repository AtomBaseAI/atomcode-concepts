import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'lists-and-tuples',
  title: 'Lists and Tuples',
  description:
    'Grow lists with append, slice them any way you like — and meet tuples, the ordered collections that never change.',
  sections: [
    {
      kind: 'intro',
      title: 'Ordered collections',
      lead: 'Lists keep items in order and change freely; tuples are their frozen cousins — same order, no edits.',
      points: [
        {
          heading: 'Lists Grow',
          text: 'append(x) adds to the end, and len(nums) always knows the size.',
        },
        {
          heading: 'Zero-Based Index',
          text: 'The first element is nums[0]; the last is nums[len(nums) - 1].',
        },
        {
          heading: 'End-Exclusive Slices',
          text: 'nums[1:3] takes indexes 1 and 2 — the end index is never included.',
        },
        {
          heading: 'Tuples Freeze',
          text: '(3, 1, 4) is a tuple: indexable and sliceable, but no append and no edits — ever.',
        },
      ],
    },
    {
      kind: 'stepper',
      title: 'Grow a list, then slice it',
      caption: 'Watch the list grow with append, then get indexed and sliced — memory shows the full list at every step.',
      programs: [
        {
          file: 'slices.py',
          code: `nums = []
nums.append(3)
nums.append(1)
nums.append(4)

first = nums[0]
size = len(nums)
part = nums[1:3]

print(part)
print(first, size)`,
          steps: [
            { line: 1, explain: 'nums starts life as an empty list — zero elements so far.', scope: 'main', vars: [{ name: 'nums', value: '[]' }] },
            { line: 2, explain: 'append(3) puts 3 at the end; the list now has one element.', scope: 'main', vars: [{ name: 'nums', value: '[3]' }] },
            { line: 3, explain: 'append(1) grows the list again — order is preserved.', scope: 'main', vars: [{ name: 'nums', value: '[3, 1]' }] },
            { line: 4, explain: 'append(4) lands after the existing items.', scope: 'main', vars: [{ name: 'nums', value: '[3, 1, 4]' }] },
            { line: 6, explain: 'Indexing starts at 0: nums[0] reads the FIRST element.', scope: 'main', vars: [{ name: 'nums', value: '[3, 1, 4]' }, { name: 'first', value: '3' }] },
            { line: 7, explain: 'len(nums) counts the elements — there are 3.', scope: 'main', vars: [{ name: 'nums', value: '[3, 1, 4]' }, { name: 'first', value: '3' }, { name: 'size', value: '3' }] },
            { line: 8, explain: 'The slice nums[1:3] takes indexes 1 and 2, stopping before 3.', scope: 'main', vars: [{ name: 'nums', value: '[3, 1, 4]' }, { name: 'first', value: '3' }, { name: 'size', value: '3' }, { name: 'part', value: '[1, 4]' }] },
            { line: 10, explain: 'print shows the slice — two elements, still a list.', scope: 'main', vars: [{ name: 'nums', value: '[3, 1, 4]' }, { name: 'first', value: '3' }, { name: 'size', value: '3' }, { name: 'part', value: '[1, 4]' }], out: '[1, 4]' },
            { line: 11, explain: 'print(first, size) writes both values separated by a space.', scope: 'main', vars: [{ name: 'nums', value: '[3, 1, 4]' }, { name: 'first', value: '3' }, { name: 'size', value: '3' }, { name: 'part', value: '[1, 4]' }], out: '3 3' },
          ],
        },
      ],
    },
    {
      kind: 'memory3d',
      title: 'A list lives in indexed cells',
      caption: 'Python lists are ordered slots. Play the script to watch one grow — then drag to orbit the view.',
      preset: 'array',
      labels: ['nums[0]', 'nums[1]', 'nums[2]', 'nums[3]'],
      script: [
        { action: 'highlight', index: 0, note: 'append always fills the next free slot — and indexes start at 0.' },
        { action: 'write', index: 0, value: '10', note: 'nums.append(10) writes 10 into slot 0.' },
        { action: 'write', index: 1, value: '20', note: 'The list grows automatically — 20 lands in slot 1.' },
        { action: 'write', index: 2, value: '30', note: 'len(nums) is now 3; the valid indexes are 0, 1 and 2.' },
        { action: 'highlight', index: 1, note: 'nums[1] reads slot 1 directly — indexing is instant.' },
        { action: 'write', index: 1, value: '99', note: 'Assignment replaces in place: nums[1] = 99.' },
      ],
    },
    {
      kind: 'match',
      title: 'Match the collection tools',
      caption: 'Click a term, then click what it does to a list or tuple.',
      pairs: [
        { left: 'nums.append(x)', right: 'Adds x to the end of the list' },
        { left: 'nums[1:3]', right: 'Slices indexes 1 and 2 — the end is not included' },
        { left: '(3, 1, 4)', right: 'A tuple — ordered like a list but impossible to change' },
        { left: 'nums[0]', right: 'Reads the first element — counting starts at zero' },
        { left: 'len(nums)', right: 'Counts the elements of a list or tuple' },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'One immutable tuple, one growing list — what comes out?',
      file: 'tuples.py',
      hint: 'A tuple is immutable but still indexable — rgb[0] is its first value. Unpacking r, g, b = rgb copies the three values into names.',
      code: `rgb = (255, 128, 0)
r, g, b = rgb

colors = [r, g]
colors.append(b)

print(rgb[0])
print(colors)
print(len(colors))`,
      output: ['255', '[255, 128, 0]', '3'],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Index 0 is the first element; the last valid index is len - 1.',
        'Slices stop BEFORE their end: nums[1:3] gives indexes 1 and 2.',
        'append(x) grows a list in place; assignment replaces one slot.',
        'A tuple is a read-only list: index and slice it, but never edit it.',
        'Unpacking r, g, b = rgb copies tuple values into three names.',
      ],
    },
  ],
};
