/** @type {import('prettier').Config} */
export default {
    singleQuote: true,
    semi: true,
    tabWidth: 4,
    printWidth: 200,
    trailingComma: 'all',
    endOfLine: 'lf',
    overrides: [
        {
            files: ['*.yml', '*.yaml'],
            options: { tabWidth: 2 },
        },
    ],
};
