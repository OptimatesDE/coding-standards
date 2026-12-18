# Optimates Coding Standards

Gemeinsame Code-Regeln der Optimates GmbH für alle Projekte, an einer Stelle gepflegt.

Zwei Regeln stehen im Mittelpunkt:

1. **Code ist englisch.** Deutsch ist nur, was der Nutzer sieht.
2. **Keine Kommentare, die den Code nacherzählen.**

Der vollständige Text mit Beispielen: [`resources/boost/guidelines/core.md`](resources/boost/guidelines/core.md).

## Inhalt

| Datei | Wofür |
|---|---|
| `resources/boost/guidelines/core.md` | Regeltext für KI-Assistenten (Claude Code u. a.), einzige Quelle |
| `pint.json` | Gemeinsame Laravel-Pint-Konfiguration |
| `eslint/index.js` | ESLint-Konfiguration: Bezeichner und Kommentare müssen englisch sein |
| `dictionaries/terms.txt` | Begriffe, die in jedem Projekt erlaubt sind, obwohl sie kein englisches Wort sind |

## Laravel-Projekte

```bash
composer config repositories.optimates-coding-standards vcs https://github.com/OptimatesDE/coding-standards
composer require --dev optimates/coding-standards:dev-main
php artisan boost:update
```

[Laravel Boost](https://laravel.com/docs/boost) übernimmt den Regeltext aus `resources/boost/guidelines/` in die Regel-Dateien des Projekts. Damit er aktuell bleibt:

```json
"scripts": {
    "post-update-cmd": ["@php artisan boost:update --ansi"]
}
```

Pint mit der gemeinsamen Konfiguration:

```bash
vendor/bin/pint --config vendor/optimates/coding-standards/pint.json
```

## JavaScript- und TypeScript-Projekte

```bash
npm install --save-dev github:OptimatesDE/coding-standards eslint
```

`eslint.config.js`:

```js
import { englishCode } from '@optimates/coding-standards/eslint';

export default [
    englishCode({ words: ['braintrust'] }),
];
```

`words` nimmt Begriffe des Projekts auf, die kein englisches Wort sind (Kundennamen, interne Systeme). Geprüft werden Bezeichner und Kommentare. Texte in Anführungszeichen, Template-Strings und JSX-Text bleiben ungeprüft, sie dürfen deutsch sein.

Für TypeScript, Astro oder Vue braucht das Projekt zusätzlich den passenden ESLint-Parser.

Regeltext für Claude Code einbinden, in der `CLAUDE.md` des Projekts:

```md
@node_modules/@optimates/coding-standards/resources/boost/guidelines/core.md
```

## Was sich nicht automatisch prüfen lässt

Ob ein Kommentar nur nacherzählt, erkennt kein Linter. Das regeln der Regeltext und das Review.

## Stand

Erster Entwurf. Getestet ist die ESLint-Regel an den Beispielen in `test/` (`npm test`). Noch nicht in einem Projekt eingebunden: die Übernahme durch Laravel Boost und die Installation per Composer und npm aus diesem Repository.
