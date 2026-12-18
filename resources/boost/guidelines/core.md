# Optimates Coding Standards

Diese Regeln gelten in jedem Projekt, das dieses Paket einbindet, für jede Sprache.

## Code ist englisch, deutsch ist nur, was der Nutzer sieht

- Englisch: Variablen, Funktionen, Methoden, Klassen, Typen, Props, Konstanten, Enum-Cases, Datenbank-Spalten, Dateinamen von Code, `data-*`-Attribute, CSS-Klassen, Routen-Namen, URL-Pfade, Schlüssel in JSON- und Konfigurationsdateien, Kommentare und PHPDoc/JSDoc.
- Deutsch: nur sichtbare Texte. Labels, Überschriften, Buttons, Tooltips, Meldungen, Validierungstexte, Mail- und Seiteninhalte.
- Im Zweifel: Sieht es ein Nutzer, ist es deutsch. Steht es im Code, ist es englisch.
- Eigennamen und Fachbegriffe ohne englisches Wort bleiben, wie sie sind (z. B. ein Produktname).

```ts
// Falsch
const istWeiterleitung = ziel !== null;
function alleTermineFest(termine: Termin[]) {}

// Richtig
const isRedirect = target !== null;
function allDatesFixed(dates: EventDate[]) {}
const label = 'Termin wählen';
```

## Keine Kommentare, die den Code nacherzählen

Ein Kommentar steht nur dort, wo der Code etwas nicht zeigt: eine Fachregel, einen Grund, einen Workaround, eine Falle. Ein kurzer Satz, englisch.

Nicht schreiben:

- Kommentare, die sagen, was die nächste Zeile oder die nächsten Zeilen tun.
- Kommentare, die den Namen einer Funktion, Konstante, eines Felds oder Typs wiederholen.
- Abschnittsüberschriften über gleichartigen Zeilen (Routen, Props, Spalten, Imports).
- Denselben Kommentar an zwei Stellen (z. B. im Controller und am Typ im Frontend).
- Ticketnummern ohne Erklärung. Sie gehören in Commit und Pull Request; im Code nur, wenn sie einen Workaround begründen.
- Docblocks, die nur die Signatur wiederholen. Typen stehen in der Signatur.

```php
// Weg: erzählt die nächste Zeile nach
// Load the user's views.
$views = TicketView::where('user_id', $user->id)->get();

// Weg: wiederholt den Namen
/** The view open on the board. */
function currentView(): ?TicketView {}

// Bleibt: nennt eine Regel, die der Code nicht zeigt
// Without an own due date the project deadline counts.
->orWhere(fn (Builder $query) => $query->whereNull('due_at')->whereHas('project', ...))

// Bleibt: begründet einen Workaround
// No native link drag: it would swallow the mouse moves the sort library needs.
<Link draggable={false} />
```

Vor dem Abschluss einer Änderung jeden neuen Kommentar prüfen: Würde ein Leser ohne ihn etwas Falsches annehmen? Wenn nein, löschen. Lässt sich der Kommentar durch einen besseren Namen ersetzen, den Namen ändern.
