/** Assemble puis exécute un script TypeScript du projet : node scripts/lancer.mjs scripts/planifier.ts */
import { rolldown } from 'rolldown';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
const b = await rolldown({ input: process.argv[2], platform: 'node', logLevel: 'silent' });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lancer-'));
const f = path.join(dir, 'script.mjs');
await b.write({ file: f, format: 'esm', codeSplitting: false });
await import(pathToFileURL(f).href);
