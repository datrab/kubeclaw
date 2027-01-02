# T09 · Was die Rollen wirklich erhalten

Audit f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Freigabe nur zur Prüfung. Die 14 Zusatzaufträge im Prompt ergänze ich um die explizite Kontrolle zur Reihenfolge aus Varianten.csv. Vorrang haben die 15 Schlüssel im Auftrag.

## E22 · Drei getrennte Grenzen

1. **Bibliothek.** Die deterministische Hülle misst UTF-8 nach JSON.stringify. 262143 und 262144 Bytes passieren, 262145 scheitern, auch mit ä an der Grenze. Die nächste Hülle mit 102 Bytes gelingt. Bei vier Millionen ASCII-Zeichen und maxBytes 4 steigt heapUsed von 11208256 auf 19218952 Bytes bis zur Ablehnung. Das sind mindestens 8010696 zusätzliche Bytes. 70136 KiB maxRSS umfasst den Prozess. Die exakte Heap-Spitze bleibt unbekannt. Das folgende ä braucht inklusive Anführungszeichen vier Bytes und gelingt. A16-P003/K09 bleibt für die Übernahme offen, da Eingangslimit und zulässiges Maximum fehlen.
2. **Effektiver Auftrag.** Eigene Kette in Rolle.mjs von buildRequest über buildOpenClawTask bis assertOpenClawPromptBudget und unabhängiges JSON-Lesen. Für die synthetischen Versuchsnummern 1 und 2 bleiben t09/A und die jeweilige Nummer erhalten. Dateimodus 2581 Bytes, terminalOnly 2152. Dort fehlen beide Workspace-Sätze. Das beweist keine Änderung von Rechten. Dieselben Requests scheitern als Hülle an PROMPT_ENVELOPE_UNKNOWN_FIELD. Der echte Budgetleser lehnt bei 899999 und 900000 Bytes jeweils 337499 Tokens gegen 120000 ab. Bei 900001 greift zuerst die Bytegrenze, 120 Bytes passieren wieder. Zwei explorative Folgen mit langem Leerraum bzw. ungetrenntem Text blieben im 25-s-Fenster ohne vollständiges Grenzergebnis. Die ausgewertete Folge hat Worttrennung. Keine Laufzeitgarantie.
3. **Zustellung.** targetsFrom liest main als main, bei ungültigem oder fehlendem Wert codex. Der E2E-Treiber konfiguriert Forge und Echo über main. Eine Stage-Bezeichnung bestätigt keine getrennte Identität. Die inaktive Workspace-Projektion lässt bestehende Dateien möglich. Ohne rollenbezogene Digests vor und nach Rollout, Session- und Versuchsquittung und beobachtetes Modell bleibt die tatsächliche Eingabe offen. Kein Modellstart durch diese Proben.

**L02.** Die private Bibliothek hat einen Workspace-Link und Tests, keine zugewiesene Rolle in packaging/runtime/package-ownership.json:64 und keinen belegten automatischen Übersetzer für implementation.v2. Erhalten bleiben deterministische Datenprüfung, Abweisung von Accessors und UTF-8-Limits. Vor Entfall dynamische und externe Leser klären, Erst- und Reparaturauftrag samt Negativfällen gegen Ersatz prüfen und das alte Paket mit Lock rückspielbar halten. Keine Entfernung.

**Wiederholung.** Skripte aus diesem Verzeichnis einzeln in eine isolierte D-Kopie legen. Node 24.24.0, npm 11.21.3, npm ci --ignore-scripts --no-audit --no-fund aus D-Lock. timeout 25 node Rolle.mjs, timeout 15 node --max-old-space-size=96 --expose-gc Kontrolle.mjs, timeout 10 node --expose-gc --max-old-space-size=64 Speicher.mjs. Nur synthetische Daten. Kontrolle enthält auch die E27-Vergleichsreihe.

## E27 · Gleichheit vor der Verzweigung

| Eingabe | Buster | Forge für M | Aussage |
|---|---|---|---|
| P, one → a | one → a | one → a | Gültiger Minimalfall |
| two → b vor one → a, eindeutige Auswahl one two | b, a | a, b | Gleiche Paare nach Sortierung |
| one → a und one → b | a und b | nur b | Die Map überschreibt die erste Bindung. Erneutes Lesen bleibt falsch, ursprünglicher Satz wieder a/a. |
| Nur P durch Q ersetzt | identisch | identisch | Keine Projektkennung im Resultat |
| Nach Übergabe Eingabepfad a zu c ändern | a | c | read-only schützt keine geteilte Referenz |
| Erste compact-Breite überschreiben | Folgeprojekt 17 | kein Pixelobjekt | Neues Node-Verfahren beginnt wieder mit 390 |

docs/understand/prism-runtime.md:965–983 weist Projekt, Dubletten, Pfade und Archiv dem Aufrufer zu. Der Mapper prüft das SHA-256-Format, reicht den gelieferten Wert unverändert weiter und berechnet keinen Archivdigest. Für die gültige Permutation ist Gleichheit der Zielmenge belegt. Keine Anforderung an einen reihenfolgeunabhängigen Archivhash ableitbar. Der separate Planvertrag in skills/buster/engine/test-gates/runner.ts:234–267,626 prüft Plan, Registry, Paketinhalt und Adapter vor Ausführung. Ein anderer Registry-Digest scheitert auch bei unverändertem Ziel. Das ist eine eigene Grenze. Weder der Plan noch der Mapper belegen eine produktive Verkettung. docs/use/prism-studio.md:3036 nennt keinen gepflegten produktiven Aufrufer.

Für L25 und T03-A23-P063-F02 die Vorbedingungen im Handbuch beim Aufrufer festhalten. Q040 ist unabhängig davon ein reproduzierbarer Verlust der Isolation. Vorschlag für die Abnahme mit denselben Daten wie oben. Vor beiden Projektionen eine validierte Projekt- und Baselinebindung verlangen, mehrdeutige IDs ohne Ausgabe ablehnen, unbekannte Auswahl weiter ablehnen. Alle Werte pro Auftrag isolieren. Bei einer Teilzuweisung nur die vereinbarte Teilmenge vergleichen. Archiv und realen Empfänger in Phase 5 gesondert nachweisen.

**Reproduktion.** Zweimal timeout 10 node Ziele.mjs in frischen Prozessen, timeout 15 node Gegenprobe.mjs und timeout 15 node Task.mjs aus der D-Kopie. Gegenprobe prüft auch E22 und E28. Task prüft E22 am SDK, inklusive 2048 gegenüber 2049 UTF-8-Bytes des Ergebnispfads. Keine Rohprompts speichern.
