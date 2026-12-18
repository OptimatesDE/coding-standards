import { ESLint } from 'eslint';
import config from '../eslint/index.js';

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config });
const count = async (file) => (await eslint.lintFiles([file]))[0].errorCount;

const german = await count('test/sample-german.js');
const english = await count('test/sample-english.js');

console.log(`german sample: ${german} errors, english sample: ${english} errors`);

if (german === 0 || english !== 0) {
    process.exit(1);
}
