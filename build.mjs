// Only for changing the engine itself: npm install, then npm run build. Makes show/dogepark.js and the squeezed packs from their source.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';
const here = (f) => new URL(f, import.meta.url), small = { minify: true, target: 'es2023', charset: 'utf8' };
const js = (await build({ ...small, entryPoints: [fileURLToPath(here('show/main.js'))], bundle: true, write: false, format: 'iife', logLevel: 'error', tsconfigRaw: { compilerOptions: { strict: true } } })).outputFiles[0].text.trim();
writeFileSync(here('show/dogepark.js'), `new Response(new Blob([Uint8Array.from(atob("${deflateRawSync(js, { level: 9 }).toString('base64')}"),c=>c.charCodeAt())]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(eval)\n`);
for (const f of readdirSync(here('show/packs/')).filter((f) => f.endsWith('.js') && !f.endsWith('.min.js'))) writeFileSync(here(`show/packs/${f.replace('.js', '.min.js')}`), (await transform(`(function(park){${readFileSync(here(`show/packs/${f}`), 'utf8').replace(/\r\n/g, '\n')}\n})(park)`, small)).code.trim() + '\n');
console.log('built');
