# T09 · Reichweite der Belege

Basis D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Auftrag f70d90edccd4b9743a2af7abdf26ab796e054b54. Das CSV-Feld REVIEWED kennzeichnet die abgeschlossene Autorenprüfung analog zu den bisherigen Teilregistern. Allein status.json enthält die unabhängige Bestätigung je unveränderlichem Belegcommit. Keine globale Freigabe.

## Eingang

Die 205 Soll-IDs aus packages.csv A09, A10–14 und A21 erscheinen genau einmal in den fünf vorgegebenen status.json. Status und review.result CROSS_CHECKED, review.commit gleich evidence_commit. GitHub Compare der 105 verschiedenen Belegcommits gegen den jeweiligen S-Stand ergab keine Änderung des zugeordneten Berichts. Nachkontrolle gegen S1–S5 identisch. S6 Runde 3, S7 Schlussurteil und S8 Runde 2 sind separate Bewertungen. Keine Übernahme fremder Neubewertungen. main 09a8fe8d liegt vier Commits nach D. Keiner der 92 Pfade ist geändert. Insbesondere Änderungen an Playwright-Jobs, Buster und Releases nicht auf D übertragen.

## AC-T09-CI · Auswahlnachweis

Erwartung: direkte Workflow-Einstiege von dynamischer Auswahl, Hilfsdateien und externem Betrieb unterscheiden. In D git grep -nF -f pfade.txt -- .github/workflows mit den 92 Pfaden aus Spalte 1 der inventory.csv ohne Kopfzeile. Vergleich der 17 Workflowtexte mit allen 92 Pfaden ergibt acht direkte Pfadtreffer:

- remediation-native.yaml L127–128 führt test:review-operations und P051 Adoption separat aus.
- update-checks.yaml L38,52,54,58,59 wählt die fünf P100-Testdateien gemäss AC-100-1.
- update-checks.yaml L43–44 startet P006 check-monitoring.mjs --validate-alloy und check-platform-services.mjs im Job policy bei Pull Request oder workflow_call. Die beiden Renderprüfer sind aktive Verbraucher. Sie sind von den historischen Doku-Treibern zu trennen.

Korrekte Zählbasis sind die explizit ausgeschriebenen Pfade. Die sechs über das npm-Skript in P051 ausgewählten Testdateien sind indirekt. Für P145 und P146 selectTests wie AC-SEL unabhängig erneut mit Inventar und scripts/ci/reliability-weights.json ausgeführt. Alle 138 Kandidaten genau einmal zugeordnet. 32/32/32/33 Core, 5 Native, 4 Services. Davon 17 T09 Core und 2 Native. Native verlangt Root und Test-cgroup, Core das gebaute Sandbox-Programm. node --test läuft dort mit Parallelität 2. scripts/ci/reliability-reporter.mjs schreibt Dauer und success je test:summary mit Datei, nicht die fachliche Vollständigkeit. Ein weiterer Import kann zusätzliche Tests registrieren. Kein Beleg eines gestarteten CI-Jobs und kein Beweis der Nichtnutzung anderer Pfade.

## Offene Entscheidungen

Vor einer Abnahme sind insbesondere wirksame Testauswahl, einheitliche Zuordnung von Import und Entscheidung, Erhalt von Storage-Parametern und Linux-Prozessnachweise zu klären. Q021 bleibt eine Frage der Altverbraucher. Q015 wurde an D reproduziert. DELIVERY-E2E-001 bleibt offen. Keinen Produkt- oder Betriebsentscheid aus der Anzahl grüner Einzelkriterien ableiten.
