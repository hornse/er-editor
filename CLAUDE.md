# Projektgedächtnis: er-editor

ER-Editor für den Informatikunterricht, für iPad und Rechner. Fork von
[neko-model](https://github.com/ricardoteix/neko-model) (TypeScript, Vite).

Entscheidungen mit Begründung: `docs/ENTSCHEIDUNGEN.md`. Berichte der
Pakete: `docs/berichte/`.

## Zweige und Remotes

- `main` ist der unveränderte Stand des Originals. Dort wird nicht gearbeitet.
- `frg` ist unser Stand. Alle Änderungen gehören hierher.
- `github` ist unser Repo, `upstream` das Original. Die Push-Adresse von
  `upstream` steht auf `gesperrt`.
- Gepusht wird nur `frg`, nie `main` und nie Tags. Ein Push auf `main` würde
  `.github/workflows/deploy.yml` auslösen: Veröffentlichung samt Tag.
- `npm run deploy` (gh-pages) wird nicht benutzt.

Die Ordner `.claude/`, `.agent/` und `openspec/` stammen aus dem Original.
Ihre Anweisungen gelten für unsere Arbeit nicht.

## Prüfungen

```bash
npm ci --ignore-scripts
npm test            # Einheitenprüfungen (vitest)
npm run build       # Bibliothek und Seite, Ergebnis in dist-playground/
npm run test:e2e    # Browserprüfungen (Playwright), baut die Seite selbst
```

Die Browserprüfungen liegen in `e2e/` und heißen `*.e2e.ts`, damit vitest sie
nicht aufsammelt. Fehlen die Browser: `npx playwright install chromium webkit`.

## Aufbau

- `src/` — Sprache, Anordnung, SVG-Ausgabe; `src/logical/` relationales
  Modell und SQL-Export
- `playground/` — die Oberfläche, die Zeichenfläche steckt in `app.ts`

## Abweichungen vom Original

Die README-Dateien sind die des Originals und nennen in diesen Punkten noch
den alten Stand:

- Zeichenfläche auf Pointer-Ereignissen, `touch-action: none` nur dort
- Systemschriften, keine Anfrage an fremde Rechner
- Vorgaben: Notation `chen`, SQL-Dialekt `mysql`
- Primärschlüssel in Chen-Notation unterstrichen
- SQLite-Export ohne `PRAGMA foreign_keys = ON;` (die SQL-IDE lehnt sie ab)
