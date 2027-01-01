# Q3 · Unabhängige Gegenproben

Audit 226fa30102ef3cfbda5de83f013ca83aad1663d9, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Keine Freigabe. Die Prüfung der Fachberichte folgt getrennt.

## Ausgangslage

Git-Blob-IDs für progress.json, phase2/delta.md, packages.csv, inventory.csv, phase2/Kriterien.csv, phase2/Empfehlungen.csv, phase2/Restfragen.csv, findings.csv und issue-links.csv unabhängig mit GitHub abgeglichen. In Python jedes Paket mit K01 bis K12 gekreuzt, die Schlüsselmenge mit den CSV-Zeilen und alle BLOCKED-Schlüssel mit Restfragen verglichen. 740 Pakete, 3’896 Pfade mit korrekten Paketzahlen, 1’068 Einheiten. 8’880 eindeutige Schlüssel, 118 Änderungen, 5’064 PASS, 3’048 FINDING, 530 BLOCKED, 238 N/A. 1’147 IDs einschliesslich eines P0 und 86 P1. 39 Vorgänge. 137 Empfehlungen, sechs bedingte REMOVE. 32 P1-Arbeitsfragen sind separat zu prüfen.

## AC-Q3-QA-A17-P007 · Deklaration und benannter Export

[exports.csv](exports.csv) prüft 48 plugin.json unter skills gegen phase1/plugins.csv. Schlüssel aus Pfad, Paketname, API- und Paketversion, Beitragsart, ID, relativem Modul und Export. Erwartet beidseitige Mengengleichheit und eine gleichnamige Exportdeklaration je Zeile. An D alle 68 Zuordnungen in 64 Zielpfaden bestätigt, einschliesslich mehrerer Exporte im selben Modul. GitHub-Blob-ID aller 112 Dateien entspricht dem Inventar. Gegenprobe im OpenClaw-Agent-Events-Adapter trennt die exakte Wortgrenze von einer Teilzeichenfolge. activateWithSdk allein erfüllt activate nicht, der genaue Name steht erst auf Zeile 116. Suchmuster ab Zeilenanfang `^export (?:async )?(?:function|const) NAME\b`. Ein paralleler TypeScript-Prüfversuch endete beim Verbindungsabbruch ohne Ergebnis. Der Textnachweis bestätigt weder Signatur noch Aktivierung, Rollen oder Funktionsaufruf.

## AC53-A/C · Zusätzliche Rückwärtsprobe ohne Ausgangsbefund in A05-P003

Prism A15-P017 skills/prism/server/native-worker-host.ts:25–31 verwendet den auf Zeile 1 importierten Executor (7a0f389183f0f34d39e8d63592711350eeeef0e8). Buster A12-P008 skills/buster/engine/test-gates/runner.ts:1595 und 741 liest Executor und lokale Laufzeit über Zeilen 43–53 (aa15fa6565a1cf18065f85f6138af5c2a4894911). Zurück über skills/worker/core/package.json:5–7 (A05-P002, 57bdac6334bbdd07562d592328e5ca66a0342719) und src/index.ts:1–2,25–32,42–46 (9040b48fe9b224288358ecf2272566588846c687) bis worker/attempt-executor.ts:211 (A05-P004, 00b270864e61193b6d6ad9efc54b0b3d90001f88).

Zusatzprobe in isolierter Kopie mit installierten Workspaces und Node 24.24.0, Git-Objekte unter skills und contracts sowie Root-Manifest und Lock gegen D geprüft. Pro Probe frischer Prozess im Root. Ausführung mit `node --input-type=module` und folgendem Skript auf stdin.

```js
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { WorkerAttemptExecutor as cls } from './skills/worker/core/worker/attempt-executor.ts'
import { sha256Text } from '@kubeclaw/pipeline-worker-core-contract'
const requests = []
registerHooks({resolve(spec,ctx,next) {
  if(ctx.parentURL?.endsWith('/skills/worker/core/src/index.ts')) requests.push(spec)
  return next(spec,ctx)
}})
try {
  const ns = await import('@kubeclaw/worker-core')
  assert.equal(ns.WorkerAttemptExecutor,cls)
  assert.equal(ns.sha256Text,sha256Text)
  console.log(Object.keys(ns).length,requests.length,requests)
} catch(e) { console.log(e.code,e.message) }
```

Soll und Ist mit intaktem Paket stimmen überein. 29 Werte und 19 direkte Laufzeitziele (20 Pfade einschliesslich Typen), Executor und Digest referenzgleich. Jeweils genau eine Datei in der Testkopie auslassen und danach zurücklegen. Erwartet wird ein benannter Ladefehler ohne Ersatzimplementierung. Für worker/trust.ts (A05-P006, b40bd17d58fda6642c2b68d081e61e2c685c8ed7) sowie native-node-identity.ts scheitert der Paketimport mit ERR_MODULE_NOT_FOUND am Index, der Executor-Direktimport gelingt. Dasselbe Fehlerbild mit anderem Verursacher bei fehlender native-control-channel.ts (native-worker-process.ts:8), native-attempt-recovery.ts (native-attempt-executor.ts:9) und native-resource-observation.ts (native-resource-scope.ts). Nach Wiederherstellung erneut 29/19.

Damit hängt selbst der reine Executor-Bezug über die öffentliche Fläche von weiteren Modulen ab. Die Komponenten sind im heutigen Paket obligatorisch. Dies belegt die Kopplung, keine zugesagte Abwählbarkeit und keinen Lauf eines Worker-Auftrags. Die interne Direktreferenz ist nur Testkontrolle. Ein Umbau braucht weiterhin denselben öffentlichen Import und beide Verbraucher als Abnahmekriterien.
