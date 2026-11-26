import type { Topic } from '../../lib/types';

export const topic: Topic = {
  slug: 'operator-overloading-in-cpp',
  title: 'Operator Overloading',
  description:
    'Teach + and << new tricks — overloaded operators make your own types read like the built-in ones.',
  sections: [
    {
      kind: 'intro',
      title: 'Your types, natural syntax',
      lead: 'Operators are just functions in disguise — and C++ lets you write the disguise for your own classes.',
      points: [
        {
          heading: 'Operators are functions',
          text: 'a + b can secretly call a function you write named operator+. Same symbol, your meaning.',
        },
        {
          heading: 'Member-friendly syntax',
          text: 'Once operator+ exists for Money, Money code reads like int code: total = bag1 + bag2.',
        },
        {
          heading: 'Any sensible operator',
          text: 'Overload ==, <, + and more so sorting and comparing work naturally on your objects.',
        },
        {
          heading: 'Rules apply',
          text: 'You cannot invent new operators or change precedence — and + should still feel like adding.',
        },
      ],
    },
    {
      kind: 'pipeline',
      title: 'How a + b resolves',
      caption: 'The compiler treats the plus sign as a function call — click through its search.',
      stages: [
        {
          id: 'expr',
          label: 'a + b seen',
          sub: 'parser',
          detail: 'The compiler meets a + b where a and b are your Money type, not plain numbers.',
        },
        {
          id: 'find',
          label: 'Find operator+',
          sub: 'lookup',
          detail: 'It looks for a function named operator+ that fits these two operands.',
        },
        {
          id: 'call',
          label: 'Call it',
          sub: 'operator+(a, b)',
          detail: 'Your function runs — inside it is often just an ordinary + on the raw values.',
        },
        {
          id: 'result',
          label: 'New value',
          sub: 'Money result',
          detail: 'The returned object replaces the expression — the code above reads naturally.',
        },
      ],
      finalLabel: 'clean syntax',
    },
    {
      kind: 'stepper',
      title: 'Teaching + to add Money',
      caption: 'Press play — watch bag1 + bag2 turn into a real call to your operator+ function.',
      programs: [
        {
          file: 'money.cpp',
          code: `#include <iostream>

class Money {
public:
    int value;
    Money(int v) {
        value = v;
    }
};

Money operator+(Money a, Money b) {
    Money sum(a.value + b.value);
    return sum;
}

int main() {
    Money bag1(20);
    Money bag2(15);
    Money total = bag1 + bag2;
    std::cout << "Total: " << total.value << "\\n";
    return 0;
}`,
          steps: [
            { line: 1, explain: 'The preprocessor pastes in iostream for cout.', scope: 'preprocess' },
            { line: 16, explain: 'The OS calls main() — execution begins.', scope: 'main', vars: [] },
            {
              line: 17,
              explain: 'bag1 is built — the constructor stores 20 in its value member.',
              scope: 'Money::Money',
              vars: [{ name: 'bag1.value', value: '20' }],
            },
            {
              line: 18,
              explain: 'bag2 is built the same way with 15.',
              scope: 'Money::Money',
              vars: [
                { name: 'bag1.value', value: '20' },
                { name: 'v', value: '15' },
                { name: 'bag2.value', value: '15' },
              ],
            },
            {
              line: 19,
              explain: 'bag1 + bag2 — the compiler finds our operator+ and calls it with a = bag1, b = bag2.',
              scope: 'operator+',
              vars: [
                { name: 'bag1.value', value: '20' },
                { name: 'bag2.value', value: '15' },
                { name: 'a.value', value: '20' },
                { name: 'b.value', value: '15' },
              ],
            },
            {
              line: 19,
              explain: 'Inside operator+: sum starts as 20 + 15 = 35.',
              scope: 'operator+',
              vars: [
                { name: 'bag1.value', value: '20' },
                { name: 'bag2.value', value: '15' },
                { name: 'a.value', value: '20' },
                { name: 'b.value', value: '15' },
                { name: 'sum.value', value: '35' },
              ],
            },
            {
              line: 19,
              explain: 'operator+ returns the new Money — total now holds value 35.',
              scope: 'main',
              vars: [
                { name: 'bag1.value', value: '20' },
                { name: 'bag2.value', value: '15' },
                { name: 'total.value', value: '35' },
              ],
            },
            { line: 20, explain: 'total.value is 35 — the stream prints it.', scope: 'main', out: 'Total: 35' },
            { line: 21, explain: 'return 0 — the plus sign now works for Money.', scope: 'main' },
          ],
        },
      ],
    },
    {
      kind: 'predict',
      title: 'Predict the output',
      caption: 'operator+ can join words too — what does this program print?',
      file: 'words.cpp',
      hint: 'operator+ joins the two strings: "data" + "base" becomes one word of 8 letters, and size() counts it.',
      code: `#include <iostream>
#include <string>

class Word {
public:
    std::string text;
    Word(std::string t) {
        text = t;
    }
};

Word operator+(Word a, Word b) {
    return Word(a.text + b.text);
}

int main() {
    Word w1("data");
    Word w2("base");
    Word w3 = w1 + w2;
    std::cout << w3.text << "\\n";
    std::cout << w3.text.size() << "\\n";
    return 0;
}`,
      output: ['database', '8'],
    },
    {
      kind: 'match',
      title: 'Match the overloading terms',
      caption: 'Click a term, then click its description to lock the pair.',
      pairs: [
        { left: 'operator+', right: 'The function that defines + for your class' },
        { left: 'operator==', right: 'Defines what equal means for two of your objects' },
        { left: 'a + b', right: 'Compiler turns this into a call to operator+(a, b)' },
        { left: 'overload', right: 'Same operator symbol, new meaning for a new type' },
        { left: '&&  ::  .  ?:', right: 'Operators C++ will not let you redefine' },
      ],
    },
    {
      kind: 'callout',
      title: 'Key takeaways',
      items: [
        'Operators are just functions with funny names: operator+ and friends.',
        'Overloading makes your types read like int or std::string.',
        'Keep overloaded meanings obvious — + should add, not surprise.',
        'You cannot invent new operators or redefine &&, ::, . or ?:',
        'Return a new value rather than quietly changing an operand.',
      ],
    },
  ],
};
