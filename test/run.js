import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ESLint } from 'eslint';
import config from '../eslint/index.js';

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config });
const count = async (file) => (await eslint.lintFiles([file]))[0].errorCount;

const german = await count('test/sample-german.js');
const english = await count('test/sample-english.js');
const germanCss = await count('test/sample-german.css');
const englishCss = await count('test/sample-english.css');

console.log(`german sample: ${german} errors, english sample: ${english} errors`);
console.log(`german css sample: ${germanCss} errors, english css sample: ${englishCss} errors`);

const cli = (command) => spawnSync('node', ['bin/coding-standards.js', command, copy]).status;
const copy = join(mkdtempSync(join(tmpdir(), 'coding-standards-')), 'rules.md');
const missing = cli('check');
const synced = cli('sync');
const matching = cli('check');

console.log(`cli: check without copy ${missing}, sync ${synced}, check after sync ${matching}`);

if (german === 0 || english !== 0 || germanCss === 0 || englishCss !== 0 || missing !== 1 || synced !== 0 || matching !== 0) {
    process.exit(1);
}
