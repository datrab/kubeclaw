# S2 · Zweite Bewertung nach DT-Labs Engineering

Gültig für die bei [2d14a160](https://github.com/datrab/kubeclaw/commit/2d14a160922d04e8042367e531e5a6d3a261875c) vorliegenden 29 Pakete. Produktbasis D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Der Abschnitt R2 jedes Paketberichts ist massgeblich. Das Belegarchiv und Nachtrag-Linux.md dokumentieren frühere Versuche. Eine nachgeholte Probe ersetzt nur die konkret benannte Lücke. K-Werte werden je Paket und Kriterium gezählt. Mehrere FINDING-Werte können denselben Befund bezeichnen.

## Wie die Urteile zu lesen sind

- PASS erfordert eine prüfbare Wirkung oder bei reinen Strukturfragen einen vollständigen Abgleich des benannten Umfangs. Der Nachweis eines Dateieintrags reicht nicht für eine Laufzeitaussage. Eine nachgewiesene Ablehnung muss zum erwarteten Fehler und Endzustand passen.
- FINDING benennt eine belegte Abweichung. Wenn nur ein Teilschritt reproduziert ist, bleibt die nachgelagerte Auswirkung offen. Eine unbestätigte Hypothese wird nicht als Produktfehler gewertet.
- BLOCKED benennt die unbelegte relevante Wirkung. Dazu zählen fehlende Vergleichsmassstäbe, wenn sich aus der Messung allein keine vertretbaren Kosten ableiten lassen. Fristen im Test und deklarierte Limits sind keine Produktionsbudgets.
- N/A beschränkt sich auf sachlich nicht anwendbare Fragen. Ein fremder Verbraucher kann eine benötigte Eigenschaft belegen, ohne dass sein ganzes Paket geprüft wäre.

## Entscheidungen für einen möglichen Jobbetrieb

Die folgende Bewertung ist ein Vorschlag. Es wurde kein Job ausgerollt. Ein Prozesswechsel ist erst sinnvoll, wenn eine getrennte Fehler-, Ressourcen- oder Berechtigungsgrenze konkret erforderlich ist. Der Aufrufer behält die Verantwortung für eine nachvollziehbare Entscheidung. Eine erneute Zustellung ist kein zweiter fachlicher Versuch.

| Komponenten und belegte Wirkung | Entscheidung und einfachere Alternative | Abnahme vor Wechsel und Rückweg |
|---|---|---|
| A03-P004 · Die Zuordnung der Belege zu einem Kandidaten braucht den Selektor und die Bindung an den Versuch. Der Digest allein erkennt eine fachlich geänderte Auswahl nicht in jedem Schritt. | Bindung behalten, Endstandsregel klären. Nur eine gemeinsame Prüfung im bestehenden Abnehmer wäre einfacher als ein weiterer Manifestdienst. Ein pauschaler Vergleich mit dem letzten Commit kann aber frühere gültige Modulstände ausschliessen. | Zwei Module mit gemeinsamem und gestaffeltem Stand, neue und wiederaufgenommene Läufe durchspielen. Vorhandene Manifestversionen mit dem gespeicherten Modus lesbar halten. |
| A03-P007/008/010/011 · Beispiele, Schemas und Vorlagen zeigen unterschiedliche Teile der Auflösung. Der Resolver ist der reale Übergang, gerade bei fehlendem Profil und ungültigem Port. | Beispiele im Checkout und nur tatsächlich verwendete Vorlagen im Job bereitstellen. Keine Kopie der Registry für Tests. Zusammenlegen nur bei gleicher Eingabe, gleicher Fehlerwirkung und gleicher Zuständigkeit. Ein reiner Schemaerfolg würde die fehlenden Verbraucherbezüge übersehen. | Für jedes Beispiel Quelle, Ziel und erwartete Ablehnung vergleichen. Bei abweichendem Ergebnis alten Resolver und zugehörige Vorlagenversion gemeinsam zurücknehmen. |
| A03-P009 · Ein übersprungener Pflichtfall kann als Erfolg durchgereicht werden. Die Annahme eines Plans garantiert auch keine Annahme als Remote-Job. | Ergebnisregel am bisherigen Entscheidungsort berichtigen und die Zielgrenze vor Versand prüfen. Ein zusätzlicher Prüfdienst würde den Konflikt zwischen Fakten und Entscheidung wiederholen. Keine automatische Aufteilung ohne Regel zur Gesamtwertung. | Für dieselbe Planidentität passed, failed, skipped und missing sowie 1024/1025 Knoten testen. Beim Wechsel keine doppelte Ausführung und keine Freigabe bei unklarer Pflichtabdeckung. |
| A03-P012/013 und A05-P002 · Ein Worker bearbeitet einen Versuch. Falsche Generation und Auftraggeber werden geprüft. Die Dauer kann trotzdem widersprüchlich sein. | Gemeinsames Envelope und Executor behalten, fachliche Entscheidung beim Verbraucher. Die Zähler und Zeitbasis vor Wiederverwendung explizit festlegen. Pro Provider ein eigenes Abbruch- oder Statusprotokoll würde die Wiederaufnahme vervielfachen. | Denselben Auftrag lokal und isoliert mit Erfolg, spätem Ergebnis, verlorenem Kontakt sowie Abbruch vor und nach Persistenz prüfen. Neuzuteilung erst nach Klärung des letzten Owners. Version des bestehenden Journals erhalten. |
| A05-P001 und A04-P024 · Gleiche NRI-Binärdateien und gestoppte Nachkommen sind getrennte Nachweise. Benutzer-Namespace und Testprozess bilden keinen produktiven Host ab. | Den Lock beim nativen Build behalten. Ob der Host-Helfer bei Jobs weiterhin nötig ist, bleibt VERIFY. Die direkte Prozessgruppe ist einfacher, wenn sie alle geforderten Grenzen erfüllt. Ein Pod-Ende beweist keine rechtzeitige Bereinigung vor dem Endergebnis. | Nur bei gleicher Zählersemantik, Prozessisolation und belegter Bereinigung den Hostpfad ablösen. Auf demselben Kernel Gruppen und cgroups vergleichen. Vorherigen Hoststand nur für dafür zugelassene Versuche weiterverwenden. |
| A04-P010/018/019/021 · Artefaktzugriff, kanonische Bytes und SDK-Quellen werden von mehreren Lesern geteilt. Ein Deklarationsfehler kann trotz vorhandener Ausgaben auftreten. | Gemeinsamen Reader und feste Referenzfälle bewahren. Doppelte Deklarationsaufrufe und rein selbstvergleichende Tests erst nach Ersatz durch einen unabhängigen Beleg streichen. Ein weiterer Dienst für JSON-Konvertierung wäre eine zusätzliche Ausfallstelle ohne eigene Laufzeitgrenze. | Festen Bytevektor, echten Disk-Store und abgebrochene Historie im Vergleich halten. Bei Abweichung vor dem Schreiben stoppen, alte Bytes und Leser unverändert behalten. |
| A04-P026 · Vier echte Streams bleiben bei erneutem Versand nach Coordinator-Neustart getrennt. Vor dem Socket kann der Resolver trotzdem blockieren. | Atomare Deduplizierung für unabhängige Empfänger behalten. Direkte Aufrufe innerhalb eines Prozesses sind dort einfacher, wo kein unabhängiger Empfänger und kein Wiederanlauf nötig ist. Keine neue Queue je Job. | Ende-zu-Ende-Frist vom Resolver bis zum Receipt prüfen. Bei unklarem Write über Schlüssel und Stream abgleichen. Alte Leser bis zum abgeschlossenen Abgleich erhalten. |
| A15-P002/008/023 · Domain, Projektion und Editor haben verschiedene Verantwortungen. Manche Editoränderungen erreichen den Speicher nicht. | Lokale Transformation und atomare Dokumentänderung behalten. Eine zweite Domainlogik im Editor oder ein Job pro Knoten würde konkurrierende Regeln und zusätzliche Übergaben schaffen. Browserausführung nur bei messbarem Isolationsbedarf abtrennen. | Abgelehnte und gespeicherte Änderungen bis Reload und Restore prüfen. Änderungen zuerst mit der bisherigen Revision vergleichen und den vorhandenen Wiederherstellungspfad behalten. |
| A15-P014 · Die gespeicherte Generation hängt von Referenzzeit und Evidenz ab. Halbierung und Zeitstempelvergleich verändern die fachliche Wirkung. | Der konkrete Score benötigt einen Entscheid vor Regelwechsel. Weder ein zusätzlicher Zeitplan noch eine neue Projektion pro Job sind dafür nötig. Auftragsübergreifend das freigegebene Profil samt Version referenzieren. | Alte und neue Projektion auf demselben Snapshot mit äquivalenten Zeitangaben und Widerruf vergleichen. Keinen vorhandenen Verlauf stillschweigend neu berechnen. |
| A15-P016/028 · Persistenter Claim, Bridge, Worker und unabhängige Entscheidung sind unterschiedliche Übergänge. HTTP-Fehler werden auf dem Rückweg zusammengefasst. | An Control als Besitzer des Zustands festhalten. Einen separaten Prozess für isolierbare Browser- oder Workerlast erst bei konkretem Nutzen einsetzen. Ein Ersatz der Bridge durch Direktaufrufe wäre nur bei gleicher Rechte- und Fehlergrenze vereinfachend. | Stopp während der Profilabfrage, Wiederanlauf nach unbestätigtem Upload und 404/503 vor Retry prüfen. Bei Rückkehr laufende Claims einzeln abgleichen und bestehende Belege weiterverwenden. |
| A19-P005/009/011/012/015/017/027 · Einzelheiten und Alternativen in den sieben R2-Berichten. Die Arbeitskopien belegen konkrete lokale Eingaben, keine Identität zweier ausgelieferter Images. | Bindung im Build erhalten. Rollenspezifische Images gegen ein gemeinsames Image vergleichen, bevor ein zusätzlicher Imagezweig gepflegt wird. Compiler und Paketauflösung nicht je Auftrag duplizieren. | Gleiche Abnahmefälle, Fehlerdiagnosen, Erneuerungskosten, Download- und Startzeit sowie Rollback pro Digest vergleichen. Der frühere Digest bleibt der Rückweg. |

Bei allen Optionen bleiben die bestehende Rechtevergabe, der Umgang mit unbestätigten Ergebnissen und die Wiederherstellung über Prozessgrenzen eigenständige Abnahmepunkte. Ein KEEP bezieht sich nur auf die genannte Funktion und ist keine unveränderte Freigabe ihrer Fehlerpfade.


## Vergleich mit der ersten Bewertung

Die Zellen zeigen die Anzahl der Kriterien vor und nach der Neubewertung. Die letzte Spalte nennt jede geänderte Einstufung. Die Begründung steht im jeweiligen Paketbericht.

| Paket | PASS | FINDING | BLOCKED | N/A | Änderung |
|---|---:|---:|---:|---:|---|
| [A03-P004](A03-P004.md) | 8 → 7 | 4 → 4 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A03-P007](A03-P007.md) | 8 → 7 | 4 → 4 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A03-P008](A03-P008.md) | 8 → 7 | 4 → 4 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A03-P009](A03-P009.md) | 7 → 6 | 5 → 6 | 0 → 0 | 0 → 0 | K09 PASS → FINDING |
| [A03-P010](A03-P010.md) | 9 → 9 | 3 → 3 | 0 → 0 | 0 → 0 | unverändert |
| [A03-P011](A03-P011.md) | 8 → 7 | 3 → 3 | 0 → 1 | 1 → 1 | K09 PASS → BLOCKED |
| [A03-P012](A03-P012.md) | 9 → 8 | 3 → 3 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A03-P013](A03-P013.md) | 9 → 8 | 3 → 4 | 0 → 0 | 0 → 0 | K05 PASS → FINDING |
| [A04-P010](A04-P010.md) | 7 → 7 | 2 → 2 | 0 → 0 | 3 → 3 | unverändert |
| [A04-P018](A04-P018.md) | 7 → 5 | 5 → 5 | 0 → 1 | 0 → 1 | K08 PASS → N/A, K09 PASS → BLOCKED |
| [A04-P019](A04-P019.md) | 8 → 6 | 4 → 5 | 0 → 1 | 0 → 0 | K05 PASS → FINDING, K09 PASS → BLOCKED |
| [A04-P021](A04-P021.md) | 10 → 9 | 1 → 2 | 0 → 0 | 1 → 1 | K05 PASS → FINDING |
| [A04-P024](A04-P024.md) | 8 → 8 | 3 → 4 | 1 → 0 | 0 → 0 | K10 BLOCKED → FINDING |
| [A04-P026](A04-P026.md) | 8 → 6 | 3 → 6 | 1 → 0 | 0 → 0 | K04 PASS → FINDING, K08 PASS → FINDING, K09 PASS → FINDING, K10 BLOCKED → PASS |
| [A05-P001](A05-P001.md) | 12 → 11 | 0 → 0 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A05-P002](A05-P002.md) | 12 → 11 | 0 → 0 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A15-P002](A15-P002.md) | 12 → 10 | 0 → 0 | 0 → 1 | 0 → 1 | K06 PASS → N/A, K09 PASS → BLOCKED |
| [A15-P008](A15-P008.md) | 12 → 11 | 0 → 0 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A15-P014](A15-P014.md) | 7 → 6 | 5 → 5 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A15-P016](A15-P016.md) | 9 → 7 | 3 → 5 | 0 → 0 | 0 → 0 | K07 PASS → FINDING, K08 PASS → FINDING |
| [A15-P023](A15-P023.md) | 7 → 5 | 4 → 4 | 1 → 3 | 0 → 0 | K08 PASS → BLOCKED, K09 PASS → BLOCKED |
| [A15-P028](A15-P028.md) | 9 → 9 | 3 → 3 | 0 → 0 | 0 → 0 | unverändert |
| [A19-P005](A19-P005.md) | 11 → 10 | 0 → 1 | 1 → 1 | 0 → 0 | K07 PASS → FINDING |
| [A19-P009](A19-P009.md) | 11 → 10 | 0 → 1 | 1 → 1 | 0 → 0 | K07 PASS → FINDING |
| [A19-P011](A19-P011.md) | 11 → 10 | 0 → 1 | 1 → 1 | 0 → 0 | K07 PASS → FINDING |
| [A19-P012](A19-P012.md) | 11 → 10 | 0 → 1 | 1 → 1 | 0 → 0 | K07 PASS → FINDING |
| [A19-P015](A19-P015.md) | 12 → 6 | 0 → 4 | 0 → 2 | 0 → 0 | K02 PASS → FINDING, K07 PASS → FINDING, K08 PASS → BLOCKED, K09 PASS → BLOCKED, K11 PASS → FINDING, K12 PASS → FINDING |
| [A19-P017](A19-P017.md) | 12 → 11 | 0 → 0 | 0 → 1 | 0 → 0 | K09 PASS → BLOCKED |
| [A19-P027](A19-P027.md) | 11 → 10 | 0 → 1 | 1 → 1 | 0 → 0 | K07 PASS → FINDING |
