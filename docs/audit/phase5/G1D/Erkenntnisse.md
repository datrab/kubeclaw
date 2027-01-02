# G1D · Wann trägt ein Test eine Freigabe?

1. **Vor dem Start festhalten, was bewiesen werden muss.** Zwei lokale Gate-Läufe mit jeweils drei positiven Provideraufrufen und null Tests zeigen, weshalb eine grüne Prozessmeldung keinen Pflichtfall belegt.
2. **Den fachlichen Endzustand unabhängig lesen.** Ein Timeout kann denselben Negativtest bestehen wie die beabsichtigte Ablehnung. Fehlergrund und ausgebliebene Nebenwirkung gehören zusammen.
3. **Die Zusage erhalten, die Prüftechnik hinterfragen.** Eine freigegebene Menge fachlicher IDs lässt sich einmal pflegen. Die Auswahl vor dem Start und die tatsächliche Nutzung danach bleiben zwei verschiedene Beobachtungen.

## Prüffrage und Widerlegung

Kann ein unabhängiger Agent allein aus Auftrag und Ergebnis entscheiden, ob genau A und B am gewählten Stand wirksam geprüft wurden? Aus D-115 in docs/decisions/test-gate.md, Z. 1173–1179 folgt zunächst nur eine Aussage über den expliziten Prozessmodus. Für A und B erwarte ich zusätzlich, dass A/A bei gleicher Zahl, ein alter Bericht und ein übersprungenes B die Abnahme sperren. Ein reiner Prozessauftrag muss dagegen ohne Fallbericht erfüllbar bleiben. Eine spätere Ablehnung durch den tatsächlichen Leser würde die Reichweite eines zu positiven Zwischenurteils einschränken.

Grundlage sind D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Die Fallbezüge unten meinen die jeweiligen Teamprotokolle. Keine Live-Aussage. F1 bleibt offen.
