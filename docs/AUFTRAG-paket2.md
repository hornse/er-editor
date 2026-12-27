# Auftrag Paket 2

Voraussetzung: Sebastian hat Paket 1 am iPad abgenommen. Seine Befunde kommen
vorher dazu. Zu prüfen: anlegen und verschieben, den Verbindungspunkt treffen,
Verrutschen bei Bildschirmtastatur, SQL-Datei landet in „Dateien“, Zoom mit
zwei Fingern nötig?

Belegt im Chat am 24.12.2026 an f8fbe7e: SQLite- und MySQL-Export laufen in
der SQL-IDE (5dd5e7e) ohne Fehler, ein ungültiger Fremdschlüssel wird
abgelehnt.

Vorgehen: je Punkt Prüfung zuerst, rot gezeigt, dann grün, eigener Commit.

Finger: Die Verbindungspunkte bekommen eine unsichtbare Trefferfläche von
mindestens 32 Pixeln; eine kleine Entität bleibt an ihrer Mitte verschiebbar.
Der Trenner reagiert auf Pointer-Ereignisse. #error-footer ist ohne Fehler nie
sichtbar, auch wenn die Seite scrollt, und enthält keinen Platzhaltertext.
Gegenprobe: Ein echter Syntaxfehler zeigt ihn.

Deutsch: de als dritte Sprache und Vorgabe, eine gespeicherte Wahl gilt
weiter. Eine Prüfung hält alle drei Sprachen auf denselben Schlüsseln. Auch
fest eingetragene Texte in index.html, app.ts und src/ übersetzen. Neue
Elemente heißen Entität_… und Beziehung_…, erzeugte Spaltennamen sind deutsch,
die Schlüsselwörter von chenER bleiben englisch.

Datentypen in inferSqlType, Attribute: Geburtsdatum → date, Uhrzeit → time,
Preis und Gehalt → decimal(10,2), Anzahl, Alter, Baujahr und Seitenzahl → int,
Beschreibung → text, PLZ und Telefonnummer → varchar. Schlüssel: KursNr → int;
Kürzel, Name und Kennzeichen → varchar. Gegenproben: Etage, Obst, Notar,
Biologie, Codename und Verwalter → varchar(100).

Abschluss: alle Prüfungen und der Build am committeten Stand, CLAUDE.md
nachziehen, Bericht, Halt.
