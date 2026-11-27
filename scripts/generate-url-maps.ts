/**
 * URL mapper generator — writes one CSV per course that maps every topic
 * title to its public hidenav URL.
 *
 * Usage:   bun run scripts/generate-url-maps.ts [baseUrl]
 * Default: https://conceptsv2.atomapps.space
 * Output:  url-maps/<course-slug>.csv  (columns: title,url)
 *
 * Titles and slugs are pulled from the live course registry
 * (src/lib/courses.ts), so the CSVs always match the real routes and
 * stay in curriculum order. Re-run any time new topics are added.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { courses } from '../src/lib/courses';

const BASE = (process.argv[2] ?? 'https://conceptsv2.atomapps.space').replace(/\/+$/, '');
const OUT_DIR = join(import.meta.dir, '..', 'url-maps');

/* minimal RFC-4180 escaping — quote only when needed */
function csvCell(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

mkdirSync(OUT_DIR, { recursive: true });

let totalTopics = 0;
for (const course of courses) {
  const lines = ['title,url'];
  for (const t of course.topics) {
    const url = `${BASE}/topics/${course.slug}/${t.slug}/hidenav`;
    lines.push(`${csvCell(t.title)},${csvCell(url)}`);
  }
  totalTopics += course.topics.length;

  const file = join(OUT_DIR, `${course.slug}.csv`);
  writeFileSync(file, lines.join('\n') + '\n');
  console.log(`${course.slug}.csv  ->  ${course.topics.length} topics  (${course.name})`);
}

console.log(`\nDone: ${courses.length} CSV files, ${totalTopics} topic URLs total -> ${OUT_DIR}`);
