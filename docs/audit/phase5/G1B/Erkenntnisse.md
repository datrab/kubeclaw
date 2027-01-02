# G1B · Wann trägt ein Ergebnis die fachliche Abnahme?

1. **Pro Pflichtanforderung muss ein unabhängiger Leser die erwartete Wirkung feststellen können.** Ein HTTP-Schritt kann mit 500 bestehen, wenn der Sollwert fehlt. Selbst vollständige Zähler und korrekte Digests schliessen diese Lücke nicht.
2. **Die geprüfte Arbeit muss dieselbe bleiben.** Auftrag, wirksames Soll, Kandidat, Ziel und Versuch gemeinsam binden. Ein Review kann gewechselten Code erkennen und dennoch eine falsche fachliche Antwort akzeptieren.
3. **Eine Sperre braucht einen Grund und einen zuständigen Empfänger.** Nur eine nachgewiesene Sollverletzung am richtigen Stand rechtfertigt eine Produktkorrektur. Ein abgelaufenes Profil, ein fehlender Test und ein Transportabbruch brauchen jeweils eine andere Reaktion.

## Prüfstand und Leitfrage

Kann der Empfänger bei gleichbleibenden IDs, Zählern und positivem Status zwischen richtiger und falscher Wirkung unterscheiden? Aus K10/K11, dem Pflichtplan in skills/nova/project/compiler.ts:56–113 und dem Abnehmer in skills/nova/plugins/project-summary/src/summary.ts:95–155 folgt unsere Gegenprobe. Bei unverändertem Auftrag und demselben Kandidaten nur die beobachtete Antwort wechseln. Das fachliche Urteil muss kippen. Ändert sich nur die Belegverfügbarkeit, muss die Abnahme aussetzen, ohne einen Produktfehler zu behaupten.

Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e sind in ihren jeweiligen Verzeichnissen identisch mit dem Auftragsstand. Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Statische Gegenprüfung und Auswertung vorhandener lokaler Versuche. Keine neue Pipelineausführung. E01-C02 scheitert vor Dispatch an fehlender Zuständigkeit für kubeclaw.lint.full. Der vollständige F1-Lauf bleibt offen.

## G1B-01 · Was genau wurde bewiesen?

**Beobachtung.** [E09](../../phase4/T03/Bericht.md) h1/h2 und ctrl/bare trennen Aufruf und Vergleich. In skills/buster/plugins/api-flow/src/provider.js:63,103–121 ist eine leere Erwartung zulässig. Null Hauptschritte werden tatsächlich abgefangen. Ein ausgeführter HTTP-Hauptschritt ohne Vergleich reicht aber für Grün. E09-substring akzeptiert sogar unhealthy für healthy. E08 zeigt separat zwei lokale Läufe mit je drei positiven Aufrufen und null Tests. Das sind unterschiedliche Fehlerstellen.

**Schluss.** Die kleinste tragfähige Abnahme besteht aus einer vorher festgelegten Erwartung, einer dem Versuch zugeordneten Beobachtung und einem unabhängigen Vergleich. Ein und derselbe Bericht kann diese drei Informationen enthalten. Der Sollwert muss aus der freigegebenen Anforderung kommen. Der Testautor darf ihn bei einem Fehlschlag nicht aus der beobachteten Ausgabe neu ableiten.

**Vorschlag für Phase 6.** Beispiel AC-SUM für eine definierte Schnittstelle, kein historischer Lauf.

| Teil | Minimaler Inhalt | Woran der Leser die Abnahme verweigert |
|---|---|---|
| Soll | Auftrag und Version, AC-SUM, Fall-ID, Pflicht, Eingabe 2+2, HTTP 200 und numerischer Wert 4, freigegebene Prüfvorschrift | Fehlendes Soll, unaufgelöster Widerspruch, unklare Einheit |
| Bindung | Kandidatenrevision, wirksame Konfiguration und Testversion, tatsächlich angesprochenes Ziel, Run, Stage und Versuch | Ein anderes Image antwortet oder ein Bericht stammt aus einem früheren Versuch |
| Ist | Ausgeführte Fall-ID, beobachteter Status und typisierter Wert, rücklesbarer Beleg mit Digest, Prüfer und Zeitpunkt | Nur ein grünes Flag, nur ein Digest, fehlender oder widersprüchlicher Beleg |
| Entscheidung | Unabhängiger Leser vergleicht Soll mit Ist, nennt je AC Ergebnis, Grund und Empfänger | Unerledigte Pflicht, unzulässiger Skip, ungeklärter Fehler oder offener Reviewblocker |

Buster prüft über die öffentliche Schnittstelle mit einem vom Forge-Code unabhängigen erwarteten Ergebnis. Bei Schreibaufträgen liest er den Zustand mit dem vorgesehenen Verbraucher nach. Eine erfolgreiche Schreibantwort reicht nur für die Zusage der Annahme. Den Vergleich direkt im verantwortlichen Fachmodul halten. Nova prüft Vollständigkeit, Bindung und Sperren. Eine zweite Auswertung derselben grünen Zusammenfassung entdeckt weder eine fehlende Assertion noch ein falsches Soll.

**Abnahme.** 200/4 besteht, 200/"4", 200/5 und 500/4 scheitern bei diesem Soll. Eine entfernte Assertion und ein altes Ergebnis sperren ohne Produktauftrag. Den Wert bei gleichbleibender ID, Anzahl und formal gültigem neuem Beleg verändern. Nur die richtige Antwort darf durchkommen. Zusätzlich die Erwartung ändern, ohne Code zu ändern. Das bisherige Urteil darf dann nicht mehr gelten. Ein weiterer unabhängiger Messpunkt lohnt sich, wenn zwei Implementierungen dieselbe fehlerhafte Rechenfunktion verwenden oder der Empfänger vom lokalen Ergebnis abweichen kann. Bei nachgewiesen identischer reiner Funktion reicht der unabhängige Referenzwert.

## G1B-02 · Was Echo zusätzlich leistet

**Beobachtung.** [E07](../../phase4/T02/Bericht.md) Head, Code, MissingID, MissingRef und VerifyHead/Spec zeigen funktionierende Ablehnungen. Bad und Spec lassen dagegen synthetisch ein positives Rohurteil trotz NaN bzw. geändertem Soll zu. Keine Aussage über echtes Modellverhalten. In skills/nova/plugins/review/src/review-semantic-flow.ts:54–115 startet ohne Vorschläge kein Verifier. Die Vorschlagsprüfung bindet Referenzen, der Reducer trennt offene Anforderungen und bestätigte Blocker (review-reducer.ts:180–250). Ein sauberer Vorschlagskorb garantiert keine vollständige fachliche Prüfung. ConflictA/B kippen bei anderer Reihenfolge. Die geprüften Teilfunktionen liegen auf verschiedenen Stufen.

**Folge und Vorschlag.** Forge liefert Änderung und Unit-Tests. Echo prüft zusammenhängend gegen denselben Base-/Head-Stand, Scope, Anforderungen und wirksame Policy. Pro Pflichtpunkt Beobachtung mit Beleg oder explizit ungeklärt. Echo beurteilt insbesondere fehlende Fälle, Seiteneffekte und widersprüchliche Spezifikation. Buster misst Verhalten. Kein zusätzliches Modell nur zur Bestätigung derselben Entscheidung. Bewahren, dass veränderte Bundles frühere Bestätigungen entwerten und dass akzeptierte Restrisiken mit Quittung und Backlog lesbar bleiben (Backlog). Ein erzeugter Auditbericht darf offene Befunde enthalten.

**Abnahme.** Zwei gegenläufige Antworten in beiden Reihenfolgen müssen dieselbe Sperre erzeugen. Ohne Vorschlag und ohne AC-Beobachtung bleibt das AC offen. Für 128/129 Pfade einschliesslich Zusatzdateien vollständige Abdeckung oder begründete Aufteilung vor Dispatch nachweisen. In einem und mehreren Teilen muss dieselbe zulässige Rückfrage möglich bleiben. Nur bei Kontextgrenze oder belegtem Zusatznutzen teilen. An denselben bekannten Fehlern übersehene Blocker, Fehlalarme, gelesene Bytes und Modellaufrufe messen. Mehrfachlesen oder ein zweites Review nur behalten, wenn bei gleicher fachlicher Trefferquote eine eigene Vertrauensgrenze geprüft wird oder zusätzliche relevante Fehler gefunden werden.

### Die fünf Urteilswechsel

| Beleg | Phase 3 → Phase 4 | Gegenurteil und Grenze |
|---|---|---|
| Q1-A05 | FINDING → BLOCKED | Sync und PreFail grenzen vor Dispatch ein. SDK source-preflight.ts:25–39 prüft den jüngsten sichtbaren Versuch. PreAck nach Speicherung vor Antwort fehlt. Die Fehlerzusammenfassung bleibt problematisch. Keine automatische Wiederholung bei unbekanntem Schreibausgang. |
| Q2-F07 | FINDING → BLOCKED | Head und Corruption belegen Ablehnung, StoreKill lokales Nachlesen. Delivery belegt kein externes Empfängerpaar. Mehrdeutigkeit und Fehlen teilen im Summary-Leser eine Diagnose. Die Lesekosten und Zustellung bleiben getrennt. |
| Q3-R25 | FINDING → PASS | RefPair/RefSwap bestätigen beide validateBundle-Funktionen in case-study und pipeline-review, jeweils src/protocol.ts:13–26. Die doppelte Pflege bleibt. Nur gemeinsame Bindungsregel vereinheitlichen, unterschiedliche Berichtsinhalte erhalten. |
| Q3-R26 | FINDING → PASS | Schema prüft gültige und leere Modul-ID. Einzelobjekt und Arrayelement stimmen überein. Das beweist weder einmalige Pflege noch reproduzierbare Erzeugung. Arraygrenzen separat erhalten und nach einer Feldänderung zweimal generieren, zweiter Diff leer. |
| Q5-F02 | BLOCKED → PASS | StoreKill mit gleichem Wirkungsschlüssel, 21 auf 48 Journalzeilen, genau ein Bundle und ein Report, Summary 8371a6d0. Zwei Writes in review-report-flow.ts:60–62. Lokaler Wiederanlauf belegt, keine atomare externe Zustellung. |

Diese Wechsel korrigieren keine Ursprungsregister. Für einen neuen Ablauf ist jeweils die genannte Grenze abzunehmen. Nur bei Übernahme des alten Zustellverfahrens würde die fehlende Empfangsbestätigung dessen Wahl sperren.
