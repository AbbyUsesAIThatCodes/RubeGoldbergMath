// Builds teacher/Workshop.html: one self-contained file that works when opened from disk.
// It is NOT part of the public Pages site (teacher/ is never copied into site/ or dist/).
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const result = await build({ entryPoints: ['src/teacher/workshop.js'], bundle: true, format: 'iife', minify: true, write: false, legalComments: 'none', target: ['chrome100', 'firefox100', 'safari15'] });
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\/script');
const html = (await readFile('src/teacher/workshop.html', 'utf8')).replace('/*WORKSHOP_BUNDLE*/', () => js);
await mkdir('teacher', { recursive: true });
await writeFile('teacher/Workshop.html', html);
console.log(`Wrote teacher/Workshop.html (${Math.round(html.length / 1024)} KB)`);
