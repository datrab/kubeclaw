# G1B · Wann trägt ein Ergebnis die fachliche Abnahme?

1. **Pro Pflichtanforderung muss ein unabhängiger Leser die erwartete Wirkung feststellen können.** Ein HTTP-Schritt kann mit 500 bestehen, wenn der Sollwert fehlt. Selbst vollständige Zähler und korrekte Digests schliessen diese Lücke nicht.
2. **Die geprüfte Arbeit muss dieselbe bleiben.** Auftrag, wirksames Soll, Kandidat, Ziel und Versuch gemeinsam binden. Ein Review kann gewechselten Code erkennen und dennoch eine falsche fachliche Antwort akzeptieren.
3. **Eine Sperre braucht einen Grund und einen zuständigen Empfänger.** Nur eine nachgewiesene Sollverletzung am richtigen Stand rechtfertigt eine Produktkorrektur. Ein abgelaufenes Profil, ein fehlender Test und ein Transportabbruch brauchen jeweils eine andere Reaktion.

## Prüfstand und Leitfrage

Kann der Empfänger bei gleichbleibenden IDs, Zählern und positivem Status zwischen richtiger und falscher Wirkung unterscheiden? Aus K10/K11, dem Pflichtplan in skills/nova/project/compiler.ts:56–113 und dem Abnehmer in skills/nova/plugins/project-summary/src/summary.ts:95–155 folgt unsere Gegenprobe. Bei unverändertem Auftrag und demselben Kandidaten nur die beobachtete Antwort wechseln. Das fachliche Urteil muss kippen. Ändert sich nur die Belegverfügbarkeit, muss die Abnahme aussetzen, ohne einen Produktfehler zu behaupten.

Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e sind in ihren jeweiligen Verzeichnissen identisch mit dem Auftragsstand. Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Statische Gegenprüfung und Auswertung vorhandener lokaler Versuche. Keine neue Pipelineausführung. E01-C02 scheitert vor Dispatch an fehlender Zuständigkeit für kubeclaw.lint.full. Der vollständige F1-Lauf bleibt offen.
