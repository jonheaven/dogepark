#!/usr/bin/env node
// Checks an episode, a pack, or both: node check.mjs my.park my-pack.js
import { readFileSync, readdirSync } from 'node:fs';
const here = (f) => new URL(f, import.meta.url), packs = here('show/packs/');
globalThis.DOGEPARK_EXAMPLE = readFileSync(here('show/ai/example.park'), 'utf8').replace(/\r\n/g, '\n').trim();
globalThis.DOGEPARK_PACK_CODE = ['mars', 'everyday', 'xmas', 'devarc', 'life', 'away', 'gear', 'nosy'].map((n) => readFileSync(new URL(`${n}.min.js`, packs), 'utf8'));
await import('./show/ai/check.mjs');
