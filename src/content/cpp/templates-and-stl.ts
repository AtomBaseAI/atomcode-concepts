import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'templates-and-stl',
  title: 'Templates and STL',
  description:
    'Write once, work for every type — templates stamp out versions while the STL ships ready-made containers.',
  sections: [
    {
      kind: 'intro',
      title: 'Generic power',
      lead: 'Templates are recipes with a placeholder type; the STL is a giant toolbox built from exactly that idea.',
      points: [
        {
          heading: 'template = recipe',
          text: 'You write the logic once; the compiler stamps out a real copy for each type you use.',
        },
        {
          heading: 'typename T',
          text: 'T is the placeholder. Write T in the recipe, pass int or double at the call — the compiler fills it in.',
        },
        {
          heading: 'STL containers',
          text: 'vector, map and set are all templates — std::vector<int> stamps the array for ints.',
        },
        {
          heading: 'STL algorithms',
          text: 'sort, find and friends work on any container — generic code you never have to write.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How a template becomes code',
      caption: 'Nothing generic survives into the binary — the compiler stamps one real version per type.',
      stages: [
        {
          id: 'write',
          label: 'Write once',
          sub: 'template <typename T>',
          detail: 'You write one recipe with T as a stand-in for any type.',
        },
        {
          id: 'call',
          label: 'Call with int',
          sub: 'biggest(3, 7)',
          detail: 'The compiler sees T must be int here and starts stamping.',
        },
        {
          id: 'stamp',
          label: 'Stamp the code',
          sub: 'T becomes int',
          detail: 'Every T is replaced by int — a real, fast function is generated.',
        },
        {
          id: 'reuse',
          label: 'Reuse for double',
          sub: 'biggest(2.5, 1.5)',
          detail: 'The same recipe stamps a second version for double. No copy-paste.',
        },
      ],
      finalLabel: '2 versions generated',
    },
    {
      kind: 'stepper',
      title: 'Grow a vector, then go generic',
      caption: 'Two tabs: push_back fills a vector step by step, then one template function serves two types.',
      programs: [
        {
          file: 'scores.cpp',
          code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores;
    scores.push_back(10);
    scores.push_back(20);
    scores.push_back(30);
    std::cout << "Size: " << scores.size() << "\\n";
    for (int i = 0; i < scores.size(); i = i + 1) {
        std::cout << scores[i] << "\\n";
    }
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 2, explain: 'vector brings std::vector — the growable array.', scope: 'preprocess' },
            { line: 4, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            { line: 5, explain: 'scores starts as an empty vector — size 0, nothing stored yet.', scope: 'main', vars: [{ name: 'scores', value: '[]' }] },
            { line: 6, explain: 'push_back appends 10 at the end — the vector grows to hold it.', scope: 'main', vars: [{ name: 'scores', value: '[10]' }] },
            { line: 7, explain: 'Append 20 behind it.', scope: 'main', vars: [{ name: 'scores', value: '[10, 20]' }] },
            { line: 8, explain: 'And 30 — three elements now.', scope: 'main', vars: [{ name: 'scores', value: '[10, 20, 30]' }] },
            { line: 9, explain: 'size() reports how many elements are stored.', scope: 'main', vars: [{ name: 'scores', value: '[10, 20, 30]' }], out: 'Size: 3' },
            {
              line: 10,
              explain: 'The loop starts: i = 0, and 0 < 3 is true.',
              scope: 'main',
              vars: [
                { name: 'scores', value: '[10, 20, 30]' },
                { name: 'i', value: '0' },
              ],
            },
            { line: 11, explain: 'scores[0] is 10 — the stream sends it out.', scope: 'main', out: '10' },
            {
              line: 10,
              explain: 'i is updated to 1; 1 < 3 — keep going.',
              scope: 'main',
              vars: [
                { name: 'scores', value: '[10, 20, 30]' },
                { name: 'i', value: '1' },
              ],
            },
            { line: 11, explain: 'scores[1] is 20.', scope: 'main', out: '20' },
            {
              line: 10,
              explain: 'i is updated to 2; 2 < 3 — once more.',
              scope: 'main',
              vars: [
                { name: 'scores', value: '[10, 20, 30]' },
                { name: 'i', value: '2' },
              ],
            },
            { line: 11, explain: 'scores[2] is 30.', scope: 'main', out: '30' },
            {
              line: 10,
              explain: 'i is updated to 3; 3 < 3 is false — the loop ends.',
              scope: 'main',
              vars: [
                { name: 'scores', value: '[10, 20, 30]' },
                { name: 'i', value: '3' },
              ],
            },
            { line: 13, explain: 'return 0 — success.', scope: 'main' },
          ],
        },
        {
          file: 'biggest.cpp',
          code: `#include <iostream>

template <typename T>
T biggest(T a, T b) {
    if (a > b) {
        return a;
    }
    return b;
}

int main() {
    std::cout << biggest(3, 7) << "\\n";
    std::cout << biggest(2.5, 1.5) << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 11, explain: 'The OS calls main() — the template recipe above is only stamped when used.', scope: 'main', vars: [] },
            {
              line: 12,
              explain: 'biggest(3, 7) — both arguments are int, so the compiler stamps a T = int version with a = 3, b = 7.',
              scope: 'biggest<int>',
              vars: [
                { name: 'a', value: '3' },
                { name: 'b', value: '7' },
              ],
            },
            {
              line: 12,
              explain: 'Inside the stamped copy: a > b means 3 > 7 — false, so it falls through to return b.',
              scope: 'biggest<int>',
              vars: [
                { name: 'a', value: '3' },
                { name: 'b', value: '7' },
              ],
            },
            { line: 12, explain: 'The function returns 7 and cout prints it.', scope: 'main', out: '7' },
            {
              line: 13,
              explain: 'biggest(2.5, 1.5) — now both are double, so a second version is stamped with a = 2.5, b = 1.5.',
              scope: 'biggest<double>',
              vars: [
                { name: 'a', value: '2.5' },
                { name: 'b', value: '1.5' },
              ],
            },
            {
              line: 13,
              explain: 'In the double copy: 2.5 > 1.5 is true, so it returns a.',
              scope: 'biggest<double>',
              vars: [
                { name: 'a', value: '2.5' },
                { name: 'b', value: '1.5' },
              ],
            },
            { line: 13, explain: '2.5 comes back and is printed.', scope: 'main', out: '2.5' },
            { line: 14, explain: 'return 0 — one recipe, two generated functions.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'Grow, overwrite, print — what does this vector program output?',
      file: 'nums.cpp',
      hint: 'push_back appends at the end. nums[1] = 100 overwrites the middle element — size stays 3.',
      code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> nums;
    nums.push_back(5);
    nums.push_back(7);
    nums.push_back(9);
    nums[1] = 100;
    std::cout << "Size: " << nums.size() << "\\n";
    std::cout << nums[0] << " " << nums[1] << " " << nums[2] << "\\n";
    return 0;
}`,
      output: ['Size: 3', '5 100 9'],
    },
    {
      kind: 'match',
      title: 'Match the generic toolbox',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'template <typename T>', right: 'Recipe header: T is a stand-in for any type' },
        { left: 'std::vector<int>', right: 'A growable array stamped from the vector template' },
        { left: 'push_back', right: 'Appends an element at the end, growing the vector' },
        { left: 'size()', right: 'How many elements are stored right now' },
        { left: 'std::sort', right: 'STL algorithm that orders a range, smallest first' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Templates are recipes: the compiler stamps one real version per type.',
        'Write biggest<T> once — it works for int, double and your own classes.',
        'vector is the STL everyday hero: growable, indexed, self-managing.',
        'Valid indexes run 0 .. size() - 1 — never past the end.',
        'The STL ships containers (vector, map) and algorithms (sort, find).',
      ],
    },
  ],
};
