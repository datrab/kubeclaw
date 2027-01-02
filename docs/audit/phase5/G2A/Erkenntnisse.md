# G2A · Wann darf ein zweiter Versuch starten?

1. **Bei verlorener Antwort zuerst die Wirkung lesen.** Ein bestätigtes Ergebnis erneut zustellen. Bei unklarer Speicherung die Arbeit sperren. In E02 F10 entstanden aus zwei Aufrufen zwei Ergebnisse bei nur einer Closure.
2. **Besitz und Prozessende getrennt nachweisen.** Ein abgelaufener Claim entzieht dem alten Prozess keine Schreibrechte. Die lokale Duplikatsperre reicht bis zum Instanzwechsel. Eine verspätete Rückgabe darf nach Entwertung keine neue Generation abschliessen.
3. **Parallelität braucht zwei Grenzen.** Der fachliche Graph entscheidet, was unabhängig ist. Erst die verfügbare Kapazität entscheidet, was gleichzeitig starten darf. Eine Reservierung belegt weder das Limit beim ersten Befehl noch das Ende aller Kinder.

## Prüfrahmen

Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. [Phase 3](../../phase3/Abschluss.md) ae7bd5a1652eb1decae30ee05b05d96deea5d07c und [Phase 4](../../phase4/Abschluss.md) ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Die Kennungen E02 beziehen sich auf T01, E11–13 auf T04. Statische Gegenprüfung und Auswertung vorhandener lokaler Läufe. Kein neuer Produktlauf, kein E33-Transfer, F1 offen. Vorschläge zur Abnahme am Neubau, keine Architekturfreigabe.

**Erwartung aus den Fallkarten.** Nach Unterbruch zwischen Ablage und Quittung muss derselbe Empfänger einmal R1 und keinen Ersatz R2 sehen. Bei unklarem Besitz muss ein zweiter Ausführer vor seiner ersten Wirkung warten. Ohne gültige Zuordnung oder nach Vorabbruch müssen null Arbeitsmarker entstehen. Ein einziger später Fremdmarker widerlegt die entsprechende Zusage.

## Neun Urteilswechsel

| Quelle | Urteil und entscheidende Gegenprobe |
|---|---|
| Q2-B13 | PASS → BLOCKED. F03–07 schützen den Import, F04b/F05b weisen R2 ab. B03 fehlt die Weiterverarbeitung desselben gültigen Manifests bis zur Summary. P2 betrifft einen anderen Auftrag. |
| Q5-E30 | BLOCKED → PASS. P1 liefert trotz identischem Header DURABLE_BLOB_NOT_FOUND. Erst Header und Archiv gemeinsam ergeben in P2 identisches Laden ohne Neuversand. Lokal ausreichend für den Restore-Umfang. |
| Q5-R09 | PASS → FINDING. R10 bei 65’537 Bytes verändert Rehydration die Feldfolge. Direkter Stringvergleich meldet Konflikt. R23 findet das Receipt vor dem Lock. Kein Beweis für doppelten Versand auf diesem Weg. |
| Q3-R01 | PASS → BLOCKED. Die injizierte Runtime hat Vorrang. Die Plankapazität belegt keine Parallelitätsgrenze im Rollenimage unter Last (K09). |
| Q3-R02 | PASS → BLOCKED. E11-DUP trennt erneute Zustellung an dieselbe und an eine neue Instanz. Dauerhafte V1-Sperre und Identitätsdurchsetzung bleiben unbelegt (K06/K08). |
| Q3-R03 | PASS → BLOCKED. Die reservierte Abschlusszeit beschränkt den Wrapper. Der tatsächliche Host muss auch bei knappem Claim späte Wirkung verhindern (K08). |
| Q3-R04 | PASS → BLOCKED. V3 prüft neue Profile und Budgets. Ein bekannter Versuch hat einen eigenen Wiederaufnahmepfad. Es fehlen Besitzwechsel um den Seal und die realen Grenzwerte (K08/K09). |
| Q3-R08 | PASS → BLOCKED. Optionales v bei bindendem Buildsuffix ist als Auswahlregel tragfähig. Ein Rollenwechsel über Renderer, Preflight und laufenden Host fehlt (K05/K08/K12). |
| Q4-G40 | PASS → BLOCKED. Policyprüfung vor Ablage schützt die Installation. Nach Neustart fehlt die Zuordnung der tatsächlich geladenen Policy zur Prozessgruppe (K06). |
