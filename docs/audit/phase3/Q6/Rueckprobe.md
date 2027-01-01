# Q6 · Unabhängige Rückprobe

Am Beginn stand audit/p3-q6 auf 226fa30102ef3cfbda5de83f013ca83aad1663d9. GitHub bestätigte D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 sowie main 09a8fe8d2d75a5148c74cba195b39fff7728d0c5 getrennt. Neuberechnung aus den Quellregistern mit Python csv.DictReader und Mengenvergleich des Produkts aus Paket- und K-IDs bestätigt 740 Pakete mit jeweils korrekter Pfadzahl, 3’896 verschiedene Pfade, 1’068 Einheiten, 8’880 eindeutige Schlüssel, 118 Änderungen, 5’064 PASS, 3’048 FINDING, 530 BLOCKED schlüsselgleich mit Restfragen, 238 N/A. Ferner 1’147 IDs inkl. 1 P0 und 86 P1, 39 Vorgänge und 137 Empfehlungen inkl. 6 bedingter REMOVE. Die 32 P1-Restfragen sind eine getrennte Grundgesamtheit.

## AC-Q6-QA-A23-P038 · Was zählt bei einer zurückgewiesenen Plugin-Wurzel?

Eigenständige Auswahl ohne Ausgangsbefund. A23-P038 hat zwölf PASS ohne findings, issues oder context. Der Betriebsleser benötigt das maschinenlesbare Signal. docs/reference/errors.md 21–28,43,52,62 (0f39708882176f23bfb4faa8e9f5a17abffa0368) fordert zuerst Zuordnung über code und Sicherung des nicht vertraulichen Bezugs, keine Rechteausweitung. Rückwärts folgt daraus RegistryError in skills/common/plugin-runtime/foundation/registry/errors.ts 1–2,28–38 (0fa336a66bd0d1edbb7a853b23d45d83bf95d557), ausgelöst durch discovery.ts 105–110 → 39–40 → 13–24 im selben Verzeichnis (8f1e3773ad2d17a18b812ad68ee9ee7f86d98eab). Alle drei Git-Objekte an D per git hash-object gegengeprüft. A04-P016/K07 und K12 PASS. Die dortigen S5-A04-P016-F01/F02 betreffen Pfadtrenner beim Digest und Testzählung, keine Ursache dieses Signals.

Zusatzprobe in leerer isolierter Arbeitsumgebung mit Node 24.24.0, Variable R auf das Registry-Verzeichnis an D setzen.

```sh
{ cat "$R/errors.ts"
  sed -n '1p;13,24p' "$R/discovery.ts"
  cat <<'JS'
for(const value of ['.','./absent']){
  try{ console.log(canonicalRoot(value)) }
  catch(e){ console.log(e.code,e.message,e.details.root,Object.isFrozen(e.details)) }
}
JS
} | node --input-type=module-typescript
```

Soll und beobachtetes Ist stimmen überein. Das vorhandene Verzeichnis ergibt seinen absoluten Pfad. Das fehlende ergibt code REGISTRY_ROOT_INVALID, Nachricht „Invalid plugin installation root: ./absent“, details.root ./absent und true für die äussere Sperre. Ein Agent, der die Meldung am Doppelpunkt trennt, erhielte den falschen Schlüssel. Die Tabelle leitet ihn korrekt zum Feld. PASS gilt für diese Diagnose am lokalen Fehlerobjekt. Weder Serialisierung am äusseren Prozessrand noch Plugin-Aktivierung oder Wiederanlauf wurden dadurch nachgewiesen. Die Zuordnung von stabilem Feld, Grenzen und nächster Prüfung als Dokumentationseigenschaft bewahren.
