# A03-P016 und A03-P017 · Nachtrag zum Vertragslauf

S1, Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Zusätzlicher Beleg für AC16-D und AC17-D. Ursprüngliche Berichte unverändert. Test in A03-P028 als Verbraucher geprüft, Zuständigkeit verbleibt bei S5. Windows, Node 24.24.0. Isolierte D-Kopie mit inzwischen lokal verfügbaren Abhängigkeiten gemäss package-lock.json (Ajv 8.20.0, ajv-formats 3.0.1, fast-uri 3.1.9, TypeScript 6.0.3).

**AC16-E · Bestätigung zu S3-A03-P019-F01 und S5-A03-P028-F03, K10/K12.** `node contracts/telemetry/v1/tests/contracts.test.mjs` (Git-OID b743c68b6a56a4bcbf30e771b9e683b1d673d098) soll die Quelldateien nach Registrierung beider Dateinamen kompilieren (README 14–16 und 38–52). Der unveränderte Test bricht in Z.66 bei agent.delivery.target.payload.v1 mit MissingRefError für ../envelope.schema.json#/properties/agent_id ab, noch vor TypeScript und Go. Z.17 registriert nur die einfachen Dateinamen. fast-uri.resolve mit dieser ID und diesem Verweis erhält das führende ../.

**AC17-E · Abgrenzung.** Wie im Test Ajv2020({strict:false,allErrors:true}) mit addFormats und beiden addSchema-Aufrufen konfigurieren, per `node refs.mjs` alle JSON-Dateien unter payloads, events und bundle einzeln kompilieren und Fehler pro missingSchema zählen. Ist 53/53 Payloads ohne Auflösung von ../envelope.schema.json, 53/53 fertige Events erfolgreich, 14/16 Bundles erfolgreich. artifact_published und composed_prompt aus P017 scheitern an ../correlation_identity.schema.json. Bei ausschliesslicher Normalisierung der führenden ../ in den $ref-Werten auf die registrierten Namen in der Testkopie gelingen 122/122 Kompilierungen.

**AC17-F · Weitere Teilprobe.** In einer zweiten Testkopie nur für die Validierung Z.66 `ajv.compile(resolveSchema(original, sources))` mit dem vorhandenen Helfer verwenden und vor Z.102 die Zähler ausgeben. `node contracts/telemetry/v1/tests/isolated.mjs` erreicht 122 kompilierte Dateien und 4’848 Wire-Vektoren. tsc --noEmit --strict --skipLibCheck --module NodeNext --target ESNext --allowImportingTsExtensions mit 4’793 Einträgen einschliesslich Negativdirektiven erfolgreich. Danach Z.134 spawnSync go ENOENT. Dies bestätigt die TS-Probe bei voraufgelösten Referenzen. Der Originaltest bleibt rot. Go-Roundtrips, nachgelagerter Generator- und Kollisionscheck dieses Laufs fehlen. Vorherige separate Generatorproben bleiben gültig.

Empfehlung für A03-P028 und die Anleitung in A03-P016 ist eine gemeinsame, eindeutige Basis für Registrierung und relative Referenzen. Auf einer Kopie mit passender Go-Version nach Korrektur der Referenzauflösung den unveränderten Prüfweg erneut vollständig ausführen. Keine Änderung an D, keine automatische Neubewertung der bestätigten Berichte.


Keine doppelte Befund-ID. Abgleich mit S3 73795c9c und S5 9bae79ca. Die früheren Berichte beschreiben den damaligen Prüfstand.

## AC33-E und AC35-E · nachgeholte Sprachprüfungen

Mit denselben lokal verfügbaren Versionsständen, keine Zusage eines vollständigen npm ci. tsc -p contracts/agent-observability/v1/tsconfig.build.json sowie tsc -p contracts/pipeline-observability/v1/tsconfig.json jeweils Exit 0. node tests/verification/contracts/check-pipeline-observability-contracts.mts durchläuft die TS-Assertions bis zum Go-Aufruf. Gesamtbefehl weiterhin ENOENT für /usr/local/go/bin/go. Unabhängige Wiederholung bestätigt die Gegenproben AC35-C und AC36-B/C mit Ajv 8.20.0. Kein Go-Nachweis.
