import { fileURLToPath } from 'node:url';
import css from '@eslint/css';
import { createSyncFn } from 'synckit';
import { tailwind4 } from 'tailwind-csstree';
import { sharedTerms } from './terms.js';

// ESLint rules run synchronously, cspell-lib only offers an async API.
const spellCheck = createSyncFn(fileURLToPath(new URL('./css-worker.js', import.meta.url)));

// The CSS language of ESLint counts columns from 1, unlike JavaScript.
function locationAt(text, offset) {
    const before = text.slice(0, offset);

    return { line: before.split('\n').length, column: offset - before.lastIndexOf('\n') };
}

const englishCssRule = {
    meta: {
        type: 'problem',
        docs: { description: 'Comments, selectors and custom properties in CSS must be English.' },
        schema: [{ type: 'object', properties: { words: { type: 'array', items: { type: 'string' } } }, additionalProperties: false }],
        messages: { unknownWord: 'Unknown word: "{{word}}"' },
    },
    create(context) {
        const words = context.options[0]?.words ?? [];

        return {
            StyleSheet() {
                const text = context.sourceCode.text;

                for (const { word, offset } of spellCheck(text, words)) {
                    context.report({
                        loc: { start: locationAt(text, offset), end: locationAt(text, offset + word.length) },
                        messageId: 'unknownWord',
                        data: { word },
                    });
                }
            },
        };
    },
};

/**
 * Comments, selectors and custom properties in CSS files must be English. Tailwind 4 at-rules are understood.
 *
 * @param {{ words?: string[] }} [options] Project terms that are not English words (customer names, internal systems).
 */
export function englishCss({ words = [] } = {}) {
    return {
        name: 'optimates/english-css',
        files: ['**/*.css'],
        language: 'css/css',
        languageOptions: { customSyntax: tailwind4, tolerant: true },
        plugins: { css, optimates: { rules: { 'english-css': englishCssRule } } },
        rules: { 'optimates/english-css': ['error', { words: [...sharedTerms, ...words] }] },
    };
}
