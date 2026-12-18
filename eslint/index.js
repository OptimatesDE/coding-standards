import { readFileSync } from 'node:fs';
import cspellPlugin from '@cspell/eslint-plugin';

const sharedTerms = readFileSync(new URL('../dictionaries/terms.txt', import.meta.url), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('#'));

/**
 * Identifiers and comments must be English; visible texts (strings, templates, JSX text) are not checked.
 *
 * @param {{ words?: string[] }} [options] Project terms that are not English words (customer names, internal systems).
 */
export function englishCode({ words = [] } = {}) {
    return {
        name: 'optimates/english-code',
        plugins: { '@cspell': cspellPlugin },
        rules: {
            '@cspell/spellchecker': [
                'error',
                {
                    checkIdentifiers: true,
                    checkComments: true,
                    checkStrings: false,
                    checkStringTemplates: false,
                    checkJSXText: false,
                    ignoreImports: true,
                    ignoreImportProperties: true,
                    cspell: { language: 'en', words: [...sharedTerms, ...words] },
                },
            ],
        },
    };
}

export default [englishCode()];
