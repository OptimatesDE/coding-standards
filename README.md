# Optimates Coding Standards

Shared coding rules of [Optimates GmbH](https://www.optimates.de/?utm_source=github&utm_medium=readme&utm_campaign=coding-standards) for all projects, maintained in one place.

Two rules are at the core:

1. **Code is English.** Only what the user sees may be German.
2. **No comments that narrate the code.**

The full text with examples: [`resources/boost/guidelines/core.md`](resources/boost/guidelines/core.md).

**Jump to:** [Setup for PHP projects](#setup-php-projects-laravel) · [Setup for JavaScript and TypeScript projects](#setup-javascript-and-typescript-projects) · [Updating](#updating)

## Contents

| File | Purpose |
|---|---|
| `resources/boost/guidelines/core.md` | Rules for AI assistants (Claude Code and others), the single source |
| `pint.json` | Shared Laravel Pint configuration |
| `eslint/index.js` | ESLint configuration: identifiers and comments must be English |
| `eslint/css.js` | ESLint configuration for CSS: comments, selectors and custom properties must be English |
| `prettier/index.js` | Shared Prettier configuration for JavaScript, TypeScript, CSS, JSON and Markdown |
| `.editorconfig` | Editor defaults (indentation, line endings); copy it into the project root |
| `dictionaries/terms.txt` | Terms allowed in every project although they are not English words |
| `bin/coding-standards.js` | Copies the rules into a project (`sync`) and verifies the copy (`check`) |

## Setup: PHP projects (Laravel)

Requires [Laravel Boost](https://laravel.com/docs/boost) for the AI rules and Laravel Pint for formatting.

1. **Add the repository and install the package.**

    ```bash
    composer config repositories.optimates-coding-standards vcs https://github.com/OptimatesDE/coding-standards
    composer require --dev optimates-de/coding-standards:dev-main
    ```

2. **Load the rules for AI assistants.** Boost copies them from `resources/boost/guidelines/` into the project's rule files (`CLAUDE.md`, `AGENTS.md`).

    ```bash
    php artisan boost:update
    ```

3. **Keep the rules current.** Add this to `composer.json`, so every `composer update` refreshes them:

    ```json
    "scripts": {
        "post-update-cmd": ["@php artisan boost:update --ansi"]
    }
    ```

4. **Format with the shared Pint configuration.** Delete the project's own `pint.json` and run Pint with the shared file, locally and in CI:

    ```bash
    vendor/bin/pint --config vendor/optimates-de/coding-standards/pint.json
    ```

5. **Copy the EditorConfig.**

    ```bash
    cp vendor/optimates-de/coding-standards/.editorconfig .editorconfig
    ```

6. **Frontend code in the same project** (React, Vue, TypeScript): continue with the JavaScript setup below.

## Setup: JavaScript and TypeScript projects

Works for Astro, React, Vue and plain Node projects. Requires ESLint 9 or newer.

1. **Install the package.**

    ```bash
    npm install --save-dev github:OptimatesDE/coding-standards eslint prettier
    ```

2. **Check that code is English.** Create or extend `eslint.config.js`:

    ```js
    import { englishCode, englishCss } from '@optimates-de/coding-standards/eslint';

    const words = ['acme'];

    export default [
        { files: ['**/*.{js,mjs,ts,tsx,vue,astro}'], ...englishCode({ words }) },
        englishCss({ words }),
    ];
    ```

    `words` takes project terms that are not English words (customer names, internal systems). Identifiers and comments are checked. Quoted strings, template strings and JSX text are not checked, so they may be German. American and British spelling are both accepted (`organization` and `organisation`). TypeScript, Astro or Vue projects additionally need the matching ESLint parser.

    `englishCss` checks all `*.css` files: comments, class and id selectors, custom properties. It understands Tailwind 4 (`@apply`, `@theme`, `@custom-variant`). Restrict `englishCode` to script files as above, so it does not run on CSS.

3. **Format with the shared Prettier configuration.** Add this to `package.json`:

    ```json
    "prettier": "@optimates-de/coding-standards/prettier"
    ```

    Astro projects additionally need `prettier-plugin-astro`. To override single options, create a `prettier.config.js` that spreads the shared configuration instead.

4. **Load the rules for AI assistants.** The rules are copied into the repository, so they are present in every checkout, also where nothing is installed (code review in CI, cloud sessions). Add these scripts to `package.json`:

    ```json
    "scripts": {
        "postinstall": "coding-standards sync .ai/coding-standards.md",
        "check:coding-standards": "coding-standards check .ai/coding-standards.md"
    }
    ```

    `postinstall` rewrites the copy on every install and update; commit the file whenever it changes. Run `check:coding-standards` in CI, it fails when the committed copy is stale or was edited by hand. Then add this line to the project's `CLAUDE.md`:

    ```md
    @.ai/coding-standards.md
    ```

5. **Copy the EditorConfig.**

    ```bash
    cp node_modules/@optimates-de/coding-standards/.editorconfig .editorconfig
    ```

6. **Run both checks in CI.**

    ```bash
    npx eslint .
    npx prettier --check .
    ```

## Updating

- PHP: `composer update optimates-de/coding-standards`
- JavaScript: `npm update @optimates-de/coding-standards`, then `npm install` (an update alone does not always run `postinstall`, with pnpm it does not) and commit the changed `.ai/coding-standards.md`

## What cannot be checked automatically

No linter can tell whether a comment merely narrates the code. That is left to the rules and to code review.

## Status

- Verified: the JavaScript setup, steps 1 to 3, in an empty project (install from GitHub, ESLint rule, Prettier).
- Not yet verified: the PHP setup, in particular whether Laravel Boost picks up the rules file as Markdown.
- No project uses the Prettier configuration yet; adopting it means one large formatting commit per project.

## License

[MIT](LICENSE)
