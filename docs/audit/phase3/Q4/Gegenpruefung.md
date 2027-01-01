# Q4 · Unabhängige technische Gegenprüfung

Geprüfter Lieferstand [830912d5](https://github.com/datrab/kubeclaw/tree/830912d57cccce72a49e0550f9ee7bc6562345c9/docs/audit/phase3/Q4). Neun neue Dateien allein im Q4-Pfad gegen Auditbasis 226fa30102ef3cfbda5de83f013ca83aad1663d9. Getrennte Prüfkopien D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 und M 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. Python 3.12.16, Node 24.24.0, Helm 3.22.2. Kein Cluster, keine Registry, kein Push von Produktdaten. Diese Zwischenprüfung umfasst Endpunkte und die hier aufgeführten Gegenproben. Das Schlussurteil folgt nach dem Paketabgleich.

## Zählung und Herkunft

- Aus inventory.csv unabhängig alle 3896 Git-Blob-IDs aus Länge und Dateiinhalt neu berechnet. Mit den Dateimodi in einem leeren lokalen Git-Repository ergibt sich exakt D-Baum ed0a3973006d3eae9af490a58d2c426bcb603e4b. Für M alle 39 Ziel-OIDs gegen main-delta.csv nachgerechnet. 29 geänderte und zehn zusätzliche Objekte. Keine Umbuchung.
- 740 verschiedene Pakete, davon 195 in den Einstiegsgebieten. 1068 Einheiten, 8880 verschiedene Paare aus Paket und Kriterium, 118 Änderungen, 5064 PASS, 3048 FINDING, 530 BLOCKED, 238 N/A. 1147 Befund-IDs, 87 davon P0/P1. 137 Empfehlungen und 530 eindeutige offene Schlüssel.
- Vom Leser aus unter anderem Umgebungszugriffe in TS, JS und Go sowie Receipt-, Selektor- und Imagefelder gegen die Einstiege geprüft. Zusätzliche Rückfragen an A02-P006, A05-P007, A12-P005/P011, A13-P004/P015, A15-P017/P018, A17-P008, A18-P013/P017/P018 und A22-P004/P005 übergeben. Ein Texttreffer beweist keine aktive Auswahl.
- B, G und R enthalten 14, 25 und 16 Verträge. Alle 110 Endpunkte an der jeweiligen Revision auf Pfad, Zeilengrenzen, Paket und Objekt geprüft. 55 Vektoren zu je zwölf bezeichneten Urteilen. Das kontrolliert die Adressierbarkeit. Die fachliche Wiederholung ist nachstehend eingegrenzt. B und G führen source_oid und source_package, R sourceOid und sourcePackage. Für neue M-Dateien sind M-added und M+ Hinweise auf fehlende D-Pakete.
- In Bmatrix alle 147 Objektbezüge bestätigt. 12 npm-Locks und 17 go.mod vollständig, 85 eindeutige package.json inklusive neun ausserhalb der Graphen. Ein direkter Spezifikationsunterschied bei js-yaml in skills/buster/engine/package.json:18 durch package.json:218–220 erklärt. Zwölf Produktrezepte und zusätzlich die nginx-Testfixture A22-P114, von real-run-workspace.mjs:30 referenziert. Keine Gleichsetzung mit dem Produktimage.

## Gegenproben an D

**AC-Q4-QA-019 · Rückwärts ohne Ausgangsbefund · PASS im lokalen Austausch.** A19-P014 docker/Dockerfile.buster-runtime:26–30,129 verwendet den kopierten npm-Baum. A19-P019 docker/npm-tools/install.sh:7–25 ersetzt dessen undici. Vom Leser zurück zu package.json:5–8 und A19-P003 package-lock.json:7,16,1768,1839 im gleichen Verzeichnis. OIDs gemäss inventory.csv, erneut überprüft. A19-P019 und A19-P003 ohne Ausgangsbefund in Kriterien.csv.

Ersten JS-Heredoc aus install.sh unverändert mit `node --input-type=module -` in einer Wegwerfkopie neben den beiden originalen Manifesten ausführen. In node_modules/undici/package.json und node_modules/npm/node_modules/undici/package.json nur version setzen. Direkter Pin 6.29.2, gebündelt 6.29.1. Erwarteter Austausch bestätigt, Exit 0 und gebündelt danach 6.29.2. Bei gebündelt 6.29.0 wie gefordert Abbruch vor Austausch mit „npm undici patch assumptions changed“, Exit 1 und weiterhin 6.29.0. Versionsprüfung als Schutz gegen unbeabsichtigte Drift erhalten. AC19-D aus Phase 2 bleibt der separate CLI-Test. A19-P019/K09, S6 Nr. 259 verlangt weiter eine Last- und Cacheprobe am Builder.

**B01 und B02 · FINDING bestätigt.** In einem temporären Git-Repository mit D-Baum vor jeder Änderung alle zehn Image-Slots auf true und alle drei Bundle-Slots auf leere Objekte setzen. prior.commit ist der unveränderte lokale Ausgangscommit. Jeweils nur einen Pfad ändern, per git write-tree und git commit-tree als Kind speichern. An scripts/updates/runtime-inputs.mjs die beiden Prädikate und changedBundles mit force=false und alignImageProvenance=true sowie changedImages ohne Force aufrufen.

| Eingabe | Deployment | Image | Bundles | Images |
|---|---|---|---:|---:|
| scripts/lib/runtime-dependency-plan.mjs:33 Ziel .new-path statt .runtime-dependencies | nein | nein | 0 | 0 |
| scripts/build-runtime-role-bundle.mjs zusätzliches LF | ja | nein | 3 | 0 |
| tests/verification/deployment/buster-cgroup-ownership.mjs zusätzliches LF | nein | nein | 0 | 0 |
| scripts/check-built-runtime-image.sh zusätzliches LF | ja | ja | 3 | 10 |

Soll ist die erneute Auswahl bei geänderter Verpackung bzw. erneute Bestätigung bei geänderter Pflichtprobe. Die beiden Kontrollfälle zeigen, dass der Detektor auf die direkten Eingaben anspricht. Keine Aussage über eine manuelle Wiederholung.

**B07 · FINDING bestätigt.** Nur die lokale Docker-CLI durch eine JSON-Antwort simuliert. GITHUB_REPOSITORY_OWNER=fixture, leere Ausgabedatei GITHUB_OUTPUT, BUILT_TOOLCHAIN_DIGEST nicht gesetzt. `node scripts/ci/toolchain.mjs lookup nova` mit digest sha256 und 64 a, anschliessend `node scripts/ci/toolchain.mjs pin nova` mit 64 b. Beide Exit 0, gleicher Schlüssel 59037201a2bad6745abfb939cd03935763e3ffdd53cd50b625d6c8ca607e7c7f, Treffer auf A, Ergebnis B. Keine Bindung an den ersten Treffer oder Diagnose der Differenz. Tatsächliche Änderbarkeit des Tags bleibt extern zu prüfen.

**G08 · FINDING bestätigt.** Synthetische Folge aus D und den 39 M-Dateien, lokaler Git-Verlauf. Als URL-Parameter dient https://github.com/datrab/kubeclaw.git. `node scripts/gitops-rollback.mjs "$url" previous` liefert runtime-52357462678-1. Ausschliesslich die Dateien aus .github/workflows/rollback-runtime.yaml:56 stagen. `git diff --name-only` ergibt allein releases/runtime-code.json. Nach lokalem Commit liefert `node scripts/gitops-continuous.mjs check "$dir" "$url" "$(git rev-parse HEAD)"` mit dir aus selection.json Exit 1 und GITOPS_SELECTED_RECEIPT_MISMATCH. Nach zusätzlichem Commit nur dieser fehlenden Datei Exit 0. Die Auswahl ist erst dann konsistent. Release-Verfügbarkeit, Freigabe und Wiederherstellung von Nutzdaten bleiben unbewiesen.

**G23 · Q001 bestätigt.** validateBaseline aus skills/nova/plugins/lint/src/engine/lint-governance.ts mit baseline_path aus charts/kubeclaw/files/config/lint-policy.json:3 und dessen Verzeichnis aufrufen. Am 04.11.2026 genau ein gültiger Eintrag. Am 05.11.2026 sowie 02.01.2027 jeweils baseline.groups[0].expires mit Ablauf am 04.11.2026. Die Grenze funktioniert, das Standardprofil bleibt danach gesperrt. Kein Urteil über HTTP-Profile oder Genehmigung der Erneuerung.

## Auswahl und M

**G04, G06 und G10 · PASS für Dateibindung.** Alle bundle.receipt und jede groups[].path/resources.yaml in D und M auf Zugehörigkeit und SHA-256 gegen manifestDigest geprüft. 102/306 bzw. 103/309 ohne Abweichung. Alle 309 Archivzeilen mit Git-OIDs, Hash und Argo-Pfad abgeglichen. In beiden Ständen jeweils drei Application-Pfade gegen selection.directory je Rolle bytegleich. D wählt Prism aus 52265382692-1 bei Auswahl 52357462678-1. In M alle drei aus 52406064124-1. In Auswahl.csv alle 26 Zeilen mit Komponentenvorrang für Commit, Run, Attempt und Wert sowie sämtlichen Fundzeilen in den gewählten Dateien nachgerechnet. Jeweils neun der zehn vollständigen Imagereferenzen vorhanden. releases/values/prism.yaml:15–17,49–50 liefert den Ingestion-Pin und deaktiviert die Funktion. charts/prism/templates/ingestion.yaml:1,20,25–29 erklärt die fehlende Projektion. Das ist kein Entfernungskriterium. DELIVERY-E2E-001 bleibt offen.

**AC-Q4-QA-R09 · FINDING an M bestätigt.** `node --test tests/verification/reliability/playwright-job.test.mts` besteht 3/3. Zusätzlich vor dem dynamischen Import von skills/buster/engine/test-gates/playwright-job.ts die Funktion child_process.spawn vollständig durch ein lokales EventEmitter-Doppel mit drei PassThrough-Streams ersetzen und syncBuiltinESMExports aufrufen. Kein kubectl gestartet. runSuite mit der Testfixture test-1, Ready-Lease für web auf 18080, Digest mit 64 Einsen, einem Worker, 512 MiB und 5000 ms aufrufen.

| Simulierte Antwort | Aufrufe | Ergebnis |
|---|---|---|
| Nach Lesen des Manifests create Exit 1, zweimal separat | je get, create | JOB_CREATE_FAILED, zwei verschiedene Jobnamen, kein delete |
| Gültige UID, zwei Pods, delete Exit 0 | get, create, get, delete | JOB_AMBIGUOUS |
| Gleiche Antworten, delete Exit 1 | get, create, get, delete | JOB_DELETE_FAILED |

Das gewünschte Wiederfinden nach unklarer Erstellung fehlt auf diesem Pfad. Der Abbaufehler ersetzt die ursprüngliche Diagnose. Kein Nachweis einer doppelten Suite oder tatsächlich fehlgeschlagener Bereinigung. Q5 benötigt Auftrag, Versuch, Job-UID und beobachtetes Ende vor erneuter Ausführung. R12 trennt zutreffend 1500m als Rate vom 900000-ms-Verbrauchsbudget. Die Messung im Ziel bleibt offen.

## Rückmeldungen vor Abschluss

G12 betrifft bei RWOP und GC den Generator. Das aktive Registry-Manifest belegt diese Eigenschaften nicht. G15 hat einen konkreten kubectl-Rahmen von 60 s und 8 MiB je Aufruf in register-runtime-argo.mjs:29–30. B02/K09 ist ein Vorschlag zur Prüfung am vorhandenen Digest, keine gemessene Leistung. Die Gesamtbewertung erfordert noch den Abgleich der Vereinigungsmenge, der Ausschlüsse und der offenen Entscheidungen.
