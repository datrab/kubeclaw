# T06 · Vom Build zum beobachteten Ziel

Auftragsbasis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Nur lokale Wegwerfproben E25 und E23. E24 nur vorliegende Quellen und bereinigte Belege. Keine CI, Clusteraktion, externe Veröffentlichung oder Produktänderung. Keine Modellaufrufe der Pipeline. Keine durchgehende Lieferung aus getrennten Proben ableiten.

## E25 · Rückkehr vor Veröffentlichung gesperrt

T06-R25. Vorbedingung waren zwei kompatible Auswahlen, Git 2.56.1, Node 24.24.0, js-yaml 4.3.3 gemäss Lock und Helm v3.22.2 (408a0211, Archiv gegen veröffentlichte SHA-256 geprüft). In einem lokalen Git ohne Remote zwei Commits anlegen. Chart, Konfiguration, historische Bundledateien und Skripte von D verwenden. Zuerst die neun Auswahlpfade aus 0e5427a9392396026003be5816637242021f4520 (52355495375/1), dann aus D (52357462678/1). Verkürzte First-Parent-Historie, keine Neubestimmung des entfernten Vorgängers. Erwartung vor Staging aus Ziel-Receipt und vier Values, nicht aus Workflowliste. Beide Sätze enthalten zehn Images. Buster-Runtime und Namespace-Controller wechseln, acht bleiben gleich. Buster- und Nova-Code wechseln, Prism bleibt gleich.

Im 30-s-Fenster planGitOpsRollback(".",url) als JSON sichern, dann mit url=https://github.com/datrab/kubeclaw.git als reinem Renderwert lokal ausführen.

```bash
node scripts/gitops-rollback.mjs "$url" previous
sed -n '56p' .github/workflows/rollback-runtime.yaml | bash -eu
git diff --cached --name-only
git rev-parse :releases/runtime-code.json
# Neuer Node-Prozess, Plan erneut speichern, cmp first again
git commit -qm rollback
git rev-parse HEAD HEAD:releases/runtime-code.json HEAD:releases/runtime-images.json
node scripts/gitops-continuous.mjs check releases/gitops/runtime-52355495375-1 "$url" "$(git rev-parse HEAD)"
```

Plan zweimal bytegleich, neun Dateien, keine Löschung. Acht Pfade ausgewählt, bootstrap unverändert, sieben Indexänderungen. Ein lokaler Commit 85beabf427f066a07e6c538fbfdd639544f3bdc8. Image-Blob 2c47863b27b67d01a644ae239d4cf158e431849d stimmt. Code im Arbeitsbaum geändert, im Index und Commit weiterhin 2275ef1d12998f85a3c1cd1be93965c7010d6f5f statt f9e1abce137745b821e93dd5c4061b7bdda7f951. GitOps-Check stoppt mit GITOPS_SELECTED_RECEIPT_MISMATCH (gitops.mjs 52–54). Kein Nachstagen. Plan, Schreiben, Staging und Commit beendet, Prüfprozess fachlich abgewiesen. Temporäres Git entfernt. Provenienzservice und App-Stufe übersprungen. Dieser Teilversuch belegt keine Erreichbarkeit hinter einer echten Freigabe.

S2-A21-P110-F01, S3-A21-P003-F01 und S4-A21-P010-F01 teilen genau diese Gegenprobe. T06-K25 bestätigte die Auswahl unabhängig mit historischen statt neu gerenderten Apps (Buster-Pfad kann abweichen). T06-S25-D prüfte separat das Entfernen im Arbeitsbaum vor derselben Zeile 56. Auch nach lokalem Commit 1ce50d4f431a29764c41a6edc802922b77a9b1aa blieb der alte Blob im Baum. Keine Behauptung über einen gültigen historischen Release ohne Code. Q4/E02 bleibt für fehlendes Sicherungsobjekt, Datenbanklesbarkeit und unberührtes Fremd-PVC BLOCKED. Keine autorisierte getrennte Datenkopie mit Objektinventar. Vor Wechsel alle referenzierten Hashes und Claims gegen Restore in isoliertem Labor lesen. Ein Git-Wechsel stellt keine Daten wieder her.

T06-G09. timeout 20 node --test tests/verification/deployment/gitops-buster-scope.test.mjs. 11 beendet, 10 grün, Zeile 67 Missing expected exception. Das Löschen von Novas bereits fehlendem source lässt die geerbte Herkunft gleich. Separat retainedGitOpsGroups('.',receipt,'kubeclaw','kubeclaw') mit je einem Klon aus aktuellem bundle.receipt ausgeführt (15 s). Basis behält Prism und Nova, Löschen bei Prism stoppt, expliziter fremder Commit aus 40 a stoppt je Rolle, geänderter gemeinsamer Commit stoppt bereits bei Nova. Die fehlerhafte Assertion belegt keinen Ausfall des Exporters. Erhalten bleiben Digest-, Inventar-, Projekt- und aktive Pfadprüfung sowie die Trennung von Voll- und Teilumfang. T06-Q25 las pro Satz 26/49/18 Objekte aus Buster/Prism/Nova und bestätigte alle sechs manifestDigest. Aktives Prism aus 52265382692-1 ist bytegleich. Keine Aussage über laufende Pods.

Für Phase 5 historische Auswahl und aktuelle Renderregeln getrennt vergleichen. Für Phase 6 muss der Commit jede geplante Änderung und Löschung atomar abbilden. Bei Differenz vor Publikation stoppen, Pfad, erwartete und gelesene Revision melden und letzten vollständigen Stand erneut lesen.
