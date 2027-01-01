# S8 Runde 4 · Technische Gegenprüfung 2.23.1, A23

Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Zentrale f5fa8ac18b980318d4815e17f649ef0a1da4c468, phase2/2.23.1.md. Original T10 d3dfa7e4 unter phase2/parallel/T10. Soll CHECKLIST.md K11, tatsächlich gelieferter Übergang einschliesslich Fehlerzuordnung.

## Reproduktionsbasis für beide technischen Gruppen

Linux, Python 3.12.16, Node 24.24.0, npm 11.21.3. Lokale vollständige Prüfkopie, je Pfad inventory.csv gegen SHA1 von Git-Blob mit Länge und Bytes, Modus aus Inventar. 3896 ohne Drift. git init, git add -f ., git write-tree → ed0a3973006d3eae9af490a58d2c426bcb603e4b. Nach Verbindungsabbruch und Verlust von /tmp temporäre Kopie aus lokalem git archive HEAD wieder aufgebaut, gleicher Baum erneut bestätigt. Abgebrochene Versuche nicht als abgeschlossen gezählt. Lokaler Hilfscommit, keine Originalhistorie. Vorhandene node_modules im Root und scripts/docs-reader kopiert, kein frischer Installationsbeleg. Eigene HOME und TMPDIR je Gruppe. Keine Betriebswirkung, keine Tests auf Nova.

## AC A23-P126-B · Original L17–19,33

Je charts/kubeclaw/templates/deployment.yaml und charts/prism/templates/backup.yaml zuerst node scripts/docs-configuration-inventory.mjs --environment-producer-custody-probe PFAD, dann zusätzlich --allow-local-helm-authority-maintenance. Erwartet lesbare, qualifizierbare Produzentendeklarationen. Alle vier Exit 1. Regulär beide vor der Auswahl an charts/kubeclaw/values.yaml#$.busterNamespaceBroker.allowedPrefixes, runtime consumer line changed. Im Wartungsmodus ENVIRONMENT_PRODUCER_HELPER_CUSTODY_UNQUALIFIED für charts/kubeclaw/templates/_registry-clients.tpl:1 geänderte Direktiven und charts/prism/templates/_backup-job.tpl:1 fehlendes Rezept. Diagnose scripts/docs-helm-environment-projections.mjs:236,408. Unabhängige Wiederholung identisch.

**FINDING als Vorschlag für die gescheiterte Übergabe bestätigt**, T10-A23-P120-F01 und T10-A23-P111-F02. Ein erforderlicher Eingang kommt beim Verbraucher nachweislich nicht an. Die gleichen Abbrüche standen bereits in L17 des Originals. Der Koordinator liefert Reproduktion, keinen zusätzlichen Nachweis der fehlenden Werte. Wer die ursprüngliche Frage nach deren Qualifikation stellt, muss sie offen halten. Wartungsmodus übergeht die erste Schranke. Erst nach gültiger Bindung beide Pfade regulär lesen, externalProducerContract und assertRuntimeConsumerContract je Deklaration inkl. alternativer Zweige gegen alle 273 Schlüssel prüfen. Keine doppelte Befundaufnahme und keine Vollständigkeitsfreigabe.

## AC-Q039 · A23-P129-B L24–28,48

Playwright 1.66.0. Erster Build ohne Browser scheiterte beim Start. node_modules/.bin/playwright install chromium --only-shell für 160.0.8195.19 v1259 in separatem Verzeichnis mit HTTP 403 abgewiesen. Lokales @sparticuz/chromium/bin/chromium.br isoliert entpackt, --version Chromium 158.0.8127.0. PLAYWRIGHT_BROWSERS_PATH für Ersatzlauf gesetzt. Kein Nachweis mit CI-Browser.

|Aufruf|Soll und eigener Befund|
|---|---|
|npm run docs:check|213 Seiten, 81 Assets bestätigt|
|npm run docs:test|12/12|
|npm run docs:build|213 Seiten, dirty=false mit Hilfsrevision|
|node scripts/docs-reader/check-artifact.mjs|235 HTML, 58669 lokale Links, 350 Ausgabeprüfsummen|
|node scripts/docs-reader/check-diagrams.mjs|28/28 frische Renderings hashgleich|
|node scripts/docs-reader/check-search.mjs|213 Seiten, 12/12 Fragen|
|node scripts/docs-reader/check-source-links.mjs|Erst fehlendes origin im Hilfsrepo. Nach git remote add origin https://github.com/datrab/kubeclaw.git Exit 1 am Argo-Tag statt vollständiger Prüfung.|

Kontrolle ohne Abbruch beim ersten Treffer mit Node --input-type=module. HTML-Auswahl, Hashvergleich und parse5-Walk aus check-source-links.mjs:1–26 am erzeugten Manifest. Für jedes eindeutige HTTP(S)-href githubSourceTarget aus scripts/docs-reader/source-links.mjs:7–19 aufrufen, null, Objekt und geworfenen Fehler getrennt zählen. 21060 = 61 ausserhalb + 20996 syntaktisch akzeptiert + 3 abgewiesen. Z15 verlangt 40 Hexzeichen. docs/use/familyclaw-argo.md:36 und docs/use/integrations/familyclaw-argo.md:47 verweisen beide auf v3.5.2/docs/operator-manual/health.md. docs/use/native-worker-hosts.md:300–301 enthält v2.2.0 für internal/cri/server/container_create.go und internal/nri/config.go. Unabhängiger Prüfer bestätigt Zählung und Renderhashes am Output.

**FINDING als Vorschlag bestätigt.** Die drei ausgelieferten Ziele widersprechen dem Vertrag unabhängig von Git-Historie und Browser. Q039 bei P130 einmal zählen. Die aktive .github/workflows/docs-checks.yaml:25–27 ruft nur check, test und build auf. Kein Schluss auf fehlgeschlagene CI. Weder Erreichbarkeit noch inhaltliche Richtigkeit der restlichen Ziele geprüft. Nach Pinning mit vollständiger Historie, vorgesehenem Browser und Quellenzugriff bis zum Ende prüfen.

Zusatzprüfung je node --test scripts/tests/docs-reader-NAME.test.mjs und zusammen mit --test-concurrency=1. source-links 3/3, diagrams 2/2, redirects 19/19, artifact-ci-purpose 1/58 und purpose-routing 2/21. Gemeinsam 27/103, 76 Fehler, darunter DOCUMENTATION_TOOL_PURPOSE_INPUT_DRIFT für serve.mjs und docs-checks.yaml. T04-A22-P026-F02 gestützt, keine 76 selbständigen Ursachen und keine Gleichsetzung mit docs:test.
