# A15 · Nachtrag zu den lokalen Nachweisen

S1 · D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9` · Keine Änderung der neun Befunde.

**AC17-D · PRISM-LEASE-PROFILE-001.** Der im Bericht gestartete isolierte Helm-Lauf ist abgeschlossen. Helm 3.22.2, Original-CRD, Hilfstemplates und Werte des Kubeclaw-Charts, `helm template audit tmpdep/chart --set busterNamespaceBroker.enabled=true --set agentRole=buster`. Die 685 Zeilen der Ausgabe (SHA256 `2ee17d871f28f9f3f466e96fcfca25b524e56efb6f6c0b08007a69ae656eb1b0`) enthalten das Schema der spec ab Zeile 45, purpose 98, cleanupPolicy 164 und ttlSeconds 167. Null Vorkommen von capabilityProfile. Damit ist der Unterschied zum Aufruf auch im gerenderten Schema bestätigt. Admission, tatsächliche Zuweisung und Aufräumen bleiben BLOCKED.

**AC17-C und AC18-C.** Im breiteren Serverlauf sind die Prüfungen zum vertrauenswürdigen Eingang, zur Signatur und zum Ablauf von Sessions sowie zu Nonce, Zeit und Body erfolgreich. Die Ingestion-Proben zu Cleanup mit Wiederholung und ungültiger Aufbewahrungsfrist meldeten Fehler. Gesamtergebnis und Ursache offen.

**AC17-E · IFR-26-001.** In den ersten sieben Fällen des Backup-Tests drei positive Meldungen (Verbindungslücke, Offline-Prüfung mit ungültigem Aufruf, beschädigte Quellen) und vier Fehler (Zeitgrenze, Artefakt-IDs bei frischem Verzeichnis, Integritätsprüfung, Kapazitätsgrenzen). Die Zeitprüfung verlangt laut Testzeile 66 mindestens 29 und weniger als 40 Sekunden. Der ganze Fall lief über 53 Sekunden. Hohe Systemlast, keine verlässliche Ursachenfeststellung. Ein vollständiger Wiederanlauf bleibt BLOCKED.
