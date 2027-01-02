# G2C · Wer darf einen Versuch als erledigt melden?

1. **Playwright ist der stärkste Kandidat für Jobs.** Eine eigene Browserlaufzeit braucht harte Grenzen. Auf M bleibt der Host-Pool beteiligt. Wer nur die Suite verlagert, hat weder die Host-Aufgaben ersetzt noch den Wiederanlauf geklärt.
2. **Nova braucht eine dauerhafte Zuordnung vom Auftrag bis zur übernommenen Wirkung.** Auf M liegt die Anlage vor dem geschützten Aufräumpfad. Auf D kann ein unbestätigtes Ergebnis vor dem Erstimport verfallen. Ein neuer Prozess je Versuch verschärft beide Übergaben.
3. **Forge, Echo und Buster getrennt qualifizieren.** Ein Job-Name belegt weder die wirksame Rolle noch den zugestellten Kontext. Ein wartender Buster kann gerade die Kapazität belegen, die seine Tests brauchen. Erst die Messung mit gleichzeitigem Eltern- und Kindbedarf entscheidet über den Zuschnitt.

## Prüfrahmen

Frage für alle fünf Fälle ist, ob nach Antwortverlust ein neuer Leser genau den berechtigten Versuch samt vollständiger Wirkung feststellen kann. Erwartet werden eine Zuordnung vor dem ersten Schreiben, unveränderte Eingaben beim Wiederanschluss, ein einziger übernommener Stand und kein Zugriff einer alten Generation. Eine zweite Wirkung, eine verwaiste Ressource oder eine Quittung ohne lesbare Bytes widerlegen die jeweilige Zusage.

Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e liefern die vorliegenden Prüfungen. D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 gilt für E14, E18, E22 und E34. Ausschliesslich E33 betrachtet M 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. F1 bleibt offen. Die folgenden Abnahmen sind Vorschläge für Phase 6.

## G2C-01 · E33 auf M, Besitz bis zum Ende

**Beobachtung.** skills/buster/engine/test-gates/playwright-job.ts Z. 87–135 prüft Lease, Namespace und Service, erzeugt einen zufälligen Namen und fordert die UID an. Erst danach beginnt try. Vor attach werden Besitzer, Container, Image, Kommando und deaktiviertes Token geprüft. Bericht, Origin und Workerzahl werden kontrolliert. wait und delete adressieren den Namen. Ein Fehler im finally kann selbst eine gültige Rückgabe verdrängen. tests/verification/reliability/playwright-job.test.mts Z. 11–42 deckt Auswahl, Manifest und Dateitransport ab. T04 E33-Q4-R09 zeigt die Lücke im Quellpfad. Ein tatsächlich verwaister Job wurde nicht beobachtet.

**Folge.** Verlorene Anlageantwort, verlorener Berichtsstream und fehlgeschlagene Bereinigung sind drei verschiedene Zustände. Ein korrekt zugeordneter Pod vor attach beweist keinen unveränderten Besitzer beim Löschen. Ein blind wiederholter Start unter neuem Namen kann Arbeit doppelt auslösen.

**Vorschlag und AC-01.** Nova persistiert Versuch und vorgesehenen Objektnamen vor Anlage. Ein gemeinsamer Ausführungsadapter vergleicht nach Timeout Besitzer, Auftrag, Revision und UID. Bei unklarem Besitz sperrt er einen Neustart. Bericht vor Löschung dauerhaft hinterlegen und rücklesen, Löschung an UID binden. Nach Create, während attach und nach Ergebnisspeicherung die Antwort verlieren, dann unter gleichem Namen eine Ersatz-UID einsetzen. Genau eine Übernahme, null Änderungen am Ersatz, getrennt sichtbarer Cleanup-Fehler und nach Wiederanlauf kein eigenes Restobjekt. Ein eigener Controller lohnt erst, wenn der vorhandene Wiederanlauf die vereinbarte Räumfrist bei ausgefallener Nova verfehlt. Beide Varianten am selben Objektbestand und derselben Frist messen.
