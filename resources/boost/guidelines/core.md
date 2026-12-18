# Optimates Coding Standards

These rules apply to every project that includes this package, in every language.

## Code is English, only what the user sees may be German

- English: variables, functions, methods, classes, types, props, constants, enum cases, database columns, file names of code, `data-*` attributes, CSS classes, route names, URL paths, keys in JSON and configuration files, comments and PHPDoc/JSDoc.
- German: visible text only. Labels, headings, buttons, tooltips, messages, validation texts, mail and page content.
- When in doubt: if a user sees it, it is German. If it lives in the code, it is English.
- Proper names and domain terms without an English word stay as they are (e.g. a product name).

```ts
// Wrong
const istWeiterleitung = ziel !== null;
function alleTermineFest(termine: Termin[]) {}
const beschriftung = 'Select date';

// Right
const isRedirect = target !== null;
function allDatesFixed(dates: EventDate[]) {}
const label = 'Termin wählen';
```

## No comments that narrate the code

A comment belongs only where the code does not show something: a business rule, a reason, a workaround, a trap. One short sentence, in English.

Do not write:

- Comments that say what the next line or the next lines do.
- Comments that repeat the name of a function, constant, field or type.
- Section headings above lines of the same kind (routes, props, columns, imports).
- The same comment in two places (e.g. in the controller and on the frontend type).
- Ticket numbers without an explanation. They belong in the commit and the pull request; in code only when they justify a workaround.
- Docblocks that only repeat the signature. Types live in the signature.

```php
// Remove: narrates the next line
// Load the user's views.
$views = TicketView::where('user_id', $user->id)->get();

// Remove: repeats the name
/** The view open on the board. */
function currentView(): ?TicketView {}

// Keep: states a rule the code does not show
// Without an own due date the project deadline counts.
->orWhere(fn (Builder $query) => $query->whereNull('due_at')->whereHas('project', ...))

// Keep: justifies a workaround
// No native link drag: it would swallow the mouse moves the sort library needs.
<Link draggable={false} />
```

Before finishing a change, check every new comment: would a reader assume something wrong without it? If not, delete it. If a better name can replace the comment, change the name.
