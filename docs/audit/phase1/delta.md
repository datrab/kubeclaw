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

## Nachtrag C während 1.7

Isolierter temporärer Bare-Objektspeicher ohne Checkout, rekursiver NUL-Baumvergleich B → C und vollständiger git diff --binary -M. Commit, Anzahl, Tree je Stand, danach Pfadzahl, Diffbytes, SHA256 und Rohdiff. Darunter Bytes und Zeilen in C. Kein D/R. Alle acht OPEN, die vier modifizierten Pfade STALE. Vier neue Pfade als A21-P121 BUNDLE nach den gleichen Kriterien prüfen.

```
d976190188b6b0f7e04af690658f39ab149ceae2 3883 dc6953c84cd0df831d926edef593f40978405d4b
9ea8f9aeeac4d3cbcb771241807f98845f69ff22 3887 d813301d067227ba053a1a7cf00c4c7de1e0d8c9
8 853557 cbeeb7b5161532b20fb79a56013da34ab5502d072ed41bbee8d57295d3dc0057
9ea8f9aee Update production Argo applications
ec5533e6d Select verified runtime deployment 52343900962/4

:100644 100644 352dd5e69800e61a56e7a293b87bcb07d9b258f4 377b4ca11c10a49938c0773fdae72992c4682922 M	gitops/production/apps/applications.yaml
:100644 100644 e0340eac57a191ac0b44e12fceed505791c2d407 20247929a81caf96dbc5c22fd30913e1b175648b M	gitops/production/selection.json
:000000 100644 0000000000000000000000000000000000000000 1d97c2a43d69713d23ea68df6ea15963a3245619 A	releases/gitops/runtime-52343900962-4/bundle.receipt
:000000 100644 0000000000000000000000000000000000000000 615b5931c941e0e90837a5caa6d921835da83f71 A	releases/gitops/runtime-52343900962-4/buster/resources.yaml
:000000 100644 0000000000000000000000000000000000000000 3650ef1f52f69439d10fa2edb12b160218f4004f A	releases/gitops/runtime-52343900962-4/nova/resources.yaml
:000000 100644 0000000000000000000000000000000000000000 85de4cff2d098f46a9321d1915e858ab196c6291 A	releases/gitops/runtime-52343900962-4/prism/resources.yaml
:100644 100644 482f67c9b1cc931fd8c884aeeefcf4374e67cdea e48c87898473d8d2d4dd89b016391d9e807f234d M	releases/runtime-code.json
:100644 100644 b88da66514a2e2a13e09580c2c5acb93577b3ea4 78e7b11afbbcce1701e81df798a1495434e07f78 M	releases/values/nova.yaml

gitops/production/apps/applications.yaml 7184 288
gitops/production/selection.json 59 3
releases/gitops/runtime-52343900962-4/bundle.receipt 26228 866
releases/gitops/runtime-52343900962-4/buster/resources.yaml 272315 7518
releases/gitops/runtime-52343900962-4/nova/resources.yaml 224375 6116
releases/gitops/runtime-52343900962-4/prism/resources.yaml 302816 8225
releases/runtime-code.json 1314 33
releases/values/nova.yaml 10307 345
```

C bindet über releases/runtime-code.json:2–31 und releases/values/nova.yaml:32–38 Nova an B (Lauf 52343900962 Versuch 4). apps/applications.yaml:139,147 wechselt nur Nova, Buster und Prism behalten Pfade und Code. Alle drei neuen Renderings unabhängig SHA256 gegen Receipt geprüft. Nun 100 Bundles, 300 Renderings, 207 unterschiedliche Blobs und 2146585 Renderingzeilen. Indirekt erneut Nova-Init, E2E-Helfer #148, GitOps-Prüfungen und Rollbackauswahl prüfen. Keine Änderung am Compiler. Die Architektur bleibt auf B fixiert.
