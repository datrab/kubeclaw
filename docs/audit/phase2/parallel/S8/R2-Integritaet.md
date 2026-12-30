# S8 Runde 2 · Integrität und Belegzuordnung

**138/138 Berichte am jeweiligen Belegcommit und am fixierten Strangstand inhaltsgleich.** Zwei Abweichungen zwischen der K-Zuordnung lokaler Befunde und den Originalurteilen in S1. Das erweiterte [Integritätsregister](integrity.csv) enthält unverändert die 215 Altzeilen und anschliessend alle 138 neuen Zeilen, einschliesslich der beiden ursprünglichen Bewertungen. Bewertungsänderungen bleiben Vorschläge im S8-Abweichungsregister.

## Soll und Prüfschnitt

- Basis 7c07daa1c9af1c3225fdb651c5def62c90726156 · [Vorgaben](https://github.com/datrab/kubeclaw/blob/7c07daa1c9af1c3225fdb651c5def62c90726156/docs/audit/CHECKLIST.md). Originalzuteilungen S1–S5 aus docs/audit/phase2/auftraege/ an 0c5d2ddde4bd783cf0aba57eba541213c237a7cd.
- Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Voriger S8-Abschluss ba7f6e2972aaeea6eed6bd9d5abb22028da866b9. S8-R1 wird nur für die Gesamtsummen übernommen.

| Strang | Fixierter Stand | Gruppenprüfung bzw. geprüfter Status |
|---|---|---|
| S1 | 858f3252cdd54deff4ac4f05b171067a333e0d1f | 8893255bf5f58531de0dca3a09a3ec8100722fcf |
| S2 | 025aade606b2e9e41bb994a9978f2ccbdacb247a | 76deba751459c84ced85e59a234818536356473d |
| S3 | 6365dedba6bcc09f759143ab95ec4ff4910613fe | b509fb2d630f133c184d0645e667b24479a2b0eb |
| S4 | d9ebc467c157ef745e41eb07796194eab8c9a0a1 | c5402159dbcec8bc6af5f4ac8e8a10eb2967586f |
| S5 | dc6a8d168dfff28da3448d7649a97500b85dfcbc | 06aeca73d08490b9ee1a6288c1f9c9151e47507d |

| Strang | Pakete | Dateien | Einheiten | Belegcommits | PASS | FINDING | BLOCKED | N/A | Lokale P1/P2/P3 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| S1 | 28 | 129 | 28 | 9 | 161 | 114 | 60 | 1 | 0/13/1 |
| S2 | 28 | 136 | 28 | 11 | 237 | 95 | 0 | 4 | 1/10/4 |
| S3 | 28 | 131 | 28 | 7 | 164 | 123 | 48 | 1 | 2/13/0 |
| S4 | 27 | 137 | 27 | 1 | 198 | 102 | 0 | 24 | 2/13/4 |
| S5 | 27 | 137 | 37 | 11 | 225 | 71 | 5 | 23 | 1/17/8 |
| Neu | 138 | 670 | 148 | 39 | 985 | 505 | 113 | 53 | 6/66/17 |
| Gesamt | 353 | 1’907 | 363 | 119 | 2’382 | 1’236 | 468 | 150 | — |

Originalzähler vor S8-Vorschlägen. 1’656 neue, insgesamt 4’236 K-Zellen. Weder offene Nachweise noch Vorschläge aus S6 sind hier umgebucht.

## Prüfung je Paket

1. **S8-R2-I1, Grundgesamtheit.** Die ID-Mengen aus packages.csv, den fünf Auftragslisten, den fünf lokalen packages.csv und den fünf status.json stimmen für A09 und A21 überein. Jede ID und jeder Pfad genau einmal. A09 umfasst 15 Pakete mit 117 Dateien, 7’283 Zeilen und 383’195 Bytes. A21 umfasst 123 Pakete mit 553 Dateien, 2’313’796 Zeilen und 85’341’387 Bytes. Zusammen 2’321’079 Zeilen und 85’724’582 Bytes. Geprüft wurden je Paket auch Fokus, Modus, Einheitenzahl, Vorgänger und Prüfkatalog. Dateizahl und Summen aus dem lokalen Inventar entsprechen dem Soll pro Paket. Die ersten elf Inventarfelder einschliesslich OID, Klassifikation und Zuordnung stimmen. Konsumenten, Abhängigkeiten und Belegpfad sind eingetragen.
2. **S8-R2-I2, Produktbindung.** Der lokale Pfadbestand aus R1 wurde neu mit den 3’896 Modus/OID/Pfad-Tupeln der Basis verglichen. Node 24.24.0, pro Verzeichnisebene Git-Reihenfolge mit Schrägstrich für Unterverzeichnisse, binäre OIDs, Baummodus 40000. Rekonstruierter Root ed0a3973006d3eae9af490a58d2c426bcb603e4b stimmt mit progress.json und phase2/delta.md überein. Zusätzlich Dateiabfrage über GitHub direkt an D. Der Integritätsprüfer verglich 261 weitere Pfade über die Blob-ID der Dateiabfrage mit Zeilenfenster 1–1, die Hauptprüfung bestätigte die 408 GitOps-Dateien und P109. Alle 670 Pfad/OID-Paare stehen jeweils gemeinsam auf einer Zeile ihres Berichts. Die Identitätsprüfung allein belegt keine fachliche Wirkung.
3. **S8-R2-I3, Review.** Für jeden Strang GitHub Compare von Basis, jeweiligem Belegcommit und Gruppenprüfstand zur fixierten Spitze. Alle 39 Belegcommits sind Vorfahren. Pro Paket entspricht review.commit dem evidence_commit. Für alle 138 Berichte an beiden Ständen Inhalt und Git-Blob gleich. Der Vergleich schützt den vorliegenden Stand, eine zwischenzeitliche und vollständig zurückgenommene Änderung ist damit nicht ausgeschlossen. Die fünf Gruppenstände unterscheiden sich zur jeweiligen Spitze nur in status.json sowie bei S2 in den beiden Bearbeitungsregistern. Alle Pakete haben Prüferbezeichnung, Umfang, CROSS_CHECKED und einen Restverweis. S4 verweist bei allen 27 Paketen auf ein gemeinsames Prüfprotokoll mit tatsächlich wiederholten und ausgelassenen Schritten. Kein neues Reviewobjekt enthält ein separates author-Feld. Diese Lücke aus R1 bleibt bestehen. Die persönliche Unabhängigkeit lässt sich aus Rollenbezeichnungen nicht beweisen.
4. **S8-R2-I4, Register am Beleg.** Alle vier CSV je Belegcommit abgerufen und die zugehörigen Paket-, Datei- und Befundzeilen mit der Spitze verglichen. Kein Unterschied in den Befundzeilen. Bei S2 nur status bzw. review an 28 Paketen und 136 Dateien auf CROSS_CHECKED fortgeschrieben. S1, S3, S4 und S5 führen die CSV als REVIEWED und die Gegenprüfung separat. Bei 13 der 39 Belegstände sind in der jeweiligen Strangspitze zusätzliche Vorgangszeilen für A09 und A21 enthalten. Im Vergleich der auf A09/A21 gefilterten lokalen Vorgangszeilen ausschliesslich Ergänzungen, keine verlorenen Zeilen. Keine technische VERIFIED-Aussage aus der Gegenprüfung ableiten.
5. **S8-R2-I5, K-Vektoren.** Je Bericht alle expliziten K-Urteile in Reihenfolge K01 bis K12 extrahiert, einschliesslich Tabellen und Kurzform. Je zwölf eindeutige Positionen. Alle 110 vorhandenen Kriterienvektoren und 82 vorhandenen blocked-Listen stimmen. S1 hat keine Vektoren, S1 und S2 keine gesonderte blocked-Liste pro neuem Paket. 113 BLOCKED betreffen 57 Pakete, davon 27 in S1, 26 in S3 und vier in S5. Alle fünf kumulierten Kriterienzähler stimmen mit R1 plus R2. Bei S4 ist checked_files die geprüfte Zahl, files die Zuteilung. Bei S2 sind Q003 und Q005 aus R1 Bestandsbefunde. Die 89 neuen lokalen IDs sind eindeutig.

## Zwei Registerkonflikte und Zuordnung von Mehrfachwirkungen

Beide Konflikte liegen bereits am Beleg 7c6c90b8445dc1af2475f49aa89edd36f515fdaf vor. Sie sind keine nachträglichen Berichtsänderungen.

- [S1 A21-P008](https://github.com/datrab/kubeclaw/blob/7c6c90b8445dc1af2475f49aa89edd36f515fdaf/docs/audit/phase2/parallel/S1/A21-P008.md) · S1-A21-P008-F02 nennt K10, der Bericht führt K10 PASS nur für die unabhängige Inventar- und Vergleichsprobe B/C. AC-E meldet 15/16. Der Bestandstest an Zeile 67 löscht ein bereits fehlendes Nova-Feld und erwartet trotzdem eine Ablehnung. Den belegten Bestandsfehler mit eigenem Geltungsbereich verknüpfen, damit ein Export von K10 den fehlgeschlagenen Kontrollfall nicht als bestanden übermittelt.
- [S1 A21-P016](https://github.com/datrab/kubeclaw/blob/7c6c90b8445dc1af2475f49aa89edd36f515fdaf/docs/audit/phase2/parallel/S1/A21-P016.md) · S1-A21-P016-F01 nennt K02, im Bericht K02 BLOCKED. Vollrender und Buster-Übernahme erklären den Stand nicht vollständig. Eine nachgebildete Auswahl von 40 plus neun Prism-Dokumenten reproduziert die Bytes. Der fehlende eindeutige Exportvertrag ist als Problem benannt. Die tatsächliche historische Befehlsfolge bleibt offen. Beides beim Zusammenführen getrennt erhalten.

**S8-R2-I6.** 373 der 505 FINDING-Zellen sind über die gleichpaketige check-Spalte allein nicht ableitbar, verteilt auf 101/81/85/61/45 Zellen je Strang. Darunter 94 Bundles mit gemeinsamen Befunden und ohne neue eigene ID sowie A09-P012 mit zentralen Q-Verweisen. Alle 542 ausgeschriebenen Vorkommen von Sx-Axx-Pyyy-Fnn und alle 43 Q-Verweise in den 138 Berichten lösen auf. Das bestätigt das Vorhandensein der Ziele. Die sachliche Tragweite jeder Verknüpfung folgt daraus nicht. Je K-Zelle Mehrfachbezüge mit Geltungsbereich exportieren. Im Register steht secondary_or_shared_K für die indirekt zugeordneten Zellen, nicht für automatisch fehlende Befunde.

**Offene Vorgänge.** Die sechs einschlägigen IDs stimmen in issue-links.csv der Basis und scripts/docs-reader/data/open-issues.json auf D mit Status open überein. Alle sechs sind in der Vereinigung der 27 lokalen Vorgangszeilen enthalten. Erstgebiet und Ausgangsstatus stimmen, Restprüfung ist je Zeile eingetragen. S4 führt lokal nur die drei A21-Vorgänge. Beide nichtleeren issue_id-Felder neuer Befundzeilen sind lokal verknüpft. DELIVERY-PREP-001, DELIVERY-BLUEPRINT-001 und DELIVERY-REFS-001 betreffen erlaubten bzw. verweigerten Projektzugang, Eignungsentscheidung und Abruf derselben Revision aus einem frischen Worker. GITHUB-7, DOC-AP03-GITOPS-001 und DELIVERY-CUTOVER-001 betreffen Ergebniszuordnung zu Images, gesunden Sync derselben Revision und Rückweg nach Umstellung. [GitHub #7](https://github.com/datrab/kubeclaw/issues/7) beim Abruf offen, updated_at 2026-12-29T14:01:31Z. Kein Fehlerbeweis allein durch Offenstatus. Q004 und Q014 sind zentrale P1 zu A09-P012, Q010 und Q011 betreffen Kompatibilität. Q038 in A21-P002 betrifft einen Nachlauf. Q021 verweist auf A02-P002. Diese IDs nicht als neu zählen.

## S8-R2-I7 · Elf Prüfeinheiten von A21-P109

Für P109 wurde die vollständige Datei scripts/external-helm-authority-snapshots.json von D im GitHub-Connector gelesen und im V8-Isolat geparst. Eine Neuformatierung mit zwei Leerzeichen und LF am Ende ergibt dieselbe Zeichenfolge. 20’411 Zeilen, elf fortlaufende Abschnitte. Pro Abschnitt Feldanfänge F, Verweise R, Kontextanfänge C, Pfadzeilen P, Felder mit Versionsabweichung V und Kontexte mit ausschliesslichem Präfixtreffer W nachgezählt. Alle 66 Einzelwerte stimmen mit der S5-Tabelle überein.

| Zeilen | F | R | C | P | V | W |
|---|---:|---:|---:|---:|---:|---:|
| 1–2000 | 53 | 826 | 0 | 0 | 52 | 0 |
| 2001–4000 | 26 | 1508 | 0 | 0 | 12 | 0 |
| 4001–6000 | 4 | 1844 | 0 | 0 | 4 | 0 |
| 6001–8000 | 10 | 1582 | 0 | 0 | 10 | 0 |
| 8001–10000 | 83 | 369 | 0 | 0 | 38 | 0 |
| 10001–12000 | 89 | 340 | 0 | 0 | 67 | 0 |
| 12001–14000 | 4 | 5 | 273 | 272 | 4 | 22 |
| 14001–16000 | 0 | 0 | 286 | 286 | 0 | 17 |
| 16001–18000 | 0 | 0 | 285 | 286 | 0 | 9 |
| 18001–20000 | 0 | 0 | 286 | 285 | 0 | 22 |
| 20001–20411 | 0 | 0 | 58 | 59 | 0 | 5 |

1. Ein einzelner Parse hält über Abschnittsgrenzen hinweg die 269 Felder und 1’188 Kontexte zusammen. Alle 6’474 IDs verweisen auf vorhandene Kontexte, alle Kontexte werden benutzt. Beginn eines mehrzeiligen Objekts und dessen path können in verschiedenen Abschnitten liegen.
2. Für alle 15 Profile die Version je Feld aus dem zugeordneten Chartobjekt mit der Chart-Zielrevision der neun Bootstrap-Dateien oder der direkten Inventarbindung verglichen. Bei direkter Bindung liefern scripts/deploy-argocd.sh und scripts/deploy-cilium.sh zwei Versionen, weitere vier stammen gemäss directExternalChartBindings in scripts/docs-configuration-inventory.mjs aus versions.json. Neun Profile mit 187 betroffenen Feldern. Dies belegt abweichende Versionsbezüge, keine 187 falschen Laufzeitwerte.
3. Für jeden Kontext die zentrale Zeile mit Index min(2, line−1) betrachtet. Alle Vorkommen von matchedPrefix gegen eine nachfolgende Fortsetzung aus ASCII-Buchstabe, Ziffer oder Unterstrich geprüft. Bei 75 Kontexten ausschliesslich längere Bezeichner. 227 Kanten aus 34 Feldern betroffen, kein betroffenes Feld verliert alle Treffer. Die Suche line.includes(candidate) in scripts/vendor-external-helm-authorities.mjs erklärt die Abweichung. Eine Textübereinstimmung ersetzt kein Rendering.
4. Die fünf ausgewiesenen Abweichungen der ausgewählten Werte in den Zeilen 641, 10698, 11098, 11927 und 12055 an den betroffenen D-Quellen gegengeprüft. Alloy setzt für /run/promtail DirectoryOrCreate. Vier Image-Digests in PostgreSQL, Redis und Tailscale weichen ab. Die zwei zusätzlichen Argo-Schlüssel sind in der direkten Wertequelle vorhanden. Diese Registerprobe hat weder alle Archive neu entpackt noch einen unabhängigen Vollbau des Generators durchgeführt. Sie belegt die interne Abdeckung der Abschnitte und die oben genannten Quervergleiche.
