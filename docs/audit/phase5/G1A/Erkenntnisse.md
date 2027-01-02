# G1A · Wann darf Nova fortsetzen?

1. **Vor einem erneuten Schreibauftrag muss Nova die Wirkung kennen.** Eine gebuchte Zusatzreparatur brachte im lokalen Abbruchversuch zwei Commits hervor. Ein bereits zugeordneter Merge lässt sich dagegen wiederfinden. Dieser Unterschied bestimmt, wann ein automatischer Wiederanlauf vertretbar ist.
2. **Parallelität beginnt beim Erzeugen des Graphen.** Der Projektcompiler hängt B an das Testende von A. Mehr Worker lösen diese Kante nicht. Getrennte Kandidaten können gleichzeitig entstehen, ihr gemeinsamer Zielstand braucht eine eindeutige Integrationsfolge.
3. **Ein geänderter Auftrag braucht eine neue Entscheidung über die Gültigkeit alter Ergebnisse.** Den gespeicherten Graphen für identische Eingaben erhalten. Bei geänderten Anforderungen die betroffenen Ergebnisse und Freigaben neu prüfen. Unbekannte Reviewfakten müssen als offene Entscheidung sichtbar bleiben.

## Entscheidungsweg für Phase 6

Vorschlag für einen kleinen ersten Durchlauf. Nova hält Auftrag, Version, Abhängigkeiten und zulässige Übergänge zusammen. Forge verantwortet Änderung und Unit-Tests eines fachlichen Moduls, Echo bewertet den gebundenen Stand, Buster prüft die erwartete Wirkung unabhängig. Der Git-Empfänger bestätigt den integrierten Baum. Diese Aufgaben können über direkte typisierte Verträge im selben Deployment koordiniert werden. Für getrennte Arbeitsverzeichnisse oder Rechte braucht es keinen zweiten fachlichen Planer. Ein eigener Prozess lohnt sich bei belegtem Isolationsbedarf oder wenn ein unkooperativer Aufruf anders nicht beendet werden kann.

**Durchstich von der Anforderung zum Git-Ergebnis.** Beispiel für die Abnahme, kein rekonstruierter F1-Erfolg. Eine AC in A ändert sich, B bleibt unabhängig, C verbraucht beide. In D verbindet skills/nova/project/source.ts 39–65 Auftrag, Pfade, Checks und Abhängigkeiten. project/compiler.ts 47–85 und 107–113 übersetzt sie in Aufgaben und erwartete Coverage. Der Projektweg beginnt in project/cli.ts 13–55. Die erste Grenze ist bereits vor Forge sichtbar. T01 E01 C02 plant zehn Stufen und stoppt mit PIPELINE_STAGE_OWNER_MISSING für kubeclaw.lint.full, ohne Ausgabe und ohne Dispatch. Q001 in E10 betrifft separat den Stichtag des Profils.

Für den Neubau soll die Änderung eine neue Eingabeversion erzeugen. A braucht eine neue Implementierung samt Prüfung. B behält seinen Nachweis nur bei identischen konsumierten Eingaben, C und die gemeinsame Abnahme warten. Ein Fehler am gemeinsamen Gate geht mit AC, Ursache, Erwartung, Beobachtung und Revision an den belegten Besitzer. Erst bei eindeutigem Ziel und gültiger Erlaubnis darf Forge schreiben. Geht die Antwort verloren, liest Nova den Zielstand. Eine passende Wirkung schliesst den Auftrag ab, ein sicher ausgebliebener Effekt erlaubt bei verbleibendem Budget einen Versuch, ein widersprüchlicher oder unbekannter Effekt sperrt ihn. Eine verspätete Antwort für die alte Version darf weder die Sperre aufheben noch den neuen Stand bestätigen.

Die folgenden Belege verwenden D und die festen Quellen aus [Schluss.md](Schluss.md). Kurzpfade project, core und plugins liegen unter skills/nova. Varianten C, G, H, R, T, B, F und L ohne Teamangabe gehören zu T01, E06- und E07-Varianten zu T02. [Zuordnung](Zuordnung.csv) verbindet jede Quelle mit ihrer Einzelprüfung in [Gegenurteil](Gegenurteil.csv). Gleiche Erkenntnis-IDs bündeln Entscheidungen. Sie behaupten keine identischen Fehlerursachen.

## G1A-01 · Wirkung vor Wiederholung abgleichen

**Beobachtung.** core/lifecycle/repair-budget.ts 33–55 und 86–96 vergleicht Auftrag und Inhalt. E06-StateSame liest eine Zeile, StateNew zwei. recovery-state.ts 176–180 setzt laufende Stufen zurück. Der direkte Schreiber in tests/fixtures/repair-budget/plugin/stage.mjs 9–23 erhöht die Version und committet vor der Artefaktablage. Control endet bei Version 4 mit 551a51b0. Kill erreicht d15fcff2 und nach Recovery e7e23e0f, Version 5. Delay erreicht 6e5d02b und nach Fristablauf bf3adaf4. Je eine Zusatzbuchung. T01 E02 F02 zeigt eine zweite Grenze. stage-executor.ts 39–52 und 128–140 behandelt auch einen Fehler nach erfolgreichem Append wie einen Pluginfehler. Zwei Starts, drei Enden, erfolgreicher Lauf, unlesbare Versuchshistorie.

**Gegenprobe.** E06-MergeReplay findet ac7d7e1c erneut. MergeDenied hält HEAD fest, MergeBare integriert zusätzlich B ohne erneute Zielprüfung. plugins/implementation-agent/src/stage.ts 43–59 und 93–150 bindet Parent und Quellrevision, räumt vor Bericht auf. skills/common/plugins/git-workspace/src/review-source.ts 6–59 prüft gebundene Übergänge. core/execution/engine-run.ts 21–32 prüft zudem erfasste Effekte vor Ausführung. Direkte Git-Aufrufe der Fixture umgehen diesen Schutz. Eine doppelte produktive Forge-Integration ist nicht bewiesen.

**Folge und Wahl.** Ein stabiler fachlicher Auftrag über mehrere Versuche plus Abgleich von Ziel, Parent, Inhalt und Receipt reicht bei eindeutig lesbarem Empfänger. Ein zusätzlicher Zustellmechanismus lohnt sich erst, wenn Sender und Empfänger unabhängig ausfallen und die Antwort sonst verloren bleibt. Auch er braucht denselben Abgleich. Bei unlesbarem Ziel manuell klären. Der Aufwand entfällt, wenn der Empfänger dieselbe Auftragsidentität selbst dauerhaft durchsetzt und das Ergebnis erneut ausliefert. S4-A04-P013-F01 zeigt die Grenze eines untypisierten ACK bei Kompaktierung (durable-delivery.ts 394–435). S3-A07-P001-F01 zeigt die Kosten dauerhaft unvollendbarer Absichten vor Blobprüfung (artifact-store/src/adapter.ts 135–155).

**Abnahme.** Vor und nach Commit, Merge, Bericht und Journalbestätigung abbrechen. Je Auftrag höchstens ein passender Zielübergang, genau ein Ende je abgeschlossenem Versuch, bei abweichendem Inhalt null neue Schreibzugriffe. Ein falsch typisiertes ACK erhält die Nachricht. Nach zwei dauerhaft zu grossen Blobs bleibt Platz für einen zulässigen Auftrag.

## G1A-02 · Fachkanten von Kapazität und Integration trennen

**Beobachtung.** compiler.ts 67 und 137–190 ordnet Module stabil, serialisiert über previousGate und setzt Breite eins. C04 ergibt 18 Stufen, test-a vor implement-b auch nach Vertauschen. Der HTTP-Treiber tests/verification/e2e/run-v2-production-pipeline.mts 594–608 und 740 lässt nach Forge weitere Implementierung neben Tests zu. C09a–f erreicht im Core dreimal Peak eins und dreimal zwei, jeweils C nach beiden. Das sind lokale Timer. G3/G4 wählen bei gleichem Digest unter en_US zuerst ch,d und unter cs_CZ d,h. core/execution/graph.ts 52–53 und pipeline-loop.ts 24–36 koppeln Ready-Reihenfolge und Gruppengrenze an die Ausführung.

**Folge und Wahl.** Die serielle Spur schützt eine gemeinsame Git-Linie. skills/common/plugin-runtime/sdk/src/source-approval.ts 80–96 kann zwei sichtbare Folgestände desselben Parents als mehrdeutig ablehnen. Bei disjunkten Pfaden, stabilen Verträgen und isolierten Tests getrennte Kandidaten zulassen, Publikation am aktuellen Parent ordnen. Bei gemeinsamem Lockfile, Migration oder überlappenden Änderungen Konflikt vorab klären. Gegenüber vollständiger Serie nur dann parallele Kandidaten bevorzugen, wenn Wartezeit einschliesslich erneuter Integration sinkt und Konflikte sowie Ressourcenverbrauch tragbar bleiben. Zusätzliche Scheduler-Dienste sind dafür nicht erforderlich.

**Abnahme.** Je drei Wiederholungen mit Breite eins und zwei an echten Workerintervallen messen. A und B überlappen bei zwei freien Plätzen, C startet vor beiden Quittungen nullmal und danach einmal. Zusätzlich C nur von A abhängig machen und B verzögern. Jetzt muss C vor Ende B anlaufen. Das deckt die Gruppenbarriere auf, die C09 nicht trennt. Localewechsel darf die vereinbarte Priorität nicht ändern. Konfliktfall darf keinen fremden Parent überschreiben. B06–08 und B15 liefern keine Durchsatzprognose.

## G1A-03 · Fortsetzen, neu planen und importieren

**Beobachtung.** project/recovery.ts 36–51 rekonstruiert den gespeicherten Modus. C05a gelingt. Änderungen an B-Aufgabe, Kante, Suite oder Basis in C05b–e scheitern vor Übernahme. G5–7 erlauben nur offene Arbeit unter gültigem Graphen. core/lifecycle/remediation.ts 15–58 entfernt gezielt Entscheidungen und Fakten im betroffenen Teilgraphen. E06-Diamond bewahrt den unabhängigen Zweig. Künstliche Kanten vergrössern die Entwertung. G1/G2 zeigen, wie ein spätes Ende alte Fakten im Replaypräfix zurückbringt. Im normalen erfolgreichen Batch sortiert pipeline-loop.ts 29–32 die Reparatur nach den Geschwisterentscheidungen. B16 belegt keinen vollständigen fehlerhaften Neulauf.

**Folge und Wahl.** Identische Eingaben aus dem eingefrorenen Stand fortsetzen. Bei Änderung zunächst einen Folgeauftrag mit explizitem Bezug eröffnen. Wo Eingaben unvollständig erfasst sind, vollständig neu prüfen. Selektive Übernahme lohnt sich bei messbar eingesparten Prüfungen und vollständigem Nachweis der konsumierten Quellen, Regeln und Versionen. Gegen einen vollständigen Neulauf muss dieselbe fachliche Entscheidung entstehen. Q010 und Q011 vor Verzicht auf alte Leser an pausierten Läufen und externen Importen klären. Alte Formate nur lesend halten, bis alle erfassten Fälle migriert oder beendet sind und der Rückweg erprobt ist.

**Abnahme.** B während des Wartens ändern. A bleibt bei identischen Eingaben gültig, B und C verlieren ihre alten Nachweise. Gemeinsame Eingabe ändern und alle Konsumenten entwerten. Spätes altes Ende und altes Signal ändern null neue Ergebnisse. Doppelte Optionen, Selbstkante und unbekannter Schalter erzeugen null Starts. B09/B10 bleiben für Migration im Bestand offen.

## G1A-04 · Fachliche Entscheidung und Zustellung

**Beobachtung.** R13 clean und R15 ohne Fakt starten blueprint-sync, R14 startet die Freigabe. pipeline-loop.ts 86–115 protokolliert factPresent, behandelt die fehlende Bedingung aber als Skip. Rückwärts gelesen verlangt plugins/blueprint-sync/src/stage.ts 18–25 über source-approval.ts 46–64 bei konfiguriertem Review den gebundenen Bericht und bei Findings die passende Entscheidung. T7–9 sperren veraltete oder veränderte Quellen vor Forge. C07 ohne POST und C08 mit einer Auflösung zeigen die funktionierenden Alternativen. R21 begrenzt das allgemeine Guidance-Format.

**Grenze.** T4–6 ergeben Timeout, Konflikt unter gleichem Schlüssel und zwei Waits mit neuem Schlüssel. plugins/human-approval/src/stage.ts 22–54 berechnet die Frist erneut, der Wait-Store vergleicht die ganze Anfrage. Ein erfolgreiches C08 kann diese getrennte Probe nicht schliessen. Bei Echo prüft scalable-review-verification.ts 130–167 die ID-Abdeckung, 366–385 behält den ersten Vorschlag je Fingerprint. H2/H3 verlieren ungeklärte oder verletzte Anforderungen, H4 erkennt fehlende Jobs. H5–7 verdecken den Widerspruch durch Sortierung.

**Folge und Wahl.** Drei Zustände für sauber, zustimmungspflichtig und unbekannt. Eine gespeicherte Frage mit fester Frist genügt, Wiederzustellung referenziert sie. Einen separaten Versand erst bei unabhängigen Empfängern mit eigener Quittung einführen. Deduplizieren nur bei gleichem Inhalt und Urteil. Wenn der autoritative Leser den Entzug vor jeder neuen Wirkung nachweislich prüft, genügt für die Anzeige die alte Entscheidung.

**Abnahme.** Fehlender Fakt, offener Widerspruch, falscher Aussteller oder überholtes Subjekt ergeben null neue Schreibwirkungen. Nach Publikationsverlust bleibt genau ein Wait mit unveränderter Frist. Doppelte identische Antwort ergibt eine Auflösung. Reihenfolgeumkehr bei gegenläufigen Urteilen erhält genau einen offenen Konflikt. B12/B13 sperren Aussagen zu Hostwiderruf bzw. gekoppelter Prism-Session.

## G1A-05 · Ursache, Ziel und Erlaubnis einer Reparatur

**Beobachtung.** Q007 und E06-DriverAB/BA ändern bei identischer Fehlerursache das deklarierte Ziel von forge-b auf forge-a. Der Treiber bindet das letzte Modul (663, 672, 703, 717), der beobachtete Versuch stoppt vor Dispatch. Q014 betrifft einen anderen Fehler. project/coverage.ts 45–56 benennt eine Quellrevision, jedoch kein Reparaturziel für die Finalstufen. E06-FinalTest, FinalLint und Blueprint treffen in core/lifecycle/reducer.ts 86–94 auf STAGE_REMEDIATION_UNDECLARED, auch beim Replay. SyncMixed und FinalChain bleiben offen.

**Positive Grenze.** E06-Category trennt sechs Aufträge von sieben Source-, sieben Lint-, fünf Review- und drei Testversuchen. Q006 betrifft eine deaktivierte Dreierregel. Aktiv sind hier zwei je Kategorie und höchstens eine Zusatzorder modulweit. E06-Restart ergibt eine Zusatzorder und vier Source-Versuche. repair-authorization.ts 6–30 bindet Wait, Historie, Aussteller, Grund und Digest. Issuer, Digest, Stale und Extra begrenzen Wiederholung. E06-Busy mutiert das belegte Ziel nicht.

**Verbraucher.** repair-evidence.ts 8–46 im implementation-agent prüft Referenzen, Run und Digest mit 32 Artefakten und 256 KiB als Grenzen. NoAC benötigt keinen Reproducer. protocol.ts 119–142 und stage.ts 74–78 verlieren bei abgeschlossenem Transport und fachlichem blocked den Grund (KFblocked). SrcSame scheitert am sichtbaren blockierten Vorversuch in source-approval.ts 80–87. SrcChange kommt zum Dispatch. T09 E22 L22-Huelle1/2 lehnt den direkten Ersatz durch die geschlossene Hülle ab. L02 bleibt bis zur Gleichwertigkeit von Erst- und Reparaturauftrag einschliesslich externer SDK-Leser offen.

**Folge und Wahl.** Ein fachlicher Korrekturauftrag je Ursache mit gebündelten Befunden an den zuständigen Besitzer. Für mehrere mögliche Besitzer an Nova zur Klärung geben. Getrennte Budgets nur, wenn unterschiedliche Fehlerklassen tatsächlich andere Folgeschritte haben. Ein technischer Neuversuch verbraucht keine fachliche Zustimmung. Mit einem einfachen Gesamtlimit vergleichen, falls Kategorien dieselben erlaubten Übergänge und Kosten haben. Zusätzliche Schleifen rechtfertigen sich nur durch nachweislich gelöste Fälle pro zusätzlichem Modellaufruf.

**Abnahme.** A verursacht einen Fehler am gemeinsamen Gate. Bei AB und BA geht genau ein fachlicher Auftrag an A, bei unbekannter Ursache keiner. Fehlende AC oder fehlender Beleg verhindert automatischen Dispatch. Blockierter Versuch bleibt mit Grund lesbar, verbucht keinen Commit und verhindert nach gültiger Klärung keinen neuen Versuch. Budgetgrenze, zusätzliche Freigabe und identisches Replay getrennt zählen. Nach Korrektur betroffene Echo- und Buster-Prüfungen erneut verlangen.

## G1A-06 · Ausgeführte Pflichtarbeit und gemeinsame Revision

**Beobachtung.** contracts/pipeline-test-gate/v1/src/gate-decision.ts 40–50 und 116–119 bildet fehlende Coverage und Defekt auf request_fix ab (Q003). Die boolesche Sicht zählt advisory_failure und skipped positiv, der Text bewahrt den Unterschied (Q005). Die native Coverageprüfung kann ein bereits als skipped markiertes Pflichtresultat abweisen. Anders liegt E06-Skipped. Bei completed mit innerem skipped geht die Unterscheidung schon in core/test-gates/remote-result-authority.ts 152–161 verloren. E06-Tool blockiert, Defect fordert Korrektur an, Pass gilt. Zwei Providerstarts oder ein Exitcode wären allein keine ausreichende Kontrolle.

**Gegenprobe.** plugins/project-summary/src/summary.ts 95–162 prüft Revision und Coverage. contracts/delivery-manifest/v3/src/index.ts 126–146 verlangt zusätzlich für jedes Modul denselben Endstand. E07-ModuleSame besteht, ModuleEarly scheitert bei gleicher Policy. Eine unabhängige frühe Abnahme kann daher nicht einfach als finale Bestätigung benutzt werden.

**Folge und Wahl.** Erwartete Fälle aus der freigegebenen Spezifikation ableiten. Pro Fall geprüften Stand, tatsächlich ausgeführten Test und Ergebnis erhalten. Bei kleinen Vorhaben alles auf dem gemeinsamen Stand prüfen. Bei teuren Prüfungen Modulbelege am ursprünglichen Stand halten und durch gemeinsame Integrationsabnahme ergänzen. Wiederverwendung nur bei nachgewiesen unveränderten Eingaben und derselben Fehlererkennung wie beim Volltest.

**Abnahme.** A1 und A2 einmal am gleichen Ziel ausführen, dann A2 einzeln entfernen, überspringen, verdoppeln und aus einer alten Revision liefern. Nur der vollständige gültige Satz besteht. Infrastrukturabbruch und fehlende Coverage erzeugen null Produktreparaturen. Ein reproduzierbarer Defekt erreicht den Besitzer. Eine frühere Modulrevision bleibt als Herkunft lesbar, ersetzt aber keinen Endtest.

## G1A-07 · Eigentum endet mit der letzten möglichen Wirkung

**Beobachtung.** A08-P002 AC1 zeigt bei undeclared von a eine zweite Sperrenübernahme vor done:b. Promise.all in pipeline-loop.ts 26 verwirft die Gruppe früh, während das Geschwister noch arbeitet. Der normale Erfolgszweig wartet dagegen auf alle. A08-P001 AC0801-L zeigt mit 20 ms, dass der normale Shutdown begrenzt ist, teardownFailed und rollback in adapter-startup.ts 151–165 auf Kooperation warten. A10-P001 AC02/03 und A10-P002 E beobachten dieselbe Signalausnahme am Git-Runner (runner.ts 71) aus Callback und Testprozess. Keine zwei unabhängigen Ursachen.

**Folge und Wahl.** Lokale Arbeit bis zum bestätigten Ende verfolgen. Begrenztes Warten mit explizit ungeklärtem Zustand ist nötig, wenn ein Kind nicht reagiert. Nur wenn der alte Besitzer weiter schreiben könnte, braucht der Empfänger eine Prüfung der Besitzgeneration oder eine isolierte Ausführung mit nachweisbarem Ende. Ein bloss abgelaufener Timer reicht nicht. Die stärkere Isolation kann entfallen, wenn alle Aktionen vor Rückgabe nachweisbar enden.

**Abnahme.** A scheitert sofort, B ignoriert Abbruch und antwortet verspätet. Innerhalb der vereinbarten Frist erscheint eine Diagnose. Null alte Schreibwirkungen nach Besitzerwechsel, null Doppelstarts. Bei verweigertem Signal genau ein erklärter Fehlschlag mit offenem Prozesszustand. Reservierungen, aktive Versuche und tatsächlich abgesetzte Modellaufrufe getrennt messen.

## G1A-08 · Gleiche Eingabe an allen Vertragsgrenzen

**Beobachtung.** T01 E01 C01a liest in Vorprüfung und Workspace true und 18080. C01b–d verändern nur die Darstellung und trennen Port bzw. Marker bei korrektem Image (Q015, tests/verification/e2e/nova-e2e-production-preflight.mts 7 und real-run-workspace.mjs 1876–1902). E06-Width trifft auf 64 gegenüber 40 Zeichen. A03-P012 AC12-C zeigt ein typisierbares, zur Laufzeit abgewiesenes Metrikpaar.

**Folge und Wahl.** Einen validierten, versionierten Wert weiterreichen. Eigenständige Eingangsprüfung bei neuer Vertrauensgrenze erhalten. Für verschiedene Sprachen gemeinsame positive und negative Vertragsbeispiele verwenden. Eine zweite Parserimplementierung lohnt sich bei unabhängiger Laufzeit nur, wenn beide dieselbe Auswahl beweisen. Andernfalls führende Interpretation festlegen und unbekannte Varianten vor Wirkung ablehnen.

**Abnahme.** Alle vier YAML-Varianten müssen dieselben effektiven Werte liefern. Je Revisionsformat akzeptieren alle Beteiligten denselben Stand oder lehnen vor Dispatch ab. Fehlendes Feld, leere Liste, falsche Einheit und doppelter Schlüssel bleiben unterscheidbar.

## G1A-09 · Den tatsächlich gewählten Einstieg prüfen

**Beobachtung.** A04-P005 AC05-B erreicht TS5011 bei Ausgabe des Demo-Plugins unter TS 6.0.3. A04-P006 AC06-I trennt fehlende Inventarziele von erzeugtem Bestand. A04-P002 AC42-G-Linux stoppt bei erzwungenem js-yaml 4.3.3 vor dem Generatorvergleich. Diese Werkzeuge belegen jeweils einen eigenen Abbruch. E05 C06/T2 auf Node 26.15.0 scheitert beim Registry-Import, während C07/C08 auf Node 24.24.0 den Freigabeweg erreichen. Das ist weder eine Ablehnung durch den Aussteller noch der F1-Fehler.

**Folge und Wahl.** Einen definierten Werkzeugsatz und eine aus tatsächlichen Registrierungen abgeleitete Auswahl verwenden. Eine zweite Laufzeitmatrix lohnt sich nur für wirklich unterstützte Empfänger. Gegenüber wiederholten Root-Prüfungen zählt die Menge eindeutig erreichter Pflichten. Ein unabhängiger Sollbestand bleibt erforderlich, wenn der Generator sonst seine Auslassungen selbst bestätigt.

**Abnahme.** Aus sauberem Stand mit den effektiven Pins bis zu einem bestätigten Adapteraufruf gelangen. Fehlende Registrierung, fehlende Vergleichsbasis und defekter Generator müssen an verschiedenen Grenzen stoppen. Eine zweite fachliche Komponente fügt eigenen Vertrag, Registrierung und Tests hinzu. Ohne optionale Komponente bleibt der Grundlauf möglich.

## G1A-10 · Vom Ergebnis zurück zur Entscheidung

**Beobachtung.** Q022 lässt Adapter ohne Observer aus der Darstellung verschwinden, Q027 verwandelt eine Syntaxprüfung in eine Aufrufroute. Q025 verliert abweichenden Vorrang. A07-P003 AC7-C akzeptiert eine Hülle vor dem späteren WAIT_RECORD_INVALID ohne Position. Q6-D14 liefert dagegen einen unabhängigen lokalen Beobachter für Lint. Eine Anzeige kann nur die an ihrem Messpunkt erfasste Wirkung bestätigen.

**Folge und Wahl.** Status und Anleitung aus dem zuständigen Vertrag ableiten. Akteur, sichere Objektkennung, Run, Versuch, Eingabeversion, Ursache oder ausdrücklich unbekannte Ursache, Wirkung und nächster Schritt gehören in die Diagnose. Eine separate Projektion lohnt sich bei unabhängigen Lesern mit anderem Abfragebedarf, solange ein Neuaufbau aus den Ursprungsbelegen dieselbe Entscheidung liefert. Keine zweite manuell gepflegte Wahrheit und keine Rohprompts.

**Abnahme.** Ein neuer Leser ordnet eine ausgebliebene Wirkung ohne Chat der Anforderung und dem Versuch zu. Unlesbarer Wait, fehlender Dispatch und fachliche Ablehnung ergeben drei verschiedene nächste Schritte. Ein fremder Testmarker erscheint in keiner öffentlichen Diagnose. Fehlender Observer bleibt sichtbar.

## Acht Wechsel zwischen Phase 3 und Phase 4

| Beleg | Früher → später | Urteil über die Reichweite |
|---|---|---|
| Q1-G07 | PASS → FINDING | R15 widerlegt den sicheren Umgang mit fehlenden Fakten bei der Auswahl. Keine nachgewiesene unautorisierte Integration. |
| Q2-G14 | PASS → FINDING | Ledger bleibt korrekt begrenzt. Kill und Delay widerlegen die Folgerung einer einzigen Wirkung aus einer Buchung. |
| Q1-A11 | PASS → BLOCKED | C05 schützt den ursprünglichen Graphen. B09/B10 lassen die Übernahme geänderter Teilaufträge offen. |
| Q1-G03 | PASS → BLOCKED | Die HTTP-Kanten erlauben Überlappung. B15 misst keine reale Workerfolge. |
| Q2-G37 | PASS → BLOCKED | Technischer Abschluss und Demo bleiben getrennt. B01 hat keinen vollständigen Vergleich mit nur A2 entfernt. |
| Q3-P04 | PASS → BLOCKED | Versionsauswahl ist lesbar. R12 und R22 belegen keinen Manifestvergleich beider Modi nach Wiederaufnahme. |
| Q1-R08 | FINDING → BLOCKED | K12 bleibt belegt. core/lifecycle/README.md 18 beschreibt failed, repair-budget.ts 72–74 entscheidet nach Zusatzorder blocked. IssuerJournal lässt die kombinierte Identitätsprobe offen. |
| Q6-R05 | PASS → BLOCKED | Die Referenzbindung besteht. EvidenceRetry liefert keine korrelierte Zählung der tatsächlichen Agentenstarts. |
