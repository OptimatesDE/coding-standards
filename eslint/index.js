import cspellPlugin from '@cspell/eslint-plugin';
import { englishCss } from './css.js';
import { sharedTerms } from './terms.js';

export { englishCss };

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
                    cspell: { language: 'en,en-GB', words: [...sharedTerms, ...words] },
                },
            ],
        },
    };
}

export default [englishCode(), englishCss()];
