import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'advanced-problem-solving-and-revision',
  title: 'Advanced Problem Solving and Revision',
  description:
    'Two pointers converge on a hidden pair sum, then a sliding window sweeps the best stretch in a single O(n) pass.',
  sections: [
    {
      kind: 'intro',
      title: 'The pattern toolkit',
      lead: 'The final lap is a revision of the templates that crack most interview warm-ups: converging pointers, sliding windows, prefix sums and two bit tricks.',
      points: [
        {
          heading: 'Pattern first, code second',
          text: 'The real skill is naming the template within seconds of reading a problem: sorted array → two pointers, contiguous run → sliding window, range sums → prefix.',
        },
        {
          heading: 'Two pointers',
          text: 'Start both ends of a SORTED array. Every comparison retires one element forever: 6 comparisons here beat the 28 checks of a nested loop.',
        },
        {
          heading: 'Sliding window',
          text: 'Keep a running sum and update it in O(1) per slide: sum += a[i] - a[i-k]. Brute force re-adds k elements for every one of the n-k windows.',
        },
        {
          heading: 'Prefix sums',
          text: 'pre[i] = sum of the first i elements. Any range sum collapses to pre[r+1] - pre[l] after one O(n) build — 14 - 4 = 10 for a[2..4].',
        },
        {
          heading: 'Bit tricks',
          text: 'n & (n-1) clears the lowest set bit: 12 & 11 = 8. When the result is 0, n was a power of two: 16 & 15 = 0.',
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Pointers converge',
      caption: 'Target 25 hides in a sorted array — left and right squeeze it out in six comparisons.',
      preset: 'array',
      initial: {
        note: 'A sorted array and target 25. left starts at the smallest value (3), right at the biggest (34).',
        cells: [
          { value: '3', sub: '0' },
          { value: '7', sub: '1' },
          { value: '9', sub: '2' },
          { value: '12', sub: '3' },
          { value: '16', sub: '4' },
          { value: '21', sub: '5' },
          { value: '27', sub: '6' },
          { value: '34', sub: '7' },
        ],
        pointers: [
          { index: 0, label: 'l' },
          { index: 7, label: 'r' },
        ],
      },
      steps: [
        {
          note: 'a[0] + a[7] = 3 + 34 = 37 — too big. The only way down is to drop the biggest value.',
          cells: [
            { value: '3', state: 'compare', sub: '0' },
            { value: '7', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', sub: '4' },
            { value: '21', sub: '5' },
            { value: '27', sub: '6' },
            { value: '34', state: 'compare', sub: '7' },
          ],
          pointers: [
            { index: 0, label: 'l' },
            { index: 7, label: 'r' },
          ],
        },
        {
          note: '34 is out of play — r slides to 27.',
          cells: [
            { value: '3', state: 'active', sub: '0' },
            { value: '7', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', sub: '4' },
            { value: '21', sub: '5' },
            { value: '27', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 0, label: 'l' },
            { index: 6, label: 'r' },
          ],
        },
        {
          note: '3 + 27 = 30 — still too big.',
          cells: [
            { value: '3', state: 'compare', sub: '0' },
            { value: '7', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', sub: '4' },
            { value: '21', sub: '5' },
            { value: '27', state: 'compare', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 0, label: 'l' },
            { index: 6, label: 'r' },
          ],
        },
        {
          note: '27 is out — r slides to 21.',
          cells: [
            { value: '3', state: 'active', sub: '0' },
            { value: '7', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', sub: '4' },
            { value: '21', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 0, label: 'l' },
            { index: 5, label: 'r' },
          ],
        },
        {
          note: '3 + 21 = 24 — too small now. Only raising the left end can help.',
          cells: [
            { value: '3', state: 'compare', sub: '0' },
            { value: '7', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', sub: '4' },
            { value: '21', state: 'compare', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 0, label: 'l' },
            { index: 5, label: 'r' },
          ],
        },
        {
          note: '3 is out — l slides to 7.',
          cells: [
            { value: '3', state: 'dim', sub: '0' },
            { value: '7', state: 'active', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', sub: '4' },
            { value: '21', state: 'active', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 1, label: 'l' },
            { index: 5, label: 'r' },
          ],
        },
        {
          note: '7 + 21 = 28 — overshot again.',
          cells: [
            { value: '3', state: 'dim', sub: '0' },
            { value: '7', state: 'compare', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', sub: '4' },
            { value: '21', state: 'compare', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 1, label: 'l' },
            { index: 5, label: 'r' },
          ],
        },
        {
          note: '21 is out — r slides to 16.',
          cells: [
            { value: '3', state: 'dim', sub: '0' },
            { value: '7', state: 'active', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', state: 'active', sub: '4' },
            { value: '21', state: 'dim', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 1, label: 'l' },
            { index: 4, label: 'r' },
          ],
        },
        {
          note: '7 + 16 = 23 — too small.',
          cells: [
            { value: '3', state: 'dim', sub: '0' },
            { value: '7', state: 'compare', sub: '1' },
            { value: '9', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', state: 'compare', sub: '4' },
            { value: '21', state: 'dim', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 1, label: 'l' },
            { index: 4, label: 'r' },
          ],
        },
        {
          note: '7 is out — l slides to 9.',
          cells: [
            { value: '3', state: 'dim', sub: '0' },
            { value: '7', state: 'dim', sub: '1' },
            { value: '9', state: 'active', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', state: 'active', sub: '4' },
            { value: '21', state: 'dim', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 2, label: 'l' },
            { index: 4, label: 'r' },
          ],
        },
        {
          note: '9 + 16 = 25 — exact hit!',
          cells: [
            { value: '3', state: 'dim', sub: '0' },
            { value: '7', state: 'dim', sub: '1' },
            { value: '9', state: 'compare', sub: '2' },
            { value: '12', sub: '3' },
            { value: '16', state: 'compare', sub: '4' },
            { value: '21', state: 'dim', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 2, label: 'l' },
            { index: 4, label: 'r' },
          ],
        },
        {
          note: 'Found: 9 + 16 = 25 at indexes 2 and 4 — six comparisons, zero nested loops.',
          cells: [
            { value: '3', state: 'dim', sub: '0' },
            { value: '7', state: 'dim', sub: '1' },
            { value: '9', state: 'done', sub: '2' },
            { value: '12', state: 'dim', sub: '3' },
            { value: '16', state: 'done', sub: '4' },
            { value: '21', state: 'dim', sub: '5' },
            { value: '27', state: 'dim', sub: '6' },
            { value: '34', state: 'dim', sub: '7' },
          ],
          pointers: [
            { index: 2, label: 'l', tone: 'good' },
            { index: 4, label: 'r', tone: 'good' },
          ],
          output: ['9 + 16 = 25 (indexes 2 and 4)'],
        },
      ],
    },
    {
      kind: 'flow',
      title: 'Decision flow',
      caption: 'The two-pointer loop: one comparison, one pointer moves, one element retires forever.',
      nodes: [
        { id: 'start', label: 'l = 0, r = n - 1', shape: 'round', x: 450, y: 40 },
        { id: 'cond', label: 'l < r?', shape: 'diamond', x: 450, y: 135 },
        { id: 'miss', label: 'no pair exists', shape: 'rect', x: 780, y: 135 },
        { id: 'sum', label: 'sum = a[l] + a[r]', shape: 'rect', x: 450, y: 235 },
        { id: 'eq', label: 'sum == target?', shape: 'diamond', x: 450, y: 335 },
        { id: 'hit', label: 'report the pair', shape: 'rect', x: 780, y: 335 },
        { id: 'small', label: 'sum < target?', shape: 'diamond', x: 450, y: 440 },
        { id: 'incL', label: 'l++', shape: 'rect', x: 750, y: 440 },
        { id: 'decR', label: 'r--', shape: 'rect', x: 150, y: 440 },
      ],
      edges: [
        { from: 'start', to: 'cond' },
        { from: 'cond', to: 'miss', label: 'no' },
        { from: 'cond', to: 'sum', label: 'yes' },
        { from: 'sum', to: 'eq' },
        { from: 'eq', to: 'hit', label: 'yes' },
        { from: 'eq', to: 'small', label: 'no' },
        { from: 'small', to: 'incL', label: 'yes' },
        { from: 'small', to: 'decR', label: 'no' },
        { from: 'incL', to: 'cond' },
        { from: 'decR', to: 'cond' },
      ],
    },
    {
      kind: 'stepper',
      title: 'Walkthrough',
      caption: 'The converging pair hunt and the sliding window sweep — both single-pass, both O(n).',
      programs: [
        {
          file: 'PairSum.java',
          code: `public class PairSum {
    public static void main(String[] args) {
        int[] a = {3, 7, 9, 12, 16, 21, 27, 34};
        int target = 25;
        int l = 0, r = a.length - 1;

        while (l < r) {
            int sum = a[l] + a[r];
            if (sum == target) {
                System.out.println(a[l] + " + " + a[r] + " = " + target);
                return;
            }
            if (sum < target) l++;
            else r--;
        }
        System.out.println("no pair");
    }
}`,
          steps: [
            { line: 3, explain: 'a = [3, 7, 9, 12, 16, 21, 27, 34] — sorted ascending, the two-pointer precondition.', scope: 'main', vars: [{ name: 'a', value: '[3, 7, 9, 12, 16, 21, 27, 34]' }] },
            { line: 4, explain: 'target = 25 — the pair we are hunting for.', scope: 'main', vars: [{ name: 'a', value: '[3, 7, 9, 12, 16, 21, 27, 34]' }, { name: 'target', value: '25' }] },
            { line: 5, explain: 'l = 0 and r = 7 — one pointer at each end.', scope: 'main', vars: [{ name: 'a', value: '[3, 7, 9, 12, 16, 21, 27, 34]' }, { name: 'target', value: '25' }, { name: 'l', value: '0' }, { name: 'r', value: '7' }] },
            { line: 8, explain: 'sum = a[0] + a[7] = 3 + 34 = 37.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '0' }, { name: 'r', value: '7' }, { name: 'sum', value: '37' }] },
            { line: 14, explain: '37 < 25? No → the else branch: r-- drops 34. Big sum, shrink the right.', scope: 'main', vars: [{ name: 'a', value: '[3, 7, 9, 12, 16, 21, 27, 34]' }, { name: 'target', value: '25' }, { name: 'l', value: '0' }, { name: 'r', value: '6' }, { name: 'sum', value: '37' }] },
            { line: 8, explain: 'sum = 3 + 27 = 30 — still too big.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '0' }, { name: 'r', value: '6' }, { name: 'sum', value: '30' }] },
            { line: 14, explain: 'r-- drops 27.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '0' }, { name: 'r', value: '5' }, { name: 'sum', value: '30' }] },
            { line: 8, explain: 'sum = 3 + 21 = 24 — too small now.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '0' }, { name: 'r', value: '5' }, { name: 'sum', value: '24' }] },
            { line: 13, explain: '24 < 25 → l++ drops 3. Small sum, raise the left.', scope: 'main', vars: [{ name: 'a', value: '[3, 7, 9, 12, 16, 21, 27, 34]' }, { name: 'target', value: '25' }, { name: 'l', value: '1' }, { name: 'r', value: '5' }, { name: 'sum', value: '24' }] },
            { line: 8, explain: 'sum = 7 + 21 = 28 — overshot.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '1' }, { name: 'r', value: '5' }, { name: 'sum', value: '28' }] },
            { line: 14, explain: 'r-- drops 21.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '1' }, { name: 'r', value: '4' }, { name: 'sum', value: '28' }] },
            { line: 8, explain: 'sum = 7 + 16 = 23 — too small.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '1' }, { name: 'r', value: '4' }, { name: 'sum', value: '23' }] },
            { line: 13, explain: 'l++ drops 7.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '2' }, { name: 'r', value: '4' }, { name: 'sum', value: '23' }] },
            { line: 8, explain: 'sum = 9 + 16 = 25 — equal to the target!', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '2' }, { name: 'r', value: '4' }, { name: 'sum', value: '25' }] },
            { line: 10, explain: 'Print the pair.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '2' }, { name: 'r', value: '4' }, { name: 'sum', value: '25' }], out: '9 + 16 = 25' },
            { line: 11, explain: 'return ends main — six comparisons instead of up to 28 pair checks.', scope: 'main', vars: [{ name: 'target', value: '25' }, { name: 'l', value: '2' }, { name: 'r', value: '4' }, { name: 'sum', value: '25' }] },
          ],
        },
        {
          file: 'WindowSum.java',
          code: `public class WindowSum {
    public static void main(String[] args) {
        int[] a = {4, 2, 8, 5, 1, 6, 7, 3, 9, 2};
        int k = 3;
        int sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        System.out.println("max sum: " + best);
    }
}`,
          steps: [
            { line: 3, explain: 'a = [4, 2, 8, 5, 1, 6, 7, 3, 9, 2] — ten sensor readings.', scope: 'main', vars: [{ name: 'a', value: '[4, 2, 8, 5, 1, 6, 7, 3, 9, 2]' }] },
            { line: 4, explain: 'k = 3 — every window is three readings wide.', scope: 'main', vars: [{ name: 'a', value: '[4, 2, 8, 5, 1, 6, 7, 3, 9, 2]' }, { name: 'k', value: '3' }] },
            { line: 6, explain: 'The first window is built the honest way: 4 + 2 + 8 = 14.', scope: 'main', vars: [{ name: 'a', value: '[4, 2, 8, 5, 1, 6, 7, 3, 9, 2]' }, { name: 'k', value: '3' }, { name: 'sum', value: '14' }] },
            { line: 7, explain: 'best = 14 — the score to beat.', scope: 'main', vars: [{ name: 'a', value: '[4, 2, 8, 5, 1, 6, 7, 3, 9, 2]' }, { name: 'k', value: '3' }, { name: 'sum', value: '14' }, { name: 'best', value: '14' }] },
            { line: 8, explain: 'i = 3 — the slide begins. One element enters, one leaves per step.', scope: 'main', vars: [{ name: 'a', value: '[4, 2, 8, 5, 1, 6, 7, 3, 9, 2]' }, { name: 'k', value: '3' }, { name: 'sum', value: '14' }, { name: 'best', value: '14' }, { name: 'i', value: '3' }] },
            { line: 9, explain: 'sum += a[3] - a[0] = +5 - 4 → 14 + 1 = 15.', scope: 'main', vars: [{ name: 'k', value: '3' }, { name: 'sum', value: '15' }, { name: 'best', value: '14' }, { name: 'i', value: '3' }] },
            { line: 10, explain: '15 > 14 → best = 15.', scope: 'main', vars: [{ name: 'sum', value: '15' }, { name: 'best', value: '15' }, { name: 'i', value: '3' }] },
            { line: 9, explain: 'i = 4: sum += 1 - 2 → 14 — below best, so line 10 leaves it alone.', scope: 'main', vars: [{ name: 'sum', value: '14' }, { name: 'best', value: '15' }, { name: 'i', value: '4' }] },
            { line: 9, explain: 'i = 5: sum += 6 - 8 → 12. Sliding downhill.', scope: 'main', vars: [{ name: 'sum', value: '12' }, { name: 'best', value: '15' }, { name: 'i', value: '5' }] },
            { line: 9, explain: 'i = 6: sum += 7 - 5 → 14. Climbing back.', scope: 'main', vars: [{ name: 'sum', value: '14' }, { name: 'best', value: '15' }, { name: 'i', value: '6' }] },
            { line: 9, explain: 'i = 7: sum += 3 - 1 → 16.', scope: 'main', vars: [{ name: 'sum', value: '16' }, { name: 'best', value: '15' }, { name: 'i', value: '7' }] },
            { line: 10, explain: '16 > 15 → best = 16.', scope: 'main', vars: [{ name: 'sum', value: '16' }, { name: 'best', value: '16' }, { name: 'i', value: '7' }] },
            { line: 9, explain: 'i = 8: sum += 9 - 6 → 19 — the biggest stretch yet.', scope: 'main', vars: [{ name: 'sum', value: '19' }, { name: 'best', value: '16' }, { name: 'i', value: '8' }] },
            { line: 10, explain: '19 > 16 → best = 19.', scope: 'main', vars: [{ name: 'sum', value: '19' }, { name: 'best', value: '19' }, { name: 'i', value: '8' }] },
            { line: 9, explain: 'i = 9: sum += 2 - 7 → 14 — the run ends.', scope: 'main', vars: [{ name: 'sum', value: '14' }, { name: 'best', value: '19' }, { name: 'i', value: '9' }] },
            { line: 12, explain: 'Nine windows checked in ONE pass — each slide was O(1).', scope: 'main', vars: [{ name: 'sum', value: '14' }, { name: 'best', value: '19' }], out: 'max sum: 19' },
          ],
        },
      ],
    },
    {
      kind: 'algoviz',
      title: 'Sliding the window',
      caption: 'Ten readings, window of 3 — eight O(1) slides and the best stretch wins at position 6.',
      preset: 'array',
      initial: {
        note: 'Ten sensor readings, window size 3 — find the 3-wide stretch with the biggest sum.',
        cells: [
          { value: '4', sub: '0' },
          { value: '2', sub: '1' },
          { value: '8', sub: '2' },
          { value: '5', sub: '3' },
          { value: '1', sub: '4' },
          { value: '6', sub: '5' },
          { value: '7', sub: '6' },
          { value: '3', sub: '7' },
          { value: '9', sub: '8' },
          { value: '2', sub: '9' },
        ],
      },
      steps: [
        {
          note: 'First window built honestly: 4 + 2 + 8 = 14. best = 14 — the score to beat.',
          cells: [
            { value: '4', state: 'active', sub: '0' },
            { value: '2', state: 'active', sub: '1' },
            { value: '8', state: 'active', sub: '2' },
            { value: '5', sub: '3' },
            { value: '1', sub: '4' },
            { value: '6', sub: '5' },
            { value: '7', sub: '6' },
            { value: '3', sub: '7' },
            { value: '9', sub: '8' },
            { value: '2', sub: '9' },
          ],
          pointers: [
            { index: 0, label: 'start' },
            { index: 2, label: 'end' },
          ],
        },
        {
          note: 'Slide one: 5 enters, 4 leaves → 14 + 5 - 4 = 15. New best!',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'active', sub: '1' },
            { value: '8', state: 'active', sub: '2' },
            { value: '5', state: 'active', sub: '3' },
            { value: '1', sub: '4' },
            { value: '6', sub: '5' },
            { value: '7', sub: '6' },
            { value: '3', sub: '7' },
            { value: '9', sub: '8' },
            { value: '2', sub: '9' },
          ],
          pointers: [
            { index: 1, label: 'start' },
            { index: 3, label: 'end' },
          ],
        },
        {
          note: 'Slide two: 1 in, 2 out → 15 + 1 - 2 = 14. The best survives.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'active', sub: '2' },
            { value: '5', state: 'active', sub: '3' },
            { value: '1', state: 'active', sub: '4' },
            { value: '6', sub: '5' },
            { value: '7', sub: '6' },
            { value: '3', sub: '7' },
            { value: '9', sub: '8' },
            { value: '2', sub: '9' },
          ],
          pointers: [
            { index: 2, label: 'start' },
            { index: 4, label: 'end' },
          ],
        },
        {
          note: 'Slide three: 6 in, 8 out → 14 + 6 - 8 = 12. Downhill.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '5', state: 'active', sub: '3' },
            { value: '1', state: 'active', sub: '4' },
            { value: '6', state: 'active', sub: '5' },
            { value: '7', sub: '6' },
            { value: '3', sub: '7' },
            { value: '9', sub: '8' },
            { value: '2', sub: '9' },
          ],
          pointers: [
            { index: 3, label: 'start' },
            { index: 5, label: 'end' },
          ],
        },
        {
          note: 'Slide four: 7 in, 5 out → 12 + 7 - 5 = 14. Climbing back.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '5', state: 'dim', sub: '3' },
            { value: '1', state: 'active', sub: '4' },
            { value: '6', state: 'active', sub: '5' },
            { value: '7', state: 'active', sub: '6' },
            { value: '3', sub: '7' },
            { value: '9', sub: '8' },
            { value: '2', sub: '9' },
          ],
          pointers: [
            { index: 4, label: 'start' },
            { index: 6, label: 'end' },
          ],
        },
        {
          note: 'Slide five: 3 in, 1 out → 14 + 3 - 1 = 16. New best!',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '5', state: 'dim', sub: '3' },
            { value: '1', state: 'dim', sub: '4' },
            { value: '6', state: 'active', sub: '5' },
            { value: '7', state: 'active', sub: '6' },
            { value: '3', state: 'active', sub: '7' },
            { value: '9', sub: '8' },
            { value: '2', sub: '9' },
          ],
          pointers: [
            { index: 5, label: 'start' },
            { index: 7, label: 'end' },
          ],
        },
        {
          note: 'Slide six: 9 in, 6 out → 16 + 9 - 6 = 19. Another new best!',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '5', state: 'dim', sub: '3' },
            { value: '1', state: 'dim', sub: '4' },
            { value: '6', state: 'dim', sub: '5' },
            { value: '7', state: 'active', sub: '6' },
            { value: '3', state: 'active', sub: '7' },
            { value: '9', state: 'active', sub: '8' },
            { value: '2', sub: '9' },
          ],
          pointers: [
            { index: 6, label: 'start' },
            { index: 8, label: 'end' },
          ],
        },
        {
          note: 'Slide seven: 2 in, 7 out → 19 + 2 - 7 = 14. The run ends.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '5', state: 'dim', sub: '3' },
            { value: '1', state: 'dim', sub: '4' },
            { value: '6', state: 'dim', sub: '5' },
            { value: '7', state: 'dim', sub: '6' },
            { value: '3', state: 'active', sub: '7' },
            { value: '9', state: 'active', sub: '8' },
            { value: '2', state: 'active', sub: '9' },
          ],
          pointers: [
            { index: 7, label: 'start' },
            { index: 9, label: 'end' },
          ],
        },
        {
          note: 'Nine windows in one pass, every slide O(1). Best window: 7 + 3 + 9 = 19 — brute force would re-sum 3 cells nine times.',
          cells: [
            { value: '4', state: 'dim', sub: '0' },
            { value: '2', state: 'dim', sub: '1' },
            { value: '8', state: 'dim', sub: '2' },
            { value: '5', state: 'dim', sub: '3' },
            { value: '1', state: 'dim', sub: '4' },
            { value: '6', state: 'dim', sub: '5' },
            { value: '7', state: 'done', sub: '6' },
            { value: '3', state: 'done', sub: '7' },
            { value: '9', state: 'done', sub: '8' },
            { value: '2', state: 'dim', sub: '9' },
          ],
          pointers: [
            { index: 6, label: 'best', tone: 'good' },
            { index: 8, label: 'best', tone: 'good' },
          ],
          output: ['best window: 7 + 3 + 9 = 19'],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'A prefix-sum table — two range queries answered by subtraction alone.',
      file: 'Predict.java',
      hint: 'pre[i] holds the sum of the first i elements: [0, 3, 4, 8, 9, 14]. sum of a[l..r] = pre[r+1] - pre[l], so a[0..1] is 4 - 0 and a[2..4] is 14 - 4.',
      code: `public class Predict {
    public static void main(String[] args) {
        int[] a = {3, 1, 4, 1, 5};
        int[] pre = new int[6];
        for (int i = 0; i < 5; i++) {
            pre[i + 1] = pre[i] + a[i];
        }
        System.out.println(pre[2] - pre[0]);
        System.out.println(pre[5] - pre[2]);
    }
}`,
      output: ['4', '10'],
    },
    {
      kind: 'match',
      title: 'Concept check',
      caption: 'Click a term, then click its meaning to lock the pair.',
      pairs: [
        { left: 'Sorted input', right: 'The two-pointer contract — converging logic needs order' },
        { left: 'sum < target', right: 'Too small → raise the left end: l++' },
        { left: 'sum > target', right: 'Too big → pull back the right end: r--' },
        { left: 'O(n) window', right: 'Each element enters and leaves the window once — no re-summing' },
        { left: 'sum += in - out', right: 'Slide in O(1): add the entering element, drop the leaving one' },
        { left: 'pre[r+1] - pre[l]', right: 'Range sum of a[l..r] from a prefix table' },
        { left: 'n & (n-1)', right: 'Clears the lowest set bit: 12 & 11 = 8' },
        { left: 'n & (n-1) == 0', right: 'Power-of-two test: 16 & 15 = 0 → true' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Two pointers converge on sorted arrays: every comparison retires one element — O(n) instead of O(n²).',
        'Sliding windows reuse the running sum: sum += a[i] - a[i-k] makes each slide O(1).',
        'Prefix sums cost one O(n) build and turn every range query into a single subtraction.',
        'Brian Kernighan\u2019s trick: n & (n-1) clears the lowest set bit — loop it to count set bits.',
        'n > 0 && (n & (n-1)) == 0 is the one-line power-of-two test.',
        'Revision mindset: name the pattern first, write the loop second.',
      ],
    },
  ],
};
