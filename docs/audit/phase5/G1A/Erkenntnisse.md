# G1A · Wann darf Nova fortsetzen?

1. **Vor einem erneuten Schreibauftrag muss Nova die Wirkung kennen.** Eine gebuchte Zusatzreparatur brachte im lokalen Abbruchversuch zwei Commits hervor. Ein bereits zugeordneter Merge lässt sich dagegen wiederfinden. Dieser Unterschied bestimmt, wann ein automatischer Wiederanlauf vertretbar ist.
2. **Parallelität beginnt beim Erzeugen des Graphen.** Der Projektcompiler hängt B an das Testende von A. Mehr Worker lösen diese Kante nicht. Getrennte Kandidaten können gleichzeitig entstehen, ihr gemeinsamer Zielstand braucht eine eindeutige Integrationsfolge.
3. **Ein geänderter Auftrag braucht eine neue Entscheidung über die Gültigkeit alter Ergebnisse.** Den gespeicherten Graphen für identische Eingaben erhalten. Bei geänderten Anforderungen die betroffenen Ergebnisse und Freigaben neu prüfen. Unbekannte Reviewfakten müssen als offene Entscheidung sichtbar bleiben.

Arbeitsstand · Die drei Registerprüfungen reproduzieren 2’125 Quellen, 776 Querverweise und 2’901 Zuteilungen. G1A umfasst 220 Befunde und 77 Querverweise auf 151 Varianten. Fachabgleich und unabhängige Prüfung laufen.
