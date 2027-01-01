# Q6 · Unabhängige Schlussprüfung

**Schlussurteil CROSS_CHECKED am festen Prüfcommit 726cdb8ca2d5628623c2a1fdf9b93be4eaf601b3.** Der abgegrenzte Q6-Bericht ist fachlich und rechnerisch zur Übernahme geeignet. Die ersten Prüfschritte und Zahlen unten betreffen ausdrücklich die Vorstände, der verbindliche Endstand folgt im letzten Abschnitt.

Die Prüfung verwendet den Inhaltsstand 26b2d0dfff79eefcb491a7e34579c6b29f739191 und das separat kontrollierte Delta d0a54297b53929c5786f8699b7ddd5c28273a0da. Gegenbasis 226fa30102ef3cfbda5de83f013ca83aad1663d9, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Die QA hat keine Fachurteile erstellt oder Register umgebucht. Eigene Rückprobe und Zwischenkontrolle siehe [Rückprobe](Rueckprobe.md) und [Zwischenstand](Zwischenstand.md).

## Rechenweg und Belegprüfung am Inhaltsstand

- GitHub-Vergleich zur Basis. 12 Commits voraus, gemeinsame Basis wie vorgegeben, 25 Dateien ausschliesslich unter docs/audit/phase3/Q6. 24 lokale Fachdateien einzeln über Git-Objektidentität verglichen. Status.md direkt am Pin gelesen, als vorläufiger Wiedereinstieg zu aktualisieren. Die 3’896 D-Dateien unabhängig per Blob-Header und Inhalt an inventory.csv geprüft.
- Python 3 mit csv.DictReader, Mengenvergleich und Gegenrechnung neben abgleich.py. Die Zuordnung der 740 Pakete ergibt 126 direkt, 26 über Fachkontext, 420 über Suchwege und 168 über den Bericht. Die 8’880 Schlüssel, 118 Änderungen einschliesslich Alt- und Neubewertung, 530 Restfragen, 238 N/A, 137 Empfehlungen und 1’147 bestehenden IDs sind mit den Quellregistern vereinbar. 68 Paketregistrierungen über Plugin-ID, Liste, ID und Modul sowie 297 historische Release-Objekte über Blob mit D abgeglichen.
- 83 verschiedene AC-Zuordnungen mit 406 Verweisen auf 208 Quelldateien, 67 unterschiedliche vorhandene Befund-IDs im Feld findings. 16 PASS, 65 FINDING, zwei BLOCKED. 996 K-Einträge mit 585 PASS, 328 FINDING, sechs BLOCKED, 77 N/A. Keine fehlenden IDs, ungültigen K-Präfixe, doppelten AC-Schlüssel oder unbelegten Pfade im Abgleich. Die Zählung benennt den dokumentierten Vertragsumfang und keine Vollständigkeit aller theoretisch möglichen externen Aufrufe.
- Alle 29’354 Vorwärts- und 1’014 Rückwärtspaare gegen den tatsächlichen Text an der jeweiligen D-Zeile geprüft, innerhalb der Richtungen eindeutig. 1’831 reine Zitate, 25 reine Codeverweise und 91 Pfade in beiden Sichten. Bei den Befehlen 348 gemeinsame, 132 frühere und drei nur heutige Schlüssel bestätigt. Alle ausgegebenen literalen Codeanker und Matrixnamen aus Umgebung.csv zeilenweise gegen D verglichen. Namenstreffer sind noch keine Wirksamkeitsprüfung.
- Korrekturen der Zwischenprüfung bestätigt. R01 hat gültige K05/K12, jeder Rolleneintrag AC und Owner. R03 behandelt die Entscheidung nach Prozessende, C02 die alte Option. Die Moduswahl steht im Einklang mit C01. Rollenbericht und Gesamtbericht beschreiben die Slice-Ablehnung nach den Dispatches korrekt.

## Zusätzliche Gegenproben

D26 und D27 mit Node 24.24.0 durch Import beider Konfigurationen bestätigt. Kein festes executablePath, Ports 4180 und 4173, beide ohne Serverwiederverwendung. D28 alle sieben SHA-256 über die Archivpfade nachgerechnet. D29 bestätigt 1’176 Objekte und neun vollständige Teilberichte neben acht unterbrochenen. D30 mit dem dokumentierten Direktaufruf des Konfigurationsinventars reproduziert. Der Abbruch nennt die geänderte Leserzeile bei busterNamespaceBroker.allowedPrefixes.

D31–33 statisch gegen Registrierung, Bereitstellung und Leser geprüft. Die Vorbedingungen unterscheiden sich tatsächlich, bei der Bereitstellung bleibt ein leerer Dateipfad durch den Nullish-Operator erhalten. D34 separat mit genau einer synthetischen Ready-Auswahl und lokaler Antwortfunktion an callNova geprüft. status liefert nur Lauf und Zustand. evidence lässt fehlende Zählergruppe passieren, verwirft ein leeres Objekt und übernimmt auch sechs formal gültige Zahlen mit source=4 und allen anderen Werten null. Das bestätigt die fehlende inhaltliche Gegenprüfung am Leser. Keine Aussage über reale Erzeuger oder die laufende Umgebung.

## Delta d0a54297b53929c5786f8699b7ddd5c28273a0da

Einziger geänderter Pfad gegenüber dem Inhaltsstand ist Grenzen.csv, Blob 4bd8061754b0d96f214fc1685dd67b1c57e7e2d5 lokal bestätigt. Alle direkten Referenzmengen für 87 priorisierte Befunde und 39 Vorgänge aus den Fachurteilen neu berechnet. 14 direkte, 62 kontextuelle und elf fachfremde Befundbezüge. Neun direkte, zwölf kontextuelle und 18 fachfremde Vorgangsbezüge. S2-A11-P013-F01 ist direkt R10 zugeordnet. 32 priorisierte Restfragen und sechs bedingte Entfernungen bleiben Kontext. abgleich.py erneut erfolgreich.

## Aussagegrenze

Die fachliche Kontrolle umfasst gezielte Gegenproben an den konkreten Verträgen. Die QA hat weder alle Phase-2-Läufe wiederholt noch selbst eine zweite Browserdistribution aufgebaut. Insbesondere sind die Abweichung vom Browserpin, die tatsächlichen Sitzungen und effektiven Rechte, externe Verbraucher, Antworten nach Verbindungsverlust sowie Betrieb und Wiederherstellung offen. Kein Nachweis einer Freigabe, Löschentscheidung oder Architekturwahl.

## Ergänzung aus der Rückprüfung

Bei der Gegenlesung der zusätzlichen Ops-Namen blieb OPS_MCP_URL als produktiver Leser ohne Markdown-Namensanker übrig. Die QA hat den fehlenden Bezug zurückgemeldet. Für die nachgetragenen Verträge wurden die beiden fehlertoleranten Ausdrücke und der Pflichtzugriff an D isoliert mit drei lokalen Wörterbüchern ausgeführt. Bei fehlendem Schlüssel liefern Shell und Supervisor dasselbe Standardziel, verify.py dagegen KeyError. Ein leerer Wert bleibt in allen drei Fällen leer, die synthetische Adresse bleibt unverändert. Gateway-Eintrag und Diagnoseclient wurden getrennt geprüft. Die Option steuert auch die Bereitstellung des Skripts. Die isolierte URL-Prüfung liefert für fehlend und leer ERR_INVALID_URL. Kein Verbindungsversuch.

## Endstand 726cdb8ca2d5628623c2a1fdf9b93be4eaf601b3

15 Commits seit der Basis, 25 Dateien ausschliesslich in Q6. Alle 24 Fachdateien erneut am GitHub-Blob abgeglichen. Status.md ist der unveränderte vorläufige Stand bis zum Protokollcommit. Gegenüber d0a54297 ändern sich Dokumentation, Rollen, Gebiete, Pakete, Quellen, Richtungen und README. D35–D39 schliessen die gemeldete Lücke. D39 berücksichtigt nun den bedingten Mount, R01/K12 den Widerspruch zwischen workspace.override im Runbook und workspace.overrideOnRestart im Deployment. Die tatsächliche Kontextwirkung bleibt BLOCKED.

Das eigene Prüfprogramm und abgleich.py bestätigen 88 Übergaben mit 427 Bereichsangaben zu 213 Dateien, 17 PASS, 69 FINDING und zwei BLOCKED. Bei 1’056 K-Werten ergeben sich 616 PASS, 347 FINDING, sechs BLOCKED und 87 N/A. Alle 740 Pakete erscheinen genau einmal mit stärkstem Bezug. 127 direkt, 26 über Fachkontext, 419 über Suchwege und 168 über den Paketbericht. Die vorliegenden 17 offenen K12 aus Phase 2 bleiben unverändert. Beide literalen Richtungen sowie die direkten Risikoverweise erneut bestätigt. Keine offene Korrektur der geprüften Unterlagen. Neue Nachweise für die fachlichen Restfragen und ein eigenständiger Auftrag für Folgephasen bleiben erforderlich.
