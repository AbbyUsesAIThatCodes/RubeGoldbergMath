// Builds the static site into dist/ (or BUILD_OUT) with an identified build manifest.
import { build } from 'esbuild';
import { cp, mkdir, rm, writeFile, readFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { beginBuild, finishBuild } from './build-identity.mjs';

const out = process.env.BUILD_OUT || 'dist';
const ciScope = process.env.CI ? `local-ci-${process.env.GITHUB_RUN_ID || 'unknown'}-${process.env.GITHUB_RUN_ATTEMPT || '1'}` : undefined;
const scope = process.env.BUILD_SCOPE || ciScope || 'local-abigail';
const { manifest, reservation, root } = await beginBuild({ scope, target: process.env.BUILD_TARGET || 'web' });
try {
  await rm(out, { recursive: true, force: true });
  await mkdir(path.join(out, 'fonts'), { recursive: true });
  await cp('public', out, { recursive: true });
  const fonts = 'node_modules/@fontsource/comic-neue/files';
  await copyFile(path.join(fonts, 'comic-neue-latin-400-normal.woff2'), path.join(out, 'fonts/comic-neue-regular.woff2'));
  await copyFile(path.join(fonts, 'comic-neue-latin-700-normal.woff2'), path.join(out, 'fonts/comic-neue-bold.woff2'));
  await mkdir(path.join(out, 'licenses'), { recursive: true });
  await copyFile('node_modules/three/LICENSE', path.join(out, 'licenses/three-LICENSE.txt'));
  await copyFile('node_modules/@fontsource/comic-neue/LICENSE', path.join(out, 'licenses/comic-neue-LICENSE.txt'));
  const identity = { fullId: manifest.fullId, version: manifest.version, codename: manifest.codename, builtAtUtc: manifest.builtAtUtc, sourceRevision: manifest.sourceRevision, sourceDirty: manifest.sourceDirty };
  await build({
    entryPoints: ['src/app.js'], bundle: true, format: 'esm', minify: true, sourcemap: false, target: ['chrome100', 'firefox100', 'safari15'],
    outfile: path.join(out, 'app.js'), define: { 'globalThis.__BUILD__': JSON.stringify(identity) }, legalComments: 'none', logLevel: 'warning',
  });
  await writeFile(path.join(out, 'build-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  await writeFile(path.join(out, '.nojekyll'), '');
  let html = await readFile(path.join(out, 'index.html'), 'utf8');
  html = html.replace('<meta name="theme-color"', `<meta name="build-id" content="${manifest.fullId}">\n<meta name="theme-color"`);
  await writeFile(path.join(out, 'index.html'), html);
  await finishBuild(root, reservation, { status: 'success', fullId: manifest.fullId, sourceRevision: manifest.sourceRevision });
  console.log(`BUILD SUCCESS ${manifest.fullId}`);
} catch (e) {
  await finishBuild(root, reservation, { status: 'failed', fullId: manifest.fullId, error: e.message });
  console.error(`BUILD FAILED ${manifest.fullId}`);
  throw e;
}
