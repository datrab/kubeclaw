# G3 · Welche Fähigkeiten den Neubau tragen

1. **G3-27 · Gemeinsame Ziele vor der Verteilung prüfen.** Selbst eindeutige IDs genügen nicht. Nach Übergabe lässt sich ein Ziel an einer Seite ändern. Ein Auftrag muss je Projekt, Stand und Modul dieselben vereinbarten Paare aus ID und Pfad behalten.
2. **G3-28 · Optionalität am kleinsten vollständigen Ablauf messen.** Ohne Demo bleibt der Graph gültig. Ohne Review kann eine zurückgelassene Berechtigung die Registrierung stoppen. Der Nutzen liegt in der unabhängigen Aktivierung samt Rechteprüfung. Eine neue Dienstgrenze ist dafür bisher unbegründet.
3. **G3-17 · Wiederherstellung am Leser abnehmen.** Bei grünem SQL-Test fehlt ein referenziertes Objekt bereits vor der Sicherung. Der Neubau sollte eine unvollständige Quelle vor der Freigabe erkennen und anschliessend alle Referenzen im wiederhergestellten Stand lesen.

Gegenprüfung von D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Bezüge auf Phase 3 gelten an ae7bd5a1652eb1decae30ee05b05d96deea5d07c, Phase 4 an ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Alle Optionen bleiben Vorschläge für Phase 6. Kein F1-Nachweis.

## G3-27 · Welche Menge wurde tatsächlich beauftragt?

**Beobachtung.** D skills/prism/pipeline-adapter/index.ts, Zeilen 20–57. Buster projiziert das Array, Forge schlägt IDs in einer Map nach. T07-024/025 und T09 L27-Duplikat1/2 zeigen dieselbe Kollision. Bei zweimal one bleiben a und b gegenüber nur b. C8/C9 bestätigen gleiche Paare bei anderer Reihenfolge. L27-Alias liefert c gegenüber a nach Mutation. Projektwechsel allein verändert die Ausgabe nicht. L27-Registry bestätigt separat die Bindung an die Registry.

**Folgerung.** Vergleiche pro Modul seine vereinbarte Teilmenge und im Finalreview die Vereinigung. Gleiche Digestfelder decken eine geteilte Referenz nicht auf. Die letzte Position eines Moduls begründet keine Reparaturzuständigkeit. Bei erschöpftem Budget bleibt das falsche Ziel latent (D-Q2-F13/G16, zwei ungeklärte Zeitabbrüche und ein erfolgreicher Graphlauf).

**Vorschlag und Abnahme.** Eine geprüfte Wertkopie vor der Verzweigung kostet eine Materialisierung. Zwei unabhängige Projektionen sparen sie nur bei nachgewiesener Unveränderlichkeit und verdoppeln die Prüfung gemeinsamer Regeln. P und Q, gleiche IDs, abweichende Pfade, umgekehrte Reihenfolge und nachträgliche Änderung von Pfad und Viewport prüfen. Pro freigegebenem Paar genau ein Auftrag je zuständigem Leser, bei unbekanntem oder doppeltem Ziel null Starts. Ursachenmodul A vor B vertauschen, Reparatur muss bei A bleiben. Erst bei gemessenem Speicherengpass eine gemeinsame unveränderliche Referenz mit denselben Kontrollen erwägen.
