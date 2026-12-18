import { readFileSync } from 'node:fs';

export const sharedTerms = readFileSync(new URL('../dictionaries/terms.txt', import.meta.url), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('#'));
