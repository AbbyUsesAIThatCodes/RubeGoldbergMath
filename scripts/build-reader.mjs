// Builds teacher/LogReader.html: one self-contained file that works when opened from disk.
// It is NOT part of the public Pages site.
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const result = await build({ entryPoints: ['src/teacher/reader.js'], bundle: true, format: 'iife', minify: true, write: false, legalComments: 'none', target: ['chrome100', 'firefox100', 'safari15'] });
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const html = (await readFile('src/teacher/reader.html', 'utf8')).replace('/*READER_BUNDLE*/', () => js);
await mkdir('teacher', { recursive: true });
await writeFile('teacher/LogReader.html', html);
console.log(`Wrote teacher/LogReader.html (${Math.round(html.length / 1024)} KB)`);
