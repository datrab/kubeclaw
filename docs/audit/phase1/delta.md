# Vergleich vom 28.12.2026

Unverändertes Grundinventar A plus folgende Ersetzungen ergibt B für 1.1–1.10. Beide vollständigen Git-Bäume mit git ls-tree -rzl verglichen, symmetrische Pfad- und Metadatendifferenz gegen git diff -M --name-status -z geprüft, gesamten binären Diff (5173 Bytes) und Commitfolge gelesen. Keine A/D/R, kein Moduswechsel. Reihenfolge unten A, B, Differenzzahl mit Diffgrösse, Änderung und Rohdiff.

```
3883 106deccde554eb5e028942f8e25958bf4cee2e88
3883 dc6953c84cd0df831d926edef593f40978405d4b
2 5173
d97619018 Materialize the E2E target on pod templates regardless of YAML key order (#148)

:100644 100644 e44937b5ac035bf6268f114a16aed6164743cb58 b405b253976e177784ae93c9d020ee56ab233f7f M	tests/verification/e2e/real-run-workspace.mjs
:100644 100644 166f42420fade5efcff188fb54b7db5750059cfe e9b39a59b9cf00725eaf4a0d3b9c0e943eee86c9 M	tests/verification/e2e/real-run-workspace.test.mjs

```

Inventarnachtrag in Diffreihenfolge, jeweils OPEN und für erneute Prüfung STALE. 94331 → 95106 Bytes und 1884 → 1899 Zeilen, 69986 → 71563 und 1341 → 1385. B gesamt 181249352 Bytes und 3206433 Zeilen. Alte Paketgrenzen für diese beiden Pfade neu kalkulieren.

Unter tests/verification/e2e/ ändert real-run-workspace.mjs:1597,1873–1899 den Eingabevertrag bei gleicher Signatur. yaml statt Literalersetzung, genau je ein gültig geparstes Deployment und Service, eindeutiges nginx und targetPort http. Marker am Pod, Fortschrittsflag erst nach Schreiben. Nur Platzhalterbild und Port 80 werden ersetzt. Flag allein garantiert daher weder Digest im Ergebnis noch 18080. Test real-run-workspace.test.mjs:1343–1385 deckt Doppelaufruf mit vorgeschaltetem securityContext ab, kein Live-Nachweis.

Direkt auch fixtures/ops-diamond/prepare.mjs:115. Indirekt betroffen sind Fixture-Prüfung (fixtures/nginx-project/scripts/verify-fixture.mjs:99 prüft Text), Netzwerkfreigabe (cmd/buster-namespace-controller/main.go:940 selektiert Pods), HTTP und Browser, Verbraucher der neu serialisierten Datei, Runtime-Paketierung von yaml sowie alle Importe des Helpers (git grep -l real-run-workspace B). Gegenprobe mit production-graph-validation.test.mts:123–138. Separater Textpfad nova-e2e-production-preflight.mts:7 bleibt unverändert. A12/A13/A19/A20/A22 erneut abgleichen. Laufursache und Deployment von #148 unbekannt.

A = fc0d0764abbb6a3d0111676a28ee55eec8b1727d, B = d976190188b6b0f7e04af690658f39ab149ceae2.
