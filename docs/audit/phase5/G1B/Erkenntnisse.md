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

## G1B-03 · Wie Buster Pflichtarbeit zählt

**Beobachtung.** D skills/nova/core/test-gates/remote-result-authority.ts:123–189 unterscheidet mehrere Situationen. Bei noAttempt bleibt der Knoten skipped, ohne Pflichtbindung kann der Plan bestehen. Mit v2-Pflicht scheitert dieser Fall. Bei doneSkip kann ein abgeschlossener Versuch mit ausgelassenem Ergebnis schon vor der Coverage als bestanden erscheinen. Die Sonderkontrolle für blocking direct-command mit junit-required verlangt tatsächlich ausgeführte Fälle. contracts/pipeline-test-gate/v1/src/gate-decision.ts:85–119 erhält im Text den Unterschied, im positiven Flag gehen skipped und advisory_failure unter. Die Agentenstufe folgt erst auf natives passed. Kein Nachweis einer Modellreaktion.

**Folge.** Zähler sind eine abgeleitete Sicht. Eine Pflichtliste muss vor Ausführung feststehen. Jede geplante Pflicht-ID braucht genau ein massgebliches Ergebnis aus dem gewählten Versuch samt passender Assertion. Wiederholungen bleiben als Historie erhalten. Für parameterisierte Fälle gehört der Parameter zur Identität. Ein genehmigter optionaler Skip, ein erwarteter Fehlschlag und eine Warnung bleiben separat sichtbar. Eine leere Pflichtmenge erfordert einen ausdrücklich dafür vorgesehenen Auftrag. Ein solcher Schritt liefert keine fachliche Bestätigung.

**Abnahme und Aufwand.** E09-PW1–7 als Regression erhalten. A1 und A2 mit optionalem Skip bestehen, doppeltes oder fehlendes A2, null Tests und erwarteter Fehlschlag für Pflicht-A2 liefern keine Freigabe. Zwei Fälle mit denselben Summen, aber vertauschter ID unterscheiden. Für jede Providerfamilie einmal am echten Leser nachweisen. Ein gemeinsamer Mengenvergleich genügt für Vollständigkeit. Formatspezifische Kontrollen bleiben nötig, solange LCOV, JUnit, Browser und HTTP unterschiedliche Bedeutungen haben. Nur wenn ein Provider exakt dieselben Garantien am Eingang durchsetzt und ein unabhängiger Negativtest dies bestätigt, kann eine doppelte Formatprüfung im selben Vertrauensbereich entfallen.

## G1B-04 · Wer nach einer Sperre handelt

**Beobachtung.** E09-j3/j4 und k1/k2 verlieren Ursachen bei Aggregation. E10-wrong und EIO führen beide zu request_fix. D contracts/pipeline-test-gate/v1/src/gate-decision.ts:44–50 bildet auch fehlende Pflichtcoverage über failed auf Reparatur ab. Ein gemeinsamer Stop ist sinnvoll. Seine Ursache entscheidet über die nächste Aktion.

| Veränderung gegenüber dem gültigen Kontrollfall | Urteil und Zuständigkeit im Neubau | Zulässige Folge |
|---|---|---|
| 500 statt zugesagter 200 am bestätigten Ziel bei gültiger Fixture, reproduzierbar dem Modul zugeordnet | Fehlgeschlagen, Featurebesitzer / Forge | Reproducer und betroffene ACs übergeben. Nach Korrektur gezielt und am betroffenen Integrationspunkt erneut prüfen. |
| Keine Assertion, alte XML-Datei, unerlaubter Skip, Bericht unvollständig | Abnahme blockiert, Testautor oder Belegadapter | Fehlenden Test oder Beleg herstellen. Keine Produktreparatur. |
| Erwartung widersprüchlich, Designentscheidung offen | Ungeklärt, Auftraggeber oder autorisierter Operator | Rückfrage offen speichern. Erst mit versionierter Entscheidung weiter. |
| Dienst nicht erreichbar, Lesefehler, Ausführungslimit, ungültige Policy | Technisch blockiert, Betrieb bzw. Policy-Eigentümer | Ursache und Frist prüfen. Nur vorübergehende, sicher wiederholbare Operation begrenzt wiederholen. |
| Antwort nach möglicher Speicherung verloren | Wirkung unbekannt, Nova und zuständiger Speicher | Erst nachlesen und Wirkung zuordnen. Bei Mehrdeutigkeit gesperrt bleiben. |

**Abnahme.** Mit derselben Fall-ID alle fünf Ursachen einspeisen. Genau ein Produktauftrag in der ersten Zeile, null in den anderen. Bei mehreren Fehlern alle Gründe behalten, keine Reparatur auf ungesicherter Basis. Die Meldung enthält Komponente, Operation, sicheren Objektbezug, Code, Ursache oder unbekannt, Auswirkung, nächsten Schritt, Run, Versuch und Trace. Keine rohen Prompts oder Werkzeugausgaben. Bei Wiederholung ein logischer Vorfall, getrennte Versuche. Eine gemeinsame Fehlermeldung wäre nur gleichwertig, wenn der Empfänger daraus in allen fünf Fällen dieselbe richtige Aktion ableiten kann. Bei externen Effekten lohnt der zusätzliche Lesezugriff, bei reiner lokaler Validierung entfällt er.

## G1B-05 · Lint als eigenständige Zusage

**P0 Q001.** charts/kubeclaw/files/config/lint-policy.json:3 wählt lint-baseline.json:5–12. Der UTC-Vergleich in lint-governance.ts:14 und policy.ts:240–242 liegt vor Projektauswahl und Werkzeugstart (lint/src/engine/index.ts:85–116). [E10](../../phase4/T03/Bericht.md) prüft getrennt.

| Quelle | 04.11.2026 UTC | 05.11.2026 und 02.01.2027 UTC |
|---|---|---|
| Standard mit Originalpack | 31 Werkzeuge deklariert, eine Ausnahme, ein Pack. CLI endet wegen fehlendem go.mod in der kleinen Fixture. | Ausnahme abgelaufen, kein Bericht |
| HTTP-Writer mit Originalpack | 31, null Ausnahmen, ein Pack. CLI ohne Schemaordner blockiert. | Gleiche separate Policy und gleiche CLI-Grenze |
| Frische Chart-Projektion Standard | Pack fehlt | Ablauf zuerst |
| HTTP mit projizierten Schlüsseln | Pack fehlt | Pack fehlt |

**Schluss.** Null Scannerstarts in dieser Matrix. Der direkte Packversuch ist separat. Der HTTP-Writer in tests/verification/e2e/manifest-lint-production.mts:21–32 wählt eine eigene Baseline. Er ersetzt keine Standardprüfung. Das Chart lässt das referenzierte Pack aus, beide Kopierlisten in deployment.yaml:741–749,772–778 helfen auf frischem Volume nicht. Vorbefüllte Volumes bleiben offen. Der Prune-Weg kann keinen neuen Bereinigungsbericht aus einem gescheiterten Ladevorgang gewinnen. Keine Ausnahme geändert.

**Vorschlag.** Der Policy-Eigentümer verlangt vorab ein ladbares, versioniertes Profil mit allen benötigten Dateien. Anschliessend je Pflichtwerkzeug Start, Ende, gültiges Ergebnisformat und tatsächlich abgedeckte Ziele prüfen. Ein abgelaufener Eintrag sperrt, eine separat lesbare Fristdiagnose muss ohne Scannerbericht funktionieren. Ein zweiter Scanner für dieselbe Regel lohnt nur bei nachweislich zusätzlichen relevanten Treffern. Doppelte Renderings desselben unveränderten Charts durch eine gebundene Ausgabe ersetzen, sofern Flags, Eingaben und Verbraucher dieselben sind. Job und dauerhafter Dienst brauchen eigene Regeln, wenn dieselbe Probe verschiedene Betriebszusagen bewertet.

**Abnahme.** Beide Tage und Profile plus fehlendes Pack prüfen, mit vollständiger Fixture alle erwarteten Tools genau einmal je Ziel nachweisen. Weglassen eines Tools, leeres Inventar, Hadolint-Objekt statt Liste und Ruff Exit 2 mit leerer Liste müssen sperren. E10-toolerr zeigt eine erhaltenswerte technische Sperre. Erst ein gültiger negativer Regelbefund darf fachliche Abhilfe auslösen. Ein fehlerfreies Lint-Ergebnis belegt ausschliesslich diese Regeln.

## G1B-06 · Prism und fachliche Zustimmung

**Beobachtung.** D skills/nova/plugins/prism-design/src/stage.ts:8–34 erlaubt ohne Designbedarf einen leeren Abschluss. Sonst werden Operator, Architektur, Wait und Bundle geprüft. E26 bestätigt lokal 4551 rückgelesene Bytes und keinen Write für das falsche Bundle. Davon getrennt projiziert skills/prism/pipeline-adapter/index.ts:20–57 Listen für Buster und eine Map für Forge. E26/E27 bei doppelter ID one ergeben a und b gegenüber nur b. Q040 zeigt zusätzlich 17 statt 390 im Folgeprojekt. Diese Adapterproben belegen keine durchgehende Integration.

**Folge und Vorschlag.** Ohne Designpflicht kein Prism-Aufruf. Bei Pflicht Zielmenge einmal auf Eindeutigkeit prüfen und unveränderlich an beide Rollen übergeben. Die Zustimmung gilt nur für das ausgewählte Bundle unter der freigegebenen Architektur. Buster vergleicht danach das umgesetzte Ergebnis je Zustand und Viewport. Ein Screenshotvergleich ersetzt keine Zustimmung zu einer Gestaltungsabsicht. Präferenzen dürfen keine Freigabe erzeugen. docs/decisions/prism.md:20,29,104 verlangt stabile v1-Gewichte, preferences/index.ts:76–88 halbiert nach 180 Tagen. Für v1 gilt die dokumentierte Regel als Soll. Eine zeitabhängige Empfehlung bräuchte eine eigene genehmigte Regel und messbar bessere Auswahl. Bestehende Generationssnapshots nicht umdeuten.

**Abnahme.** Ohne Modul normaler Grundablauf. Bei Pflicht ohne Zustimmung kein Weiterlauf. Fremder Aussteller, gewechseltes Bundle, doppelte ID und veraltete Antwort erzeugen null akzeptierte Übergaben. Bei zwei eindeutigen Zielen in umgekehrter Reihenfolge identische Paare, nach Manipulation der ersten Ausgabe im zweiten Projekt weiterhin 390. Nach Neustart vor und nach Veröffentlichung genau eine zuordenbare Anfrage mit stabiler Frist. An Tag 0/180/360 ohne neue Evidenz gleiches Gewicht, explizite Rücknahme wirkt. Zusätzliche visuelle Prüfung nur bei entsprechender AC. Ist ein Ziel vollständig maschinenlesbar spezifiziert, reicht dafür ein deterministischer Vergleich, sofern keine eigenständige Zustimmung vorgeschrieben ist.

## G1B-07 · Wiederaufnahme und L14

**Beobachtung.** Ein Bericht ist erst abnehmbar, wenn ein Leser ihn nach einer Unterbrechung derselben Arbeit zuordnet. scripts/repository-review-status.mjs:117 und scripts/supervise-repository-review.mjs:210–216 (auto) verwenden scripts/lib/repository-review-run-root.mjs:8–64. Auch Integrationsstart und Supervisor-Fixture importieren ihn. Der Core nutzt skills/nova/core/execution/run-root.ts, read-run-evidence.ts:203 mit Budget. [AC083-09](../../phase2/A22-P083.md) trennt Doppelpunkt und Unterstrich, begrenzt lange IDs und verwirft sechs ungültige IDs. [AC2-B](../../phase2/A11-P002.md) und [Resolverprobe](../../phase3/Q3/resolver.mjs) zeigen die Grenze.

- Ohne Journal verweigern beide die Altwahl. Die passende 28-Byte-Zeile bindet r:x, die kollidierende fremde ID r_x erhält v2. Vorhandenes v2 hat Vorrang.
- Bei 16 Byte Gesamtlimit sperrt nur der parametrisierte Core. Defekte und überlange Zeilen mit 262181 Bytes können wie ein fremder Lauf zu v2 führen. E07-Limit bestätigt den Unterschied separat mit 64 Bytes und Limit 2. Ein realer Doppelstart ist nicht belegt.
- E07-Lease belegt keine vollständige Übernahme eines laufenden Prozesses. E07-Tail zeigt succeeded ohne finalReport. Die Buster-Altjournalprüfung AC04-B betrifft einen anderen Parser und eine andere Wirkung.

**Entscheidungsvorbehalt.** L14 betrifft nur die zweite Resolverkopie. Gleiche falsche Wahl wäre kein ausreichender Ersatz. Gemeinsame Funktion plus dünne CLI-Adapter bevorzugen, falls beide Laufzeiten und Buildgrenzen dies tragen. Getrennte Leser nur bei belegtem Bedarf mit derselben Vertragsprobe. Vor Entfall alle obigen Vektoren über Status, Auto, manuellen Wiedereinstieg und Recovery aus gesichertem Altbestand vergleichen. Für unklare Identität null Neustarts, bei gültiger Bindung genau ein lesbarer Abschluss. Besitzer, Kindende, Frist, aktive und pausierte Läufe sowie Restore nachweisen. Null ungeklärte Läufe und null alte Direktimporte verlangen. Bis dahin kein Entfall. Bei Abweichung Schreibzugriff stoppen, Snapshot schreibgeschützt mit gepinntem bisherigem Leser prüfen und manuell zuordnen. Kein automatischer Fallback.

**Abnahme am Neubau.** Nach verlorenem ACK zuerst über den gespeicherten Wirkungsschlüssel lesen. Ein bekanntes Ergebnis übernehmen, ein ungewisses sperren. Nur bei belegter Nichtwirkung oder garantierter Idempotenz wiederholen. Bei parallelem Abbruch vor Cleanup auf alle gestarteten Aufgaben und deren bestätigtes Ende achten. Der zusätzliche Zustandsabgleich lohnt sich ab der ersten nicht sicher wiederholbaren Operation.

## G1B-08 · Welche Kontrollen zusammengelegt werden können

**Beobachtung.** Lokale Pakettests, zentraler Emit, Importgrenzen und tatsächlich geladene Rolle prüfen verschiedene Dinge. A12-P015/AC15-C hinterliess trotz TS5011 sieben JS-Dateien. A12-P013/AC1213-B trennt den erlaubten lokalen Build vom zentral abgelehnten Import. Ohne unabhängige Grenzprüfung können grüne Pakettests die konsumierbare Lieferung verfehlen.

**Vorschlag.** Ein gemeinsamer Vertrag je Übergabe und ein kontrollierter Build pro identischen Eingaben. Formatprüfung am Eingang, Wirkung am Empfänger behalten. Doppelt registrierte Tests, doppelte Diagnosen und ein zweites Lesen unveränderter Bytes ohne zusätzliche Vertrauensgrenze liefern keinen eigenen Nachweis. Ein zweiter Prozess lohnt sich bei notwendiger Rechte-, Ressourcen- oder Fehlerisolation. Kein zusätzlicher Freigabedienst allein für eine weitere grüne Anzeige.

**Abnahme.** Mit einer zweiten Providerimplementierung dieselben positiven und negativen Vertragsfälle durchlaufen. Fehlerhafter Emit trotz Dateien, verbotener Import, fehlender Test und falsche Rolle müssen getrennte Diagnosen ergeben. Vor Zusammenlegung beide Wege mit identischen Fehlerfällen vergleichen. Kein verlorener Treffer, keine neue unberechtigte Freigabe, weniger Aufrufe oder geringere Wartungskosten. Andernfalls getrennt lassen. Rückweg für alle Vorschläge ist die letzte belegte Vertragsversion mit erhaltenen Eingaben, Lesern und Regressionen. Ungeklärte Ergebnisse bleiben gesperrt.

## Auswertung für Phase 6

[Zuordnung](Zuordnung.csv) bindet jede Quelle separat. [Gegenurteile](Gegenurteil.csv) enthalten je Schlüssel die eigene Erwartung, die historische Beobachtung und die künftige Gegenprobe. Thematische IDs fassen Entscheidungen zusammen, keine Fehlerzahlen. Bei Protokollen gilt die Kombination aus Team, Fall und Variante. Bei Paketbefunden ergänzt die Paketnummer den historischen AC. Die Quellen sind relativ zu docs/audit, Produktpfade relativ zu D. Ein Beleg für einen lokalen Fehler gibt keine Häufigkeit an. Ein offener externer Empfang hindert die Übernahme der betreffenden Altgarantie, nicht die Spezifikation der neuen Abnahme.

Für den ersten Neubauversuch genügen ein Feature, ein unabhängiger Negativfall mit falschem Wert und ein abgebrochener Speichervorgang. Danach ein zweites Feature mit anderem Provider und optionalem Design. Der Kandidat darf nur bei vollständiger, aktueller und widerspruchsfreier Pflichtabdeckung weiter. Die Freigabe sagt genau aus, welche Anforderungen unter welchen Bedingungen beobachtet wurden. Unbekannte Anforderungen oder ungetestete Eingaben bleiben ausserhalb dieser Aussage.
