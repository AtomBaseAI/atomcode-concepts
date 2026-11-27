import { defineCollection } from 'astro:content';

/*
 * Lesson content lives in plain TypeScript modules (src/content/<lang>/*.ts)
 * imported directly by src/lib/courses.ts — they are NOT Astro content
 * collections. Declaring explicit empty collections stops Astro from
 * auto-generating deprecated glob collections (and its warnings) for these
 * folders.
 */
const empty = () => ({});

const c = defineCollection({ loader: empty });
const cpp = defineCollection({ loader: empty });
const java = defineCollection({ loader: empty });
const python = defineCollection({ loader: empty });
const ruby = defineCollection({ loader: empty });
const sql = defineCollection({ loader: empty });

export const collections = { c, cpp, java, python, ruby, sql };
