# Optimates Coding Standards

Shared coding rules of [Optimates GmbH](https://www.optimates.de/?utm_source=github&utm_medium=readme&utm_campaign=coding-standards) for all projects, maintained in one place.

Two rules are at the core:

1. **Code is English.** Only what the user sees may be German.
2. **No comments that narrate the code.**

The full text with examples: [`resources/boost/guidelines/core.md`](resources/boost/guidelines/core.md).

## Contents

| File | Purpose |
|---|---|
| `resources/boost/guidelines/core.md` | Rules for AI assistants (Claude Code and others), the single source |
| `pint.json` | Shared Laravel Pint configuration |
| `eslint/index.js` | ESLint configuration: identifiers and comments must be English |
| `dictionaries/terms.txt` | Terms allowed in every project although they are not English words |

## Laravel projects

```bash
composer config repositories.optimates-coding-standards vcs https://github.com/OptimatesDE/coding-standards
composer require --dev optimates/coding-standards:dev-main
php artisan boost:update
```

[Laravel Boost](https://laravel.com/docs/boost) copies the rules from `resources/boost/guidelines/` into the project's rule files. To keep them current:

```json
"scripts": {
    "post-update-cmd": ["@php artisan boost:update --ansi"]
}
```

Pint with the shared configuration:

```bash
vendor/bin/pint --config vendor/optimates/coding-standards/pint.json
```

## JavaScript and TypeScript projects

```bash
npm install --save-dev github:OptimatesDE/coding-standards eslint
```

`eslint.config.js`:

```js
import { englishCode } from '@optimates/coding-standards/eslint';

export default [
    englishCode({ words: ['acme'] }),
];
```

`words` takes project terms that are not English words (customer names, internal systems). Identifiers and comments are checked. Quoted strings, template strings and JSX text are not checked, so they may be German.

TypeScript, Astro or Vue projects additionally need the matching ESLint parser.

To include the rules for Claude Code, add this to the project's `CLAUDE.md`:

```md
@node_modules/@optimates/coding-standards/resources/boost/guidelines/core.md
```

## What cannot be checked automatically

No linter can tell whether a comment merely narrates the code. That is left to the rules and to code review.

## Status

First draft. The ESLint rule is tested against the samples in `test/` (`npm test`). Not yet tried in a project: the pickup by Laravel Boost and installing from this repository via Composer and npm.
