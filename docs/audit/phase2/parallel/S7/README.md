# S7 · Architektur und Konsistenz auf D

## Runde 5 · Verlustschutz beim Neubau · 01.01.2027

**731 von 731 parallelen Paketen zugeordnet.** 3839 Pfade, 1059 Einheiten, 3’255’075 Textzeilen, 8772 ursprüngliche Kriterien. Die neun zentralen Pakete bleiben ausserhalb. [Schlussurteile](schlussurteil.md) nennen den jeweils unabhängig geprüften Stand. Alle Zahlen unterhalb dieser Runde sind historische Zwischenstände. Vorschläge für einen kontrollierten Neubau, keine Architektur-, Betriebs- oder Löschfreigabe.

| Bestand | KEEP | IMPROVE | REFACTOR | REWRITE | REMOVE bedingt | VERIFY | Summe |
|---|---:|---:|---:|---:|---:|---:|---:|
| Bis R4 | 19 | 39 | 38 | 2 | 5 | 14 | 117 |
| A24 | 5 | 9 | 4 | 0 | 1 | 1 | 20 |
| Gesamt | 24 | 48 | 42 | 2 | 6 | 15 | 137 |

### Welche Funktionen leicht verloren gehen

- [Architektur](architektur.md) J31–36. Beim Wiederanlauf aus gespeicherten Modi rekonstruieren und Gleichheit prüfen. Bedienung ohne Drag und Identität über Zonen erhalten. Suchrechte vor Rangbildung anwenden. Auswahl und Aktionen am tatsächlichen Studio-Frame prüfen.
- [Legacy](legacy.md) L27–31. Umkehrbare Teilübergabe bewahren. Alter Einstieg nur bedingt entbehrlich. Der scheinbar leere Pfad tmp fliesst in die Paketauswahl ein. Getrennte Installationen bleiben für die aktive Prüfkette relevant.
- [Übergaben](uebergaben.md) P25–26. Persistierte Wirkung pro Versuch und wiederholbare Review-Inhalte getrennt prüfen. [Ursachen](ursachen.md) U23–28 und D16 ergänzen die negativen Gegenproben.
- Zwei lokale Gegenproben an D ergeben unterschiedliche Datenverluste. J34 betrifft den Baum eines Experiments, S7-AC19 die Zielübergabe des Pipeline-Adapters. In beiden Fällen vor Mutation oder Planerzeugung prüfen, bei Ablehnung ursprünglichen Stand erhalten. Ein gemeinsamer Core-Validator wäre ohne gemeinsamen Fachvertrag unbegründet.

### S7-AC21 · Prüfumfang und Leseschlüssel

[Revisionen](revisionen.csv) R5A Schritt 2 konkretisiert den älteren Ausschluss von A24. R5C HANDOVER ersetzt die damalige Pause und liefert die vier R5T-Pins. R5B ist der unveränderte Ausgang 79b9e537, geprüft war 2763dd4a. Produkt D unverändert. main 09a8fe8d2d75a5148c74cba195b39fff7728d0c5 separat. Katalog, Inventar, Gebiete, Paket- und Befundregister, issue-links, progress, Phase 1 insbesondere 1/2/5/8/9/10 und Phase 2 delta, 2.2.1, 2.23.1 an R4C als Kontext. Die früheren Phasen belegen keine heutige Ausführung.

| Prüfer und Quelle | A24-Pakete | Pfade | Zeilen | Einheiten | IDs | Fachbezüge |
|---|---|---:|---:|---:|---:|---|
| A · T01 | 001–004 | 11 | 6781 | 5 | 7 | 001/004 L27–28, 002/003 U23 |
| B · T02 | 005,008,011–013,017–019 | 15 | 6529 | 8 | 10 | 005/008/011/017 L29, 012 J32, 013 U25, 018/019 J33–34 U26 |
| Hauptagent · T03 | 006,007,009,010,014–016 | 12 | 683 | 7 | 6 | 006/007 L31, 009 L30, 010 L31, 014 J35 U27, 015 J36 L29, 016 U28 |
| A · T04 | 020,021 | 16 | 1530 | 2 | 9 | 020 J31 P25, 021 P26 U24, beide D16 |
| Gesamt | 21 | 54 | 15523 | 22 | 32 | 22 P2, 10 P3 |

Hauptagent verantwortet zusätzlich Gesamtprüfung, eigene Proben S7-AC18–20 und alle Schreibvorgänge. Dritter Subagent qa prüft ausschliesslich unabhängig. Die Original-AC inklusive konkreter Zeilen, Versionen, Befehle, Eingaben, Messungen und Grenzen sind jeweils über Paket und [abdeckung.csv](abdeckung.csv) am R5T-Pin Teil des Nachweises. Bei Kurzformen wie P015 AC-FLOW gilt A24-P015 im angegebenen Team. R5C HANDOVER enthält AC-Z-A24-011, AC-Z-PUCK und AC-Z-L25. Die Testforderungen in den Empfehlungen sind künftige Abnahmen.

**Reproduktion.** GitHub fetch_file und Python 3.12.16 mit csv.DictReader, json und Counter. R4C packages.csv für A03–24 gegen die beiden vollständigen Paketlisten auf Mengengleichheit, Eindeutigkeit und Pfadzahlen prüfen. Für A24 je Team anhand ID und Pfad mit inventory.csv verbinden, Modus, Bytes, Zeilen, OID und Blöcke vergleichen. D-Abruf je Pfad über Blob-SHA (ausserhalb T03 erste Zeile bzw. Base64), alle 54 gleich. Modus aus Inventaren. Für T03 alle zwölf Volltexte zusätzlich per git hash-object (2.56.1) bestätigt. P002 bildet zwei Bereiche einer Datei. Archivinhalt und Restore aus P004, keine erneute Tar-Extraktion durch S7. Keine Behauptung eines erneuten Komplettlaufs.

Je Statusobjekt CROSS_CHECKED, identischen Review- und Belegcommit und identischen Berichtstext an Beleg- und Lieferpin verlangen. Alle OIDs im Bericht, je K01–K12 mit criteria verglichen. [nachweise.csv](nachweise.csv) führt die Statuszeilen samt Klammern. 158 PASS, 93 FINDING, 1 BLOCKED, 0 N/A. Insgesamt 608 ursprüngliche BLOCKED in 303 parallelen Paketen. P011/K11 bleibt dort erhalten. Weder neue Vorschläge noch zentrale Projektionen eingerechnet.

[zuordnung.csv](zuordnung.csv) behält 1058 Zeilen und ergänzt 32 eindeutige Team-IDs auf 1090 inkl. Q039. Die 1089 parallelen IDs bezeichnen keine Anzahl unabhängiger Ursachen. Q013 und PRISM-SPIKE-BROWSER-PATH-001 sind bestehende Verweise. R2_R3_Berichtszeile_FremdID nennt weiterhin Berichtzeile und fremde Team-ID. Alle solchen IDs auflösbar. Die historischen relativen Importanalysen bleiben unverändert.

### Konsistenzprüfung aller 137 Vorschläge

Sämtliche früheren Empfehlungsabschnitte und Registerzeilen sind unverändert als Präfix erhalten. In den vier Fachdateien je eindeutige Überschrift zweiter Ebene mit J, L, P, U oder D und zwei Ziffern zählen. Kategorie aus Überschrift oder erster fett gesetzter Kategorie vor dem nächsten Unterabschnitt lesen. Die zusätzliche Importprobe AC9 bei D10 ist keine eigene nummerierte Empfehlung. Ergebnis lückenlos J01–36, L01–31, P01–26, U01–28, D01–16. Alle nummerierten Querverweise der Zuordnung lösen auf. Fachlich nach Zuständigkeit, beobachteter Wirkung und jeweils engerer Beleggrenze verglichen.

| Abgleich mit den älteren Empfehlungen | Auflösung oder offene Grenze |
|---|---|
| J01–04, J08–21, L08, L24–25, P08, P12–17, P21–22, U09, U12, U14–18 | Reproduzierbarkeit gilt für den gespeicherten Versuch. D kompiliert mit gespeicherten Modi neu und prüft den Graphen. J31 schützt genau diese Wirkung. P15 bleibt VERIFY für dynamische Änderungen. Ein Folgegraph braucht eigenen Elternbezug und explizite Invalidierung. Keine Änderung vergangener Versuche. |
| J05–07, J22–24, L04–07, L10–12, L15, L23, P01, P03–05, P07, P09–11, P18–20, U02–06, U08, U10–11, D03–04, D06, D09–10 | Reservierung, Quittung und Wiederanlauf sind unabhängig von Prozessort und Backend. SQL-Bereitschaft, gemessener Recall und vollständiger Restore sind drei eigene Aussagen. J35 bestätigt keinen Restore. Weder zusätzliche Dienste noch Jobs für jeden Agenten daraus ableiten. |
| J25–26, L01–03, L09, L14, L18–19, L22, P02, P06, U03, U07, U13, D01–02, D05, D07–08, D11–13 | Schmale Verträge schützen Rollenauswahl und Erweiterungen. D05/L25 prüfen Identität vor einer Map, J33–34 zusätzlich Struktur. L18/D13 und L29–31 sind vereinbar. Gemeinsame Sollversionen über versions.json und versions:sync/check für Pipeline-Images, reproduzierbare lokale Auflösungen je Verbraucher. Zweiter Sync ohne Diff, abweichendes Image sperrt. Keine zweite manuelle Versionsliste. |
| J27–30, L13, L16–17, L20–21, L26, P23–24, U19–22, D14–15 | Reader, Quellnachweis und Archiv getrennt halten. AC24-L schützt bestehende Routen. A23-P126/K11 scheitert an der Übergabe, die Werte dahinter bleiben ungeprüft. P129/K11 zeigt drei abgelehnte Ziele, keine Vollprüfung externer Inhalte. L26 bleibt VERIFY. L16 und L21 schlagen nur für Paritätsentscheid bzw. Operationsnachweis REWRITE vor. |
| U01, D05–06, P04, J26 und J32–36 | Präferenzgewicht, Erreichbarkeit, Auswahl und Nutzungsrecht haben verschiedene Besitzer. Der lokale Suchtest ohne Recall widerspricht dem nativen Fehlschlag nicht. Weder ein bestandener Demo-Lauf noch ein Fehler im Spike beurteilt den aktiven Studio-Pfad. |

**Verlustschutz trotz Legacy.** L02, L09, L14, L20, J27 und L27 betreffen nur das genannte Format, alte Hilfen, Resolverkopie oder Pflichtwege. Jeweils verbleibende Verbraucher einschliesslich dynamischer Registrierung, Exporte, Paketierung, CI und externe Nutzung durch den zuständigen Besitzer klären. Vor Verzicht Ersatz und Rückweg mit dem alten Pin nachweisen. P004 AC-02/03 zusätzlich als Regression sichern. scripts/tests/ops-bootstrap-environment-contracts.test.mjs 96–149 muss fehlende und leere Eingaben sowie spätes Scheitern unterscheiden. scripts/tests/python-environment-discovery.test.mjs 1496,1724 muss Tiefe und Heredoc-Zuordnung erhalten (Patch 4789–6583). Keine pauschale Übernahme des Patches.

**Historische Tests.** P020 AC-06/07 trennt 37/40 grüne historische Fälle, davon einen fachlich falsch grünen, von 22/22 aktuellen. Bei P25 fehlt der Import absichtlich. Englisch erreicht nach zwei Reads NOVA_VERIFIED_OUTPUT_IMPORT_REQUIRED, cs-CZ nach einem Read bereits DELIVERY_MANIFEST_INVALID. Den Unterschied prüfen. Aktive Abbruch- und Replay-Tests an drei Journalgrenzen behalten. package.json 188 und Metadatenleser scripts/docs-api-output-discovery.mjs 87–102 sowie scripts/tests/api-output-custody.test.mjs 357–365 vor Migration berücksichtigen. Externe Leser offen.

**Spätere Gegenbelege.** [S6 R6](https://github.com/datrab/kubeclaw/blob/4e717531bbf2f88e8560b75c6e3d901874f074ba/docs/audit/phase2/parallel/S6/README.md) ergänzt J03/J19/J24/U04. JSON-Empfängerwirkung je ID trotz Antwortverlust und Reservierung mit Fehlerquittung bei zwei Prozessabbrüchen bewahren. A15-P018/K06 zeigt Statusabgleich, keine Controllerwirkung. A15-P017/K06 verlangt jede DB-Referenz gegen die Objektkopie zu prüfen. A22-P101/K06 scheiterte bei 17.12 → 18.6 an pg_attver. Exakte Quell-/Zielpaare prüfen. L28 und J35 ändern diese Grenzen nicht.

**Historische Zuordnung und Zentrale.** Acht abweichende Paketbezüge aus R4C findings.csv gegenüber dem Teamstand belassen. S2-A19-P005-F01 → A19-P023, S2-A19-P015-F02 → A21-P113, S5-A19-P021-F01 → A22-P103, S1-A21-P004-F01/F02 → A21-P119, S1-A21-P008-F01 → A21-P110 und F02 → A22-P100, S5-A13-P016-F01 → A01-P001. T03-A23-P106-F04 lokal P4, zentral P3. Das ändert weder die Originalstelle noch den Umfang. [S8 R4](https://github.com/datrab/kubeclaw/blob/8f16505426be521eb5fa94f9da2a1a77c0634be0/docs/audit/phase2/parallel/S8/R4-Import.md) und R5C präzisieren Bezüge. T07-A22-P119-F01 und T10-A22-P117-F01 einmal als fehlenden Selektorvergleich prüfen. Bei gleichen Ports Labels variieren. Ein Vergleich gleicher Ausgaben und ein fehlendes Prozesslimit bleiben separate Fragen.

**Abnahmehypothese für neue Features.** Nova bindet Graphrevision, Ziel und Versuch. Forge liefert den spezifizierten Funktionsumfang und Unit-Tests, Echo prüft je Anforderung, Buster liest eine unabhängig fixierte Erwartung und beobachtet das öffentliche Ergebnis. Beispielsweise zweiten optionalen Prüfer hinzufügen, entfernen und während eines laufenden Versuchs neu zuordnen. Ohne Beitrag muss die Grundfunktion arbeiten. Fehlende Pflichtziele, Zyklen und fremde Quittungen vor Freigabe sperren. Unbetroffene Zweige dürfen weiterlaufen. Nach unklarer Speicherung erst rücklesen. Mengen, Fristen und Versionen deterministisch prüfen, fachliche Relevanz und widersprüchliche Ziele begründet beurteilen. Ein Agent ohne Chatverlauf muss Vertrag, Daten, Einstieg und Gegenprobe im Feature finden. Änderungen an fachfremdem Core, Zahl zusätzlicher Prozesse und doppelt gepflegter Regeln messen. Kein Vorgriff auf die Architekturentscheidung.

---

## Runde 4 · Übernahmeprüfung am 01.01.2027

**Wichtigster Befund für den Neubau.** Eine bestandene Prüfung kann die falsche Arbeitsmenge bestätigen. Prism übergibt bei doppelter Ziel-ID zwei Pfade an Buster und nur den letzten an Forge (L25). Im Beispiel werden zwei Entscheidungen derselben Stage akzeptiert (P22). Der Reader akzeptiert bei leerer Sollangabe null Seiten (U19). Das sind drei unterschiedliche Ursachen. In allen drei Fällen muss der Abnahmetest seine Erwartung unabhängig vom erzeugten Ergebnis kennen.

| Stand | Pakete | Pfade | parallele IDs | P1 | ursprüngliche BLOCKED | betroffene Pakete |
|---|---:|---:|---:|---:|---:|---:|
| Runden 1–3 | 577 | 3328 | 838 | 76 | 605 | 300 |
| A23 | 133 | 457 | 219 | 3 | 2 | 2 |
| Gesamt | 710 | 3785 | 1057 | 79 | 607 | 302 |

**1058 zugeordnete IDs** einschliesslich der zusätzlichen zentralen Q039. Keine Zahl unabhängiger Defekte. **117 Empfehlungen** aus 85 unveränderten und 32 neuen Vorschlägen. 19 KEEP, 39 IMPROVE, 38 REFACTOR, 2 REWRITE, 5 bedingte REMOVE und 14 VERIFY. Die folgenden älteren Abschnitte dokumentieren jeweils ihren damaligen Stand.

### Was bei einer Übernahme zuerst zu sichern wäre

1. **Daten und Wiederanlauf.** Alle drei A23-P1 betreffen Bedienung oder Datenverlust. P029/F03 in [J22](architektur.md) trennt einen Abbruch von erfolgreichem Rückbau und verlangt eine Eigentumsprüfung je PVC. P051/F01 und P064/F01 in J23 verlangen gemeinsam Frist, Quittung, konsistenten Restore und Weiterführung der Sammlung. [P18 und P21](uebergaben.md) ergänzen den ENV-Vertrag und den Stop vor Adapterstart. Das Beispiel bad in P18 betrifft AGENT_HELM_TIMEOUT. Für J23 ist die Dreierprobe entscheidend. Neustart vor ACK, nach ACK und während Löschung muss je genau den erwarteten Bestand ergeben.
2. **Bewährte Funktion.** [L22 und L24](legacy.md) bewahren die rechtearme Registrierung und die Effektquittung. J21 und J24 sichern Graphrekonstruktion und abgestufte Zustellung. P19 und P20 erhalten Budget und Antwortmodi. Bei einer Migration die jeweilige Negativprobe zusammen mit dem Positivfall portieren. Eine Liste nach Berechtigungen allein würde einen aktiven Provider verlieren. Eine Datei als universelle Ergebnisbedingung würde den Terminalmodus beschädigen.
3. **Dokumentation und Diagnose.** [U19–22 und D13–15](ursachen.md) unterscheiden Reader, unabhängige Zusatzprüfungen, Statusprojektion und historische Generatoren. R4C phase2/2.2.1.md AC24-L liefert Routen als bestehendes Soll. AC-Q039 aus phase2/2.23.1.md betrifft externe Quellziele. Beide Richtungen testen. Nur die in L20 und J27 eingegrenzten Pflichten zur Ablösung vorschlagen. Externe Nutzung, Parität und Rückweg bleiben Voraussetzung.

### Gegenprobe zum Zielbild

Anknüpfend an J01–20 und P14–17 eine zusätzliche Prüffunktion mit eigenen Verträgen, Beispiel und Tests in einer isolierten Kopie erproben. Nova würde den bisherigen Graphen mit Revision, Zielmenge und Versuch festhalten. Forge setzt den freigegebenen Funktionsvertrag einschliesslich Unit-Tests um. Echo beurteilt die Änderung je Anforderung. Buster erhält unverändertes Soll und prüft das beobachtbare Ergebnis von aussen. Kein Prüfer übernimmt den Erfolg eines anderen als Beweis. Diese Rollenverteilung ist eine Prüfhypothese.

- **Änderung im Lauf.** Zweiten unabhängigen Zweig einfügen, danach eine Abhängigkeit ändern. Frühere Versuche bleiben lesbar. Ein veralteter Vorgänger, doppelte Ziel-ID oder Zyklus sperrt den Wechsel. Betroffene Freigaben müssen neu nachgewiesen werden. Kein erneuter Versand eines bereits quittierten Effekts. Bei Unterbrechung vor dem Wechsel muss der alte Stand vollständig rekonstruierbar bleiben. Simultane Schreibbereiche und echte Parallelität sind offen.
- **Verantwortung.** Je Feature eine zuständige Stelle für Schema, Semantik und Fehler (SOLID). Versionsauswahl und gemeinsam benötigte Identitätsprüfung einmal definieren (DRY). Keine Vereinheitlichung fachlich verschiedener Normalisierer. Für optionale Beiträge die Grundfunktion ohne Registrierung nachweisen. Nur bei belegtem Isolations- oder Lastbedarf eine zusätzliche Prozessgrenze untersuchen (KISS, YAGNI). Zahl fremder Codeänderungen, Dienste, Prüfzeit und Speicher messen. Neue Funktionen sollen ohne fachliche Fallunterscheidung im Core auskommen.
- **Agentenwartung.** Ein Agent ohne Verlauf muss Quelle, aktive Auswahl, Ziel, Test und Fehlerreaktion aus dem Feature finden. Deterministisch prüfbar sind Mengen, Pins, Digests, Fristen, Berechtigungsentscheidung nach gegebener Regel und Versuchszustand. Widersprüche im Soll und fachliche Auswirkung einer Änderung benötigen Beurteilung. Ungeklärte Fälle mit Beleg und eigener Entscheidung offenlassen. Keine automatische Rückkehr zu Legacy-Pfaden.

### S7-AC17 · Umfang und Reproduktion

Auftrag R4A, Zentrale R4C, Produkt D, Ausgang c7e1a578a24b25b354b1e780207fe8ce49a8fe7e. Vollständige Pins in [revisionen.csv](revisionen.csv). R4Tnn steht für docs/audit/phase2/parallel/Tnn/ am jeweiligen A23-Pin aus HANDOVER.md. README, CHECKLIST, HANDOVER, progress.json, delta, 2.2.1, 2.23.1 und Register unter docs/audit an R4C. Phase 1 Abschnitte 1, 2, 5, 7, 9 und 10 dienen als Kontext. Frühere Prüffragen und issue-links.csv sind keine aktuellen Laufbelege. main 09a8fe8d und Nachlauf sind ausgenommen. Keine A24-Pakete, keine zentralen Änderungen.

| Arbeit | Pakete | Dateien | Einheiten | Zeilen | Team-IDs | Empfehlungen |
|---|---:|---:|---:|---:|---:|---|
| A · T01–03 | 14 | 31 | 221 | 325229 | 28 | L19–26 |
| B · T04–06 | 50 | 164 | 99 | 141814 | 77 | J21–30 |
| Hauptagent · T07–10 | 69 | 262 | 127 | 135808 | 114 | P18–24, U19–22, D13–15 |
| Gesamt | 133 | 457 | 447 | 602851 | 219 | 32 |

Nur der Hauptagent schreibt. Dritter Agent review prüft unabhängig. Die temporäre Ausführungsumgebung fiel zwischenzeitlich aus. Die Arbeitskopie wurde aus den gepinnten Abrufen neu aufgebaut. Kein Prüfer ausgefallen. Keine Live-, CI-, Nova- oder Deploymentausführung.

**Reproduktion mit GitHub fetch_file und Python 3.12.16 (csv.DictReader, json.loads, Counter).** Aus R4C packages.csv und inventory.csv nur area=A23 wählen. T01–10 an den Statuspins über id bzw. path verbunden auf Eindeutigkeit, Paket, Anzahl, Zeilen, Bytes der Pfade, Blöcke, OID und Modus vergleichen. Pro Pfad fetch_file(ref=D,start_line=1,end_line=1) und die zurückgegebene gesamte Blob-SHA vergleichen, für Archive Base64 verwenden. Alle 457 stimmen, Modus 100644 in beiden Inventaren. Der Dateiabruf selbst liefert keinen Modus. Die vollständige Inhaltsprüfung der 602851 Zeilen stammt aus den fixierten Fachberichten. Keine erneute Vollausführung aller Ursprungstests.

Pro Statusobjekt status und review.result CROSS_CHECKED sowie review.commit gleich evidence_commit verlangen. Bericht an beiden Revisionen textgleich vergleichen, sämtliche Inventar-OIDs im Bericht suchen und zwölf criteria zählen. 133/133 gleich, 457 OID-Bezüge, 1596 Kriterien mit 896 PASS, 694 FINDING, 2 BLOCKED und 4 N/A. Keine Umeinstufung. P126/K11 und P129/K11 getrennt in U21 und L26. Die 607 ursprünglichen Sperren aus [nachweise.csv](nachweise.csv) zählen die K-Schlüssel einschliesslich früherer Berichtsauswertungen. Die historische Statusspalte in abdeckung.csv allein ist dafür unvollständig. Keine Verrechnung laufender S6/S8-Vorschläge.

**Leseschlüssel.** [abdeckung.csv](abdeckung.csv) nutzt für A23 die Paketzeile in R4C, das gesamte Statusobjekt mit Klammern, den vollständigen Bericht und die Zeilen der Teamregister. Die historische Spalte R2_R3_Berichtszeile_FremdID führt für A23 auch explizite Verweise auf bekannte fremde Pakete an R4C (73 Berichte, 61 verschiedene IDs). Kontext allein bestätigt keine gemeinsame Ursache. 15 Pakete ohne eigene T-ID sind in den Funktionsabschnitten genannt. [zuordnung.csv](zuordnung.csv) bewahrt je Team-ID Originalpriorität, Originalstatus und fachlichen Bezug. Ausnahme Q039 direkt aus R4C findings.csv:1095. T03-A23-P106-F04 ursprünglich P4, zentral P3. Keine zweite Buchung normalisierter Quellen.

**Drei weitere zentrale A23-Bezüge** bleiben als Kontext in R4C findings.csv:9,10,17. Q008 wird durch P043-A bestätigt, dependsOn erwartet Modulschlüssel. Q009 in P014-D demonstriert den Ablauf der Beispieldaten am Folgetag, keinen Validatorfehler. Q016 in P012 ist durch contracts.md:11–14 historisch eingeordnet. Der fehlende separate Observer-Befehl ändert diese Einordnung nicht.

---

## Historischer Stand bis Runde 3

**Runde 3 · Welche Funktion darf ein neuer Core nicht verlieren?** Bei einer Wiederaufnahme muss sich feststellen lassen, für welchen Arbeitsstand eine Freigabe erteilt wurde. In den lokalen Tests blieb ein Beschluss an seine Wait-ID gebunden (P14). Dagegen kann ein in sich stimmiger Bericht eines anderen Laufs eine lokale Prüfung bestehen (U17). Die unabhängige Abnahme braucht daher neben dem Bericht ein vorab festgelegtes Soll. Die dynamische Änderung eines laufenden Graphen bleibt offen (P15).

**Entscheidungsbedarf aus Runde 2.** Nova benötigt eine belastbare Zuordnung zwischen Modulstand, Integrationsstand und Prüfergebnis (J10–J13). Beim Rückweg fehlt runtime-code.json in der Stagingliste (U10, AC11). Die 306 gespeicherten Rollenmanifeste sind bytegenau ihren Quittungen zugeordnet. Ältere Pfade bleiben teils aktive Quellen. Vor jeder Bereinigung sind Rückkehrziele und Abhängigkeiten je Rolle zu klären (L10–L12, AC10).

| Umfang | Pakete | Pfade | Befund-IDs | davon P1 | BLOCKED | betroffene Pakete |
|---|---:|---:|---:|---:|---:|---:|
| A03–A08 und A15–A20 | 215 | 1 237 | 327 | 25 | 355 | 145 |
| A09 | 15 | 117 | 27 | 0 | 6 | 4 |
| A21 | 123 | 553 | 62 | 6 | 107 | 53 |
| A10–A14 | 67 | 573 | 167 | 26 | 38 | 24 |
| A22 | 157 | 848 | 255 | 19 | 99 | 74 |
| Gesamt | 577 | 3 328 | 838 | 76 | 605 | 300 |

Die Zahlen stammen aus den drei nachstehenden CSV-Registern an den jeweiligen Fixständen. Das sind Paketkriterien und Befund-IDs, keine Zahl unabhängiger Defekte. In Runde 2 entfallen 85 der 113 zusätzlichen BLOCKED auf 42 der 102 Bundle-Pakete. Die Unterschiede zwischen Restore, lokalem Render und Kapazitätsmessung sind in [ursachen.md](ursachen.md) vor AC8 erklärt. S7 rechnet keine späteren technischen Nachprüfungen anderer Stränge ein.

## Register und Geltung

| Register | Aussage |
|---|---|
| [Revisionen](revisionen.csv) und [Abdeckung](abdeckung.csv) | BASIS = Auditbasis, D = Produkt, S1–S5 = Runde 1, R2S1–R2S5 = Runde 2. Bericht, Zeilen, Reviewcommit und Beleg-IDs je Paket |
| [Zuordnung](zuordnung.csv) | 838 eindeutige Register-IDs, darunter Q003 und Q005 aus S2. 291 mit vertiefter Zuordnung einschliesslich aller 76 P1. Einzelbeleg bedeutet keine Zusammenführung in S7, keine Aussage über Einzigartigkeit |
| [U01–U18 und D01–D12](ursachen.md) | Gemeinsame Ursachen, ähnliche Symptome mit anderen Besitzern und echte Doppelungen |
| [L01–L18](legacy.md) | Migration, verbliebene Leser, inaktive Hinweise und konkurrierende Betriebswege |
| [J01–J20](architektur.md) und [P01–P17](uebergaben.md) | Abweichende Urteile, Zuständigkeit, Wiederverwendung, Abnahmekriterien und Rückweg |
| [Offene Nachweise](nachweise.csv) und [Importkanten](importe.csv) | Kriteriumsgrenzen je Paket und begrenzte statische Strukturprüfung |

Pfade Sx/ stehen für docs/audit/phase2/parallel/Sx/ auf dem betreffenden Stand. Status- und Befundregister liegen jeweils direkt dort. Produktpfade verweisen auf D. Mehrere Bereiche hinter einem Pfad gehören zur selben Datei, vorhandene Links springen zum ersten. Die ID ist der Schlüssel zwischen den Listen. Die Einträge enthalten zuerst den Quell- und Berichtsbefund, nach dem Entscheidungswort den Vorschlag samt noch zu erbringender Gegenprobe. Keine Fremd-ID wurde umnummeriert. Q006 und Q017 sind ausschliesslich historische Hinweise aus BASIS findings.csv:7,18. Deren Abgleich steht in L03. R2Sx/ bezeichnet dasselbe Strangverzeichnis am zweiten Fixstand. A09 und A21 sind dort zu lesen. Die Spalte R2_R3_Berichtszeile_FremdID nennt über beide Erweiterungen explizite Fremd-IDs mit Fundzeile in 135 Berichten. Davon entfallen 106 Berichte mit 17 verschiedenen Fremd-IDs auf Runde 2 und 29 Berichte mit 29 verschiedenen Fremd-IDs auf Runde 3. Alle 46 verschiedenen Fremd-IDs sind in zuordnung.csv aufgelöst. Die bisherigen Quellstände bleiben erhalten. Weitere BASIS-Hinweise Q004, Q010, Q011 und Q014 stehen in docs/audit/findings.csv:5,11–12,15 und wurden über R2S1/A09-P012.md:24–32,44–58 eingeordnet, ohne sie als neue Strangbefunde zu zählen.

## Prüfbasis und Gegenproben der ersten Runde

BASIS docs/audit/CHECKLIST.md:1–32, HANDOVER.md:1–56, phase1/10.md:1–55 mit Verweisen auf Kapitel 1–9 und phase2/delta.md:1–16 trennen Architekturgeschichte, Quellen und Laufbelege. Die Paketauswahl folgt areas.csv:4–9,16–21, packages.csv:2–741 und inventory.csv:2–3897. A09 und A21 folgten in Runde 2. Mitgelesene Tests und Verbraucher anderer Gebiete bleiben bei ihren Besitzern.

**S7-AC1 · Vollständigkeit.** Aus der Basis nur A03–08 und A15–20 selektieren, nach Paket-ID mit den fünf status.json verbinden. Soll genau ein Datensatz, status und review.result beide CROSS_CHECKED, identischer Berichtstext an review.commit und Fixstand, jede Inventar-OID im Bericht. Ist 215/215, 1 237 Pfade. Pro S1–S5 jeweils 44/46/43/42/40 Pakete und 60/66/64/65/72 Befundzeilen. Textvergleich über GitHub, keine Neuausführung der 215 Pakete. Ein OID-Treffer bestätigt die Referenz, keine fachliche Eigenschaft.

**S7-AC2 · Statusnormalisierung.** In 171 Fällen criteria positionsgetreu K01–K12 auslesen, sonst das Feld blocked, bei neun S1-Berichten ohne beide Felder die expliziten Kxx BLOCKED-Zeilen. 145 Pakete mit insgesamt 355 solchen Kriterien. Leeres blocked_laut_status in abdeckung.csv kann auch ein fehlendes Feld bedeuten. Massgeblich für diesen Abgleich ist nachweise.csv mit vollständigem Objektbereich. Die letzte Spalte enthält alle Zeilen mit dem Wort BLOCKED, auch historische Erwähnungen. CROSS_CHECKED ist keine technische Freigabe. Beispiel S2/A03-P004.md und S2/status.json ab Zeile 9 mit K09 trotz Gegenprüfung. Die Quellberichte enthalten die individuellen Versuche und Wiedereinstiege.

**S7-AC3 · GitOps (U02).** In einem isolierten V8-Kontext auf D scripts/gitops-continuous.mjs:57–76,78–97 jeweils nur export entfernen und die Funktion zweimal mit dem Ergebnis des ersten Aufrufs, leerem Anfangssatz, gitops/production/config.json und Repositorywert test aufrufen. Soll Kollision abweisen. Ist zweimal kubeclaw-prism-control-access gegenüber NOVA_GATEWAY_ACCESS_DUPLICATE. Kein Sync und keine Behauptung über eine reale Kollision.

**S7-AC4 · Gewicht (U01).** D skills/prism/preferences/index.ts:85–86 als unveränderten Rechenausschnitt in V8 mit score 1, lastEvidenceAt 1970-01-01T00:00:00Z und now 0, 180 und 360 Tage in ms auswerten. Soll gemäss docs/decisions/prism.md:103–106 dreimal 1. Ist 1, 0.5, 0.25. Keine Neuberechnung persistierter Snapshots.

**S7-AC5 · Testabdeckung (D01).** In D unter skills/common/plugins/*/tests/package-boundary.test.mjs die wörtliche Folge zweier durch Komma und Leerzeichen getrennter 'src/adapter.ts' zählen. Soll null doppelte Ziele. Ist 7 von 16 Dateien. Zusätzlich zu D01 treffen artifact-store, state-store und transport-publisher jeweils Zeile 4–5. Eigene Textbeobachtung ohne zugehörige weitere Befund-ID. Daraus folgt keine Anzahl fehlerhafter Produktmodule.

**S7-AC6 · Abhängigkeitsrichtung (J04).** In D die 79 .ts-Pfade der Gebiete A06–08 und A16 auswählen. Zeilenanfänge import oder export ausser type, relativen Literalpfad bis zum nächsten Anführungszeichen übernehmen, Punktsegmente auflösen, nur exakte Ziele in dieser Auswahl behalten. Leere Zielzeilen sind Quellen ohne Treffer. Für jede der 135 Kanten Rückerreichbarkeit prüfen. Soll keine wechselseitige Laufzeitabhängigkeit. Ist genau das Paar skills/nova/core/lifecycle/remediation.ts:3,40–44 und repair-budget.ts:3,33–39 im selben Ordner. Beide Funktionen werden tatsächlich referenziert. Kein Beleg für Initialisierungsfehler. Dynamische Auflösung, Aliasse, andere Gebiete und reine Typkanten sind damit nicht umfassend geprüft. Alle S7-V8-Proben liefen im bereitgestellten Isolat ohne ausgewiesene Engine-Buildnummer.

## Erweiterung der zweiten Runde

BASIS docs/audit/areas.csv:10,22 und packages.csv gemäss Spalte Basis_packages_Zeile. Je R2S1–R2S5 kamen 28/28/28/27/27 Pakete hinzu. Die 138 Einträge tragen jeweils CROSS_CHECKED in status und review.result. evidence_commit stimmt mit review.commit überein. Alle 138 Berichtstexte stimmten mit der jeweiligen Reviewfassung überein, alle 670 Basis-OIDs waren enthalten. Die 215 älteren Paketobjekte stimmen zwischen beiden Fixständen überein. Widersprüchliche Bewertungen bleiben bei ihren ursprünglichen Besitzern.

Für 110 neue Pakete wurde criteria ausgewertet, für 28 Berichte von R2S1 die Kxx-BLOCKED-Zeilen einschliesslich Tabellenformat. Neue Belege sind AC7 in [architektur.md](architektur.md), AC8, AC9 und AC11 in [ursachen.md](ursachen.md) sowie AC10 in [legacy.md](legacy.md). Die Importliste umfasst nun 223 Dateien mit 275 erfassten Kanten. Der Teilgraph der bisherigen 79 Dateien umfasst weiterhin 135 Kanten.

**Abschlussabgleich.** R2S3–R2S5 unverändert. S1 wechselte bis zum Kontrollabruf auf bf0c5d9805c8a8396517de6a4fb358690e7f08a7, S2 auf 20d28839ef64f9cb3b343143be6f2a8280f3d5be. Die 72 bzw. 74 berücksichtigten Paketobjekte und 74 bzw. 81 Befundzeilen blieben in diesen beiden Strängen identisch. Keine späteren Gebiete übernommen. Die unabhängigen Urteile stehen in [schlussurteil.md](schlussurteil.md).

## Wiederverwendung und offene Entscheidungen bis Runde 2

62 nummerierte Empfehlungen (37 bisherige und 25 zusätzliche). 6 KEEP, 22 IMPROVE, 24 REFACTOR, 8 VERIFY und 2 bedingte REMOVE. AC7 und AC9 enthalten untergeordnete Massnahmen zu J10 und L10. Kein REWRITE empfohlen. Bei den untersuchten Problemen lassen sich die unzureichenden Übergaben einzeln abgrenzen, während Graphpin, Leser für Altstände und Quittungen weiterhin gebraucht werden. Der Nachweis, dass ein Gesamtneubau diese Garantien einfacher erhält, fehlt. Keine dieser Empfehlungen ist eine Freigabe. Die folgenden Hypothesen bleiben offen.

1. **Ausführungskosten (J01, J05–J07).** Kurzlebige Agenten könnten Leerlauf reduzieren. Bei gleicher Graphrevision und Eingabe seriellen und parallelen Betrieb vergleichen. Geplante Stufen, tatsächlich gestartete Jobs, Pods, Versuche, Wiederholungen, Startlatenz p95, CPU-Sekunden, Speichermaximum und verwaiste Ressourcen getrennt erfassen. Keine Aussage zur Ersparnis ohne Messung. Ein zusätzlicher Broker oder Scheduler ist für diesen Vergleich nicht erforderlich.
2. **Wiederaufnahme (D03, J02–J04, L08).** Vor Integration Verlust der Antwort unmittelbar vor und nach der Quittung sowie Neustart zwischen Geschwisterresultaten testen. Für jede ID genau ein erklärbarer Zustand, keine alten Fakten nach Invalidierung. Diagnose mit Run, Stage, Attempt, externer ID, Ursache oder unbekannt, Wirkung und nächstem Abgleich. Keine Rohprompts. Unklarer Ausgang sperrt einen erneuten schreibenden Versuch.
3. **Erweiterung (L01–L03, J01, J08–J09, P01).** Eine zusätzliche unabhängige Prüfrolle mit eigener Registrierung und unveränderten bestehenden Rollen erproben. Fehlender optionaler Beitrag darf den Grundlauf nicht ändern. Ein fehlender Pflichtbeleg darf niemals als erfolgreiche Abnahme gelten. Gleiche Eingaben müssen dieselben deterministischen Entscheidungen ergeben. Fachliche Ausnahmen benötigen einen getrennten Reviewbeleg.
4. **Betrieb (L05–L07, P04–P05).** Vor Entfernung Verbraucher einschliesslich dynamischer Registrierung, Builds, externer Verträge, Profile und Rücksicherung nachweisen. Ein einzelner aktiver Altleser oder nicht wiederherstellbarer Bestand stoppt die Entfernung. Kein Produkt- oder Clusterzugriff für diese Laborproben in S7.

## Historischer Kontrollabruf der ersten Runde

Beim zweiten Abruf unterschieden sich die Köpfe, aber kein einziges der 215 ausgewählten JSON-Paketobjekte vom jeweiligen Fixstand. Vergleich nur der Paketobjekte, keine Übernahme späterer Berichte. Die nachstehenden Commits dienen ausschliesslich diesem Vergleich.

- S1 17b2bac86350525dbc84f213faf952c55d2d858d
- S2 ffcf63093836874a5fe92dd26eafa8262c68af09
- S3 019a7b25c2e6256b6161cd32a76214eca87d7b4a
- S4 ef8e5c33051bd7b4f136c53cde9fce8f859e0549
- S5 d070ce5c545132cce1389ec5075bdfb86d0b27ba

S7 verändert weder die Paketstände noch die Phase. Die unabhängige Prüfung bezieht sich auf den abschliessend gemeldeten Liefercommit.

## Runde 3 · Prüfumfang und Wiedereinstieg

R3Basis ist der Auftrag. R3S1–R3S8 und R3T01–R3T10 in revisionen.csv:14–32 fixieren die Eingangsdaten. R3Txx/ verweist auf docs/audit/phase2/parallel/Txx/ der A22-Branches, R3Sx/ entsprechend auf Sx/. Alle Produktpfade beziehen sich auf D in Zeile 3. R3S7 ist die übernommene Lieferung. Die Aussagen in den älteren Abschnitten gelten weiter für ihren jeweiligen Umfang. Die Importstichprobe in importe.csv wurde nicht auf den neuen Bestand hochgerechnet.

**S7-AC13 · Zuordnung.** abdeckung.csv und nachweise.csv:2–354 gegen die bisherigen Berichtspfade und evidence_commit der Eingangsstände abgleichen. Alle 353 Zuordnungen erhalten. Zeilen 355–421 ergänzen A10–A14, 422–578 A22. Je Paket status und review.result CROSS_CHECKED, review.commit gleich evidence_commit, Text am Belegcommit identisch zum fixierten Bericht. 1 421 Inventarzuordnungen mit OID im jeweiligen Text. Das ist eine Kontrolle der bestehenden Prüfungen, keine erneute Zeilenprüfung sämtlicher Produktdateien. In nachweise.csv beginnt der neue Bereich beim id-Feld. Für 210 Pakete liegt criteria vor, für 14 S3-Pakete wurden K01–K12 aus der Berichtstabelle gelesen. Im neuen Umfang 1 486 PASS, 964 FINDING, 137 BLOCKED und 101 N/A. Insgesamt 6 924 Originalkriterien. Für die Blockaden führen die angegebenen Berichtsstellen zu Voraussetzungen, Teilversuchen und Wiedereinstieg. Kein Umschreiben der Ursprungseinstufung.

- Teilprüfung A übernahm 67 Pakete. B übernahm T01–T05 mit 79 Paketen, 427 Pfaden und 123 Befund-IDs. Die Hauptprüfung übernahm T06–T10 mit 78 Paketen, 421 Pfaden und 132 IDs, die Querverbindungen, lokale S7-AC12 und alle Schreibvorgänge. Der dritte Prüfer kontrollierte Gruppen und Korrekturen unabhängig.
- zuordnung.csv:2–417 bleibt erhalten. Zeilen 418–839 enthalten 422 neue IDs, davon 102 vertieft. Die Spalte R2_R3_Berichtszeile_FremdID enthält für die Erweiterung 55 Paare aus Fundzeile und Fremd-ID in 29 Paketen für 29 auflösbare IDs. In den Empfehlungen bedeutet eine gemeinsame Nennung auch Gegenbeispiel oder Testlücke. Nur ausdrücklich gleichgesetzte Ursachen zusammenführen. Q001 und Q002 sind zentrale Hinweise aus R3Basis docs/audit/findings.csv:2–3 zu D12 und L16. Den Befund zur fehlenden Projektion vom Ablauf der Ausnahme unterscheiden.
- R3Basis docs/audit/issue-links.csv:28 und R3T01–T10 jeweils issue-links.csv:2 beschreiben einen offenen Vorgang DELIVERY-E2E-001. Für dieselbe Run-ID den genehmigten Digest über die tatsächlich eingesetzte Revision bis zu zwei externen Antworten mit verschiedenen Request-IDs verfolgen. U17 und P16 liefern Teilprüfungen. Weder ein Render noch ein positives Flag schliesst diese Kette. Kein Live-Versuch.

### Wirkung auf die 62 bisherigen Empfehlungen

Die bestehenden Entscheidungen bleiben als Vorschläge erhalten. 23 zusätzliche ergeben **85 nummerierte Empfehlungen** mit 13 KEEP, 26 IMPROVE, 30 REFACTOR, 12 VERIFY, 3 bedingten REMOVE und 1 REWRITE. L16 begrenzt REWRITE auf den Paritätsentscheid. Die positiven Vektoren bleiben erforderlich. Jede neue Empfehlung trennt D-Beobachtung, Vorschlag und noch ausstehende Abnahme. Eine vorgeschlagene Probe ist kein bereits erzieltes PASS.

| Bisherige Gruppe | Auswirkung der neuen Belege und Aufwand |
|---|---|
| J01–J09, P01–P08 | J14–J19 und P14–P15 konkretisieren Besitz, Dispatch und Bestätigung. Höchster Integrationsaufwand beim Versuch über mehrere Speichergrenzen. Zuerst lesend mit festem Journal prüfen, keine zweite schreibende Instanz. |
| J10–J13, U09–U13, P09–P13 | U14–U18 und P15–P17 trennen Graphrevision, Transport, fachliche Ablehnung und Abbau. Eine Korrektur des Runners ersetzt keine unabhängige Abnahme. Release-Rückweg U10 und P10 bleibt offen. |
| U01–U08, D01–D10 | D11–D12, J20 und L18 begrenzen Doppelpflege. Geringer Aufwand für feste Gegenvektoren, höherer Aufwand für gemeinsame SDK- und Policy-Versionen. Eigene Implementierung und unabhängiges Soll dürfen keine gemeinsame fehlerhafte Berechnung übernehmen. |
| L01–L09, L10–L13 | L14–L17 trennen konkurrierende Leser, historische Regression und überholte Prüfprogramme. Eine kleine Resolveränderung erfordert dennoch Bestandsinventar und Restore. Die Manifestbewertung AC10 und die alten Rückkehrziele bleiben unverändert. |

### Offene Entscheidungen gegen S6

R3S6/README.md:13–14,31–47 und results.csv:371,373,381,385,387 sind der Bezug für D1–D6. Die 38 PASS- und 11 FINDING-Vorschläge zu den damaligen 506 Blockaden sowie R3S8/Abweichungen.csv:2–16 bleiben separat. Die 605 in der Tabelle sind der ursprüngliche Bestand. Keine Übernahme gleichzeitiger Nachprüfungen.

- **D1 und D3.** J18, P14 und U18 benötigen einen überlebenden Versuch, Empfängerbeleg und Abbauzustand. A13-P004/K06 bleibt für den unbekannten Image-Push offen. Vor neuem Tag erst den bisherigen Digest am Ziel abgleichen. Lokale Dateiproben klären keine Speicherdauer.
- **D2.** J05, J19 und P17 beginnen bei der vorhandenen authentifizierten Laufzeit. A12-P004/K08, A12-P005/K08 und A13-P014/K08 lassen Kerneltrennung, Lease-Rechte und Zielbindung offen. Reine Parser benötigen keinen zusätzlichen Dienst. Getrennte kurzlebige Ausführung nur bei nachgewiesenem Ressourcen-, Lebensdauer- oder Isolationsbedarf vergleichen. Auch dann bleiben Identität, fachlicher Retry und Freigabe beim Auftraggeber zu klären. Messgrössen stehen unter Ausführungskosten.
- **D4 und D6.** P16–P17 und J16–J17 verlangen einen beobachteten Versuch, autorisierte Testdaten und getrennte Freigabe. Die Implementierung darf weder das Soll ersetzen noch unklare Ergebnisse in Erfolge umwandeln. A21-P002/K08 bleibt für die effektive Freigaberolle offen.
- **D5.** J15 und P15 unterscheiden erneute Auswertung gleicher Bytes und neue Beobachtung. A13-P015/K06 erfordert eine Entscheidung zur geänderten Laufzeitbeobachtung. Ein abweichender Digest muss nachvollziehbar bleiben.

**Änderungsprobe für Agenten.** Als offene Hypothese zu D11, J16, J20 und P16 eine neue Prüfrolle in der isolierten Vertragsmatrix ergänzen. SOLID verlangt hier einen austauschbaren Adapter mit unverändertem Aufrufer. DRY auf das Einlesen des Versionsstands anwenden. KISS und YAGNI durch null neue Dienste, null Änderungen an fremden Adaptern und keine zusätzliche Retry-Schleife prüfen. Geänderte Dateien, berührte Module und fehlende Diagnosen zählen. Bestehende Positivfälle müssen unverändert bestehen, unbekannte Rolle und fehlender Pflichtbeleg müssen eindeutig scheitern. Bei Abweichung die Erweiterung verwerfen und den bisherigen Stand erhalten.
