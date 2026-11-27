import type { Course } from './types';
import { topics as cTopics } from '../content/c';
import { topics as cppTopics } from '../content/cpp';
import { topics as pythonTopics } from '../content/python';
import { topics as javaTopics } from '../content/java';
import { topics as rubyTopics } from '../content/ruby';
import { topics as sqlTopics } from '../content/sql';
import { topics as dsaCppTopics } from '../content/dsa-cpp';
import { topics as dsaJavaTopics } from '../content/dsa-java';
import { topics as dsaPythonTopics } from '../content/dsa-python';

export const courses: Course[] = [
  {
    slug: 'c',
    name: 'C Programming',
    tagline: 'Where it all begins — understand the machine from the metal up.',
    icon: 'c',
    topics: cTopics,
  },
  {
    slug: 'cpp',
    name: 'OOP using C++',
    tagline: 'Systems power meets elegant object-oriented design.',
    icon: 'cpp',
    topics: cppTopics,
  },
  {
    slug: 'python',
    name: 'Python Programming',
    tagline: 'The friendliest way to fall in love with code.',
    icon: 'python',
    topics: pythonTopics,
  },
  {
    slug: 'java',
    name: 'OOP using Java',
    tagline: 'Write once, run anywhere — master the world’s enterprise language.',
    icon: 'java',
    topics: javaTopics,
  },
  {
    slug: 'ruby',
    name: 'Ruby Programming',
    tagline: 'Developer happiness, one elegant line at a time.',
    icon: 'ruby',
    topics: rubyTopics,
  },
  {
    slug: 'sql',
    name: 'SQL & Databases',
    tagline: 'Talk to data — query, filter and join like a professional.',
    icon: 'sql',
    topics: sqlTopics,
  },
  {
    slug: 'dsa-cpp',
    name: 'DSA using C++',
    tagline: 'Sorting, searching and graphs — watch every algorithm move.',
    icon: 'cpp',
    topics: dsaCppTopics,
  },
  {
    slug: 'dsa-java',
    name: 'DSA using Java',
    tagline: 'From Big-O to DP — see each structure and algorithm come alive.',
    icon: 'java',
    topics: dsaJavaTopics,
  },
  {
    slug: 'dsa-python',
    name: 'DSA using Python',
    tagline: 'Lists, trees and pathfinding — animated, step by step.',
    icon: 'python',
    topics: dsaPythonTopics,
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getTopic(lang: string, topic: string) {
  const course = getCourse(lang);
  if (!course) return undefined;
  const idx = course.topics.findIndex((t) => t.slug === topic);
  if (idx === -1) return undefined;
  return {
    course,
    topic: course.topics[idx],
    prev: idx > 0 ? course.topics[idx - 1] : undefined,
    next: idx < course.topics.length - 1 ? course.topics[idx + 1] : undefined,
  };
}

/* language glyph shown inside neumorphic icon tiles */
export const LANG_GLYPH: Record<string, string> = {
  c: 'C',
  cpp: 'C++',
  python: 'Py',
  java: 'Jv',
  ruby: 'Rb',
  sql: 'SQL',
};
