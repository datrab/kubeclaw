# G1E · Was kann ein neuer Agent aus einem Ergebnis schliessen?

1. **Der Auftrag braucht eine eigene Version.** Der Projektgraph kann die technische Anforderung bewahren. Für die ursprüngliche Entscheidung fehlen ohne Eingangsversion der Anlass und die Zuordnung späterer Änderungen.
2. **ClawDeck braucht ein unabhängig bestimmtes Soll.** Ein erfolgreicher Lauf kann in der Ansicht eine Wiederaufnahme verlieren. Bei einem wechselnden Lesestand muss der Leser zuerst nachlesen, bevor er einen Verlust zählt.
3. **Eine Anleitung ist erst brauchbar, wenn der Empfänger die zugesagte Wirkung erkennt.** Ein Agent muss den wirksamen Befehl, seine Grenzen und den letzten bestätigten Zustand finden. Eine intakte Webseite kann einen veralteten Weg beschreiben.

## G1E-01 · Vom Ergebnis zum Grund

**Frage und Erwartung.** Kann ein Agent nach einem Eingabewechsel aus dem gespeicherten Ergebnis genau die damals freigegebene Anforderung bestimmen? Wenn die heutige Datei allein genügte, müsste sie auch nach einer Änderung auf denselben Inhalt führen. Zwei verschiedene Anliegen können aber denselben technischen Graphen erzeugen.

**Beobachtung an D.** Unter skills/nova bindet project/source.ts Z34–50 Module, Anforderungen und Basis. project/compiler.ts Z56–72 übernimmt Aufgabe und Quellbindung. project/recovery.ts Z37–51 liest die gespeicherten Modi und prüft den neu kompilierten Graphen. Ein passender Snapshot schützt damit mehr als eine Run-ID. T08 E30-origin endet beim Core ohne nachgewiesene ursprüngliche Eingabe. E30-journal schützt den Freigabeschritt gegen einen falschen Digest. Weder ein lokaler Projektgraph noch der Rollenname belegen, was der Agent tatsächlich erhielt.

**Vorschlag und Abnahme AC-G1E-01.** Vom beobachteten Resultat über Beleg-Digest, Versuch und Besitzgeneration zur Stufe, zum Graphen, zur Version des Moduls und seinem Abnahmekriterium zurückgehen. Die freigegebene Anforderungsfassung referenziert den zugriffsgeschützten Eingang, seine Version und die begründete Änderung mit Akteur und Zeitpunkt. A starten, B am selben Pfad hinterlegen, A wiederaufnehmen. Zwei Leser müssen A und dessen Freigabe wiederfinden, B als Änderung ausweisen und nur betroffene Nachfolger entwerten. Bei fehlendem A bleibt die Herkunft unbekannt. Ohne Berechtigung nur sichere Referenz und Sperrgrund liefern. Ein unveränderliches Projektobjekt genügt, wenn es selbst der freigegebene Eingang ist. Erst bei vorheriger Übersetzung braucht es zusätzlich die Zuordnung zur Quelle. Beide Wege am selben Versionswechsel prüfen. Keine Rohprompts in der Telemetrie.
