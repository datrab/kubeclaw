# G1D · Wann trägt ein Test eine Freigabe?

1. **Vor dem Start festhalten, was bewiesen werden muss.** Zwei lokale Gate-Läufe mit jeweils drei positiven Provideraufrufen und null Tests zeigen, weshalb eine grüne Prozessmeldung keinen Pflichtfall belegt.
2. **Den fachlichen Endzustand unabhängig lesen.** Ein Timeout kann denselben Negativtest bestehen wie die beabsichtigte Ablehnung. Fehlergrund und ausgebliebene Nebenwirkung gehören zusammen.
3. **Die Zusage erhalten, die Prüftechnik hinterfragen.** Eine freigegebene Menge fachlicher IDs lässt sich einmal pflegen. Die Auswahl vor dem Start und die tatsächliche Nutzung danach bleiben zwei verschiedene Beobachtungen.

## Prüffrage und Widerlegung

Kann ein unabhängiger Agent allein aus Auftrag und Ergebnis entscheiden, ob genau A und B am gewählten Stand wirksam geprüft wurden? Aus D-115 in docs/decisions/test-gate.md, Z. 1173–1179 folgt zunächst nur eine Aussage über den expliziten Prozessmodus. Für A und B erwarte ich zusätzlich, dass A/A bei gleicher Zahl, ein alter Bericht und ein übersprungenes B die Abnahme sperren. Ein reiner Prozessauftrag muss dagegen ohne Fallbericht erfüllbar bleiben. Eine spätere Ablehnung durch den tatsächlichen Leser würde die Reichweite eines zu positiven Zwischenurteils einschränken.

Grundlage sind D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Die Fallbezüge unten meinen die jeweiligen Teamprotokolle. Keine Live-Aussage. F1 bleibt offen.

## D1 · Pflichtfälle und tatsächliche Assertions

**Beobachtung.** In tests/verification/reliability/project-source-fixture.mjs:34–54 stehen api/ui-exists neben einem Prozessauftrag. Die Routine kürzt den regulären Fixturepfad vor dem Gate. Erst die erweiterten lokalen Kontrollen T03 E08-V2zero/V3zero erreichen run.succeeded ohne api.mjs und ui.mjs. Die Existenzprüfung in V2ctrl/V3ctrl stoppt am ersten Gate. skills/buster/plugins/direct-command/src/provider.js:193–202 zählt vertragsgemäss einen Befehl. skills/nova/core/test-gates/remote-result-authority.ts:144–161 schützt im blockierenden JUnit-Modus gegen null ausgeführte Fälle. E08-C08-J sperrt reine Skips. C08-skip akzeptiert zwei Erfolge trotz übersprungenem A2. E08-smoke belegt zwei Materialisierungen, keine Pipelineausführung.

**Schluss.** Ein Zähler kann leere Arbeit erkennen. Auch eine korrekte Zahl unterscheidet weder A/A von A/B noch einen Test ohne wirksame Assertion. Die fachliche Aussage muss von der Erwartung bis zu einem beobachtbaren Merkmal reichen. Ein Provider darf seinen eigenen Sollumfang nicht aus seiner Ausgabe rekonstruieren.

**Vorschlag und Abnahme.** Beim Feature die freigegebenen ACs, Fall-IDs, Varianten, Pflichtstatus und erwartete Wirkung versionieren. Nur die Auswahl für den konkreten Auftrag einfrieren. Je Pflichtpaar genau ein gültiges Endurteil des massgeblichen Versuchs verlangen. Weitere Versuche bleiben separat sichtbar. A/B grün, A/A, leer, B fehlt, B übersprungen oder nur angekündigt jeweils gesperrt. Mit gültigem A/B bleibt ein optionaler Skip sichtbar und unschädlich. Eine explizit deaktivierte optionale Funktion erzeugt keine Pflicht. Für einen reinen Prozessauftrag genügt D-115. Zusätzliche Fallbindung lohnt erst bei Fallzusagen. Wenn ein beobachteter Ergebnisvergleich dieselbe Abweichung ohne Framework-IDs erkennt, genügt die fachliche ID. Zu jeder riskanten Assertion eine gezielte falsche Wirkung bei gleicher Fallzahl anbieten. Sie muss genau am erwarteten Messpunkt auffallen.

### L16 · Ersatz des Paritätsurteils

scripts/check-suite-parity-ledger.mjs:18–21 vergleicht zwei deklarierte Zahlen und separat die beiden ID-Mengen. Z. 45–50 verlangen vorhandene Belege pro Eintrag. Ohne Einträge greifen diese Regeln nicht. E08-p11/p11b gelingen, p10/p01 scheitern, p00 gelingt trotz deklarierter Eins. Unit verwirft 1/0, Visual verwirft doppelte IDs und fehlende angegebene Pfade, akzeptiert aber eine leere Belegliste. Die fehlenden Originalquellen in unitMissing und visualMissing verhindern den Normalstart. Synthetische Leserproben belegen keine Migration.

Für den Neubau den Entscheid über Vollständigkeit ersetzen. Eine unabhängige Freigabe verlangt A. Nur A mit genau einem passenden lesbaren Wirkungsbeleg besteht. Ohne Quelle blockieren, bei leer/leer, doppeltem A, falschem Inhalt oder fehlendem Beleg keine Parität. Ablehnungen bei einseitigem Verlust, dokumentierte Rückstellung und Wechsel der Autorität erhalten. Eine Rückstellung erfüllt keinen Pflichtfall. Vor einer Umschaltung aktuelle CLI-, npm-, CI-, manuelle und archivierte Verbraucher mit demselben Satz vergleichen. Bei Differenz bleibt die letzte bestätigte Quelle massgeblich. Kein Ersatz ist damit schon abgenommen.

## D2 · Identität, Frische und unabhängige Rücklese

**Beobachtung.** skills/nova/plugins/project-summary/src/summary.ts:132–153 bindet Revision, Run, Policy und Digests. E08-AC2final/AC3final und AC2both/AC3both verwerfen inkonsistente Modul- bzw. Policyänderungen. Demgegenüber liest E08-C08-old drei bestandene Fälle aus einer unveränderten Datei ohne aktuelle Testproduktion. E08-d2/d3 wiederholen das Problem. Ein stabiler Digest beantwortet die Inhaltsfrage, das Erzeugungsereignis bleibt ungeklärt.

**Gegenprobe vom Empfänger.** tests/verification/reliability/delivery-manifest-gate-reference.test.mjs:17–39 sichert einen erfolgreichen Import. Bei fehlender, doppelter oder medienfalscher Referenz in v2 und v3 verlangt der Test genau einen erfolgreichen Manifestzugriff, passenden Fehler, kein Ergebnis und bytegleich erhaltenen Store. Die Eindeutigkeit greift vor dem Ergebnislesen in skills/nova/plugins/remote-test-gate/src/evidence-adapter.ts:19–50. Diese Regression behalten. Auch check-junit-executed-required.mts:133–171 unter tests/verification/contracts prüft bis zum erneut geöffneten Graphen. Ein passender Entscheidungsdigest belegt weder neu ausgewertete Rohdaten noch eine externe Quittung. Der Testserver liefert für die Zustellung 404.

**Vorschlag und Abnahme.** Je Versuch ein leerer Ausgabebereich und Bindung an Auftrag, Stand, Plan, Run, Versuch, Fall und Ergebnisinhalt. Am Leser geänderte AC, fremden Run, liegen gelassene Datei und grüne Hülle mit rotem Pflichtdetail einzeln abweisen. Frische, inhaltlich identische Bytes dürfen bestehen. Ein Zeitstempel allein scheitert an kopierten Dateien. Bei Wiederaufnahme erst die bestätigte Zuordnung lesen. Zwei Importe desselben Ergebnisses ergeben einen logischen Eintrag. Zusätzliche Quittungen nur bei einer unabhängigen Empfangsgrenze. Ohne Wiederverwendung oder Prozesswechsel genügt ein isolierter Aufruf mit direkter Rückgabe. Bei unklarer Persistenz keine erneute Schreibwirkung auslösen.

## D3 · Ablehnung, Abbruch und Reparatur

**Beobachtung.** T03 E09-t1–t3 zeigen, dass in check-project-compiler.mts auch ein Timeout ohne Ausgabe die Negativprüfung erfüllt. E09-r1–r3 zeigen dieselbe Verwechslung bei einem geworfenen Callbackfehler. Die bessere Kontrolle steht in tests/verification/reliability/nova-dispatch-retained-authority.test.mjs:49–66. Fehlendes und beschädigtes Objekt haben verschiedene Codes, der Aufrufzähler bleibt bis zur Wiederherstellung unverändert. Z. 83/93 akzeptieren dagegen auch den Fehler des unerwünschten Callbacks.

**Folge.** contracts/pipeline-test-gate/v1/src/gate-decision.ts:39–50,85–119 und E08-missing/red zeigen dieselbe Reparaturanforderung bei fehlender und fehlgeschlagener Coverage. Q003 braucht getrennte Verantwortung. Bei Q005 ist das positive Knotenflag von der Freigabe zu trennen. E08-noAttempt/warn gegenüber noAttemptV2/warnV2 zeigen die Sperre durch v2 bei unvollständiger Pflichtdeckung. E08-doneSkip betrifft einen abgeschlossenen Knoten mit übersprungenem Ergebnis. Ein positives Flag beweist keinen Agentenstart. Die Buster-Stage in skills/nova/plugins/buster-quality-gate/src/stage.ts:27–49 kann früher zurückkehren.

**Vorschlag und Abnahme.** Statt beliebigem Fehler die fachliche Ursache und die ausgebliebene Wirkung prüfen. Gültig → genau ein Aufruf. Ungültig → erwarteter Code und null Aufrufe. Timeout, Signal, falscher Fehler und unerwarteter Callback dürfen niemals die Ablehnungsprobe erfüllen. Nach Wiederherstellung genau ein weiterer Aufruf. Erwartetes Scheitern separat gegen Grund und tatsächlichen Ausgang prüfen, unerwarteten Erfolg melden. Für die Freigabe gelten folgende Entscheidungen.

| Beobachtung | Entscheidung | Nächster Besitzer |
|---|---|---|
| Alle Pflichtwirkungen am gültigen Stand belegt | freigabefähig im geprüften Umfang | Nova liest die Belege |
| Gültiger Test widerspricht dem Soll | fachlich fehlgeschlagen | Forge nur bei eindeutigem Ziel und Reproducer |
| Test fehlt, ist veraltet, widersprüchlich oder übersprungen | Pflicht offen, keine automatische Produktkorrektur | Buster oder Testbesitzer |
| Vorgabe unklar oder widersprüchlich | Entscheidung offen | Anforderungsverantwortlicher |
| Start gescheitert, Timeout oder Cleanup unklar | blockiert, Wirkung gegebenenfalls unbekannt | Runner, vor Wiederholung Zustand lesen |

Nur bei einer rein lokalen, nebenwirkungsfreien Prüfung mit eindeutigem Rückgabetyp kann der separate Wirkungszähler entfallen. Diagnose mit Komponente, AC, Run, Versuch, Soll/Ist, Ursache, Auswirkung und nächster Prüfung abnehmen. Keine Rohprompts oder vertraulichen Nutzdaten. Prozesscode für Automatisierung behalten.
