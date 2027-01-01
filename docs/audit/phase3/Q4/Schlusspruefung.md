# Q4 · Unabhängige Schlussprüfung

**CROSS_CHECKED im definierten Umfang der Phase 3.** Die fachliche und rechnerische Abnahme von [3fbe529d](https://github.com/datrab/kubeclaw/tree/3fbe529d396225aa8beae9c324ee20e2665e6ad0/docs/audit/phase3/Q4) ist bestanden. Dieses Urteil gilt für die Dokumentation der Querschnittsprüfung. Es erteilt keine Betriebs-, Übernahme-, Lösch- oder Folgephasenfreigabe. Die fünf offenen Gesamturteile und alle nachstehend benannten Grenzen bleiben erhalten.

## Kontrollumfang

Die Prüfung erfolgte getrennt von den drei fachlichen Bearbeitern. GitHub-Vergleich der Auditbasis 226fa30102ef3cfbda5de83f013ca83aad1663d9 mit 3fbe529d396225aa8beae9c324ee20e2665e6ad0 ergibt 22 Dateien im eigenen Q4-Verzeichnis vor diesem Schlussbeleg. Der erste Nachweis in [Gegenpruefung.md](Gegenpruefung.md) betraf 55 Übergaben. Die Ergänzungen umfassen 21 weitere. Nach den Rückmeldungen zu den Paket- und Entscheidungsgrenzen wurden die geänderten Tabellen erneut aus GitHub gelesen. Der letzte Schritt von 777aae51420820c1f02aaacc7dc3de8378dc9743 zum Prüfcommit ergänzt allein README.md. D bleibt ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, M bleibt 09a8fe8d2d75a5148c74cba195b39fff7728d0c5.

| Prüfung | Unabhängig ermitteltes Ergebnis |
|---|---|
| Pakete | 24 Gebiete, 740 eindeutige Schlüssel, 660 Bezüge einschliesslich aller 195 Einstiege, 80 begründete Abgrenzungen. 194 Endpunkt- oder Matrixbezüge, 139 Verpackungsbezüge, 179 Test- oder Dokumentationsbezüge und 148 weitere Kontextbezüge. |
| Vorwärts und rückwärts | Von 3896 Pfaden 1617 Image-, 1552 Bundle- und 1798 Deployment-Treffer. In der Vereinigung 1799. Die 446 einseitigen Rollenfilter-Treffer ergeben bei Vorrang der Vorbereitung 197 Vorbereitungspfade, danach 238 Testpfade und elf weitere Inputs. |
| Urteil und Identität | 76 verschiedene Verträge mit je eigener ID, AC und Q4-Führung. 152 Endpunkte auf Pfad, Zeilengrenzen, Revision, Paket und Blob abgeglichen. R09 hat zwei neue M-Endpunkte und ist über Main.csv erfasst. |
| D | 68 Verträge. 17 PASS, 47 FINDING, 4 BLOCKED. |
| M | 39 Pfade einzeln abgeglichen, 8 Verträge. 6 PASS, 1 FINDING, 1 BLOCKED. |
| K01–K12 | 912 Angaben. 586 PASS, 204 FINDING, 76 BLOCKED, 46 N/A. Ein Ergebnis auf Teilvertragsebene lässt offene Nachweise des Gesamtbetriebs bestehen. |
| Phase 1 und 2 | 68 Pluginzeilen mit ID und Version an D bestätigt. Alle 62 in commands.csv erfassten Altverweise an ihrer Textzeile gefunden, kein gleichnamiges Root-Skript. Historische Befehlsverweise sind damit kein Ausführungsbeleg. 297 Releasepfade in D vorhanden. Detailabgleich von 118 Änderungen, 530 offenen Schlüsseln, 238 N/A und allen Paketbezügen der 137 Empfehlungen. 1145 direkt genannte IDs plus Q010/Q011 aus A09-P012 als Kontext ergeben 1147. |
| Grenzen | 164 eindeutige Schlüssel. Exakt ein P0 und 86 P1, 32 S6-Prioritäten, sechs bedingte REMOVE und 39 Vorgänge. Thematische Übergaben erteilen keine fachliche Freigabe. |
| Folgeprüfungen | 13 vollständig ausgefüllte Zeilen einschliesslich Vorbedingung, Fehlerzeitpunkt, Wiederanlauf und Abnahme. Alle 76 Verträge referenziert. |

Eigene Auswertung der CSV- und JSON-Schlüssel sowie separater Lauf von [pruefen.py](pruefen.py) erfolgreich. Kein fehlendes Paket, keine intern verwaiste Übergabe, keine doppelte interne Führung, kein ungelöster Schlüssel im Paket-/M-/Folgeabgleich und kein unbegründeter Ausschluss übrig. Korrigierte Zuordnungen betreffen insbesondere das Altjournal A11-P002, die Serializerprobe A22-P022, die Pluginprüfungen A22-P060, die Aufbewahrung A23-P051 und die Parser-Binaries A23-P122. Der Abgleich mit den anderen Q-Bereichen bleibt der Zentrale vorbehalten.

## Zusätzliche Wiederholungen

Ausgangsstand [d4b14844](https://github.com/datrab/kubeclaw/tree/d4b14844f8820e50fc420856df7e43fb5dc867c9/docs/audit/phase3/Q4). Werkzeuge wie in [Gegenpruefung.md](Gegenpruefung.md), dazu Git 2.56.1. Die neuen Kontrollen ergänzen den dortigen Beleg. Für die Vollständigkeit des Rollenvergleichs liefen alle vier Originalselektoren an D. Für die umgekehrte Sicht aus Rollenmanifesten, Eigentümern und Plugin-IDs die Quellverzeichnisse auflösen und die unveränderte Funktion selectedFiles aus scripts/build-runtime-role-bundle.mjs:27–43 aufrufen. Nur inventarisierte D-Pfade vergleichen. Alle 1799 Treffer in Rollen.csv einschliesslich Rollen, Bildauswahl und beider Flags bestätigt. 1218 Pfade betreffen die direkte Quellauswahl. Dynamisch geladene Abhängigkeiten, generierte Dateien und tatsächlich ins Image gelangte Bytes sind damit nicht vollständig belegt.

**AC-Q4-QA-G09 · Testfehler bestätigt.** In frischer D-Kopie `node --test tests/verification/deployment/gitops-buster-scope.test.mjs`, 10/11 erfolgreich. Die fehlende Ausnahme an Zeile 67 lässt sich auf die Ausgangsdaten eingrenzen. Neben der Testdatei die Fixture und retain aus Zeilen 1–36 unverändert übernehmen. In der Fixture pro Rolle und Fall jeweils structuredClone(receipt) aufrufen. Einmal source aus dem jeweiligen Code-Bundle entfernen, einmal die identische wirksame Quelle explizit setzen, einmal deren commit auf 40 a setzen. Dann retain(root, clone) aufrufen.

| Rolle | source entfernt | Identische Quelle explizit | Geänderter Commit |
|---|---|---|---|
| Nova | akzeptiert | akzeptiert | SCOPE_CODE_CHANGED |
| Prism | SCOPE_CODE_CHANGED | akzeptiert | SCOPE_CODE_CHANGED |

Alle sechs Erwartungen erfüllt. Nova erbt bereits aus der obersten Codeebene. Prism hat eine abweichende eigene Quelle. In beiden Fällen muss sich für den Negativtest die wirksame Quelle ändern. Die getrennte lokale Probe beantwortet die Rückfrage in G09 für diese beiden D-Rollen. Das fehlerhafte Original bleibt unverändert.

**AC-Q4-QA-G43 · T05-A22-P022-F01 bestätigt.** `node --test scripts/tests/deploy-bundle-override-values.test.mjs` ergibt 6/6. Nur in einer weiteren Wegwerfkopie scripts/deploy.sh:365 beim Aufruf des Serializers die ersten beiden Argumente vertauscht. Weiterhin 6/6. Funktion aus Zeilen 357–366 isoliert mit einer Ausgabedatei und den drei unterschiedlichen Werten URL, REV, v2 aufgerufen. Original liefert archiveUrl=URL, expectedCommit=REV. Mutation liefert archiveUrl=REV, expectedCommit=URL. Der Test hätte hier anschlagen müssen. Keine Installation oder Auslieferung.

**AC-Q4-QA-G44 · T10-A23-P122-F01 bestätigt und begrenzt.** Nach einer abgewiesenen falschen Toolchain und einem abgewiesenen symbolisch verlinkten Cache die Probe mit eigenem Verzeichnis und Go 1.27.5 unter linux/amd64 wiederholt. `node scripts/docs-prepare-go-parsers.mjs` endet bei DOCS_GO_PREPARATION_BINARY_MISMATCH. CLI-Quellhash beginnt an beiden Orten mit ef7c1ced. Im unveränderten Buildrezept mit GO111MODULE=off, GOWORK=off, CGO_ENABLED=1, -trimpath, gleichem Arbeitsverzeichnis und unterschiedlichem absolutem Eingabepfad ergeben sich zwei Binärhashes mit 8dfb8ed9 und 5beb8af2. Beide weichen wie der Fachbeleg 657363ee vom Soll 09580e6f ab. Auch der direkte Kontrollbau mit Go 1.26.5 am ersten Ort trifft das Ziel nicht. Die Version allein erklärt die Reproduzierbarkeit nicht. Für Phase 4 alle drei Parser in zwei Pfaden unter gleichem Rezept nachbauen, Binäridentität und Ablehnungsdiagnose vergleichen. Kein ARM-Nachweis.

**AC-Q4-QA-G45 · Fristvergleich bestätigt.** In skills/buster/engine/test-gates/run-retention.ts:19–31 den Parser isoliert mit stripTypeScriptTypes laden und Ausdruck aus Zeile 117 mit receipt=null auswerten. Tag 1, 2, 13, 14 ergibt im Default falsch, falsch, falsch, wahr. Bei retain_days mit zwei Tagen falsch, wahr, wahr, wahr. 0 und 15 ergeben BUSTER_RETENTION_INVALID. Die D-Auswahl Buster:7189–7190 setzt delete_after_delivery. Der Vergleich entscheidet die Fälligkeit. Quieszenz, Schutzmenge und tatsächliche Löschung bleiben getrennte Fragen.

**AC-Q4-QA-G46 · Auswahlunterschied bestätigt.** Prüfaufbau wie B01 in Gegenpruefung.md. Ausschliesslich an scripts/check-runtime-role-manifests.mjs ein LF anhängen. isDeploymentInput und isImageInput beide falsch, changedBundles liefert alle drei Rollen, changedImages bleibt leer. Dies ist der einzige Treffer in Rollen.csv mit ausgeschaltetem Deployment-Prädikat. Der Builder ruft den Prüfer in Zeile 15 auf. Ob seine isolierte Änderung eine Prüfung am bestehenden Artefakt oder eine erneute Erstellung auslösen soll, bleibt BLOCKED.

Die in Proben.md enthaltenen lokalen Aufrufe lieferten insbesondere die Ablehnung des Fremdcommits, die Annahme der Selbstreferenz und des Leerpaars, die Ablehnung der Knip-Abweichung sowie REGISTRY_EPHEMERAL_MIGRATION_REQUIRED am ausgewählten Deployment. Generatorprüfungen für Argo und Knip und der Attestierungstest an D bestanden. Die unabhängige Probe für G41 meldete wie beschrieben ein veraltetes Plugininventar.

## Geltungsgrenzen

Die Struktur- und Schlüsselprüfungen umfassen den gesamten genannten Bestand. Die isolierten Funktionswiederholungen sind einzeln benannt. Es gab keine vollständige Wiederholung aller historischen Tests und keine Live-Aktion. Insbesondere fehlen die gemessene Node-Laufzeit am tatsächlichen Image und der Dispatch für B04, die Session- und Rollennachweise für R13/R14, die Budgetmessung für R12 an M und die fachliche Festlegung für G46. DELIVERY-E2E-001 bleibt offen. Release-Receipt, ausgewählte Dateien, laufendes Image und externe Wirkung müssen demselben freigegebenen Versuch zugeordnet werden. Die Gegenproben bestätigen den Fehler im Rückweg G08 und die Grenzen der Job-Quittierung R09. Keine Behauptung über einen bereits eingetretenen Betriebsschaden.
