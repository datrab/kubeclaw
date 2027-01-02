# G2B · Was nach einem Abbruch noch gilt

1. **Schreibrecht am Ziel prüfen.** Eine neue Reservierung schützt den nächsten Besitzer erst dann, wenn der alte dort keine verspätete Änderung mehr durchsetzen kann. T05 E16 zeigt lokal den Endwert 2b nach Besitzer 2.
2. **Wiederherstellung am Leser abnehmen.** Nach Abbruch muss der letzte vollständige Stand mit allen referenzierten Objekten lesbar bleiben. Die Auswahl der Redis- und PostgreSQL-Versionen allein belegt das nicht.
3. **Den vollständigen Zielbaum prüfen und die bediente Rolle beobachten.** Drei Stagingbefunde betreffen denselben ausgelassenen Codebeleg. Der lokale Check stoppt den untersuchten Fehlstand vor dem Push. Ein fehlerhafter Live-Rollout ist damit nicht belegt.

## Prüfrahmen

Zwischenstand auf D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Kann ein berechtigter Leser nach Antwortverlust genau den bestätigten Stand wiederfinden? Ein verspäteter Schreibzugriff, eine fehlende aktive Referenz oder eine Antwort aus einer anderen Rolle widerlegen die jeweilige Zusage. Die Auswahl der Zielarchitektur bleibt Phase 6 vorbehalten.
