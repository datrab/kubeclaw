# S4 · Linux-Nachtrag zu A04 auf D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9

Der ursprüngliche Prüfstand bleibt am unveränderten Belegcommit erhalten. Die folgenden Resultate ergänzen ihn für die Konsolidierung. Keine rückwirkende Änderung von Paketfreigaben.

## A04-P002 · AC42-G-Linux · S4-A04-P002-F02

Node 24.24.0, Linux. Kleinstinstallation mit json-schema-to-typescript 16.0.0 als einziger direkter Abhängigkeit. Aus package-lock.json von D die 13 transitiv einschliesslich Generator benötigten node_modules-Einträge samt Integritäten unverändert übernehmen, Wurzel auf den einzelnen Pin begrenzen. Aus package.json den wirksamen Override js-yaml=4.3.3 übernehmen. npm ci --ignore-scripts --no-audit --no-fund erfolgreich. In separater Kopie mit scripts/generate-plugin-sdk-types.mjs, Schema und SDK-Ausgabe von D ausführen.

Soll für K10 ist ein sauberer Bytevergleich mit node scripts/generate-plugin-sdk-types.mjs --check. Ist TypeError js_yaml_1.CORE_SCHEMA.withTags is not a function in json-schema-to-typescript/dist/src/utils.js:385 schon beim Laden. Der Generator deklariert js-yaml ^5.2.3. Im zweiten Installationsbaum ohne erzwungenes v4 unterhalb des Generators mit js-yaml 5.6.2, prettier 3.10.2 und demselben Generator läuft der Vergleich bis zur Meldung contracts.ts is stale. Bei separater Generierung mit prettier 3.10.3 entfallen u.a. offene Indexsignaturen in CapabilityInvocation und EffectRequest. Keine Behauptung über Installation des vollständigen Monorepos. Keine Zuordnung der gesamten Drift zu einer Einzelversion.

Vorschlag für Konsolidierung K10 FINDING statt des früheren BLOCKED. Override nach Verbraucher begrenzen, Toolchain reproduzierbar festlegen, generierte Differenzen und bestehende negative TS-Fälle vor Übernahme prüfen. Die fünf ursprünglichen Berichte und ihre Belegcommits bleiben unverändert.

## A04-P013 · AC13-T-Linux

Auf D mit Node 24.24.0, Ajv 8.20.0 und ajv-formats 3.0.1 die zwei Vertragspakete direkt per Workspace-Symlink unter node_modules/@kubeclaw auflösen. Jeweils node mit folgenden Pfaden, keine Testdoppel. tests/verification/contracts/check-pipeline-observability-durable-{delivery,attempts}.mts liefern beide ok, darunter Symlink-Fall, Quarantäne, Replay und Zurückweisung veralteter Claims. tests/verification/reliability/{observability-replay,record-transition-authority-independent}.test.mjs beide Exit 0. Damit ist der zuvor an EPERM gescheiterte Verzeichnis-Sync mit echten Dateien und flock für diese Pfade gelaufen. Keine Aussage über vollständige Recovery-Suite oder Live-Cluster. Der frühere K08-Restpunkt bleibt bis zur Gesamtprüfung offen.
