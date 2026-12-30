# T04 · Eingang, Reichweite und Altvorgang

Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, Auftrag und gemeinsame Spitze f70d90edccd4b9743a2af7abdf26ab796e054b54. Hauptbranch bei Eingang 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. Der Vergleich D → main liefert 39 Änderungen einschliesslich Chart und Browserlaufzeit, keinen der 85 T04-Pfade. Die Ergebnisse gelten nur für D.

## Eingangskontrolle

A22-Zeile aus areas.csv und depends_on der 15 Pakete ergeben A09–A14 und A21. In packages.csv 205 Soll-IDs. Vereinigung der fünf status.json anhand package.id gefiltert, 205 Treffer, 205 eindeutig, keine fehlenden oder fremden IDs in dieser Teilmenge. Alle status und review.result CROSS_CHECKED, review.commit = evidence_commit mit 40 hexadezimalen Zeichen. Remote-Spitzen identisch mit den folgenden Pins, somit keine zwischenzeitliche Änderung an Berichten und Belegen seit den bestätigten Ständen. Keine erneute fachliche Abnahme der 205 Pakete.

- S1 4370f69cee6ab2cc60c94564cb58cd1fff3c3c16
- S2 6b644b6e15077df8999b29751d6e81c62560f827
- S3 9c66b7efaf47949de257775dee3224b9e8411854
- S4 9f2a526f53cba04455ff4ba2dcdb6202a7dd8ab0
- S5 80cc714b450ad4f40fc7961d9dec059f6cc9b333

S6 046457ff, S7 38c09569 und S8 3f80da81 wurden getrennt berücksichtigt. Nachweislücken bei Prozesskontrolle und Wiederaufnahme sind entscheidungsrelevant. Architektur- und Korrekturvorschläge bleiben ausserhalb der Sollwertung. Die Phase-1-Beschreibungen für B und die Änderungen bis D sind Orientierung. Die Belege oben beziehen sich auf das jeweilige Vorläuferregister, die Paketberichte auf D.

**AC-T04-01.** A22.md mit packages.csv, inventory.csv und `git ls-tree -r ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9` abgleichen. Geprüft über GitHub je D-Pfad mit Blob-SHA sowie unabhängig am lokalen Inhalt einschliesslich Git-Blob-Header, Byte- und Zeilenzahl. Soll und Ist 85 eindeutige Dateien, 636231 Bytes, 10673 Zeilen, 15 Pakete und 15 Einheiten. Alle Prüfer arbeiteten getrennt. Bei den Linux-Proben wurden nur D-Quellen verwendet, teils über identische Git-Objekte aus dem lokalen Vorrat. Für die Gruppe P097/104/128/140/148 Archiv fc0d0764 unter Ausschluss der geänderten Pfade, benötigte Abweichungen aus D ergänzt, insbesondere Buster-Werte und Browserquellen. Fehlende Werkzeuge, synthetische Gegenproben und Hostgrenzen gelten wie in den Berichten angegeben.

## DELIVERY-E2E-001 · VERIFY bleibt offen

**AC-T04-02.** Soll eine externe Beobachtung mit genau dem freigegebenen Artefakt verbinden. In D `git grep -nE 'reliability|preserve-receipts' -- .github/workflows/build-images.yaml`, `git grep -nE 'sha256|sourceRunId|commit' -- releases/runtime-code.json` und `git grep -n 'path: releases/gitops/' -- gitops/production/apps/applications.yaml`. Build L44–45 und 296–302 verknüpft Reliability mit den Receipts. Nova und Buster stammen aus 52357462678/1, Code fd3bc48d, SHA256 9cd0cc10… und d2c60697… . Prism weicht mit 52265382692/1, af82c75d und fcce7cde… bewusst ab. Die drei GitOps-Pfade spiegeln die jeweiligen Runs. Eine gemeinsame Revisionsannahme wäre falsch.

Zum Vergleich `git show HEAD:tests/verification/e2e/nova-e2e-production-preflight.mts` in D, L4–12. Eigene Projektkopie und Fixture-Revision, separates Image, Runtime- und Worker-Revision, Job-, Plan-, Ergebnis- und Entscheidungsdigest. run-v2-production-pipeline.mts L411ff lädt Coverage. Im Standardpfad prüft skills/nova/plugins/buster-quality-gate/src/stage.ts die erwartete Coverage und skills/nova/core/test-gates/remote-result-authority.ts L123–156 behandelt fehlendes Resultat, negative Coverage, Skip, Cleanup und leere Pflicht-JUnit. Diese Logik gilt nicht automatisch für die direkten Node-Aufrufe. Q003, Q007 und Q015 bleiben separate Prüfbezüge.

Keiner der T04-Nachweise bindet die externe Funktion an diese drei ausgelieferten Digests. Weder gerenderte Werte (P104) noch lokale 51/51 Events (P140) oder die Beobachtung von Fixture-Bytes (P128) erfüllen dies. Keine Live-Prüfung. Nächster Beleg wäre ein bereits autorisierter Abnahmelauf mit unveränderlichem Rollensatz, Laufkennung und externem Soll/Ist. Kein neues globales Finding und keine Freigabe.

## Betrieb und Abruf

Bei P128, P140 und P148 verweigerte die isolierte Testumgebung auf Nova Prozesssignale. Eigene temporäre Dateien unter /tmp/a22t04.QEPCXU1T entfernt und Abwesenheit geprüft. Danach waren mit diesem Pfad 25 MainThread-, 10 plugin-sandbox- und 3 flock-Prozesse sichtbar. SIGTERM wurde abgelehnt. Keine Dienst- oder Pod-Änderung. Weitere Abbruchtests ausschliesslich in einem entfernbaren Runner mit Prozesskontrolle. Laufzahlen mit fehlendem Abschluss zählen nicht als bestandene Suite.

Die CSV-Register enthalten die fachlichen Teilbewertungen im bestehenden Format. Verbindlich für unabhängige Bestätigung und Belegstand ist ausschliesslich status.json.
