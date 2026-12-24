# Bericht Paket 1: Einrichten, Bedienung per Finger, Vorgaben (24.12.2026)

## Ausgangsstand

`main` = `upstream/main` = `c4b069b`. `npm ci --ignore-scripts`, `npm test` und
`npm run build` endeten mit Exit 0.

| | vorher | nachher |
|---|---|---|
| Einheitenprüfungen (`npm test`) | 174 | 175 |
| Browserprüfungen (`npm run test:e2e`) | keine | 28 (19 Chromium, 9 WebKit) |

Neue Entwicklungsabhängigkeit: `@playwright/test` 1.58.2, fest eingetragen.

## Commits

| Commit | Inhalt |
|---|---|
| `57a5f77` | CLAUDE.md, Entscheidungen E1 bis E3 |
| `ebb2a9c` | Browserprüfungen, Finger-Fälle noch rot |
| `6d68fc1` | Zeichenfläche auf Pointer-Ereignisse |
| `f9da1bd` | Systemschriften statt Google Fonts |
| `2b37523` | Vorgabe `chen` und `mysql` |
| `08d6b7a` | Primärschlüssel in Chen-Notation unterstrichen |
| `26ffc6e` | SQLite-Export ohne `PRAGMA` |

## Bedienung per Finger

- **Vor der Umstellung:** Maus 8 von 8 grün (vier Fälle, zwei Browser), Finger
  4 von 4 rot.
- **Danach:** alle grün, dazu Sonderfälle: `pointercancel` beim Verschieben,
  beim Verbinden und beim Verschieben der Fläche, zweiter Finger, Weiterarbeiten
  nach dem Anlegen, Notiz sofort beschreibbar.
- **Gegenprobe 1**, Umstellung zurückgenommen: die vier Finger-Fälle wieder rot,
  Maus grün.
- **Gegenprobe 2**, nur `touch-action` entfernt: die Finger-Fälle ebenfalls rot.

`pointercancel` bricht die Geste ab, ohne das Diagramm zu ändern. Beim
Verschieben der Fläche bleibt die erreichte Lage stehen.

## Kleine Änderungen

Jede Prüfung war vor der Änderung rot. Drei bestehende Prüfungen des Originals
erwarteten das alte Verhalten und sind angepasst (zweimal `PRAGMA`, einmal der
Dialekt bei `#/convert`). Die Vorgaben gelten nur, wenn weder der Browser noch
der Quelltext eine Wahl enthält.

## Nicht geprüft

- **Echtes iPad.** Ziehen mit dem Finger ist nur in Chromium geprüft, mit
  Berührungen über das Browserprotokoll. In WebKit sind die Maus-Fälle und ein
  einzelnes Tippen im iPad-Profil (von Hand) geprüft.
- **Apple Pencil** und Handballen auf dem Bildschirm.
- **Vorschau im WLAN.** Der Mac erreichte den Server über seine eigene
  WLAN-Adresse nicht. Die Firewall ist an; ob sie der Grund ist, ist nicht belegt.
- **SQL-IDE.** Der SQLite-Export wurde dort nicht eingelesen.

## Beobachtungen, nichts daran geändert

- Der Trenner zwischen Code und Zeichenfläche hört weiter nur auf die Maus.
- Zoom mit zwei Fingern gibt es auf der Zeichenfläche nicht, nur die Tasten.
- Die Verbindungspunkte messen 12 Pixel, das ist für Finger knapp.
- Im Repo des Originals liegt keine Lizenzdatei (E3).
