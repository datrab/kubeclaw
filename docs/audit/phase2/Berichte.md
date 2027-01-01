# Phase 2 · Paketberichte

**740 Originalberichte aus 24 Prüfgebieten.** Die neun Berichte aus A01 und A02 lagen bereits zentral vor. 731 weitere stammen aus 29 Strängen. Die Berichte geben die ursprünglichen Urteile wieder. Die [118 Beschlüsse](Entscheidungsvorlage.md) sind in den [aktuellen Urteilen](Kriterien.csv) enthalten. [Aktuelle Übergabe](../HANDOVER.md) · [Prüfkatalog](../CHECKLIST.md) · [Technische Nachprüfung A01–A02](2.2.1.md)

Die Paket-ID ist der eindeutige Schlüssel. Teamnummern werden über mehrere Gebiete wiederverwendet. Der Link am Paket öffnet die zentrale Kopie. Die letzte Spalte führt zum geprüften Quellstand. Für A01 und A02 ist das der Zentralstand vor dem Import. Bei A23-P012 ergänzt die Verzeichnisangabe docs/extend die vier Dateinamen.

## Prüfgebiete

| Gebiet | Verantwortung | Pakete | Pfade | Einheiten |
|---|---|---:|---:|---:|
| [A01](#a01) | Repository, Build und Paketgrenzen | 2 | 9 | 2 |
| [A02](#a02) | Gemeinsame Hilfsfunktionen | 7 | 48 | 7 |
| [A03](#a03) | Verträge und Schemas | 28 | 251 | 28 |
| [A04](#a04) | Plugin SDK, Registrierung und Adapter | 28 | 124 | 28 |
| [A05](#a05) | Worker Core | 7 | 41 | 7 |
| [A06](#a06) | Nova Core und Einstieg | 3 | 7 | 3 |
| [A07](#a07) | Zustand, Journal und Recovery | 6 | 50 | 6 |
| [A08](#a08) | Scheduler und Ausführung | 3 | 26 | 3 |
| [A09](#a09) | Projektplanung und Compiler | 15 | 117 | 15 |
| [A10](#a10) | Forge und Arbeitskopien | 5 | 40 | 5 |
| [A11](#a11) | Echo und Reviews | 19 | 201 | 19 |
| [A12](#a12) | Buster Engine und Test-Gates | 15 | 108 | 15 |
| [A13](#a13) | Testprovider und Suites | 18 | 135 | 18 |
| [A14](#a14) | Lint und Regelwerke | 10 | 89 | 10 |
| [A15](#a15) | Prism | 30 | 215 | 30 |
| [A16](#a16) | Agentenkontext und Dispatch | 5 | 40 | 5 |
| [A17](#a17) | Telemetrie und Observability | 14 | 100 | 14 |
| [A18](#a18) | Ops und operative Schnittstellen | 21 | 106 | 21 |
| [A19](#a19) | Container, Runtime und Packaging | 34 | 66 | 34 |
| [A20](#a20) | Kubernetes, Helm und GitOps | 36 | 211 | 36 |
| [A21](#a21) | CI, Releases und Deployment | 123 | 553 | 133 |
| [A22](#a22) | Tests und Verifikation | 157 | 848 | 160 |
| [A23](#a23) | Dokumentation und Beispiele | 133 | 457 | 447 |
| [A24](#a24) | Altbestände und Experimente | 21 | 54 | 22 |
| **Gesamt** | | **740** | **3’896** | **1’068** |

## Quellen der Parallelprüfung

Die verlinkten Stände enthalten die ursprünglichen Teilregister und Gegenprüfungen. Nicht bearbeitete Platzhalter der frühen Stränge bleiben dort erhalten und zählen hier nicht mit.

| Strang | Übernommene Pakete | Status am Liefercommit |
|---|---:|---|
| A22 · T01 | 16 | [5060d88cfb61](https://github.com/datrab/kubeclaw/blob/5060d88cfb6173c56e55f4929322778ed83cd47f/docs/audit/phase2/parallel/T01/status.json) |
| A22 · T02 | 16 | [a199a547b7ac](https://github.com/datrab/kubeclaw/blob/a199a547b7ac12b9827a281c43b3e72a5d987108/docs/audit/phase2/parallel/T02/status.json) |
| A22 · T03 | 16 | [82f924426cbd](https://github.com/datrab/kubeclaw/blob/82f924426cbdc99425db01cf7295c5a0c80981e8/docs/audit/phase2/parallel/T03/status.json) |
| A22 · T04 | 15 | [3434e0b42a6b](https://github.com/datrab/kubeclaw/blob/3434e0b42a6b8949f011101ebb8ad80e5d1be715/docs/audit/phase2/parallel/T04/status.json) |
| A22 · T05 | 16 | [724bc2d464c5](https://github.com/datrab/kubeclaw/blob/724bc2d464c5da4543f983a2624f27f32b7ef3f5/docs/audit/phase2/parallel/T05/status.json) |
| A22 · T06 | 15 | [e021e2f4a5ea](https://github.com/datrab/kubeclaw/blob/e021e2f4a5ea76602c8697ad3b40b1cecd4f8e28/docs/audit/phase2/parallel/T06/status.json) |
| A22 · T07 | 16 | [61f61f63e0d9](https://github.com/datrab/kubeclaw/blob/61f61f63e0d92313b5f3675cf8daa67c354ad0a2/docs/audit/phase2/parallel/T07/status.json) |
| A22 · T08 | 16 | [0f28e69ff050](https://github.com/datrab/kubeclaw/blob/0f28e69ff0505fb99766a6c24d2298c401bd1ca4/docs/audit/phase2/parallel/T08/status.json) |
| A22 · T09 | 15 | [6bdd3aa38877](https://github.com/datrab/kubeclaw/blob/6bdd3aa388777b0e01221fbad93e1c76ec9e49c1/docs/audit/phase2/parallel/T09/status.json) |
| A22 · T10 | 16 | [80946ff4434a](https://github.com/datrab/kubeclaw/blob/80946ff4434aaa157401b37d50a53047f7eb1a34/docs/audit/phase2/parallel/T10/status.json) |
| A23 · T01 | 1 | [cafb877ee95a](https://github.com/datrab/kubeclaw/blob/cafb877ee95a1617ef9c8cc67986527b7c462f9e/docs/audit/phase2/parallel/T01/status.json) |
| A23 · T02 | 1 | [27f144092c00](https://github.com/datrab/kubeclaw/blob/27f144092c00602f197821f1381393ad71b03da5/docs/audit/phase2/parallel/T02/status.json) |
| A23 · T03 | 12 | [aabd19ae1b73](https://github.com/datrab/kubeclaw/blob/aabd19ae1b7386b4074f10f9bf5ba411a7edd759/docs/audit/phase2/parallel/T03/status.json) |
| A23 · T04 | 16 | [b936cf3cc938](https://github.com/datrab/kubeclaw/blob/b936cf3cc938d053e946346a7cbd5b14707a878e/docs/audit/phase2/parallel/T04/status.json) |
| A23 · T05 | 17 | [b0fa0c38d773](https://github.com/datrab/kubeclaw/blob/b0fa0c38d7735aca464b93f331ae18ac07723c28/docs/audit/phase2/parallel/T05/status.json) |
| A23 · T06 | 17 | [c4e84cb00465](https://github.com/datrab/kubeclaw/blob/c4e84cb0046548cd0f0521ec2ed310b3b3bc7876/docs/audit/phase2/parallel/T06/status.json) |
| A23 · T07 | 18 | [ffb23ec30a7d](https://github.com/datrab/kubeclaw/blob/ffb23ec30a7d58f4798481310ef5f320f9540bd7/docs/audit/phase2/parallel/T07/status.json) |
| A23 · T08 | 17 | [eb1a3cb1daf0](https://github.com/datrab/kubeclaw/blob/eb1a3cb1daf091c195c2eaaf9ef84da32dcaa65b/docs/audit/phase2/parallel/T08/status.json) |
| A23 · T09 | 17 | [270d670089a5](https://github.com/datrab/kubeclaw/blob/270d670089a5635299f8abbae214f6e33755a692/docs/audit/phase2/parallel/T09/status.json) |
| A23 · T10 | 17 | [d3dfa7e4ffbf](https://github.com/datrab/kubeclaw/blob/d3dfa7e4ffbf418bdc127cd8351ee93521b5e65d/docs/audit/phase2/parallel/T10/status.json) |
| A24 · T01 | 4 | [64e1ad0ef0ee](https://github.com/datrab/kubeclaw/blob/64e1ad0ef0ee39dc1c141992921ba6a5a3650021/docs/audit/phase2/parallel/T01/status.json) |
| A24 · T02 | 8 | [b0c55836bd58](https://github.com/datrab/kubeclaw/blob/b0c55836bd580258af3afc18598ab5665f1d7392/docs/audit/phase2/parallel/T02/status.json) |
| A24 · T03 | 7 | [fb24a2436992](https://github.com/datrab/kubeclaw/blob/fb24a24369928a63d80d33abcccfc8428ceced4c/docs/audit/phase2/parallel/T03/status.json) |
| A24 · T04 | 2 | [577afd2bf688](https://github.com/datrab/kubeclaw/blob/577afd2bf688f2f7ed1a233ccacdeb7363f49fdc/docs/audit/phase2/parallel/T04/status.json) |
| S1 | 85 | [4370f69cee6a](https://github.com/datrab/kubeclaw/blob/4370f69cee6ab2cc60c94564cb58cd1fff3c3c16/docs/audit/phase2/parallel/S1/status.json) |
| S2 | 87 | [6b644b6e1507](https://github.com/datrab/kubeclaw/blob/6b644b6e15077df8999b29751d6e81c62560f827/docs/audit/phase2/parallel/S2/status.json) |
| S3 | 85 | [9c66b7efaf47](https://github.com/datrab/kubeclaw/blob/9c66b7efaf47949de257775dee3224b9e8411854/docs/audit/phase2/parallel/S3/status.json) |
| S4 | 83 | [9f2a526f53cb](https://github.com/datrab/kubeclaw/blob/9f2a526f53cba04455ff4ba2dcdb6202a7dd8ab0/docs/audit/phase2/parallel/S4/status.json) |
| S5 | 80 | [80cc714b450a](https://github.com/datrab/kubeclaw/blob/80cc714b450ad4f40fc7961d9dec059f6cc9b333/docs/audit/phase2/parallel/S5/status.json) |

## Ergänzende Belege

Diese Nachträge gelten im jeweiligen Strang. Das Schlussurteil von A22 · T09 bezieht sich ausschliesslich auf dieses Team.

- S1 · [A01-P001-K08.md](A01-P001-K08.md)
- S1 · [A03-tele.md](A03-tele.md)
- S1 · [A15-Nachtrag.md](A15-Nachtrag.md)
- S1 · [DT-Labs.md](DT-Labs.md)
- S1 · [Linux.md](Linux.md)
- S1 · [Pruefnachtrag.md](Pruefnachtrag.md)
- S4 · [A04-Linux.md](A04-Linux.md)
- S4 · [A21-Reproduktion.md](A21-Reproduktion.md)
- S4 · [Nachlauf.md](Nachlauf.md)
- S4 · [Neubewertung.md](Neubewertung.md)
- S2 · [DT-Labs-R2.md](DT-Labs-R2.md)
- S2 · [Nachtrag-Linux.md](Nachtrag-Linux.md)
- A22 · T04 · [Eingang.md](Eingang.md)
- A22 · T09 · [Pruefumfang.md](Pruefumfang.md)
- A22 · T09 · [Schlussurteil.md](Schlussurteil.md)

## A01

Repository, Build und Paketgrenzen · Build-Einstiege, Workspace-Grenzen und deklarierte Abhängigkeiten abgleichen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A01-P001](A01-P001.md) | Zentrale | 8 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A01-P001.md) |
| [A01-P002](A01-P002.md) | Zentrale | 1 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A01-P002.md) |

## A02

Gemeinsame Hilfsfunktionen · Doppelte Helfer, verborgene Seiteneffekte und externe Aufrufer klären

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A02-P001](A02-P001.md) | Zentrale | 1 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A02-P001.md) |
| [A02-P002](A02-P002.md) | Zentrale | 12 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A02-P002.md) |
| [A02-P003](A02-P003.md) | Zentrale | 8 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A02-P003.md) |
| [A02-P004](A02-P004.md) | Zentrale | 10 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A02-P004.md) |
| [A02-P005](A02-P005.md) | Zentrale | 9 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A02-P005.md) |
| [A02-P006](A02-P006.md) | Zentrale | 7 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A02-P006.md) |
| [A02-P007](A02-P007.md) | Zentrale | 1 | 1 | [5dd47f6b4a](https://github.com/datrab/kubeclaw/blob/5dd47f6b4a80de36374df4b20203a9dfb91057c9/docs/audit/phase2/A02-P007.md) |

## A03

Verträge und Schemas · Schema, Version und Validierung bei Sender und Empfänger prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A03-P001](A03-P001.md) | S1 | 1 | 1 | [35172db571](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P001.md) |
| [A03-P002](A03-P002.md) | S3 | 2 | 1 | [c07ec52bb9](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P002.md) |
| [A03-P003](A03-P003.md) | S1 | 12 | 1 | [35172db571](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P003.md) |
| [A03-P004](A03-P004.md) | S2 | 5 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A03-P004.md) |
| [A03-P005](A03-P005.md) | S1 | 12 | 1 | [35172db571](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P005.md) |
| [A03-P006](A03-P006.md) | S1 | 1 | 1 | [35172db571](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P006.md) |
| [A03-P007](A03-P007.md) | S2 | 12 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A03-P007.md) |
| [A03-P008](A03-P008.md) | S2 | 12 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A03-P008.md) |
| [A03-P009](A03-P009.md) | S2 | 12 | 1 | [1258a475c7](https://github.com/datrab/kubeclaw/blob/1258a475c7eb3636859427a414eb319d59bf7d5f/docs/audit/phase2/parallel/S2/A03-P009.md) |
| [A03-P010](A03-P010.md) | S2 | 12 | 1 | [1258a475c7](https://github.com/datrab/kubeclaw/blob/1258a475c7eb3636859427a414eb319d59bf7d5f/docs/audit/phase2/parallel/S2/A03-P010.md) |
| [A03-P011](A03-P011.md) | S2 | 2 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A03-P011.md) |
| [A03-P012](A03-P012.md) | S2 | 12 | 1 | [1258a475c7](https://github.com/datrab/kubeclaw/blob/1258a475c7eb3636859427a414eb319d59bf7d5f/docs/audit/phase2/parallel/S2/A03-P012.md) |
| [A03-P013](A03-P013.md) | S2 | 5 | 1 | [1258a475c7](https://github.com/datrab/kubeclaw/blob/1258a475c7eb3636859427a414eb319d59bf7d5f/docs/audit/phase2/parallel/S2/A03-P013.md) |
| [A03-P014](A03-P014.md) | S3 | 12 | 1 | [c07ec52bb9](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P014.md) |
| [A03-P015](A03-P015.md) | S3 | 5 | 1 | [c07ec52bb9](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P015.md) |
| [A03-P016](A03-P016.md) | S1 | 7 | 1 | [35172db571](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P016.md) |
| [A03-P017](A03-P017.md) | S1 | 5 | 1 | [35172db571](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P017.md) |
| [A03-P018](A03-P018.md) | S3 | 5 | 1 | [c07ec52bb9](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P018.md) |
| [A03-P019](A03-P019.md) | S3 | 11 | 1 | [c07ec52bb9](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P019.md) |
| [A03-P020](A03-P020.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A03-P020.md) |
| [A03-P021](A03-P021.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A03-P021.md) |
| [A03-P022](A03-P022.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A03-P022.md) |
| [A03-P023](A03-P023.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A03-P023.md) |
| [A03-P024](A03-P024.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A03-P024.md) |
| [A03-P025](A03-P025.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A03-P025.md) |
| [A03-P026](A03-P026.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A03-P026.md) |
| [A03-P027](A03-P027.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A03-P027.md) |
| [A03-P028](A03-P028.md) | S5 | 10 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A03-P028.md) |

## A04

Plugin SDK, Registrierung und Adapter · Registrierung, Autorität, Grenzen und Austauschbarkeit nachweisen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A04-P001](A04-P001.md) | S5 | 1 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A04-P001.md) |
| [A04-P002](A04-P002.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A04-P002.md) |
| [A04-P003](A04-P003.md) | S1 | 1 | 1 | [f6d23355d2](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P003.md) |
| [A04-P004](A04-P004.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A04-P004.md) |
| [A04-P005](A04-P005.md) | S3 | 7 | 1 | [c70c6397fe](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P005.md) |
| [A04-P006](A04-P006.md) | S3 | 2 | 1 | [c70c6397fe](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P006.md) |
| [A04-P007](A04-P007.md) | S5 | 2 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A04-P007.md) |
| [A04-P008](A04-P008.md) | S4 | 2 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A04-P008.md) |
| [A04-P009](A04-P009.md) | S3 | 2 | 1 | [c70c6397fe](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P009.md) |
| [A04-P010](A04-P010.md) | S2 | 1 | 1 | [5a501169b1](https://github.com/datrab/kubeclaw/blob/5a501169b15fa53183ac615bb7ae4f712c669190/docs/audit/phase2/parallel/S2/A04-P010.md) |
| [A04-P011](A04-P011.md) | S1 | 4 | 1 | [f6d23355d2](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P011.md) |
| [A04-P012](A04-P012.md) | S1 | 7 | 1 | [f6d23355d2](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P012.md) |
| [A04-P013](A04-P013.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A04-P013.md) |
| [A04-P014](A04-P014.md) | S1 | 2 | 1 | [f6d23355d2](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P014.md) |
| [A04-P015](A04-P015.md) | S3 | 1 | 1 | [c70c6397fe](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P015.md) |
| [A04-P016](A04-P016.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A04-P016.md) |
| [A04-P017](A04-P017.md) | S5 | 3 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A04-P017.md) |
| [A04-P018](A04-P018.md) | S2 | 3 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A04-P018.md) |
| [A04-P019](A04-P019.md) | S2 | 12 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A04-P019.md) |
| [A04-P020](A04-P020.md) | S1 | 1 | 1 | [f6d23355d2](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P020.md) |
| [A04-P021](A04-P021.md) | S2 | 1 | 1 | [5a501169b1](https://github.com/datrab/kubeclaw/blob/5a501169b15fa53183ac615bb7ae4f712c669190/docs/audit/phase2/parallel/S2/A04-P021.md) |
| [A04-P022](A04-P022.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A04-P022.md) |
| [A04-P023](A04-P023.md) | S1 | 12 | 1 | [f6d23355d2](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P023.md) |
| [A04-P024](A04-P024.md) | S2 | 4 | 1 | [5a501169b1](https://github.com/datrab/kubeclaw/blob/5a501169b15fa53183ac615bb7ae4f712c669190/docs/audit/phase2/parallel/S2/A04-P024.md) |
| [A04-P025](A04-P025.md) | S5 | 9 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A04-P025.md) |
| [A04-P026](A04-P026.md) | S2 | 11 | 1 | [414db61509](https://github.com/datrab/kubeclaw/blob/414db61509a66d429e8574af53c3899646d3f7ad/docs/audit/phase2/parallel/S2/A04-P026.md) |
| [A04-P027](A04-P027.md) | S3 | 8 | 1 | [c70c6397fe](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P027.md) |
| [A04-P028](A04-P028.md) | S3 | 1 | 1 | [c70c6397fe](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P028.md) |

## A05

Worker Core · Job-Identität, Ausführung, Abbruch und Ressourcenbegrenzung prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A05-P001](A05-P001.md) | S2 | 1 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A05-P001.md) |
| [A05-P002](A05-P002.md) | S2 | 3 | 1 | [a8183abe03](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A05-P002.md) |
| [A05-P003](A05-P003.md) | S1 | 1 | 1 | [86ee08b6cd](https://github.com/datrab/kubeclaw/blob/86ee08b6cdfa2bb664005be658536393b46f66e4/docs/audit/phase2/parallel/S1/A05-P003.md) |
| [A05-P004](A05-P004.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A05-P004.md) |
| [A05-P005](A05-P005.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A05-P005.md) |
| [A05-P006](A05-P006.md) | S3 | 9 | 1 | [95c7acff99](https://github.com/datrab/kubeclaw/blob/95c7acff9981c35a6ef91b46ebf7ae00fbf33b36/docs/audit/phase2/parallel/S3/A05-P006.md) |
| [A05-P007](A05-P007.md) | S1 | 3 | 1 | [86ee08b6cd](https://github.com/datrab/kubeclaw/blob/86ee08b6cdfa2bb664005be658536393b46f66e4/docs/audit/phase2/parallel/S1/A05-P007.md) |

## A06

Nova Core und Einstieg · Einstieg, Zuständigkeit, geladene Konfiguration und Lebenszyklus verfolgen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A06-P001](A06-P001.md) | S5 | 3 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A06-P001.md) |
| [A06-P002](A06-P002.md) | S4 | 3 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A06-P002.md) |
| [A06-P003](A06-P003.md) | S3 | 1 | 1 | [95c7acff99](https://github.com/datrab/kubeclaw/blob/95c7acff9981c35a6ef91b46ebf7ae00fbf33b36/docs/audit/phase2/parallel/S3/A06-P003.md) |

## A07

Zustand, Journal und Recovery · Crash, Wiederaufnahme, Konsistenz und doppelte Effekte prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A07-P001](A07-P001.md) | S3 | 8 | 1 | [6dc877bb83](https://github.com/datrab/kubeclaw/blob/6dc877bb83154de8a4ba65517145a70ac0716a7c/docs/audit/phase2/parallel/S3/A07-P001.md) |
| [A07-P002](A07-P002.md) | S2 | 8 | 1 | [f3b2a2d66d](https://github.com/datrab/kubeclaw/blob/f3b2a2d66d1b34c68519973242d09da29626dfe9/docs/audit/phase2/parallel/S2/A07-P002.md) |
| [A07-P003](A07-P003.md) | S1 | 8 | 1 | [91ec408db9](https://github.com/datrab/kubeclaw/blob/91ec408db940d0b024642d55f6a7680ebb8e81e9/docs/audit/phase2/parallel/S1/A07-P003.md) |
| [A07-P004](A07-P004.md) | S4 | 11 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A07-P004.md) |
| [A07-P005](A07-P005.md) | S5 | 9 | 1 | [5c12855cb8](https://github.com/datrab/kubeclaw/blob/5c12855cb83d7eb8deb21928759ca6fecb450de5/docs/audit/phase2/parallel/S5/A07-P005.md) |
| [A07-P006](A07-P006.md) | S2 | 6 | 1 | [72d6ed414e](https://github.com/datrab/kubeclaw/blob/72d6ed414e54d71743883d6d3a8e106d95c5c375/docs/audit/phase2/parallel/S2/A07-P006.md) |

## A08

Scheduler und Ausführung · Bereitschaft, Reihenfolge, Limits und konkurrierende Aktionen prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A08-P001](A08-P001.md) | S4 | 12 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A08-P001.md) |
| [A08-P002](A08-P002.md) | S5 | 12 | 1 | [90508b2088](https://github.com/datrab/kubeclaw/blob/90508b2088bb14d36980b9f79ec5cb53d9dbb264/docs/audit/phase2/parallel/S5/A08-P002.md) |
| [A08-P003](A08-P003.md) | S3 | 2 | 1 | [ffc289ed17](https://github.com/datrab/kubeclaw/blob/ffc289ed17b278959d7561546c7660ed1b345b5a/docs/audit/phase2/parallel/S3/A08-P003.md) |

## A09

Projektplanung und Compiler · Anforderungen bis zum erzeugten Graphen und Dateibesitz verfolgen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A09-P001](A09-P001.md) | S2 | 12 | 1 | [41ddb9a7f5](https://github.com/datrab/kubeclaw/blob/41ddb9a7f5dd66620ddc3f4b1e212728008b8d8f/docs/audit/phase2/parallel/S2/A09-P001.md) |
| [A09-P002](A09-P002.md) | S2 | 1 | 1 | [ffcf630938](https://github.com/datrab/kubeclaw/blob/ffcf63093836874a5fe92dd26eafa8262c68af09/docs/audit/phase2/parallel/S2/A09-P002.md) |
| [A09-P003](A09-P003.md) | S3 | 10 | 1 | [b509fb2d63](https://github.com/datrab/kubeclaw/blob/b509fb2d630f133c184d0645e667b24479a2b0eb/docs/audit/phase2/parallel/S3/A09-P003.md) |
| [A09-P004](A09-P004.md) | S4 | 12 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A09-P004.md) |
| [A09-P005](A09-P005.md) | S2 | 12 | 1 | [f8a8bf1729](https://github.com/datrab/kubeclaw/blob/f8a8bf172964107214923c6f035f43dd677805e2/docs/audit/phase2/parallel/S2/A09-P005.md) |
| [A09-P006](A09-P006.md) | S1 | 8 | 1 | [6ede772287](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P006.md) |
| [A09-P007](A09-P007.md) | S3 | 12 | 1 | [b509fb2d63](https://github.com/datrab/kubeclaw/blob/b509fb2d630f133c184d0645e667b24479a2b0eb/docs/audit/phase2/parallel/S3/A09-P007.md) |
| [A09-P008](A09-P008.md) | S4 | 2 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A09-P008.md) |
| [A09-P009](A09-P009.md) | S5 | 12 | 1 | [f90ff7f58f](https://github.com/datrab/kubeclaw/blob/f90ff7f58fe53d44988627e3016e263415810473/docs/audit/phase2/parallel/S5/A09-P009.md) |
| [A09-P010](A09-P010.md) | S1 | 2 | 1 | [3bcf20642d](https://github.com/datrab/kubeclaw/blob/3bcf20642de3797faa28e3e8303dcdf3c3f02862/docs/audit/phase2/parallel/S1/A09-P010.md) |
| [A09-P011](A09-P011.md) | S4 | 12 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A09-P011.md) |
| [A09-P012](A09-P012.md) | S1 | 12 | 1 | [6ede772287](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P012.md) |
| [A09-P013](A09-P013.md) | S3 | 4 | 1 | [b509fb2d63](https://github.com/datrab/kubeclaw/blob/b509fb2d630f133c184d0645e667b24479a2b0eb/docs/audit/phase2/parallel/S3/A09-P013.md) |
| [A09-P014](A09-P014.md) | S5 | 5 | 1 | [45df90bafe](https://github.com/datrab/kubeclaw/blob/45df90bafe96377c106d774a96e126c6f9d7ebb0/docs/audit/phase2/parallel/S5/A09-P014.md) |
| [A09-P015](A09-P015.md) | S5 | 1 | 1 | [364b4e2bb2](https://github.com/datrab/kubeclaw/blob/364b4e2bb2b27bf2378822f3a2f43e9fc5286e90/docs/audit/phase2/parallel/S5/A09-P015.md) |

## A10

Forge und Arbeitskopien · Arbeitskopie, Quellbindung, Reparatur und Veröffentlichung prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A10-P001](A10-P001.md) | S1 | 12 | 1 | [4c3ab39616](https://github.com/datrab/kubeclaw/blob/4c3ab39616edeac602d4a7772312549f12712041/docs/audit/phase2/parallel/S1/A10-P001.md) |
| [A10-P002](A10-P002.md) | S3 | 2 | 1 | [30a55826d5](https://github.com/datrab/kubeclaw/blob/30a55826d56c3bcd9dc296faf0b2c307fdd1d0da/docs/audit/phase2/parallel/S3/A10-P002.md) |
| [A10-P003](A10-P003.md) | S4 | 12 | 1 | [2a839dc431](https://github.com/datrab/kubeclaw/blob/2a839dc4317f735aa58617f90209b509a7b706cc/docs/audit/phase2/parallel/S4/A10-P003.md) |
| [A10-P004](A10-P004.md) | S2 | 2 | 1 | [20d28839ef](https://github.com/datrab/kubeclaw/blob/20d28839ef64f9cb3b343143be6f2a8280f3d5be/docs/audit/phase2/parallel/S2/A10-P004.md) |
| [A10-P005](A10-P005.md) | S5 | 12 | 1 | [743385578e](https://github.com/datrab/kubeclaw/blob/743385578e9e65131bdbbb8c77020882d5e7fdc8/docs/audit/phase2/parallel/S5/A10-P005.md) |

## A11

Echo und Reviews · Belege, Scope und Entscheidungsbefugnis der Reviews prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A11-P001](A11-P001.md) | S2 | 3 | 1 | [1ccc5a95f4](https://github.com/datrab/kubeclaw/blob/1ccc5a95f4eea8a23e47dc547fab94801000cef9/docs/audit/phase2/parallel/S2/A11-P001.md) |
| [A11-P002](A11-P002.md) | S5 | 3 | 1 | [304b8916fe](https://github.com/datrab/kubeclaw/blob/304b8916fed88cc5c90ccb9968f93aacd8819cf5/docs/audit/phase2/parallel/S5/A11-P002.md) |
| [A11-P003](A11-P003.md) | S3 | 12 | 1 | [340538fc9a](https://github.com/datrab/kubeclaw/blob/340538fc9ade55b661949449f1bd5ec1eb1a3ffa/docs/audit/phase2/parallel/S3/A11-P003.md) |
| [A11-P004](A11-P004.md) | S4 | 3 | 1 | [d009fd160b](https://github.com/datrab/kubeclaw/blob/d009fd160bd753c0743a2a9d595ca4326501c615/docs/audit/phase2/parallel/S4/A11-P004.md) |
| [A11-P005](A11-P005.md) | S3 | 12 | 1 | [eb685afdf7](https://github.com/datrab/kubeclaw/blob/eb685afdf78093c1bf269f4e0c91bfb855bff687/docs/audit/phase2/parallel/S3/A11-P005.md) |
| [A11-P006](A11-P006.md) | S4 | 12 | 1 | [c05c57aa14](https://github.com/datrab/kubeclaw/blob/c05c57aa14b27110eb6be71a400a53734e9006fa/docs/audit/phase2/parallel/S4/A11-P006.md) |
| [A11-P007](A11-P007.md) | S1 | 12 | 1 | [9cd9461fb2](https://github.com/datrab/kubeclaw/blob/9cd9461fb294ffca837d151b227edf081e540c24/docs/audit/phase2/parallel/S1/A11-P007.md) |
| [A11-P008](A11-P008.md) | S4 | 12 | 1 | [ef9746a91a](https://github.com/datrab/kubeclaw/blob/ef9746a91a9fb68ee4b2f2b3af41a4852896fc06/docs/audit/phase2/parallel/S4/A11-P008.md) |
| [A11-P009](A11-P009.md) | S3 | 12 | 1 | [5415280722](https://github.com/datrab/kubeclaw/blob/54152807229463b274f817f464e8c828d228cbb7/docs/audit/phase2/parallel/S3/A11-P009.md) |
| [A11-P010](A11-P010.md) | S2 | 12 | 1 | [96c3c4d455](https://github.com/datrab/kubeclaw/blob/96c3c4d455b1acca944f4d0848e569c9e5b648b8/docs/audit/phase2/parallel/S2/A11-P010.md) |
| [A11-P011](A11-P011.md) | S5 | 12 | 1 | [95b7e08822](https://github.com/datrab/kubeclaw/blob/95b7e088220e227bf1f4787cfa58f28b9f17d906/docs/audit/phase2/parallel/S5/A11-P011.md) |
| [A11-P012](A11-P012.md) | S5 | 12 | 1 | [872c3e9ecf](https://github.com/datrab/kubeclaw/blob/872c3e9ecf87e18e0d0d59b709cc50e83c172b39/docs/audit/phase2/parallel/S5/A11-P012.md) |
| [A11-P013](A11-P013.md) | S2 | 12 | 1 | [de4bd306c3](https://github.com/datrab/kubeclaw/blob/de4bd306c333a5923a1753c4d40c9c0bde172bcf/docs/audit/phase2/parallel/S2/A11-P013.md) |
| [A11-P014](A11-P014.md) | S1 | 12 | 1 | [872fce6001](https://github.com/datrab/kubeclaw/blob/872fce6001f166c26ce5d5b7670dc2d67b1360bc/docs/audit/phase2/parallel/S1/A11-P014.md) |
| [A11-P015](A11-P015.md) | S4 | 12 | 1 | [c553438b41](https://github.com/datrab/kubeclaw/blob/c553438b41bd655495c3cf8275c4ba0ac1cd219c/docs/audit/phase2/parallel/S4/A11-P015.md) |
| [A11-P016](A11-P016.md) | S5 | 12 | 1 | [564e9d64cd](https://github.com/datrab/kubeclaw/blob/564e9d64cdfabfc910c23e23de7503350e43fd17/docs/audit/phase2/parallel/S5/A11-P016.md) |
| [A11-P017](A11-P017.md) | S3 | 12 | 1 | [ee797af1ba](https://github.com/datrab/kubeclaw/blob/ee797af1bac0b8b50b4c41d9b513dd65cc975395/docs/audit/phase2/parallel/S3/A11-P017.md) |
| [A11-P018](A11-P018.md) | S1 | 12 | 1 | [2a88930047](https://github.com/datrab/kubeclaw/blob/2a88930047f41380346fb6a7867e5f0f6360e084/docs/audit/phase2/parallel/S1/A11-P018.md) |
| [A11-P019](A11-P019.md) | S2 | 12 | 1 | [f056e7d6f0](https://github.com/datrab/kubeclaw/blob/f056e7d6f0e0a8443655ccf792e62b744690dd4f/docs/audit/phase2/parallel/S2/A11-P019.md) |

## A12

Buster Engine und Test-Gates · Planbindung, Ausführung, Bewertung und Fehlerrouting prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A12-P001](A12-P001.md) | S3 | 2 | 1 | [20a9b4b54c](https://github.com/datrab/kubeclaw/blob/20a9b4b54c7f8c88b0af0af2d77b66345eeec327/docs/audit/phase2/parallel/S3/A12-P001.md) |
| [A12-P002](A12-P002.md) | S1 | 5 | 1 | [0941741a13](https://github.com/datrab/kubeclaw/blob/0941741a13d66cce8186f0248ec3a46441272492/docs/audit/phase2/parallel/S1/A12-P002.md) |
| [A12-P003](A12-P003.md) | S5 | 1 | 1 | [a1dbe53bbf](https://github.com/datrab/kubeclaw/blob/a1dbe53bbf2332973ad2cdc169ebfb83da85daad/docs/audit/phase2/parallel/S5/A12-P003.md) |
| [A12-P004](A12-P004.md) | S5 | 12 | 1 | [70d0292ab5](https://github.com/datrab/kubeclaw/blob/70d0292ab559fee5caa272f1f247af32a0a8b79f/docs/audit/phase2/parallel/S5/A12-P004.md) |
| [A12-P005](A12-P005.md) | S1 | 12 | 1 | [932564017f](https://github.com/datrab/kubeclaw/blob/932564017f192b1447e75cb29e2a4b758424bb74/docs/audit/phase2/parallel/S1/A12-P005.md) |
| [A12-P006](A12-P006.md) | S4 | 12 | 1 | [3370c0e216](https://github.com/datrab/kubeclaw/blob/3370c0e216a8726e4a2dd33e304e04273e14f820/docs/audit/phase2/parallel/S4/A12-P006.md) |
| [A12-P007](A12-P007.md) | S2 | 9 | 1 | [dff4e9adf3](https://github.com/datrab/kubeclaw/blob/dff4e9adf310a3f99cfae3535b35b4dd56d8f439/docs/audit/phase2/parallel/S2/A12-P007.md) |
| [A12-P008](A12-P008.md) | S2 | 5 | 1 | [f2d825961e](https://github.com/datrab/kubeclaw/blob/f2d825961e21f0af738f727edf57c5c590a3d40b/docs/audit/phase2/parallel/S2/A12-P008.md) |
| [A12-P009](A12-P009.md) | S1 | 4 | 1 | [356e9c8db4](https://github.com/datrab/kubeclaw/blob/356e9c8db4bdee8f95618b83ba882f485af2e6ae/docs/audit/phase2/parallel/S1/A12-P009.md) |
| [A12-P010](A12-P010.md) | S3 | 12 | 1 | [4f65f5a50f](https://github.com/datrab/kubeclaw/blob/4f65f5a50f07892086f2c494049e9c1f54ac8b38/docs/audit/phase2/parallel/S3/A12-P010.md) |
| [A12-P011](A12-P011.md) | S3 | 8 | 1 | [4e60e6fc6b](https://github.com/datrab/kubeclaw/blob/4e60e6fc6b86a68db6eddc537b7b50614e27bec6/docs/audit/phase2/parallel/S3/A12-P011.md) |
| [A12-P012](A12-P012.md) | S5 | 12 | 1 | [bd311be488](https://github.com/datrab/kubeclaw/blob/bd311be4889d00da778dbd856bf4755e98e311d8/docs/audit/phase2/parallel/S5/A12-P012.md) |
| [A12-P013](A12-P013.md) | S4 | 1 | 1 | [3ac1c1e171](https://github.com/datrab/kubeclaw/blob/3ac1c1e171e9178ec051cc307b54c7d0ee353ec8/docs/audit/phase2/parallel/S4/A12-P013.md) |
| [A12-P014](A12-P014.md) | S4 | 12 | 1 | [1f09b13e47](https://github.com/datrab/kubeclaw/blob/1f09b13e474dfdd808bda781558f4d40ae0d3512/docs/audit/phase2/parallel/S4/A12-P014.md) |
| [A12-P015](A12-P015.md) | S2 | 1 | 1 | [e2e79ff5f9](https://github.com/datrab/kubeclaw/blob/e2e79ff5f9ac2546ddb4bfcda82a9a8d68c69524/docs/audit/phase2/parallel/S2/A12-P015.md) |

## A13

Testprovider und Suites · Testknoten, Fixtures, Leerlauf und Aussagekraft je Provider prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A13-P001](A13-P001.md) | S4 | 1 | 1 | [f424dec699](https://github.com/datrab/kubeclaw/blob/f424dec6994fe918ad7137410d949ade0e84103d/docs/audit/phase2/parallel/S4/A13-P001.md) |
| [A13-P002](A13-P002.md) | S2 | 9 | 1 | [354cbe6c3e](https://github.com/datrab/kubeclaw/blob/354cbe6c3e9c940e67ac7dadeef3096ac6f46207/docs/audit/phase2/parallel/S2/A13-P002.md) |
| [A13-P003](A13-P003.md) | S2 | 7 | 1 | [c761da29ff](https://github.com/datrab/kubeclaw/blob/c761da29ffbd1490ca194d0f6837d4a784174d0a/docs/audit/phase2/parallel/S2/A13-P003.md) |
| [A13-P004](A13-P004.md) | S5 | 10 | 1 | [d58ded5045](https://github.com/datrab/kubeclaw/blob/d58ded5045ffd3ec96de1102e8ceea256c2c9ca9/docs/audit/phase2/parallel/S5/A13-P004.md) |
| [A13-P005](A13-P005.md) | S1 | 7 | 1 | [79d16e91e8](https://github.com/datrab/kubeclaw/blob/79d16e91e86d3446ff55d85a05c8d2e494691782/docs/audit/phase2/parallel/S1/A13-P005.md) |
| [A13-P006](A13-P006.md) | S4 | 7 | 1 | [59b4023be1](https://github.com/datrab/kubeclaw/blob/59b4023be1a5fbff3f44ce03747dacce3c3b5d5b/docs/audit/phase2/parallel/S4/A13-P006.md) |
| [A13-P007](A13-P007.md) | S1 | 7 | 1 | [79d16e91e8](https://github.com/datrab/kubeclaw/blob/79d16e91e86d3446ff55d85a05c8d2e494691782/docs/audit/phase2/parallel/S1/A13-P007.md) |
| [A13-P008](A13-P008.md) | S3 | 6 | 1 | [750c788c3a](https://github.com/datrab/kubeclaw/blob/750c788c3a21ded3a68687ffd37665280afc91fd/docs/audit/phase2/parallel/S3/A13-P008.md) |
| [A13-P009](A13-P009.md) | S3 | 7 | 1 | [fdffee12b3](https://github.com/datrab/kubeclaw/blob/fdffee12b340e39c30e7e5a2da16cf1e09471e06/docs/audit/phase2/parallel/S3/A13-P009.md) |
| [A13-P010](A13-P010.md) | S2 | 8 | 1 | [33f0c098e4](https://github.com/datrab/kubeclaw/blob/33f0c098e48e20bdebb80df0b8548e8cf7402826/docs/audit/phase2/parallel/S2/A13-P010.md) |
| [A13-P011](A13-P011.md) | S5 | 7 | 1 | [a9c534665e](https://github.com/datrab/kubeclaw/blob/a9c534665e209ee5c4b60953315ba81b9e4d4eaa/docs/audit/phase2/parallel/S5/A13-P011.md) |
| [A13-P012](A13-P012.md) | S3 | 9 | 1 | [9723cfb3b6](https://github.com/datrab/kubeclaw/blob/9723cfb3b63f2295e84227fa111348505f7accf0/docs/audit/phase2/parallel/S3/A13-P012.md) |
| [A13-P013](A13-P013.md) | S4 | 9 | 1 | [6764f35796](https://github.com/datrab/kubeclaw/blob/6764f35796f6b4b55f285ebba189cada2868d0b7/docs/audit/phase2/parallel/S4/A13-P013.md) |
| [A13-P014](A13-P014.md) | S1 | 12 | 1 | [bf0e4133d4](https://github.com/datrab/kubeclaw/blob/bf0e4133d475ce489a50d3bdbc5d6a6a62b0b92c/docs/audit/phase2/parallel/S1/A13-P014.md) |
| [A13-P015](A13-P015.md) | S3 | 6 | 1 | [6ff4cb682e](https://github.com/datrab/kubeclaw/blob/6ff4cb682edd64000f4a19dc739c0c8ad279aef7/docs/audit/phase2/parallel/S3/A13-P015.md) |
| [A13-P016](A13-P016.md) | S5 | 7 | 1 | [fe749cf2cc](https://github.com/datrab/kubeclaw/blob/fe749cf2ccab82e3e11b9aa2a698f244376da131/docs/audit/phase2/parallel/S5/A13-P016.md) |
| [A13-P017](A13-P017.md) | S1 | 7 | 1 | [85cbf8d914](https://github.com/datrab/kubeclaw/blob/85cbf8d9142c4513d1b8bea4b91bceb7ccf3cf72/docs/audit/phase2/parallel/S1/A13-P017.md) |
| [A13-P018](A13-P018.md) | S4 | 9 | 1 | [6099af0372](https://github.com/datrab/kubeclaw/blob/6099af03725960d399f920ce6bc074088b56de5b/docs/audit/phase2/parallel/S4/A13-P018.md) |

## A14

Lint und Regelwerke · Regelwirkung, Baseline, Fehlalarme und Gate-Folgen messen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A14-P001](A14-P001.md) | S1 | 11 | 1 | [988b179f59](https://github.com/datrab/kubeclaw/blob/988b179f599a1a2d7c2e5d9560070de6558bbe9f/docs/audit/phase2/parallel/S1/A14-P001.md) |
| [A14-P002](A14-P002.md) | S4 | 3 | 1 | [0f8442b24d](https://github.com/datrab/kubeclaw/blob/0f8442b24deb0eb404b0446fcfd770174059fe08/docs/audit/phase2/parallel/S4/A14-P002.md) |
| [A14-P003](A14-P003.md) | S3 | 12 | 1 | [52e12fd025](https://github.com/datrab/kubeclaw/blob/52e12fd0252c9f4169781ffec83f0f97a18bc6c3/docs/audit/phase2/parallel/S3/A14-P003.md) |
| [A14-P004](A14-P004.md) | S1 | 1 | 1 | [5ccd03c048](https://github.com/datrab/kubeclaw/blob/5ccd03c048e98af80c30b34741bcaa94e6b9a69e/docs/audit/phase2/parallel/S1/A14-P004.md) |
| [A14-P005](A14-P005.md) | S2 | 12 | 1 | [3e31130ac0](https://github.com/datrab/kubeclaw/blob/3e31130ac091bc50bde55a3d1ddc5bb44f67e602/docs/audit/phase2/parallel/S2/A14-P005.md) |
| [A14-P006](A14-P006.md) | S4 | 12 | 1 | [346c25b50e](https://github.com/datrab/kubeclaw/blob/346c25b50e2f58aa5f7c0e387fd976cc133db51a/docs/audit/phase2/parallel/S4/A14-P006.md) |
| [A14-P007](A14-P007.md) | S2 | 12 | 1 | [d098b06f9a](https://github.com/datrab/kubeclaw/blob/d098b06f9a77d8c54f6476cdf962bcc465ad965c/docs/audit/phase2/parallel/S2/A14-P007.md) |
| [A14-P008](A14-P008.md) | S5 | 12 | 1 | [03c774bbe6](https://github.com/datrab/kubeclaw/blob/03c774bbe6ab390a004a6996da751c914286a393/docs/audit/phase2/parallel/S5/A14-P008.md) |
| [A14-P009](A14-P009.md) | S3 | 12 | 1 | [7310766965](https://github.com/datrab/kubeclaw/blob/73107669651ff66100ed3952a20132f7003b30d5/docs/audit/phase2/parallel/S3/A14-P009.md) |
| [A14-P010](A14-P010.md) | S5 | 2 | 1 | [6c7288a216](https://github.com/datrab/kubeclaw/blob/6c7288a21625833385705ee0dd2d77cf146a150c/docs/audit/phase2/parallel/S5/A14-P010.md) |

## A15

Prism · Designverträge, Übergabe und Projektisolation prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A15-P001](A15-P001.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A15-P001.md) |
| [A15-P002](A15-P002.md) | S2 | 5 | 1 | [c0b7ea1c2a](https://github.com/datrab/kubeclaw/blob/c0b7ea1c2ac052d51bea76710894a563b5881aff/docs/audit/phase2/parallel/S2/A15-P002.md) |
| [A15-P003](A15-P003.md) | S4 | 2 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A15-P003.md) |
| [A15-P004](A15-P004.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A15-P004.md) |
| [A15-P005](A15-P005.md) | S4 | 5 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A15-P005.md) |
| [A15-P006](A15-P006.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A15-P006.md) |
| [A15-P007](A15-P007.md) | S1 | 1 | 1 | [8e8ba30f0b](https://github.com/datrab/kubeclaw/blob/8e8ba30f0b4766443ad50ff6e4d321ce78002b82/docs/audit/phase2/parallel/S1/A15-P007.md) |
| [A15-P008](A15-P008.md) | S2 | 2 | 1 | [c0b7ea1c2a](https://github.com/datrab/kubeclaw/blob/c0b7ea1c2ac052d51bea76710894a563b5881aff/docs/audit/phase2/parallel/S2/A15-P008.md) |
| [A15-P009](A15-P009.md) | S1 | 8 | 1 | [bac5a8daad](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P009.md) |
| [A15-P010](A15-P010.md) | S3 | 1 | 1 | [de674790e0](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P010.md) |
| [A15-P011](A15-P011.md) | S5 | 5 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P011.md) |
| [A15-P012](A15-P012.md) | S1 | 6 | 1 | [8e8ba30f0b](https://github.com/datrab/kubeclaw/blob/8e8ba30f0b4766443ad50ff6e4d321ce78002b82/docs/audit/phase2/parallel/S1/A15-P012.md) |
| [A15-P013](A15-P013.md) | S5 | 1 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P013.md) |
| [A15-P014](A15-P014.md) | S2 | 1 | 1 | [c0b7ea1c2a](https://github.com/datrab/kubeclaw/blob/c0b7ea1c2ac052d51bea76710894a563b5881aff/docs/audit/phase2/parallel/S2/A15-P014.md) |
| [A15-P015](A15-P015.md) | S5 | 2 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P015.md) |
| [A15-P016](A15-P016.md) | S2 | 12 | 1 | [414db61509](https://github.com/datrab/kubeclaw/blob/414db61509a66d429e8574af53c3899646d3f7ad/docs/audit/phase2/parallel/S2/A15-P016.md) |
| [A15-P017](A15-P017.md) | S1 | 12 | 1 | [bac5a8daad](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P017.md) |
| [A15-P018](A15-P018.md) | S1 | 12 | 1 | [bac5a8daad](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P018.md) |
| [A15-P019](A15-P019.md) | S3 | 3 | 1 | [de674790e0](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P019.md) |
| [A15-P020](A15-P020.md) | S3 | 12 | 1 | [de674790e0](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P020.md) |
| [A15-P021](A15-P021.md) | S5 | 10 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P021.md) |
| [A15-P022](A15-P022.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P022.md) |
| [A15-P023](A15-P023.md) | S2 | 12 | 1 | [414db61509](https://github.com/datrab/kubeclaw/blob/414db61509a66d429e8574af53c3899646d3f7ad/docs/audit/phase2/parallel/S2/A15-P023.md) |
| [A15-P024](A15-P024.md) | S3 | 3 | 1 | [de674790e0](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P024.md) |
| [A15-P025](A15-P025.md) | S3 | 12 | 1 | [de674790e0](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P025.md) |
| [A15-P026](A15-P026.md) | S3 | 12 | 1 | [de674790e0](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P026.md) |
| [A15-P027](A15-P027.md) | S5 | 12 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P027.md) |
| [A15-P028](A15-P028.md) | S2 | 12 | 1 | [c0b7ea1c2a](https://github.com/datrab/kubeclaw/blob/c0b7ea1c2ac052d51bea76710894a563b5881aff/docs/audit/phase2/parallel/S2/A15-P028.md) |
| [A15-P029](A15-P029.md) | S4 | 12 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A15-P029.md) |
| [A15-P030](A15-P030.md) | S1 | 3 | 1 | [bac5a8daad](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P030.md) |

## A16

Agentenkontext und Dispatch · Auftragsfelder je Rolle bei Erstversuch, Retry und Blockade abgleichen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A16-P001](A16-P001.md) | S1 | 12 | 1 | [abf09c0b10](https://github.com/datrab/kubeclaw/blob/abf09c0b102d916625615de3218240e937e4a622/docs/audit/phase2/parallel/S1/A16-P001.md) |
| [A16-P002](A16-P002.md) | S3 | 4 | 1 | [2413b7b038](https://github.com/datrab/kubeclaw/blob/2413b7b038779f887be45f10b7e7133c0721adc8/docs/audit/phase2/parallel/S3/A16-P002.md) |
| [A16-P003](A16-P003.md) | S2 | 5 | 1 | [f4f10fd451](https://github.com/datrab/kubeclaw/blob/f4f10fd451940d6bbce268f2001f0715acc3ec61/docs/audit/phase2/parallel/S2/A16-P003.md) |
| [A16-P004](A16-P004.md) | S5 | 12 | 1 | [9a3c3157d0](https://github.com/datrab/kubeclaw/blob/9a3c3157d0cb6c9d21c17f1288b5045972fdecd5/docs/audit/phase2/parallel/S5/A16-P004.md) |
| [A16-P005](A16-P005.md) | S4 | 7 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A16-P005.md) |

## A17

Telemetrie und Observability · Ereignisse, Korrelation, Datenlücken und sichere Ausgabe prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A17-P001](A17-P001.md) | S4 | 1 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A17-P001.md) |
| [A17-P002](A17-P002.md) | S2 | 2 | 1 | [0b6ad06917](https://github.com/datrab/kubeclaw/blob/0b6ad06917a2528ce27c2cf438328756374551a5/docs/audit/phase2/parallel/S2/A17-P002.md) |
| [A17-P003](A17-P003.md) | S1 | 1 | 1 | [7c581f8334](https://github.com/datrab/kubeclaw/blob/7c581f83343c74ba4de8f62fef30fa8cda62f440/docs/audit/phase2/parallel/S1/A17-P003.md) |
| [A17-P004](A17-P004.md) | S5 | 5 | 1 | [2b34dd9147](https://github.com/datrab/kubeclaw/blob/2b34dd91474e5634086fca64a72bd6597e171a82/docs/audit/phase2/parallel/S5/A17-P004.md) |
| [A17-P005](A17-P005.md) | S2 | 11 | 1 | [3c183e00a9](https://github.com/datrab/kubeclaw/blob/3c183e00a91085a8aa32d9416037d3eaee334870/docs/audit/phase2/parallel/S2/A17-P005.md) |
| [A17-P006](A17-P006.md) | S3 | 11 | 1 | [2b25411e20](https://github.com/datrab/kubeclaw/blob/2b25411e2049af6e63ad2bfc092c1d4074d76289/docs/audit/phase2/parallel/S3/A17-P006.md) |
| [A17-P007](A17-P007.md) | S2 | 9 | 1 | [dc6a32b7b9](https://github.com/datrab/kubeclaw/blob/dc6a32b7b9f25914d95da33cae798f354f8c48d7/docs/audit/phase2/parallel/S2/A17-P007.md) |
| [A17-P008](A17-P008.md) | S1 | 12 | 1 | [f997e2fb5f](https://github.com/datrab/kubeclaw/blob/f997e2fb5f67aa01a1732a9945b1b38734d92b1e/docs/audit/phase2/parallel/S1/A17-P008.md) |
| [A17-P009](A17-P009.md) | S5 | 12 | 1 | [577911925d](https://github.com/datrab/kubeclaw/blob/577911925d9e6481be0b54575a23ea3e6039a494/docs/audit/phase2/parallel/S5/A17-P009.md) |
| [A17-P010](A17-P010.md) | S3 | 10 | 1 | [2b25411e20](https://github.com/datrab/kubeclaw/blob/2b25411e2049af6e63ad2bfc092c1d4074d76289/docs/audit/phase2/parallel/S3/A17-P010.md) |
| [A17-P011](A17-P011.md) | S4 | 9 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A17-P011.md) |
| [A17-P012](A17-P012.md) | S4 | 11 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A17-P012.md) |
| [A17-P013](A17-P013.md) | S3 | 1 | 1 | [2b25411e20](https://github.com/datrab/kubeclaw/blob/2b25411e2049af6e63ad2bfc092c1d4074d76289/docs/audit/phase2/parallel/S3/A17-P013.md) |
| [A17-P014](A17-P014.md) | S1 | 5 | 1 | [8f4fdf83c2](https://github.com/datrab/kubeclaw/blob/8f4fdf83c2dbf2d88bf5de0ebb205a90c453d18f/docs/audit/phase2/parallel/S1/A17-P014.md) |

## A18

Ops und operative Schnittstellen · Betriebsaktionen, Rechte, Nachweise und Fehlerzustände prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A18-P001](A18-P001.md) | S4 | 1 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A18-P001.md) |
| [A18-P002](A18-P002.md) | S5 | 1 | 1 | [a95685525c](https://github.com/datrab/kubeclaw/blob/a95685525c8197f64f7ca1947c100bbf25aabb99/docs/audit/phase2/parallel/S5/A18-P002.md) |
| [A18-P003](A18-P003.md) | S5 | 1 | 1 | [350fef5195](https://github.com/datrab/kubeclaw/blob/350fef51958eb5daad06aeb8c24a844b0660be68/docs/audit/phase2/parallel/S5/A18-P003.md) |
| [A18-P004](A18-P004.md) | S2 | 1 | 1 | [6e4396ce9c](https://github.com/datrab/kubeclaw/blob/6e4396ce9c6ead10102204dfc2fd5f977509acf0/docs/audit/phase2/parallel/S2/A18-P004.md) |
| [A18-P005](A18-P005.md) | S2 | 1 | 1 | [0163d9be4f](https://github.com/datrab/kubeclaw/blob/0163d9be4fcac470b5249755b245f87a90b7dbb2/docs/audit/phase2/parallel/S2/A18-P005.md) |
| [A18-P006](A18-P006.md) | S4 | 1 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A18-P006.md) |
| [A18-P007](A18-P007.md) | S4 | 8 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A18-P007.md) |
| [A18-P008](A18-P008.md) | S3 | 9 | 1 | [72e4e10444](https://github.com/datrab/kubeclaw/blob/72e4e10444d6699f1ae418623a8a7b943d5afc38/docs/audit/phase2/parallel/S3/A18-P008.md) |
| [A18-P009](A18-P009.md) | S1 | 2 | 1 | [209a289599](https://github.com/datrab/kubeclaw/blob/209a289599a357c69a5bbc4d764e62614d4d525c/docs/audit/phase2/parallel/S1/A18-P009.md) |
| [A18-P010](A18-P010.md) | S3 | 1 | 1 | [72e4e10444](https://github.com/datrab/kubeclaw/blob/72e4e10444d6699f1ae418623a8a7b943d5afc38/docs/audit/phase2/parallel/S3/A18-P010.md) |
| [A18-P011](A18-P011.md) | S1 | 5 | 1 | [07dbeacd26](https://github.com/datrab/kubeclaw/blob/07dbeacd26c47aa694b10684de6d9f26e56a90ed/docs/audit/phase2/parallel/S1/A18-P011.md) |
| [A18-P012](A18-P012.md) | S2 | 9 | 1 | [6bae7f0a95](https://github.com/datrab/kubeclaw/blob/6bae7f0a95f8940ee364dbea8b21625a4ce050c5/docs/audit/phase2/parallel/S2/A18-P012.md) |
| [A18-P013](A18-P013.md) | S4 | 12 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A18-P013.md) |
| [A18-P014](A18-P014.md) | S5 | 2 | 1 | [3023979d72](https://github.com/datrab/kubeclaw/blob/3023979d721569006ded86bd8724b0ebafa2ce24/docs/audit/phase2/parallel/S5/A18-P014.md) |
| [A18-P015](A18-P015.md) | S3 | 3 | 1 | [72e4e10444](https://github.com/datrab/kubeclaw/blob/72e4e10444d6699f1ae418623a8a7b943d5afc38/docs/audit/phase2/parallel/S3/A18-P015.md) |
| [A18-P016](A18-P016.md) | S1 | 4 | 1 | [1ebf4419f3](https://github.com/datrab/kubeclaw/blob/1ebf4419f3c0e0a47765988d8321d37cc26c624a/docs/audit/phase2/parallel/S1/A18-P016.md) |
| [A18-P017](A18-P017.md) | S1 | 12 | 1 | [11e1ed6c9e](https://github.com/datrab/kubeclaw/blob/11e1ed6c9e720ee40643e2c969b569d39da76fc9/docs/audit/phase2/parallel/S1/A18-P017.md) |
| [A18-P018](A18-P018.md) | S2 | 8 | 1 | [b1e84a4c80](https://github.com/datrab/kubeclaw/blob/b1e84a4c8043b665001e7b1b6d6b2a7c7572d2e7/docs/audit/phase2/parallel/S2/A18-P018.md) |
| [A18-P019](A18-P019.md) | S3 | 12 | 1 | [72e4e10444](https://github.com/datrab/kubeclaw/blob/72e4e10444d6699f1ae418623a8a7b943d5afc38/docs/audit/phase2/parallel/S3/A18-P019.md) |
| [A18-P020](A18-P020.md) | S5 | 12 | 1 | [67e2cda39a](https://github.com/datrab/kubeclaw/blob/67e2cda39a47c6e6aa70781e0c80ff5c3c26a235/docs/audit/phase2/parallel/S5/A18-P020.md) |
| [A18-P021](A18-P021.md) | S4 | 1 | 1 | [5659fb60a8](https://github.com/datrab/kubeclaw/blob/5659fb60a87b23e5d545c916eef1c4a78312c7ee/docs/audit/phase2/parallel/S4/A18-P021.md) |

## A19

Container, Runtime und Packaging · Build-Eingaben und tatsächlich ausgelieferte Runtime abgleichen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A19-P001](A19-P001.md) | S3 | 1 | 1 | [5f3eb26da5](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P001.md) |
| [A19-P002](A19-P002.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P002.md) |
| [A19-P003](A19-P003.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P003.md) |
| [A19-P004](A19-P004.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P004.md) |
| [A19-P005](A19-P005.md) | S2 | 1 | 1 | [b0ba4896ee](https://github.com/datrab/kubeclaw/blob/b0ba4896ee702e5caf02da3a0e7cb112b63b20a8/docs/audit/phase2/parallel/S2/A19-P005.md) |
| [A19-P006](A19-P006.md) | S5 | 1 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P006.md) |
| [A19-P007](A19-P007.md) | S5 | 1 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P007.md) |
| [A19-P008](A19-P008.md) | S1 | 1 | 1 | [20d6b7b22a](https://github.com/datrab/kubeclaw/blob/20d6b7b22a27640b8e0c515f8608b91e604feb96/docs/audit/phase2/parallel/S1/A19-P008.md) |
| [A19-P009](A19-P009.md) | S2 | 1 | 1 | [b0ba4896ee](https://github.com/datrab/kubeclaw/blob/b0ba4896ee702e5caf02da3a0e7cb112b63b20a8/docs/audit/phase2/parallel/S2/A19-P009.md) |
| [A19-P010](A19-P010.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P010.md) |
| [A19-P011](A19-P011.md) | S2 | 1 | 1 | [b0ba4896ee](https://github.com/datrab/kubeclaw/blob/b0ba4896ee702e5caf02da3a0e7cb112b63b20a8/docs/audit/phase2/parallel/S2/A19-P011.md) |
| [A19-P012](A19-P012.md) | S2 | 1 | 1 | [b0ba4896ee](https://github.com/datrab/kubeclaw/blob/b0ba4896ee702e5caf02da3a0e7cb112b63b20a8/docs/audit/phase2/parallel/S2/A19-P012.md) |
| [A19-P013](A19-P013.md) | S3 | 1 | 1 | [5f3eb26da5](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P013.md) |
| [A19-P014](A19-P014.md) | S1 | 12 | 1 | [50e941e8ee](https://github.com/datrab/kubeclaw/blob/50e941e8eeaf5f4dd11cf14567d017c726d4c143/docs/audit/phase2/parallel/S1/A19-P014.md) |
| [A19-P015](A19-P015.md) | S2 | 2 | 1 | [7256a51f55](https://github.com/datrab/kubeclaw/blob/7256a51f557fcc7223d85463951cc26563cfc727/docs/audit/phase2/parallel/S2/A19-P015.md) |
| [A19-P016](A19-P016.md) | S4 | 2 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P016.md) |
| [A19-P017](A19-P017.md) | S2 | 1 | 1 | [7256a51f55](https://github.com/datrab/kubeclaw/blob/7256a51f557fcc7223d85463951cc26563cfc727/docs/audit/phase2/parallel/S2/A19-P017.md) |
| [A19-P018](A19-P018.md) | S3 | 2 | 1 | [5f3eb26da5](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P018.md) |
| [A19-P019](A19-P019.md) | S3 | 5 | 1 | [5f3eb26da5](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P019.md) |
| [A19-P020](A19-P020.md) | S3 | 1 | 1 | [5f3eb26da5](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P020.md) |
| [A19-P021](A19-P021.md) | S5 | 8 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P021.md) |
| [A19-P022](A19-P022.md) | S1 | 1 | 1 | [86ee08b6cd](https://github.com/datrab/kubeclaw/blob/86ee08b6cdfa2bb664005be658536393b46f66e4/docs/audit/phase2/parallel/S1/A19-P022.md) |
| [A19-P023](A19-P023.md) | S4 | 4 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P023.md) |
| [A19-P024](A19-P024.md) | S5 | 1 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P024.md) |
| [A19-P025](A19-P025.md) | S3 | 1 | 1 | [5f3eb26da5](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P025.md) |
| [A19-P026](A19-P026.md) | S4 | 1 | 1 | [fd41a95da7](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P026.md) |
| [A19-P027](A19-P027.md) | S2 | 2 | 1 | [b0ba4896ee](https://github.com/datrab/kubeclaw/blob/b0ba4896ee702e5caf02da3a0e7cb112b63b20a8/docs/audit/phase2/parallel/S2/A19-P027.md) |
| [A19-P028](A19-P028.md) | S1 | 1 | 1 | [20d6b7b22a](https://github.com/datrab/kubeclaw/blob/20d6b7b22a27640b8e0c515f8608b91e604feb96/docs/audit/phase2/parallel/S1/A19-P028.md) |
| [A19-P029](A19-P029.md) | S5 | 1 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P029.md) |
| [A19-P030](A19-P030.md) | S1 | 1 | 1 | [86ee08b6cd](https://github.com/datrab/kubeclaw/blob/86ee08b6cdfa2bb664005be658536393b46f66e4/docs/audit/phase2/parallel/S1/A19-P030.md) |
| [A19-P031](A19-P031.md) | S1 | 1 | 1 | [20d6b7b22a](https://github.com/datrab/kubeclaw/blob/20d6b7b22a27640b8e0c515f8608b91e604feb96/docs/audit/phase2/parallel/S1/A19-P031.md) |
| [A19-P032](A19-P032.md) | S5 | 1 | 1 | [adf179fba4](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P032.md) |
| [A19-P033](A19-P033.md) | S1 | 2 | 1 | [50e941e8ee](https://github.com/datrab/kubeclaw/blob/50e941e8eeaf5f4dd11cf14567d017c726d4c143/docs/audit/phase2/parallel/S1/A19-P033.md) |
| [A19-P034](A19-P034.md) | S3 | 3 | 1 | [5f3eb26da5](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P034.md) |

## A20

Kubernetes, Helm und GitOps · Wertevorrang, Render-Ergebnis, Betriebsgrenzen und Rückweg prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A20-P001](A20-P001.md) | S2 | 2 | 1 | [9a185a2b6a](https://github.com/datrab/kubeclaw/blob/9a185a2b6aadd7602008f5d4ac0284e61de5ca6f/docs/audit/phase2/parallel/S2/A20-P001.md) |
| [A20-P002](A20-P002.md) | S4 | 1 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A20-P002.md) |
| [A20-P003](A20-P003.md) | S3 | 1 | 1 | [5f3fcaafd6](https://github.com/datrab/kubeclaw/blob/5f3fcaafd60eed53d0d7513182e60d00546948f2/docs/audit/phase2/parallel/S3/A20-P003.md) |
| [A20-P004](A20-P004.md) | S5 | 2 | 1 | [eb9e722677](https://github.com/datrab/kubeclaw/blob/eb9e7226770a6588851e7a73b0fe3ea79a9fd48b/docs/audit/phase2/parallel/S5/A20-P004.md) |
| [A20-P005](A20-P005.md) | S4 | 11 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A20-P005.md) |
| [A20-P006](A20-P006.md) | S4 | 12 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A20-P006.md) |
| [A20-P007](A20-P007.md) | S1 | 12 | 1 | [0e1d08d607](https://github.com/datrab/kubeclaw/blob/0e1d08d607171cdec1d293e957fd431e61328221/docs/audit/phase2/parallel/S1/A20-P007.md) |
| [A20-P008](A20-P008.md) | S1 | 3 | 1 | [310120457e](https://github.com/datrab/kubeclaw/blob/310120457e3902d060800117f88877e69713c96e/docs/audit/phase2/parallel/S1/A20-P008.md) |
| [A20-P009](A20-P009.md) | S2 | 2 | 1 | [6fe78b2929](https://github.com/datrab/kubeclaw/blob/6fe78b2929fb1bade0521fcb4e8bb96b445322d8/docs/audit/phase2/parallel/S2/A20-P009.md) |
| [A20-P010](A20-P010.md) | S4 | 9 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A20-P010.md) |
| [A20-P011](A20-P011.md) | S2 | 4 | 1 | [6996e08e78](https://github.com/datrab/kubeclaw/blob/6996e08e7849c2301fb23a7af35d81c6e7aa73dd/docs/audit/phase2/parallel/S2/A20-P011.md) |
| [A20-P012](A20-P012.md) | S1 | 1 | 1 | [f2ce0c2c8a](https://github.com/datrab/kubeclaw/blob/f2ce0c2c8a81e3e37276a71aa9627d8bc2b1cc53/docs/audit/phase2/parallel/S1/A20-P012.md) |
| [A20-P013](A20-P013.md) | S2 | 12 | 1 | [aa510d3df7](https://github.com/datrab/kubeclaw/blob/aa510d3df72285fff50a61747ed172ae8fb35108/docs/audit/phase2/parallel/S2/A20-P013.md) |
| [A20-P014](A20-P014.md) | S1 | 3 | 1 | [3247c9b733](https://github.com/datrab/kubeclaw/blob/3247c9b733641500d8a1db995cb091dcdff86dd1/docs/audit/phase2/parallel/S1/A20-P014.md) |
| [A20-P015](A20-P015.md) | S3 | 12 | 1 | [32f0d5d351](https://github.com/datrab/kubeclaw/blob/32f0d5d3519443bb8e1ead5e93f7756e9d0ff6f8/docs/audit/phase2/parallel/S3/A20-P015.md) |
| [A20-P016](A20-P016.md) | S5 | 11 | 1 | [eb9e722677](https://github.com/datrab/kubeclaw/blob/eb9e7226770a6588851e7a73b0fe3ea79a9fd48b/docs/audit/phase2/parallel/S5/A20-P016.md) |
| [A20-P017](A20-P017.md) | S2 | 9 | 1 | [e7f0cc2f26](https://github.com/datrab/kubeclaw/blob/e7f0cc2f262efa62b7b05b0955cbaf54167caa6a/docs/audit/phase2/parallel/S2/A20-P017.md) |
| [A20-P018](A20-P018.md) | S3 | 2 | 1 | [71a4dfbc6c](https://github.com/datrab/kubeclaw/blob/71a4dfbc6cb9ef733d6de50f6919f44941d1ea9a/docs/audit/phase2/parallel/S3/A20-P018.md) |
| [A20-P019](A20-P019.md) | S1 | 12 | 1 | [ef47d3d000](https://github.com/datrab/kubeclaw/blob/ef47d3d000c2d5d9fe9d2db8cbb29ce9cbc9eedc/docs/audit/phase2/parallel/S1/A20-P019.md) |
| [A20-P020](A20-P020.md) | S5 | 12 | 1 | [0cab9d82f0](https://github.com/datrab/kubeclaw/blob/0cab9d82f061b4415d6ca63e1d87da0e16d66900/docs/audit/phase2/parallel/S5/A20-P020.md) |
| [A20-P021](A20-P021.md) | S2 | 12 | 1 | [bfdb22461e](https://github.com/datrab/kubeclaw/blob/bfdb22461ec88621bd4a1c9bfb92893ac1db1327/docs/audit/phase2/parallel/S2/A20-P021.md) |
| [A20-P022](A20-P022.md) | S5 | 3 | 1 | [0cab9d82f0](https://github.com/datrab/kubeclaw/blob/0cab9d82f061b4415d6ca63e1d87da0e16d66900/docs/audit/phase2/parallel/S5/A20-P022.md) |
| [A20-P023](A20-P023.md) | S4 | 7 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A20-P023.md) |
| [A20-P024](A20-P024.md) | S4 | 3 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A20-P024.md) |
| [A20-P025](A20-P025.md) | S5 | 1 | 1 | [0cab9d82f0](https://github.com/datrab/kubeclaw/blob/0cab9d82f061b4415d6ca63e1d87da0e16d66900/docs/audit/phase2/parallel/S5/A20-P025.md) |
| [A20-P026](A20-P026.md) | S5 | 2 | 1 | [329f4a72b4](https://github.com/datrab/kubeclaw/blob/329f4a72b4a3e1d9f9a00051d67ee147895bd7fa/docs/audit/phase2/parallel/S5/A20-P026.md) |
| [A20-P027](A20-P027.md) | S1 | 1 | 1 | [f64880bfe2](https://github.com/datrab/kubeclaw/blob/f64880bfe27f95ad807a38add762c30dfa615c0a/docs/audit/phase2/parallel/S1/A20-P027.md) |
| [A20-P028](A20-P028.md) | S1 | 11 | 1 | [7a2e699e2d](https://github.com/datrab/kubeclaw/blob/7a2e699e2d6978056c8015c07a40bb6e8312e7dc/docs/audit/phase2/parallel/S1/A20-P028.md) |
| [A20-P029](A20-P029.md) | S2 | 4 | 1 | [aea00adb07](https://github.com/datrab/kubeclaw/blob/aea00adb072b904435f4ba913ad07cd6fa3d3dba/docs/audit/phase2/parallel/S2/A20-P029.md) |
| [A20-P030](A20-P030.md) | S3 | 1 | 1 | [5f3fcaafd6](https://github.com/datrab/kubeclaw/blob/5f3fcaafd60eed53d0d7513182e60d00546948f2/docs/audit/phase2/parallel/S3/A20-P030.md) |
| [A20-P031](A20-P031.md) | S4 | 2 | 1 | [6f35f0544d](https://github.com/datrab/kubeclaw/blob/6f35f0544d0bc2c79fe1b2ec0000b090e059a8dd/docs/audit/phase2/parallel/S4/A20-P031.md) |
| [A20-P032](A20-P032.md) | S3 | 5 | 1 | [13987249db](https://github.com/datrab/kubeclaw/blob/13987249db802880cfbb1ac424b93756cf504fdb/docs/audit/phase2/parallel/S3/A20-P032.md) |
| [A20-P033](A20-P033.md) | S1 | 1 | 1 | [a6e3a1aad6](https://github.com/datrab/kubeclaw/blob/a6e3a1aad625cadbc97658d087f8a4bd87edeaeb/docs/audit/phase2/parallel/S1/A20-P033.md) |
| [A20-P034](A20-P034.md) | S5 | 5 | 1 | [eb9e722677](https://github.com/datrab/kubeclaw/blob/eb9e7226770a6588851e7a73b0fe3ea79a9fd48b/docs/audit/phase2/parallel/S5/A20-P034.md) |
| [A20-P035](A20-P035.md) | S3 | 12 | 1 | [7e5001228c](https://github.com/datrab/kubeclaw/blob/7e5001228ccf6d48f807624f206d436ec2d66524/docs/audit/phase2/parallel/S3/A20-P035.md) |
| [A20-P036](A20-P036.md) | S3 | 8 | 1 | [2e57ca5f6e](https://github.com/datrab/kubeclaw/blob/2e57ca5f6e56672fdb01955c0bd1ed5520d332ac/docs/audit/phase2/parallel/S3/A20-P036.md) |

## A21

CI, Releases und Deployment · Quellrevision bis zur Freigabe, Artefakten und Rücknahme verfolgen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A21-P001](A21-P001.md) | S1 | 1 | 1 | [9691cadad7](https://github.com/datrab/kubeclaw/blob/9691cadad7eb5ec87e2ce7d6e3c8d30322552fee/docs/audit/phase2/parallel/S1/A21-P001.md) |
| [A21-P002](A21-P002.md) | S5 | 12 | 1 | [364b4e2bb2](https://github.com/datrab/kubeclaw/blob/364b4e2bb2b27bf2378822f3a2f43e9fc5286e90/docs/audit/phase2/parallel/S5/A21-P002.md) |
| [A21-P003](A21-P003.md) | S3 | 5 | 1 | [717af687bc](https://github.com/datrab/kubeclaw/blob/717af687bc91988cdca565e19dc43ef3b67211ff/docs/audit/phase2/parallel/S3/A21-P003.md) |
| [A21-P004](A21-P004.md) | S1 | 4 | 1 | [c20d3fdf8d](https://github.com/datrab/kubeclaw/blob/c20d3fdf8d3a4ee4fb299945dbc076a4d46e76da/docs/audit/phase2/parallel/S1/A21-P004.md) |
| [A21-P005](A21-P005.md) | S3 | 1 | 1 | [b509fb2d63](https://github.com/datrab/kubeclaw/blob/b509fb2d630f133c184d0645e667b24479a2b0eb/docs/audit/phase2/parallel/S3/A21-P005.md) |
| [A21-P006](A21-P006.md) | S2 | 1 | 1 | [cc707b75c3](https://github.com/datrab/kubeclaw/blob/cc707b75c3ca48e4309158ceec029d19d30e79c2/docs/audit/phase2/parallel/S2/A21-P006.md) |
| [A21-P007](A21-P007.md) | S4 | 3 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P007.md) |
| [A21-P008](A21-P008.md) | S1 | 4 | 1 | [7c6c90b844](https://github.com/datrab/kubeclaw/blob/7c6c90b8445dc1af2475f49aa89edd36f515fdaf/docs/audit/phase2/parallel/S1/A21-P008.md) |
| [A21-P009](A21-P009.md) | S3 | 4 | 1 | [8bd8bfb827](https://github.com/datrab/kubeclaw/blob/8bd8bfb827b67bc6d51d37ddf92cc112718a0fe7/docs/audit/phase2/parallel/S3/A21-P009.md) |
| [A21-P010](A21-P010.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P010.md) |
| [A21-P011](A21-P011.md) | S2 | 4 | 1 | [6f757d7e72](https://github.com/datrab/kubeclaw/blob/6f757d7e72fde7f3949b3ab0c686a6d401f22667/docs/audit/phase2/parallel/S2/A21-P011.md) |
| [A21-P012](A21-P012.md) | S1 | 4 | 1 | [7c6c90b844](https://github.com/datrab/kubeclaw/blob/7c6c90b8445dc1af2475f49aa89edd36f515fdaf/docs/audit/phase2/parallel/S1/A21-P012.md) |
| [A21-P013](A21-P013.md) | S3 | 4 | 1 | [aca23cb950](https://github.com/datrab/kubeclaw/blob/aca23cb9503a1ae90e03301275d33c6a5e0d8a6a/docs/audit/phase2/parallel/S3/A21-P013.md) |
| [A21-P014](A21-P014.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P014.md) |
| [A21-P015](A21-P015.md) | S2 | 4 | 1 | [6f757d7e72](https://github.com/datrab/kubeclaw/blob/6f757d7e72fde7f3949b3ab0c686a6d401f22667/docs/audit/phase2/parallel/S2/A21-P015.md) |
| [A21-P016](A21-P016.md) | S1 | 4 | 1 | [7c6c90b844](https://github.com/datrab/kubeclaw/blob/7c6c90b8445dc1af2475f49aa89edd36f515fdaf/docs/audit/phase2/parallel/S1/A21-P016.md) |
| [A21-P017](A21-P017.md) | S3 | 4 | 1 | [8bd8bfb827](https://github.com/datrab/kubeclaw/blob/8bd8bfb827b67bc6d51d37ddf92cc112718a0fe7/docs/audit/phase2/parallel/S3/A21-P017.md) |
| [A21-P018](A21-P018.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P018.md) |
| [A21-P019](A21-P019.md) | S2 | 4 | 1 | [0755ca1da8](https://github.com/datrab/kubeclaw/blob/0755ca1da8dff362809de81ad5ad8e0b5757eff1/docs/audit/phase2/parallel/S2/A21-P019.md) |
| [A21-P020](A21-P020.md) | S5 | 4 | 1 | [1392e9f354](https://github.com/datrab/kubeclaw/blob/1392e9f354c2659c2a44c3b8d2b24cf3573371e4/docs/audit/phase2/parallel/S5/A21-P020.md) |
| [A21-P021](A21-P021.md) | S1 | 4 | 1 | [7c6c90b844](https://github.com/datrab/kubeclaw/blob/7c6c90b8445dc1af2475f49aa89edd36f515fdaf/docs/audit/phase2/parallel/S1/A21-P021.md) |
| [A21-P022](A21-P022.md) | S3 | 4 | 1 | [8bd8bfb827](https://github.com/datrab/kubeclaw/blob/8bd8bfb827b67bc6d51d37ddf92cc112718a0fe7/docs/audit/phase2/parallel/S3/A21-P022.md) |
| [A21-P023](A21-P023.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P023.md) |
| [A21-P024](A21-P024.md) | S2 | 4 | 1 | [036a4ad7cd](https://github.com/datrab/kubeclaw/blob/036a4ad7cdb64bcacb2c2a4b3001a02867771441/docs/audit/phase2/parallel/S2/A21-P024.md) |
| [A21-P025](A21-P025.md) | S5 | 4 | 1 | [1392e9f354](https://github.com/datrab/kubeclaw/blob/1392e9f354c2659c2a44c3b8d2b24cf3573371e4/docs/audit/phase2/parallel/S5/A21-P025.md) |
| [A21-P026](A21-P026.md) | S1 | 4 | 1 | [a404e11d76](https://github.com/datrab/kubeclaw/blob/a404e11d767cf70290642327a443aef5113d4731/docs/audit/phase2/parallel/S1/A21-P026.md) |
| [A21-P027](A21-P027.md) | S3 | 4 | 1 | [8bd8bfb827](https://github.com/datrab/kubeclaw/blob/8bd8bfb827b67bc6d51d37ddf92cc112718a0fe7/docs/audit/phase2/parallel/S3/A21-P027.md) |
| [A21-P028](A21-P028.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P028.md) |
| [A21-P029](A21-P029.md) | S2 | 4 | 1 | [036a4ad7cd](https://github.com/datrab/kubeclaw/blob/036a4ad7cdb64bcacb2c2a4b3001a02867771441/docs/audit/phase2/parallel/S2/A21-P029.md) |
| [A21-P030](A21-P030.md) | S5 | 4 | 1 | [695cf9b9d2](https://github.com/datrab/kubeclaw/blob/695cf9b9d2609c98706311efe437880888098320/docs/audit/phase2/parallel/S5/A21-P030.md) |
| [A21-P031](A21-P031.md) | S1 | 4 | 1 | [a404e11d76](https://github.com/datrab/kubeclaw/blob/a404e11d767cf70290642327a443aef5113d4731/docs/audit/phase2/parallel/S1/A21-P031.md) |
| [A21-P032](A21-P032.md) | S3 | 4 | 1 | [8bd8bfb827](https://github.com/datrab/kubeclaw/blob/8bd8bfb827b67bc6d51d37ddf92cc112718a0fe7/docs/audit/phase2/parallel/S3/A21-P032.md) |
| [A21-P033](A21-P033.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P033.md) |
| [A21-P034](A21-P034.md) | S2 | 4 | 1 | [6f757d7e72](https://github.com/datrab/kubeclaw/blob/6f757d7e72fde7f3949b3ab0c686a6d401f22667/docs/audit/phase2/parallel/S2/A21-P034.md) |
| [A21-P035](A21-P035.md) | S5 | 4 | 1 | [695cf9b9d2](https://github.com/datrab/kubeclaw/blob/695cf9b9d2609c98706311efe437880888098320/docs/audit/phase2/parallel/S5/A21-P035.md) |
| [A21-P036](A21-P036.md) | S1 | 4 | 1 | [a404e11d76](https://github.com/datrab/kubeclaw/blob/a404e11d767cf70290642327a443aef5113d4731/docs/audit/phase2/parallel/S1/A21-P036.md) |
| [A21-P037](A21-P037.md) | S3 | 4 | 1 | [7a43560939](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/A21-P037.md) |
| [A21-P038](A21-P038.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P038.md) |
| [A21-P039](A21-P039.md) | S2 | 4 | 1 | [6f757d7e72](https://github.com/datrab/kubeclaw/blob/6f757d7e72fde7f3949b3ab0c686a6d401f22667/docs/audit/phase2/parallel/S2/A21-P039.md) |
| [A21-P040](A21-P040.md) | S5 | 4 | 1 | [695cf9b9d2](https://github.com/datrab/kubeclaw/blob/695cf9b9d2609c98706311efe437880888098320/docs/audit/phase2/parallel/S5/A21-P040.md) |
| [A21-P041](A21-P041.md) | S1 | 4 | 1 | [a404e11d76](https://github.com/datrab/kubeclaw/blob/a404e11d767cf70290642327a443aef5113d4731/docs/audit/phase2/parallel/S1/A21-P041.md) |
| [A21-P042](A21-P042.md) | S3 | 4 | 1 | [7a43560939](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/A21-P042.md) |
| [A21-P043](A21-P043.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P043.md) |
| [A21-P044](A21-P044.md) | S2 | 4 | 1 | [6f757d7e72](https://github.com/datrab/kubeclaw/blob/6f757d7e72fde7f3949b3ab0c686a6d401f22667/docs/audit/phase2/parallel/S2/A21-P044.md) |
| [A21-P045](A21-P045.md) | S5 | 4 | 1 | [695cf9b9d2](https://github.com/datrab/kubeclaw/blob/695cf9b9d2609c98706311efe437880888098320/docs/audit/phase2/parallel/S5/A21-P045.md) |
| [A21-P046](A21-P046.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P046.md) |
| [A21-P047](A21-P047.md) | S3 | 4 | 1 | [aca23cb950](https://github.com/datrab/kubeclaw/blob/aca23cb9503a1ae90e03301275d33c6a5e0d8a6a/docs/audit/phase2/parallel/S3/A21-P047.md) |
| [A21-P048](A21-P048.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P048.md) |
| [A21-P049](A21-P049.md) | S2 | 4 | 1 | [6f757d7e72](https://github.com/datrab/kubeclaw/blob/6f757d7e72fde7f3949b3ab0c686a6d401f22667/docs/audit/phase2/parallel/S2/A21-P049.md) |
| [A21-P050](A21-P050.md) | S5 | 4 | 1 | [5c347281f0](https://github.com/datrab/kubeclaw/blob/5c347281f053d71bb6f1a0fe0e9b9bea5edf166e/docs/audit/phase2/parallel/S5/A21-P050.md) |
| [A21-P051](A21-P051.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P051.md) |
| [A21-P052](A21-P052.md) | S3 | 4 | 1 | [aca23cb950](https://github.com/datrab/kubeclaw/blob/aca23cb9503a1ae90e03301275d33c6a5e0d8a6a/docs/audit/phase2/parallel/S3/A21-P052.md) |
| [A21-P053](A21-P053.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P053.md) |
| [A21-P054](A21-P054.md) | S2 | 4 | 1 | [036a4ad7cd](https://github.com/datrab/kubeclaw/blob/036a4ad7cdb64bcacb2c2a4b3001a02867771441/docs/audit/phase2/parallel/S2/A21-P054.md) |
| [A21-P055](A21-P055.md) | S5 | 4 | 1 | [d1708d2ffc](https://github.com/datrab/kubeclaw/blob/d1708d2ffcb834317d81c58a7da98eb216d5c279/docs/audit/phase2/parallel/S5/A21-P055.md) |
| [A21-P056](A21-P056.md) | S1 | 4 | 1 | [a404e11d76](https://github.com/datrab/kubeclaw/blob/a404e11d767cf70290642327a443aef5113d4731/docs/audit/phase2/parallel/S1/A21-P056.md) |
| [A21-P057](A21-P057.md) | S3 | 4 | 1 | [aca23cb950](https://github.com/datrab/kubeclaw/blob/aca23cb9503a1ae90e03301275d33c6a5e0d8a6a/docs/audit/phase2/parallel/S3/A21-P057.md) |
| [A21-P058](A21-P058.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P058.md) |
| [A21-P059](A21-P059.md) | S2 | 4 | 1 | [036a4ad7cd](https://github.com/datrab/kubeclaw/blob/036a4ad7cdb64bcacb2c2a4b3001a02867771441/docs/audit/phase2/parallel/S2/A21-P059.md) |
| [A21-P060](A21-P060.md) | S5 | 4 | 1 | [d1708d2ffc](https://github.com/datrab/kubeclaw/blob/d1708d2ffcb834317d81c58a7da98eb216d5c279/docs/audit/phase2/parallel/S5/A21-P060.md) |
| [A21-P061](A21-P061.md) | S1 | 4 | 1 | [a404e11d76](https://github.com/datrab/kubeclaw/blob/a404e11d767cf70290642327a443aef5113d4731/docs/audit/phase2/parallel/S1/A21-P061.md) |
| [A21-P062](A21-P062.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P062.md) |
| [A21-P063](A21-P063.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P063.md) |
| [A21-P064](A21-P064.md) | S2 | 4 | 1 | [ffcf630938](https://github.com/datrab/kubeclaw/blob/ffcf63093836874a5fe92dd26eafa8262c68af09/docs/audit/phase2/parallel/S2/A21-P064.md) |
| [A21-P065](A21-P065.md) | S5 | 4 | 1 | [0eb914af01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/A21-P065.md) |
| [A21-P066](A21-P066.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P066.md) |
| [A21-P067](A21-P067.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P067.md) |
| [A21-P068](A21-P068.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P068.md) |
| [A21-P069](A21-P069.md) | S2 | 4 | 1 | [ffcf630938](https://github.com/datrab/kubeclaw/blob/ffcf63093836874a5fe92dd26eafa8262c68af09/docs/audit/phase2/parallel/S2/A21-P069.md) |
| [A21-P070](A21-P070.md) | S5 | 4 | 1 | [0eb914af01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/A21-P070.md) |
| [A21-P071](A21-P071.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P071.md) |
| [A21-P072](A21-P072.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P072.md) |
| [A21-P073](A21-P073.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P073.md) |
| [A21-P074](A21-P074.md) | S2 | 4 | 1 | [b02371f8a1](https://github.com/datrab/kubeclaw/blob/b02371f8a123eca213a91c688830a087a395f63f/docs/audit/phase2/parallel/S2/A21-P074.md) |
| [A21-P075](A21-P075.md) | S5 | 4 | 1 | [0eb914af01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/A21-P075.md) |
| [A21-P076](A21-P076.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P076.md) |
| [A21-P077](A21-P077.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P077.md) |
| [A21-P078](A21-P078.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P078.md) |
| [A21-P079](A21-P079.md) | S2 | 4 | 1 | [b02371f8a1](https://github.com/datrab/kubeclaw/blob/b02371f8a123eca213a91c688830a087a395f63f/docs/audit/phase2/parallel/S2/A21-P079.md) |
| [A21-P080](A21-P080.md) | S5 | 4 | 1 | [0eb914af01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/A21-P080.md) |
| [A21-P081](A21-P081.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P081.md) |
| [A21-P082](A21-P082.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P082.md) |
| [A21-P083](A21-P083.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P083.md) |
| [A21-P084](A21-P084.md) | S2 | 4 | 1 | [65a2e55207](https://github.com/datrab/kubeclaw/blob/65a2e55207f85f12a17ca270b1d9a5ec69653040/docs/audit/phase2/parallel/S2/A21-P084.md) |
| [A21-P085](A21-P085.md) | S5 | 4 | 1 | [72328a8442](https://github.com/datrab/kubeclaw/blob/72328a84426f6ce6883b0b66a673f0ff74d6768d/docs/audit/phase2/parallel/S5/A21-P085.md) |
| [A21-P086](A21-P086.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P086.md) |
| [A21-P087](A21-P087.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P087.md) |
| [A21-P088](A21-P088.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P088.md) |
| [A21-P089](A21-P089.md) | S2 | 4 | 1 | [65a2e55207](https://github.com/datrab/kubeclaw/blob/65a2e55207f85f12a17ca270b1d9a5ec69653040/docs/audit/phase2/parallel/S2/A21-P089.md) |
| [A21-P090](A21-P090.md) | S5 | 4 | 1 | [72328a8442](https://github.com/datrab/kubeclaw/blob/72328a84426f6ce6883b0b66a673f0ff74d6768d/docs/audit/phase2/parallel/S5/A21-P090.md) |
| [A21-P091](A21-P091.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P091.md) |
| [A21-P092](A21-P092.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P092.md) |
| [A21-P093](A21-P093.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P093.md) |
| [A21-P094](A21-P094.md) | S2 | 4 | 1 | [65a2e55207](https://github.com/datrab/kubeclaw/blob/65a2e55207f85f12a17ca270b1d9a5ec69653040/docs/audit/phase2/parallel/S2/A21-P094.md) |
| [A21-P095](A21-P095.md) | S5 | 4 | 1 | [72328a8442](https://github.com/datrab/kubeclaw/blob/72328a84426f6ce6883b0b66a673f0ff74d6768d/docs/audit/phase2/parallel/S5/A21-P095.md) |
| [A21-P096](A21-P096.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P096.md) |
| [A21-P097](A21-P097.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P097.md) |
| [A21-P098](A21-P098.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P098.md) |
| [A21-P099](A21-P099.md) | S2 | 4 | 1 | [65a2e55207](https://github.com/datrab/kubeclaw/blob/65a2e55207f85f12a17ca270b1d9a5ec69653040/docs/audit/phase2/parallel/S2/A21-P099.md) |
| [A21-P100](A21-P100.md) | S5 | 4 | 1 | [72328a8442](https://github.com/datrab/kubeclaw/blob/72328a84426f6ce6883b0b66a673f0ff74d6768d/docs/audit/phase2/parallel/S5/A21-P100.md) |
| [A21-P101](A21-P101.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P101.md) |
| [A21-P102](A21-P102.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P102.md) |
| [A21-P103](A21-P103.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P103.md) |
| [A21-P104](A21-P104.md) | S2 | 4 | 1 | [b02371f8a1](https://github.com/datrab/kubeclaw/blob/b02371f8a123eca213a91c688830a087a395f63f/docs/audit/phase2/parallel/S2/A21-P104.md) |
| [A21-P105](A21-P105.md) | S5 | 4 | 1 | [72328a8442](https://github.com/datrab/kubeclaw/blob/72328a84426f6ce6883b0b66a673f0ff74d6768d/docs/audit/phase2/parallel/S5/A21-P105.md) |
| [A21-P106](A21-P106.md) | S1 | 4 | 1 | [0c48caec69](https://github.com/datrab/kubeclaw/blob/0c48caec69590e9b30883789fb1d912c9b9dab83/docs/audit/phase2/parallel/S1/A21-P106.md) |
| [A21-P107](A21-P107.md) | S5 | 12 | 1 | [809ff86c8d](https://github.com/datrab/kubeclaw/blob/809ff86c8dd6d708d30901bc38f471f831e189c5/docs/audit/phase2/parallel/S5/A21-P107.md) |
| [A21-P108](A21-P108.md) | S5 | 7 | 1 | [11996e2ae3](https://github.com/datrab/kubeclaw/blob/11996e2ae3b31fb1eae29d2414254e68a7f90d16/docs/audit/phase2/parallel/S5/A21-P108.md) |
| [A21-P109](A21-P109.md) | S5 | 1 | 11 | [809ff86c8d](https://github.com/datrab/kubeclaw/blob/809ff86c8dd6d708d30901bc38f471f831e189c5/docs/audit/phase2/parallel/S5/A21-P109.md) |
| [A21-P110](A21-P110.md) | S2 | 12 | 1 | [b1afb341a8](https://github.com/datrab/kubeclaw/blob/b1afb341a80ceaa958b03cf4e7d3a47bb05308c2/docs/audit/phase2/parallel/S2/A21-P110.md) |
| [A21-P111](A21-P111.md) | S4 | 12 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P111.md) |
| [A21-P112](A21-P112.md) | S5 | 12 | 1 | [45df90bafe](https://github.com/datrab/kubeclaw/blob/45df90bafe96377c106d774a96e126c6f9d7ebb0/docs/audit/phase2/parallel/S5/A21-P112.md) |
| [A21-P113](A21-P113.md) | S1 | 12 | 1 | [cadb166812](https://github.com/datrab/kubeclaw/blob/cadb1668120a2a11e9280515c1da0d7406421f55/docs/audit/phase2/parallel/S1/A21-P113.md) |
| [A21-P114](A21-P114.md) | S5 | 3 | 1 | [809ff86c8d](https://github.com/datrab/kubeclaw/blob/809ff86c8dd6d708d30901bc38f471f831e189c5/docs/audit/phase2/parallel/S5/A21-P114.md) |
| [A21-P115](A21-P115.md) | S3 | 8 | 1 | [717af687bc](https://github.com/datrab/kubeclaw/blob/717af687bc91988cdca565e19dc43ef3b67211ff/docs/audit/phase2/parallel/S3/A21-P115.md) |
| [A21-P116](A21-P116.md) | S3 | 7 | 1 | [019a7b25c2](https://github.com/datrab/kubeclaw/blob/019a7b25c2e6256b6161cd32a76214eca87d7b4a/docs/audit/phase2/parallel/S3/A21-P116.md) |
| [A21-P117](A21-P117.md) | S2 | 2 | 1 | [6aff11414a](https://github.com/datrab/kubeclaw/blob/6aff11414a360c96b36b70d6ab3fb4c4cd349f31/docs/audit/phase2/parallel/S2/A21-P117.md) |
| [A21-P118](A21-P118.md) | S1 | 6 | 1 | [ba9f85ec3f](https://github.com/datrab/kubeclaw/blob/ba9f85ec3ff14529bf730c5ac83952aaf3fa1841/docs/audit/phase2/parallel/S1/A21-P118.md) |
| [A21-P119](A21-P119.md) | S4 | 12 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P119.md) |
| [A21-P120](A21-P120.md) | S2 | 12 | 1 | [b1afb341a8](https://github.com/datrab/kubeclaw/blob/b1afb341a80ceaa958b03cf4e7d3a47bb05308c2/docs/audit/phase2/parallel/S2/A21-P120.md) |
| [A21-P121](A21-P121.md) | S3 | 4 | 1 | [415f8c13e4](https://github.com/datrab/kubeclaw/blob/415f8c13e4821faffcc306de958355d9af6e1d5b/docs/audit/phase2/parallel/S3/A21-P121.md) |
| [A21-P122](A21-P122.md) | S4 | 4 | 1 | [cba44d590f](https://github.com/datrab/kubeclaw/blob/cba44d590f9a08cfd353d0745a6b05add43097e6/docs/audit/phase2/parallel/S4/A21-P122.md) |
| [A21-P123](A21-P123.md) | S2 | 4 | 1 | [f8a8bf1729](https://github.com/datrab/kubeclaw/blob/f8a8bf172964107214923c6f035f43dd677805e2/docs/audit/phase2/parallel/S2/A21-P123.md) |

## A22

Tests und Verifikation · Abdeckung und Gegenproben auch für alternative Fehlerpfade nachweisen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A22-P001](A22-P001.md) | A22 · T03 | 2 | 1 | [10d59fd25b](https://github.com/datrab/kubeclaw/blob/10d59fd25bfa61d66607521b49c1b0b34c74ba05/docs/audit/phase2/parallel/T03/A22-P001.md) |
| [A22-P002](A22-P002.md) | A22 · T08 | 1 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P002.md) |
| [A22-P003](A22-P003.md) | A22 · T01 | 1 | 1 | [306f28459f](https://github.com/datrab/kubeclaw/blob/306f28459f9ec3011516f08d8ae965d64a1154f8/docs/audit/phase2/parallel/T01/A22-P003.md) |
| [A22-P004](A22-P004.md) | A22 · T02 | 12 | 1 | [d5787f9e0c](https://github.com/datrab/kubeclaw/blob/d5787f9e0c68b21fc429387b3103a07d8821136a/docs/audit/phase2/parallel/T02/A22-P004.md) |
| [A22-P005](A22-P005.md) | A22 · T09 | 12 | 1 | [8c8bb58422](https://github.com/datrab/kubeclaw/blob/8c8bb584228828e00450e35820a90e276b3c6204/docs/audit/phase2/parallel/T09/A22-P005.md) |
| [A22-P006](A22-P006.md) | A22 · T09 | 12 | 1 | [281c463ddb](https://github.com/datrab/kubeclaw/blob/281c463ddb6956455a53bc4f1ef703e24e9de3a5/docs/audit/phase2/parallel/T09/A22-P006.md) |
| [A22-P007](A22-P007.md) | A22 · T10 | 12 | 1 | [748bb64676](https://github.com/datrab/kubeclaw/blob/748bb64676933ea377a6acdbda673b696b97eafb/docs/audit/phase2/parallel/T10/A22-P007.md) |
| [A22-P008](A22-P008.md) | A22 · T05 | 6 | 1 | [ba861b3dfa](https://github.com/datrab/kubeclaw/blob/ba861b3dfa78fbedfe74bc862d0bedefcd0cf9ea/docs/audit/phase2/parallel/T05/A22-P008.md) |
| [A22-P009](A22-P009.md) | A22 · T08 | 9 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P009.md) |
| [A22-P010](A22-P010.md) | A22 · T03 | 9 | 1 | [d17fc86190](https://github.com/datrab/kubeclaw/blob/d17fc861903adb00a65f6605d0a6a9d1eb9198db/docs/audit/phase2/parallel/T03/A22-P010.md) |
| [A22-P011](A22-P011.md) | A22 · T01 | 1 | 2 | [09719c22c9](https://github.com/datrab/kubeclaw/blob/09719c22c9043f12f5dafcc985f884b5d669dbcb/docs/audit/phase2/parallel/T01/A22-P011.md) |
| [A22-P012](A22-P012.md) | A22 · T05 | 2 | 1 | [4a9975db13](https://github.com/datrab/kubeclaw/blob/4a9975db13828e68f2abc179acbfb77c812f55af/docs/audit/phase2/parallel/T05/A22-P012.md) |
| [A22-P013](A22-P013.md) | A22 · T10 | 1 | 1 | [c20b102459](https://github.com/datrab/kubeclaw/blob/c20b1024594406dc0e5d597ea2ca99d71aa184ed/docs/audit/phase2/parallel/T10/A22-P013.md) |
| [A22-P014](A22-P014.md) | A22 · T10 | 1 | 1 | [c20b102459](https://github.com/datrab/kubeclaw/blob/c20b1024594406dc0e5d597ea2ca99d71aa184ed/docs/audit/phase2/parallel/T10/A22-P014.md) |
| [A22-P015](A22-P015.md) | A22 · T01 | 2 | 1 | [306f28459f](https://github.com/datrab/kubeclaw/blob/306f28459f9ec3011516f08d8ae965d64a1154f8/docs/audit/phase2/parallel/T01/A22-P015.md) |
| [A22-P016](A22-P016.md) | A22 · T06 | 2 | 1 | [01ffa60326](https://github.com/datrab/kubeclaw/blob/01ffa603267eaebe8eaefeb39c843c30392f7915/docs/audit/phase2/parallel/T06/A22-P016.md) |
| [A22-P017](A22-P017.md) | A22 · T01 | 1 | 1 | [306f28459f](https://github.com/datrab/kubeclaw/blob/306f28459f9ec3011516f08d8ae965d64a1154f8/docs/audit/phase2/parallel/T01/A22-P017.md) |
| [A22-P018](A22-P018.md) | A22 · T09 | 1 | 1 | [930b43b9b4](https://github.com/datrab/kubeclaw/blob/930b43b9b4a3f16aeb16f8e84e983c3e94c8ed23/docs/audit/phase2/parallel/T09/A22-P018.md) |
| [A22-P019](A22-P019.md) | A22 · T05 | 1 | 1 | [4a9975db13](https://github.com/datrab/kubeclaw/blob/4a9975db13828e68f2abc179acbfb77c812f55af/docs/audit/phase2/parallel/T05/A22-P019.md) |
| [A22-P020](A22-P020.md) | A22 · T08 | 2 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P020.md) |
| [A22-P021](A22-P021.md) | A22 · T02 | 1 | 1 | [313022347a](https://github.com/datrab/kubeclaw/blob/313022347a9b2b2a637e2fd193d97c0e2c941888/docs/audit/phase2/parallel/T02/A22-P021.md) |
| [A22-P022](A22-P022.md) | A22 · T05 | 2 | 1 | [553ea407f8](https://github.com/datrab/kubeclaw/blob/553ea407f884bf0651ef3b577740635479f6f402/docs/audit/phase2/parallel/T05/A22-P022.md) |
| [A22-P023](A22-P023.md) | A22 · T10 | 2 | 1 | [c20b102459](https://github.com/datrab/kubeclaw/blob/c20b1024594406dc0e5d597ea2ca99d71aa184ed/docs/audit/phase2/parallel/T10/A22-P023.md) |
| [A22-P024](A22-P024.md) | A22 · T06 | 12 | 1 | [01ffa60326](https://github.com/datrab/kubeclaw/blob/01ffa603267eaebe8eaefeb39c843c30392f7915/docs/audit/phase2/parallel/T06/A22-P024.md) |
| [A22-P025](A22-P025.md) | A22 · T04 | 12 | 1 | [e20623ae58](https://github.com/datrab/kubeclaw/blob/e20623ae5897c51a44541fd94d3965628c9519f6/docs/audit/phase2/parallel/T04/A22-P025.md) |
| [A22-P026](A22-P026.md) | A22 · T04 | 12 | 1 | [e20623ae58](https://github.com/datrab/kubeclaw/blob/e20623ae5897c51a44541fd94d3965628c9519f6/docs/audit/phase2/parallel/T04/A22-P026.md) |
| [A22-P027](A22-P027.md) | A22 · T06 | 9 | 1 | [01ffa60326](https://github.com/datrab/kubeclaw/blob/01ffa603267eaebe8eaefeb39c843c30392f7915/docs/audit/phase2/parallel/T06/A22-P027.md) |
| [A22-P028](A22-P028.md) | A22 · T04 | 1 | 1 | [e20623ae58](https://github.com/datrab/kubeclaw/blob/e20623ae5897c51a44541fd94d3965628c9519f6/docs/audit/phase2/parallel/T04/A22-P028.md) |
| [A22-P029](A22-P029.md) | A22 · T10 | 1 | 1 | [748bb64676](https://github.com/datrab/kubeclaw/blob/748bb64676933ea377a6acdbda673b696b97eafb/docs/audit/phase2/parallel/T10/A22-P029.md) |
| [A22-P030](A22-P030.md) | A22 · T04 | 1 | 1 | [e20623ae58](https://github.com/datrab/kubeclaw/blob/e20623ae5897c51a44541fd94d3965628c9519f6/docs/audit/phase2/parallel/T04/A22-P030.md) |
| [A22-P031](A22-P031.md) | A22 · T10 | 1 | 1 | [748bb64676](https://github.com/datrab/kubeclaw/blob/748bb64676933ea377a6acdbda673b696b97eafb/docs/audit/phase2/parallel/T10/A22-P031.md) |
| [A22-P032](A22-P032.md) | A22 · T09 | 1 | 1 | [973d5bee66](https://github.com/datrab/kubeclaw/blob/973d5bee66edca0fb7d4ecbc958cb11f14d7cc6e/docs/audit/phase2/parallel/T09/A22-P032.md) |
| [A22-P033](A22-P033.md) | A22 · T01 | 1 | 1 | [09719c22c9](https://github.com/datrab/kubeclaw/blob/09719c22c9043f12f5dafcc985f884b5d669dbcb/docs/audit/phase2/parallel/T01/A22-P033.md) |
| [A22-P034](A22-P034.md) | A22 · T05 | 1 | 1 | [4a9975db13](https://github.com/datrab/kubeclaw/blob/4a9975db13828e68f2abc179acbfb77c812f55af/docs/audit/phase2/parallel/T05/A22-P034.md) |
| [A22-P035](A22-P035.md) | A22 · T03 | 1 | 1 | [10d59fd25b](https://github.com/datrab/kubeclaw/blob/10d59fd25bfa61d66607521b49c1b0b34c74ba05/docs/audit/phase2/parallel/T03/A22-P035.md) |
| [A22-P036](A22-P036.md) | A22 · T06 | 1 | 1 | [01ffa60326](https://github.com/datrab/kubeclaw/blob/01ffa603267eaebe8eaefeb39c843c30392f7915/docs/audit/phase2/parallel/T06/A22-P036.md) |
| [A22-P037](A22-P037.md) | A22 · T05 | 1 | 1 | [553ea407f8](https://github.com/datrab/kubeclaw/blob/553ea407f884bf0651ef3b577740635479f6f402/docs/audit/phase2/parallel/T05/A22-P037.md) |
| [A22-P038](A22-P038.md) | A22 · T06 | 1 | 1 | [01ffa60326](https://github.com/datrab/kubeclaw/blob/01ffa603267eaebe8eaefeb39c843c30392f7915/docs/audit/phase2/parallel/T06/A22-P038.md) |
| [A22-P039](A22-P039.md) | A22 · T02 | 1 | 1 | [313022347a](https://github.com/datrab/kubeclaw/blob/313022347a9b2b2a637e2fd193d97c0e2c941888/docs/audit/phase2/parallel/T02/A22-P039.md) |
| [A22-P040](A22-P040.md) | A22 · T08 | 1 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P040.md) |
| [A22-P041](A22-P041.md) | A22 · T05 | 1 | 1 | [553ea407f8](https://github.com/datrab/kubeclaw/blob/553ea407f884bf0651ef3b577740635479f6f402/docs/audit/phase2/parallel/T05/A22-P041.md) |
| [A22-P042](A22-P042.md) | A22 · T09 | 1 | 1 | [973d5bee66](https://github.com/datrab/kubeclaw/blob/973d5bee66edca0fb7d4ecbc958cb11f14d7cc6e/docs/audit/phase2/parallel/T09/A22-P042.md) |
| [A22-P043](A22-P043.md) | A22 · T02 | 2 | 1 | [313022347a](https://github.com/datrab/kubeclaw/blob/313022347a9b2b2a637e2fd193d97c0e2c941888/docs/audit/phase2/parallel/T02/A22-P043.md) |
| [A22-P044](A22-P044.md) | A22 · T04 | 1 | 1 | [e20623ae58](https://github.com/datrab/kubeclaw/blob/e20623ae5897c51a44541fd94d3965628c9519f6/docs/audit/phase2/parallel/T04/A22-P044.md) |
| [A22-P045](A22-P045.md) | A22 · T07 | 1 | 1 | [49620940b8](https://github.com/datrab/kubeclaw/blob/49620940b846bd22bf105c2562d7f20d3a02469c/docs/audit/phase2/parallel/T07/A22-P045.md) |
| [A22-P046](A22-P046.md) | A22 · T06 | 6 | 1 | [500546b219](https://github.com/datrab/kubeclaw/blob/500546b219bb58ffe89b62774caaa8bb171dbc2c/docs/audit/phase2/parallel/T06/A22-P046.md) |
| [A22-P047](A22-P047.md) | A22 · T01 | 1 | 1 | [306f28459f](https://github.com/datrab/kubeclaw/blob/306f28459f9ec3011516f08d8ae965d64a1154f8/docs/audit/phase2/parallel/T01/A22-P047.md) |
| [A22-P048](A22-P048.md) | A22 · T07 | 1 | 1 | [49620940b8](https://github.com/datrab/kubeclaw/blob/49620940b846bd22bf105c2562d7f20d3a02469c/docs/audit/phase2/parallel/T07/A22-P048.md) |
| [A22-P049](A22-P049.md) | A22 · T10 | 1 | 1 | [748bb64676](https://github.com/datrab/kubeclaw/blob/748bb64676933ea377a6acdbda673b696b97eafb/docs/audit/phase2/parallel/T10/A22-P049.md) |
| [A22-P050](A22-P050.md) | A22 · T09 | 2 | 1 | [973d5bee66](https://github.com/datrab/kubeclaw/blob/973d5bee66edca0fb7d4ecbc958cb11f14d7cc6e/docs/audit/phase2/parallel/T09/A22-P050.md) |
| [A22-P051](A22-P051.md) | A22 · T09 | 7 | 1 | [973d5bee66](https://github.com/datrab/kubeclaw/blob/973d5bee66edca0fb7d4ecbc958cb11f14d7cc6e/docs/audit/phase2/parallel/T09/A22-P051.md) |
| [A22-P052](A22-P052.md) | A22 · T03 | 1 | 1 | [2133bcfda2](https://github.com/datrab/kubeclaw/blob/2133bcfda22b42efed4233a25d7c616424e6b99f/docs/audit/phase2/parallel/T03/A22-P052.md) |
| [A22-P053](A22-P053.md) | A22 · T04 | 2 | 1 | [a3e073f02f](https://github.com/datrab/kubeclaw/blob/a3e073f02f007620c1007eb7ee0064b47dff8a42/docs/audit/phase2/parallel/T04/A22-P053.md) |
| [A22-P054](A22-P054.md) | A22 · T07 | 1 | 1 | [49620940b8](https://github.com/datrab/kubeclaw/blob/49620940b846bd22bf105c2562d7f20d3a02469c/docs/audit/phase2/parallel/T07/A22-P054.md) |
| [A22-P055](A22-P055.md) | A22 · T08 | 1 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P055.md) |
| [A22-P056](A22-P056.md) | A22 · T08 | 1 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P056.md) |
| [A22-P057](A22-P057.md) | A22 · T06 | 2 | 1 | [500546b219](https://github.com/datrab/kubeclaw/blob/500546b219bb58ffe89b62774caaa8bb171dbc2c/docs/audit/phase2/parallel/T06/A22-P057.md) |
| [A22-P058](A22-P058.md) | A22 · T10 | 1 | 1 | [c20b102459](https://github.com/datrab/kubeclaw/blob/c20b1024594406dc0e5d597ea2ca99d71aa184ed/docs/audit/phase2/parallel/T10/A22-P058.md) |
| [A22-P059](A22-P059.md) | A22 · T02 | 1 | 1 | [313022347a](https://github.com/datrab/kubeclaw/blob/313022347a9b2b2a637e2fd193d97c0e2c941888/docs/audit/phase2/parallel/T02/A22-P059.md) |
| [A22-P060](A22-P060.md) | A22 · T09 | 4 | 1 | [9e2871b9a6](https://github.com/datrab/kubeclaw/blob/9e2871b9a6a83fc51e07b85dd72ab6f46032f746/docs/audit/phase2/parallel/T09/A22-P060.md) |
| [A22-P061](A22-P061.md) | A22 · T07 | 1 | 1 | [49620940b8](https://github.com/datrab/kubeclaw/blob/49620940b846bd22bf105c2562d7f20d3a02469c/docs/audit/phase2/parallel/T07/A22-P061.md) |
| [A22-P062](A22-P062.md) | A22 · T08 | 12 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P062.md) |
| [A22-P063](A22-P063.md) | A22 · T04 | 1 | 1 | [a3e073f02f](https://github.com/datrab/kubeclaw/blob/a3e073f02f007620c1007eb7ee0064b47dff8a42/docs/audit/phase2/parallel/T04/A22-P063.md) |
| [A22-P064](A22-P064.md) | A22 · T10 | 1 | 2 | [914d481dfb](https://github.com/datrab/kubeclaw/blob/914d481dfbb9329c56e464a5bc9291c608272bb2/docs/audit/phase2/parallel/T10/A22-P064.md) |
| [A22-P065](A22-P065.md) | A22 · T08 | 12 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P065.md) |
| [A22-P066](A22-P066.md) | A22 · T06 | 3 | 1 | [500546b219](https://github.com/datrab/kubeclaw/blob/500546b219bb58ffe89b62774caaa8bb171dbc2c/docs/audit/phase2/parallel/T06/A22-P066.md) |
| [A22-P067](A22-P067.md) | A22 · T07 | 1 | 1 | [4292209bf3](https://github.com/datrab/kubeclaw/blob/4292209bf3726161104fcab763fcc179f0e5e361/docs/audit/phase2/parallel/T07/A22-P067.md) |
| [A22-P068](A22-P068.md) | A22 · T07 | 5 | 1 | [4292209bf3](https://github.com/datrab/kubeclaw/blob/4292209bf3726161104fcab763fcc179f0e5e361/docs/audit/phase2/parallel/T07/A22-P068.md) |
| [A22-P069](A22-P069.md) | A22 · T03 | 1 | 1 | [2133bcfda2](https://github.com/datrab/kubeclaw/blob/2133bcfda22b42efed4233a25d7c616424e6b99f/docs/audit/phase2/parallel/T03/A22-P069.md) |
| [A22-P070](A22-P070.md) | A22 · T07 | 1 | 1 | [4292209bf3](https://github.com/datrab/kubeclaw/blob/4292209bf3726161104fcab763fcc179f0e5e361/docs/audit/phase2/parallel/T07/A22-P070.md) |
| [A22-P071](A22-P071.md) | A22 · T04 | 5 | 1 | [a3e073f02f](https://github.com/datrab/kubeclaw/blob/a3e073f02f007620c1007eb7ee0064b47dff8a42/docs/audit/phase2/parallel/T04/A22-P071.md) |
| [A22-P072](A22-P072.md) | A22 · T01 | 4 | 1 | [5477e3ff21](https://github.com/datrab/kubeclaw/blob/5477e3ff213069d9397ca73e29ebcf5044d12645/docs/audit/phase2/parallel/T01/A22-P072.md) |
| [A22-P073](A22-P073.md) | A22 · T01 | 12 | 1 | [5477e3ff21](https://github.com/datrab/kubeclaw/blob/5477e3ff213069d9397ca73e29ebcf5044d12645/docs/audit/phase2/parallel/T01/A22-P073.md) |
| [A22-P074](A22-P074.md) | A22 · T02 | 11 | 1 | [3b3561be5b](https://github.com/datrab/kubeclaw/blob/3b3561be5b91e9b330233f53760e0823e96ec44e/docs/audit/phase2/parallel/T02/A22-P074.md) |
| [A22-P075](A22-P075.md) | A22 · T02 | 1 | 2 | [3b3561be5b](https://github.com/datrab/kubeclaw/blob/3b3561be5b91e9b330233f53760e0823e96ec44e/docs/audit/phase2/parallel/T02/A22-P075.md) |
| [A22-P076](A22-P076.md) | A22 · T06 | 1 | 1 | [500546b219](https://github.com/datrab/kubeclaw/blob/500546b219bb58ffe89b62774caaa8bb171dbc2c/docs/audit/phase2/parallel/T06/A22-P076.md) |
| [A22-P077](A22-P077.md) | A22 · T05 | 7 | 1 | [4a9975db13](https://github.com/datrab/kubeclaw/blob/4a9975db13828e68f2abc179acbfb77c812f55af/docs/audit/phase2/parallel/T05/A22-P077.md) |
| [A22-P078](A22-P078.md) | A22 · T03 | 6 | 1 | [d17fc86190](https://github.com/datrab/kubeclaw/blob/d17fc861903adb00a65f6605d0a6a9d1eb9198db/docs/audit/phase2/parallel/T03/A22-P078.md) |
| [A22-P079](A22-P079.md) | A22 · T03 | 7 | 1 | [d17fc86190](https://github.com/datrab/kubeclaw/blob/d17fc861903adb00a65f6605d0a6a9d1eb9198db/docs/audit/phase2/parallel/T03/A22-P079.md) |
| [A22-P080](A22-P080.md) | A22 · T09 | 1 | 1 | [8c8bb58422](https://github.com/datrab/kubeclaw/blob/8c8bb584228828e00450e35820a90e276b3c6204/docs/audit/phase2/parallel/T09/A22-P080.md) |
| [A22-P081](A22-P081.md) | A22 · T07 | 3 | 1 | [4292209bf3](https://github.com/datrab/kubeclaw/blob/4292209bf3726161104fcab763fcc179f0e5e361/docs/audit/phase2/parallel/T07/A22-P081.md) |
| [A22-P082](A22-P082.md) | A22 · T01 | 5 | 1 | [5477e3ff21](https://github.com/datrab/kubeclaw/blob/5477e3ff213069d9397ca73e29ebcf5044d12645/docs/audit/phase2/parallel/T01/A22-P082.md) |
| [A22-P083](A22-P083.md) | A22 · T02 | 12 | 1 | [3b3561be5b](https://github.com/datrab/kubeclaw/blob/3b3561be5b91e9b330233f53760e0823e96ec44e/docs/audit/phase2/parallel/T02/A22-P083.md) |
| [A22-P084](A22-P084.md) | A22 · T04 | 12 | 1 | [a3e073f02f](https://github.com/datrab/kubeclaw/blob/a3e073f02f007620c1007eb7ee0064b47dff8a42/docs/audit/phase2/parallel/T04/A22-P084.md) |
| [A22-P085](A22-P085.md) | A22 · T01 | 12 | 1 | [081221d5c6](https://github.com/datrab/kubeclaw/blob/081221d5c65bd3fcc224befcdd786eb80dbe2ebf/docs/audit/phase2/parallel/T01/A22-P085.md) |
| [A22-P086](A22-P086.md) | A22 · T03 | 12 | 1 | [ebb615e144](https://github.com/datrab/kubeclaw/blob/ebb615e144ce6303dde37ffb24842adc28775f51/docs/audit/phase2/parallel/T03/A22-P086.md) |
| [A22-P087](A22-P087.md) | A22 · T04 | 12 | 1 | [a3e073f02f](https://github.com/datrab/kubeclaw/blob/a3e073f02f007620c1007eb7ee0064b47dff8a42/docs/audit/phase2/parallel/T04/A22-P087.md) |
| [A22-P088](A22-P088.md) | A22 · T10 | 12 | 1 | [914d481dfb](https://github.com/datrab/kubeclaw/blob/914d481dfbb9329c56e464a5bc9291c608272bb2/docs/audit/phase2/parallel/T10/A22-P088.md) |
| [A22-P089](A22-P089.md) | A22 · T07 | 12 | 1 | [b5be26ae46](https://github.com/datrab/kubeclaw/blob/b5be26ae466575482531c3f824f6aa14466bff33/docs/audit/phase2/parallel/T07/A22-P089.md) |
| [A22-P090](A22-P090.md) | A22 · T05 | 11 | 1 | [ba861b3dfa](https://github.com/datrab/kubeclaw/blob/ba861b3dfa78fbedfe74bc862d0bedefcd0cf9ea/docs/audit/phase2/parallel/T05/A22-P090.md) |
| [A22-P091](A22-P091.md) | A22 · T06 | 10 | 1 | [500546b219](https://github.com/datrab/kubeclaw/blob/500546b219bb58ffe89b62774caaa8bb171dbc2c/docs/audit/phase2/parallel/T06/A22-P091.md) |
| [A22-P092](A22-P092.md) | A22 · T05 | 8 | 1 | [4a9975db13](https://github.com/datrab/kubeclaw/blob/4a9975db13828e68f2abc179acbfb77c812f55af/docs/audit/phase2/parallel/T05/A22-P092.md) |
| [A22-P093](A22-P093.md) | A22 · T08 | 12 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P093.md) |
| [A22-P094](A22-P094.md) | A22 · T08 | 12 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P094.md) |
| [A22-P095](A22-P095.md) | A22 · T01 | 12 | 1 | [081221d5c6](https://github.com/datrab/kubeclaw/blob/081221d5c65bd3fcc224befcdd786eb80dbe2ebf/docs/audit/phase2/parallel/T01/A22-P095.md) |
| [A22-P096](A22-P096.md) | A22 · T06 | 6 | 1 | [4fef00199b](https://github.com/datrab/kubeclaw/blob/4fef00199b56ab32badad0f0a42955b65611849e/docs/audit/phase2/parallel/T06/A22-P096.md) |
| [A22-P097](A22-P097.md) | A22 · T04 | 2 | 1 | [30dddb4336](https://github.com/datrab/kubeclaw/blob/30dddb43361f808875bae964d68bda2e81586fc6/docs/audit/phase2/parallel/T04/A22-P097.md) |
| [A22-P098](A22-P098.md) | A22 · T05 | 12 | 1 | [9e41b1f8fb](https://github.com/datrab/kubeclaw/blob/9e41b1f8fbae5094ceabe95121fd39edfb5a1bf4/docs/audit/phase2/parallel/T05/A22-P098.md) |
| [A22-P099](A22-P099.md) | A22 · T05 | 12 | 1 | [9e41b1f8fb](https://github.com/datrab/kubeclaw/blob/9e41b1f8fbae5094ceabe95121fd39edfb5a1bf4/docs/audit/phase2/parallel/T05/A22-P099.md) |
| [A22-P100](A22-P100.md) | A22 · T09 | 12 | 1 | [13d7a1a71e](https://github.com/datrab/kubeclaw/blob/13d7a1a71e56813beaff08f74a07f3a08217b561/docs/audit/phase2/parallel/T09/A22-P100.md) |
| [A22-P101](A22-P101.md) | A22 · T06 | 12 | 1 | [4fef00199b](https://github.com/datrab/kubeclaw/blob/4fef00199b56ab32badad0f0a42955b65611849e/docs/audit/phase2/parallel/T06/A22-P101.md) |
| [A22-P102](A22-P102.md) | A22 · T08 | 12 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P102.md) |
| [A22-P103](A22-P103.md) | A22 · T01 | 12 | 1 | [081221d5c6](https://github.com/datrab/kubeclaw/blob/081221d5c65bd3fcc224befcdd786eb80dbe2ebf/docs/audit/phase2/parallel/T01/A22-P103.md) |
| [A22-P104](A22-P104.md) | A22 · T04 | 5 | 1 | [30dddb4336](https://github.com/datrab/kubeclaw/blob/30dddb43361f808875bae964d68bda2e81586fc6/docs/audit/phase2/parallel/T04/A22-P104.md) |
| [A22-P105](A22-P105.md) | A22 · T02 | 3 | 1 | [3b3561be5b](https://github.com/datrab/kubeclaw/blob/3b3561be5b91e9b330233f53760e0823e96ec44e/docs/audit/phase2/parallel/T02/A22-P105.md) |
| [A22-P106](A22-P106.md) | A22 · T07 | 12 | 1 | [b7b59cf874](https://github.com/datrab/kubeclaw/blob/b7b59cf874b07565cdb2f4c62ae109d89685421e/docs/audit/phase2/parallel/T07/A22-P106.md) |
| [A22-P107](A22-P107.md) | A22 · T01 | 10 | 1 | [eb8c1ae583](https://github.com/datrab/kubeclaw/blob/eb8c1ae5832ade0d79f6b984541d2c952867a3b9/docs/audit/phase2/parallel/T01/A22-P107.md) |
| [A22-P108](A22-P108.md) | A22 · T09 | 12 | 1 | [281c463ddb](https://github.com/datrab/kubeclaw/blob/281c463ddb6956455a53bc4f1ef703e24e9de3a5/docs/audit/phase2/parallel/T09/A22-P108.md) |
| [A22-P109](A22-P109.md) | A22 · T06 | 12 | 1 | [4fef00199b](https://github.com/datrab/kubeclaw/blob/4fef00199b56ab32badad0f0a42955b65611849e/docs/audit/phase2/parallel/T06/A22-P109.md) |
| [A22-P110](A22-P110.md) | A22 · T07 | 9 | 1 | [9464b4505a](https://github.com/datrab/kubeclaw/blob/9464b4505a1a9d76651b9b24f0fcccc444638ed1/docs/audit/phase2/parallel/T07/A22-P110.md) |
| [A22-P111](A22-P111.md) | A22 · T03 | 10 | 1 | [ebb615e144](https://github.com/datrab/kubeclaw/blob/ebb615e144ce6303dde37ffb24842adc28775f51/docs/audit/phase2/parallel/T03/A22-P111.md) |
| [A22-P112](A22-P112.md) | A22 · T02 | 4 | 1 | [2bd8cedb8e](https://github.com/datrab/kubeclaw/blob/2bd8cedb8e4b7421989f6c32468ba423a3e5a693/docs/audit/phase2/parallel/T02/A22-P112.md) |
| [A22-P113](A22-P113.md) | A22 · T03 | 1 | 1 | [ebb615e144](https://github.com/datrab/kubeclaw/blob/ebb615e144ce6303dde37ffb24842adc28775f51/docs/audit/phase2/parallel/T03/A22-P113.md) |
| [A22-P114](A22-P114.md) | A22 · T03 | 2 | 1 | [ebb615e144](https://github.com/datrab/kubeclaw/blob/ebb615e144ce6303dde37ffb24842adc28775f51/docs/audit/phase2/parallel/T03/A22-P114.md) |
| [A22-P115](A22-P115.md) | A22 · T10 | 1 | 1 | [28b4e71fe0](https://github.com/datrab/kubeclaw/blob/28b4e71fe08b7a94c821d607152c149b05391373/docs/audit/phase2/parallel/T10/A22-P115.md) |
| [A22-P116](A22-P116.md) | A22 · T06 | 1 | 1 | [4fef00199b](https://github.com/datrab/kubeclaw/blob/4fef00199b56ab32badad0f0a42955b65611849e/docs/audit/phase2/parallel/T06/A22-P116.md) |
| [A22-P117](A22-P117.md) | A22 · T10 | 1 | 1 | [28b4e71fe0](https://github.com/datrab/kubeclaw/blob/28b4e71fe08b7a94c821d607152c149b05391373/docs/audit/phase2/parallel/T10/A22-P117.md) |
| [A22-P118](A22-P118.md) | A22 · T02 | 1 | 1 | [2bd8cedb8e](https://github.com/datrab/kubeclaw/blob/2bd8cedb8e4b7421989f6c32468ba423a3e5a693/docs/audit/phase2/parallel/T02/A22-P118.md) |
| [A22-P119](A22-P119.md) | A22 · T07 | 1 | 1 | [9464b4505a](https://github.com/datrab/kubeclaw/blob/9464b4505a1a9d76651b9b24f0fcccc444638ed1/docs/audit/phase2/parallel/T07/A22-P119.md) |
| [A22-P120](A22-P120.md) | A22 · T10 | 1 | 1 | [28b4e71fe0](https://github.com/datrab/kubeclaw/blob/28b4e71fe08b7a94c821d607152c149b05391373/docs/audit/phase2/parallel/T10/A22-P120.md) |
| [A22-P121](A22-P121.md) | A22 · T01 | 1 | 1 | [eb8c1ae583](https://github.com/datrab/kubeclaw/blob/eb8c1ae5832ade0d79f6b984541d2c952867a3b9/docs/audit/phase2/parallel/T01/A22-P121.md) |
| [A22-P122](A22-P122.md) | A22 · T02 | 1 | 1 | [2bd8cedb8e](https://github.com/datrab/kubeclaw/blob/2bd8cedb8e4b7421989f6c32468ba423a3e5a693/docs/audit/phase2/parallel/T02/A22-P122.md) |
| [A22-P123](A22-P123.md) | A22 · T09 | 1 | 1 | [8c8bb58422](https://github.com/datrab/kubeclaw/blob/8c8bb584228828e00450e35820a90e276b3c6204/docs/audit/phase2/parallel/T09/A22-P123.md) |
| [A22-P124](A22-P124.md) | A22 · T07 | 4 | 1 | [9464b4505a](https://github.com/datrab/kubeclaw/blob/9464b4505a1a9d76651b9b24f0fcccc444638ed1/docs/audit/phase2/parallel/T07/A22-P124.md) |
| [A22-P125](A22-P125.md) | A22 · T02 | 2 | 1 | [2bd8cedb8e](https://github.com/datrab/kubeclaw/blob/2bd8cedb8e4b7421989f6c32468ba423a3e5a693/docs/audit/phase2/parallel/T02/A22-P125.md) |
| [A22-P126](A22-P126.md) | A22 · T10 | 1 | 1 | [28b4e71fe0](https://github.com/datrab/kubeclaw/blob/28b4e71fe08b7a94c821d607152c149b05391373/docs/audit/phase2/parallel/T10/A22-P126.md) |
| [A22-P127](A22-P127.md) | A22 · T02 | 3 | 1 | [3b3561be5b](https://github.com/datrab/kubeclaw/blob/3b3561be5b91e9b330233f53760e0823e96ec44e/docs/audit/phase2/parallel/T02/A22-P127.md) |
| [A22-P128](A22-P128.md) | A22 · T04 | 1 | 1 | [30dddb4336](https://github.com/datrab/kubeclaw/blob/30dddb43361f808875bae964d68bda2e81586fc6/docs/audit/phase2/parallel/T04/A22-P128.md) |
| [A22-P129](A22-P129.md) | A22 · T03 | 12 | 1 | [877da76f83](https://github.com/datrab/kubeclaw/blob/877da76f836611cc8be3a4267ecf65bb750a1906/docs/audit/phase2/parallel/T03/A22-P129.md) |
| [A22-P130](A22-P130.md) | A22 · T03 | 11 | 1 | [877da76f83](https://github.com/datrab/kubeclaw/blob/877da76f836611cc8be3a4267ecf65bb750a1906/docs/audit/phase2/parallel/T03/A22-P130.md) |
| [A22-P131](A22-P131.md) | A22 · T01 | 2 | 1 | [eb8c1ae583](https://github.com/datrab/kubeclaw/blob/eb8c1ae5832ade0d79f6b984541d2c952867a3b9/docs/audit/phase2/parallel/T01/A22-P131.md) |
| [A22-P132](A22-P132.md) | A22 · T03 | 4 | 1 | [dd82c6e3c0](https://github.com/datrab/kubeclaw/blob/dd82c6e3c01b184250fb4830c6551f42a2af1731/docs/audit/phase2/parallel/T03/A22-P132.md) |
| [A22-P133](A22-P133.md) | A22 · T05 | 4 | 1 | [9e41b1f8fb](https://github.com/datrab/kubeclaw/blob/9e41b1f8fbae5094ceabe95121fd39edfb5a1bf4/docs/audit/phase2/parallel/T05/A22-P133.md) |
| [A22-P134](A22-P134.md) | A22 · T05 | 12 | 1 | [ba861b3dfa](https://github.com/datrab/kubeclaw/blob/ba861b3dfa78fbedfe74bc862d0bedefcd0cf9ea/docs/audit/phase2/parallel/T05/A22-P134.md) |
| [A22-P135](A22-P135.md) | A22 · T02 | 12 | 1 | [d5787f9e0c](https://github.com/datrab/kubeclaw/blob/d5787f9e0c68b21fc429387b3103a07d8821136a/docs/audit/phase2/parallel/T02/A22-P135.md) |
| [A22-P136](A22-P136.md) | A22 · T07 | 12 | 1 | [d2827577cf](https://github.com/datrab/kubeclaw/blob/d2827577cf9ac1c41a6a655637169bb3d66238a0/docs/audit/phase2/parallel/T07/A22-P136.md) |
| [A22-P137](A22-P137.md) | A22 · T10 | 12 | 1 | [914d481dfb](https://github.com/datrab/kubeclaw/blob/914d481dfbb9329c56e464a5bc9291c608272bb2/docs/audit/phase2/parallel/T10/A22-P137.md) |
| [A22-P138](A22-P138.md) | A22 · T01 | 12 | 1 | [09719c22c9](https://github.com/datrab/kubeclaw/blob/09719c22c9043f12f5dafcc985f884b5d669dbcb/docs/audit/phase2/parallel/T01/A22-P138.md) |
| [A22-P139](A22-P139.md) | A22 · T03 | 12 | 1 | [877da76f83](https://github.com/datrab/kubeclaw/blob/877da76f836611cc8be3a4267ecf65bb750a1906/docs/audit/phase2/parallel/T03/A22-P139.md) |
| [A22-P140](A22-P140.md) | A22 · T04 | 12 | 1 | [99ad219a08](https://github.com/datrab/kubeclaw/blob/99ad219a0844bd4116a9cd7a3bf7961cf1b1e9c3/docs/audit/phase2/parallel/T04/A22-P140.md) |
| [A22-P141](A22-P141.md) | A22 · T07 | 12 | 1 | [d2827577cf](https://github.com/datrab/kubeclaw/blob/d2827577cf9ac1c41a6a655637169bb3d66238a0/docs/audit/phase2/parallel/T07/A22-P141.md) |
| [A22-P142](A22-P142.md) | A22 · T08 | 12 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P142.md) |
| [A22-P143](A22-P143.md) | A22 · T07 | 12 | 1 | [d2827577cf](https://github.com/datrab/kubeclaw/blob/d2827577cf9ac1c41a6a655637169bb3d66238a0/docs/audit/phase2/parallel/T07/A22-P143.md) |
| [A22-P144](A22-P144.md) | A22 · T10 | 12 | 1 | [914d481dfb](https://github.com/datrab/kubeclaw/blob/914d481dfbb9329c56e464a5bc9291c608272bb2/docs/audit/phase2/parallel/T10/A22-P144.md) |
| [A22-P145](A22-P145.md) | A22 · T09 | 12 | 1 | [13d7a1a71e](https://github.com/datrab/kubeclaw/blob/13d7a1a71e56813beaff08f74a07f3a08217b561/docs/audit/phase2/parallel/T09/A22-P145.md) |
| [A22-P146](A22-P146.md) | A22 · T09 | 12 | 1 | [cc25834726](https://github.com/datrab/kubeclaw/blob/cc25834726326fa5fb4f46e20b8bd44f26bf5ea9/docs/audit/phase2/parallel/T09/A22-P146.md) |
| [A22-P147](A22-P147.md) | A22 · T02 | 8 | 1 | [d5787f9e0c](https://github.com/datrab/kubeclaw/blob/d5787f9e0c68b21fc429387b3103a07d8821136a/docs/audit/phase2/parallel/T02/A22-P147.md) |
| [A22-P148](A22-P148.md) | A22 · T04 | 6 | 1 | [99ad219a08](https://github.com/datrab/kubeclaw/blob/99ad219a0844bd4116a9cd7a3bf7961cf1b1e9c3/docs/audit/phase2/parallel/T04/A22-P148.md) |
| [A22-P149](A22-P149.md) | A22 · T05 | 4 | 1 | [4a9975db13](https://github.com/datrab/kubeclaw/blob/4a9975db13828e68f2abc179acbfb77c812f55af/docs/audit/phase2/parallel/T05/A22-P149.md) |
| [A22-P150](A22-P150.md) | A22 · T08 | 4 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P150.md) |
| [A22-P151](A22-P151.md) | A22 · T08 | 2 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P151.md) |
| [A22-P152](A22-P152.md) | A22 · T06 | 4 | 1 | [4fef00199b](https://github.com/datrab/kubeclaw/blob/4fef00199b56ab32badad0f0a42955b65611849e/docs/audit/phase2/parallel/T06/A22-P152.md) |
| [A22-P153](A22-P153.md) | A22 · T08 | 3 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P153.md) |
| [A22-P154](A22-P154.md) | A22 · T05 | 1 | 1 | [4a9975db13](https://github.com/datrab/kubeclaw/blob/4a9975db13828e68f2abc179acbfb77c812f55af/docs/audit/phase2/parallel/T05/A22-P154.md) |
| [A22-P155](A22-P155.md) | A22 · T08 | 2 | 1 | [f923f8f5bb](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P155.md) |
| [A22-P156](A22-P156.md) | A22 · T09 | 2 | 1 | [930b43b9b4](https://github.com/datrab/kubeclaw/blob/930b43b9b4a3f16aeb16f8e84e983c3e94c8ed23/docs/audit/phase2/parallel/T09/A22-P156.md) |
| [A22-P157](A22-P157.md) | A22 · T03 | 2 | 1 | [dd82c6e3c0](https://github.com/datrab/kubeclaw/blob/dd82c6e3c01b184250fb4830c6551f42a2af1731/docs/audit/phase2/parallel/T03/A22-P157.md) |

## A23

Dokumentation und Beispiele · Behauptungen, Beispiele, Defaults und Befehle am Code prüfen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A23-P001](A23-P001.md) | A23 · T09 | 4 | 1 | [2f118d00df](https://github.com/datrab/kubeclaw/blob/2f118d00df8ed6ccb62da61420c71bfc0d2396d6/docs/audit/phase2/parallel/T09/A23-P001.md) |
| [A23-P002](A23-P002.md) | A23 · T05 | 2 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P002.md) |
| [A23-P003](A23-P003.md) | A23 · T08 | 1 | 1 | [6b1d600074](https://github.com/datrab/kubeclaw/blob/6b1d600074f85de52f83b786fdef4bdbf29588c2/docs/audit/phase2/parallel/T08/A23-P003.md) |
| [A23-P004](A23-P004.md) | A23 · T07 | 3 | 1 | [64097ddfa4](https://github.com/datrab/kubeclaw/blob/64097ddfa4b40211ca51ef6f1f8cf9a5e18b948d/docs/audit/phase2/parallel/T07/A23-P004.md) |
| [A23-P005](A23-P005.md) | A23 · T07 | 4 | 1 | [64097ddfa4](https://github.com/datrab/kubeclaw/blob/64097ddfa4b40211ca51ef6f1f8cf9a5e18b948d/docs/audit/phase2/parallel/T07/A23-P005.md) |
| [A23-P006](A23-P006.md) | A23 · T10 | 4 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P006.md) |
| [A23-P007](A23-P007.md) | A23 · T04 | 4 | 1 | [cebf684df3](https://github.com/datrab/kubeclaw/blob/cebf684df3623256f522d5012e684e93321b76d0/docs/audit/phase2/parallel/T04/A23-P007.md) |
| [A23-P008](A23-P008.md) | A23 · T07 | 1 | 1 | [64097ddfa4](https://github.com/datrab/kubeclaw/blob/64097ddfa4b40211ca51ef6f1f8cf9a5e18b948d/docs/audit/phase2/parallel/T07/A23-P008.md) |
| [A23-P009](A23-P009.md) | A23 · T05 | 2 | 1 | [30d091f599](https://github.com/datrab/kubeclaw/blob/30d091f59981f34c1186a6e1dfc768dea00c1d30/docs/audit/phase2/parallel/T05/A23-P009.md) |
| [A23-P010](A23-P010.md) | A23 · T04 | 7 | 1 | [65399bf6a4](https://github.com/datrab/kubeclaw/blob/65399bf6a4d8dbc8eb35035acce1faa29d90bd00/docs/audit/phase2/parallel/T04/A23-P010.md) |
| [A23-P011](A23-P011.md) | A23 · T09 | 1 | 1 | [c63770dd23](https://github.com/datrab/kubeclaw/blob/c63770dd23a5fb4c4933d5cc9e8c538ccc23b810/docs/audit/phase2/parallel/T09/A23-P011.md) |
| [A23-P012](A23-P012.md) | A23 · T08 | 4 | 1 | [3f05c4f6d2](https://github.com/datrab/kubeclaw/blob/3f05c4f6d21333a4317a1f001bcec8de83aa0e99/docs/audit/phase2/parallel/T08/A23-P012.md) |
| [A23-P013](A23-P013.md) | A23 · T08 | 1 | 2 | [bdf16d2090](https://github.com/datrab/kubeclaw/blob/bdf16d2090c3224aaa56a4f955ab3b756c6a81e5/docs/audit/phase2/parallel/T08/A23-P013.md) |
| [A23-P014](A23-P014.md) | A23 · T06 | 5 | 1 | [d698894928](https://github.com/datrab/kubeclaw/blob/d69889492852e76cd50167a62f570bd5622ff52a/docs/audit/phase2/parallel/T06/A23-P014.md) |
| [A23-P015](A23-P015.md) | A23 · T10 | 2 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P015.md) |
| [A23-P016](A23-P016.md) | A23 · T05 | 3 | 1 | [30d091f599](https://github.com/datrab/kubeclaw/blob/30d091f59981f34c1186a6e1dfc768dea00c1d30/docs/audit/phase2/parallel/T05/A23-P016.md) |
| [A23-P017](A23-P017.md) | A23 · T06 | 12 | 1 | [d698894928](https://github.com/datrab/kubeclaw/blob/d69889492852e76cd50167a62f570bd5622ff52a/docs/audit/phase2/parallel/T06/A23-P017.md) |
| [A23-P018](A23-P018.md) | A23 · T10 | 2 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P018.md) |
| [A23-P019](A23-P019.md) | A23 · T04 | 3 | 1 | [65399bf6a4](https://github.com/datrab/kubeclaw/blob/65399bf6a4d8dbc8eb35035acce1faa29d90bd00/docs/audit/phase2/parallel/T04/A23-P019.md) |
| [A23-P020](A23-P020.md) | A23 · T09 | 12 | 1 | [b0440587d2](https://github.com/datrab/kubeclaw/blob/b0440587d2f77583f44da0e43e874650b6325709/docs/audit/phase2/parallel/T09/A23-P020.md) |
| [A23-P021](A23-P021.md) | A23 · T04 | 12 | 1 | [65399bf6a4](https://github.com/datrab/kubeclaw/blob/65399bf6a4d8dbc8eb35035acce1faa29d90bd00/docs/audit/phase2/parallel/T04/A23-P021.md) |
| [A23-P022](A23-P022.md) | A23 · T07 | 12 | 1 | [3e7d50c005](https://github.com/datrab/kubeclaw/blob/3e7d50c005bc137d9eb293d0066f3b7b66023a32/docs/audit/phase2/parallel/T07/A23-P022.md) |
| [A23-P023](A23-P023.md) | A23 · T05 | 12 | 1 | [a4059dd42c](https://github.com/datrab/kubeclaw/blob/a4059dd42ce48970b7d0b822d554f2e9e14757de/docs/audit/phase2/parallel/T05/A23-P023.md) |
| [A23-P024](A23-P024.md) | A23 · T09 | 4 | 1 | [c63770dd23](https://github.com/datrab/kubeclaw/blob/c63770dd23a5fb4c4933d5cc9e8c538ccc23b810/docs/audit/phase2/parallel/T09/A23-P024.md) |
| [A23-P025](A23-P025.md) | A23 · T08 | 2 | 1 | [d132311941](https://github.com/datrab/kubeclaw/blob/d13231194153b2b11f8733d468c8548ee143d160/docs/audit/phase2/parallel/T08/A23-P025.md) |
| [A23-P026](A23-P026.md) | A23 · T07 | 1 | 4 | [b28d2f19c7](https://github.com/datrab/kubeclaw/blob/b28d2f19c79c7e51dc358d2c6de397c6c5cf42f0/docs/audit/phase2/parallel/T07/A23-P026.md) |
| [A23-P027](A23-P027.md) | A23 · T03 | 3 | 1 | [27d5593949](https://github.com/datrab/kubeclaw/blob/27d5593949ee80dd1d597d9386412b5c3c3f3e1d/docs/audit/phase2/parallel/T03/A23-P027.md) |
| [A23-P028](A23-P028.md) | A23 · T03 | 2 | 1 | [27d5593949](https://github.com/datrab/kubeclaw/blob/27d5593949ee80dd1d597d9386412b5c3c3f3e1d/docs/audit/phase2/parallel/T03/A23-P028.md) |
| [A23-P029](A23-P029.md) | A23 · T05 | 1 | 14 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P029.md) |
| [A23-P030](A23-P030.md) | A23 · T09 | 1 | 1 | [2be13e5c00](https://github.com/datrab/kubeclaw/blob/2be13e5c002f1ac6409d7cfb1a6feb6d421b9a68/docs/audit/phase2/parallel/T09/A23-P030.md) |
| [A23-P031](A23-P031.md) | A23 · T08 | 1 | 1 | [d132311941](https://github.com/datrab/kubeclaw/blob/d13231194153b2b11f8733d468c8548ee143d160/docs/audit/phase2/parallel/T08/A23-P031.md) |
| [A23-P032](A23-P032.md) | A23 · T04 | 1 | 1 | [cebf684df3](https://github.com/datrab/kubeclaw/blob/cebf684df3623256f522d5012e684e93321b76d0/docs/audit/phase2/parallel/T04/A23-P032.md) |
| [A23-P033](A23-P033.md) | A23 · T05 | 2 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P033.md) |
| [A23-P034](A23-P034.md) | A23 · T07 | 3 | 1 | [3e7d50c005](https://github.com/datrab/kubeclaw/blob/3e7d50c005bc137d9eb293d0066f3b7b66023a32/docs/audit/phase2/parallel/T07/A23-P034.md) |
| [A23-P035](A23-P035.md) | A23 · T03 | 8 | 1 | [3aa7e63b92](https://github.com/datrab/kubeclaw/blob/3aa7e63b92a8d735f33575e1d02359cdeed61fc9/docs/audit/phase2/parallel/T03/A23-P035.md) |
| [A23-P036](A23-P036.md) | A23 · T07 | 1 | 1 | [907a5ff470](https://github.com/datrab/kubeclaw/blob/907a5ff470cd85c9194378c9aab33ea83819e98c/docs/audit/phase2/parallel/T07/A23-P036.md) |
| [A23-P037](A23-P037.md) | A23 · T09 | 1 | 13 | [c63770dd23](https://github.com/datrab/kubeclaw/blob/c63770dd23a5fb4c4933d5cc9e8c538ccc23b810/docs/audit/phase2/parallel/T09/A23-P037.md) |
| [A23-P038](A23-P038.md) | A23 · T08 | 1 | 1 | [3f05c4f6d2](https://github.com/datrab/kubeclaw/blob/3f05c4f6d21333a4317a1f001bcec8de83aa0e99/docs/audit/phase2/parallel/T08/A23-P038.md) |
| [A23-P039](A23-P039.md) | A23 · T04 | 1 | 15 | [fba6379645](https://github.com/datrab/kubeclaw/blob/fba6379645aa7a14c27aea615706dbda794a5325/docs/audit/phase2/parallel/T04/A23-P039.md) |
| [A23-P040](A23-P040.md) | A23 · T03 | 1 | 1 | [677367aed7](https://github.com/datrab/kubeclaw/blob/677367aed769df3b0449d44eb52ec407d2ed234b/docs/audit/phase2/parallel/T03/A23-P040.md) |
| [A23-P041](A23-P041.md) | A23 · T01 | 1 | 110 | [706e4357d1](https://github.com/datrab/kubeclaw/blob/706e4357d1b8b7c080ac320a034a06636daf66dd/docs/audit/phase2/parallel/T01/A23-P041.md) |
| [A23-P042](A23-P042.md) | A23 · T09 | 4 | 1 | [c550ea3af6](https://github.com/datrab/kubeclaw/blob/c550ea3af664f865b27084b20a83ebfa19ae9691/docs/audit/phase2/parallel/T09/A23-P042.md) |
| [A23-P043](A23-P043.md) | A23 · T06 | 4 | 1 | [7da2ec53cf](https://github.com/datrab/kubeclaw/blob/7da2ec53cf7d8962af6814f1d5bfa0acc76d1ba2/docs/audit/phase2/parallel/T06/A23-P043.md) |
| [A23-P044](A23-P044.md) | A23 · T08 | 1 | 10 | [d132311941](https://github.com/datrab/kubeclaw/blob/d13231194153b2b11f8733d468c8548ee143d160/docs/audit/phase2/parallel/T08/A23-P044.md) |
| [A23-P045](A23-P045.md) | A23 · T05 | 3 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P045.md) |
| [A23-P046](A23-P046.md) | A23 · T10 | 1 | 5 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P046.md) |
| [A23-P047](A23-P047.md) | A23 · T04 | 1 | 1 | [cebf684df3](https://github.com/datrab/kubeclaw/blob/cebf684df3623256f522d5012e684e93321b76d0/docs/audit/phase2/parallel/T04/A23-P047.md) |
| [A23-P048](A23-P048.md) | A23 · T05 | 1 | 4 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P048.md) |
| [A23-P049](A23-P049.md) | A23 · T04 | 4 | 1 | [cebf684df3](https://github.com/datrab/kubeclaw/blob/cebf684df3623256f522d5012e684e93321b76d0/docs/audit/phase2/parallel/T04/A23-P049.md) |
| [A23-P050](A23-P050.md) | A23 · T06 | 1 | 1 | [d698894928](https://github.com/datrab/kubeclaw/blob/d69889492852e76cd50167a62f570bd5622ff52a/docs/audit/phase2/parallel/T06/A23-P050.md) |
| [A23-P051](A23-P051.md) | A23 · T05 | 1 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P051.md) |
| [A23-P052](A23-P052.md) | A23 · T07 | 4 | 1 | [c6a943abf6](https://github.com/datrab/kubeclaw/blob/c6a943abf68e56c4f244d24ebaa9d635a51fd205/docs/audit/phase2/parallel/T07/A23-P052.md) |
| [A23-P053](A23-P053.md) | A23 · T09 | 1 | 1 | [2f118d00df](https://github.com/datrab/kubeclaw/blob/2f118d00df8ed6ccb62da61420c71bfc0d2396d6/docs/audit/phase2/parallel/T09/A23-P053.md) |
| [A23-P054](A23-P054.md) | A23 · T08 | 5 | 1 | [6b1d600074](https://github.com/datrab/kubeclaw/blob/6b1d600074f85de52f83b786fdef4bdbf29588c2/docs/audit/phase2/parallel/T08/A23-P054.md) |
| [A23-P055](A23-P055.md) | A23 · T07 | 1 | 2 | [b28d2f19c7](https://github.com/datrab/kubeclaw/blob/b28d2f19c79c7e51dc358d2c6de397c6c5cf42f0/docs/audit/phase2/parallel/T07/A23-P055.md) |
| [A23-P056](A23-P056.md) | A23 · T04 | 2 | 1 | [cebf684df3](https://github.com/datrab/kubeclaw/blob/cebf684df3623256f522d5012e684e93321b76d0/docs/audit/phase2/parallel/T04/A23-P056.md) |
| [A23-P057](A23-P057.md) | A23 · T07 | 1 | 1 | [b28d2f19c7](https://github.com/datrab/kubeclaw/blob/b28d2f19c79c7e51dc358d2c6de397c6c5cf42f0/docs/audit/phase2/parallel/T07/A23-P057.md) |
| [A23-P058](A23-P058.md) | A23 · T07 | 12 | 1 | [c6a943abf6](https://github.com/datrab/kubeclaw/blob/c6a943abf68e56c4f244d24ebaa9d635a51fd205/docs/audit/phase2/parallel/T07/A23-P058.md) |
| [A23-P059](A23-P059.md) | A23 · T10 | 5 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P059.md) |
| [A23-P060](A23-P060.md) | A23 · T06 | 11 | 1 | [7da2ec53cf](https://github.com/datrab/kubeclaw/blob/7da2ec53cf7d8962af6814f1d5bfa0acc76d1ba2/docs/audit/phase2/parallel/T06/A23-P060.md) |
| [A23-P061](A23-P061.md) | A23 · T08 | 5 | 1 | [d132311941](https://github.com/datrab/kubeclaw/blob/d13231194153b2b11f8733d468c8548ee143d160/docs/audit/phase2/parallel/T08/A23-P061.md) |
| [A23-P062](A23-P062.md) | A23 · T10 | 1 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P062.md) |
| [A23-P063](A23-P063.md) | A23 · T03 | 1 | 1 | [677367aed7](https://github.com/datrab/kubeclaw/blob/677367aed769df3b0449d44eb52ec407d2ed234b/docs/audit/phase2/parallel/T03/A23-P063.md) |
| [A23-P064](A23-P064.md) | A23 · T05 | 1 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P064.md) |
| [A23-P065](A23-P065.md) | A23 · T04 | 3 | 1 | [cebf684df3](https://github.com/datrab/kubeclaw/blob/cebf684df3623256f522d5012e684e93321b76d0/docs/audit/phase2/parallel/T04/A23-P065.md) |
| [A23-P066](A23-P066.md) | A23 · T03 | 2 | 1 | [72fb92f25c](https://github.com/datrab/kubeclaw/blob/72fb92f25c29d34a336e6f9739cf653d976dabd2/docs/audit/phase2/parallel/T03/A23-P066.md) |
| [A23-P067](A23-P067.md) | A23 · T06 | 3 | 1 | [7da2ec53cf](https://github.com/datrab/kubeclaw/blob/7da2ec53cf7d8962af6814f1d5bfa0acc76d1ba2/docs/audit/phase2/parallel/T06/A23-P067.md) |
| [A23-P068](A23-P068.md) | A23 · T04 | 2 | 1 | [fba6379645](https://github.com/datrab/kubeclaw/blob/fba6379645aa7a14c27aea615706dbda794a5325/docs/audit/phase2/parallel/T04/A23-P068.md) |
| [A23-P069](A23-P069.md) | A23 · T08 | 4 | 1 | [3f05c4f6d2](https://github.com/datrab/kubeclaw/blob/3f05c4f6d21333a4317a1f001bcec8de83aa0e99/docs/audit/phase2/parallel/T08/A23-P069.md) |
| [A23-P070](A23-P070.md) | A23 · T10 | 1 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P070.md) |
| [A23-P071](A23-P071.md) | A23 · T05 | 1 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P071.md) |
| [A23-P072](A23-P072.md) | A23 · T06 | 2 | 1 | [5232fe93e6](https://github.com/datrab/kubeclaw/blob/5232fe93e6db04c880f6035a1b509b034a114757/docs/audit/phase2/parallel/T06/A23-P072.md) |
| [A23-P073](A23-P073.md) | A23 · T07 | 7 | 1 | [3e7d50c005](https://github.com/datrab/kubeclaw/blob/3e7d50c005bc137d9eb293d0066f3b7b66023a32/docs/audit/phase2/parallel/T07/A23-P073.md) |
| [A23-P074](A23-P074.md) | A23 · T05 | 2 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P074.md) |
| [A23-P075](A23-P075.md) | A23 · T09 | 6 | 1 | [ead285e8cf](https://github.com/datrab/kubeclaw/blob/ead285e8cf1bb668df0569b8b11f0c92414dbd4e/docs/audit/phase2/parallel/T09/A23-P075.md) |
| [A23-P076](A23-P076.md) | A23 · T08 | 6 | 1 | [3f05c4f6d2](https://github.com/datrab/kubeclaw/blob/3f05c4f6d21333a4317a1f001bcec8de83aa0e99/docs/audit/phase2/parallel/T08/A23-P076.md) |
| [A23-P077](A23-P077.md) | A23 · T08 | 2 | 1 | [bdf16d2090](https://github.com/datrab/kubeclaw/blob/bdf16d2090c3224aaa56a4f955ab3b756c6a81e5/docs/audit/phase2/parallel/T08/A23-P077.md) |
| [A23-P078](A23-P078.md) | A23 · T06 | 1 | 7 | [5232fe93e6](https://github.com/datrab/kubeclaw/blob/5232fe93e6db04c880f6035a1b509b034a114757/docs/audit/phase2/parallel/T06/A23-P078.md) |
| [A23-P079](A23-P079.md) | A23 · T07 | 4 | 1 | [3e7d50c005](https://github.com/datrab/kubeclaw/blob/3e7d50c005bc137d9eb293d0066f3b7b66023a32/docs/audit/phase2/parallel/T07/A23-P079.md) |
| [A23-P080](A23-P080.md) | A23 · T04 | 1 | 2 | [fba6379645](https://github.com/datrab/kubeclaw/blob/fba6379645aa7a14c27aea615706dbda794a5325/docs/audit/phase2/parallel/T04/A23-P080.md) |
| [A23-P081](A23-P081.md) | A23 · T04 | 6 | 1 | [65399bf6a4](https://github.com/datrab/kubeclaw/blob/65399bf6a4d8dbc8eb35035acce1faa29d90bd00/docs/audit/phase2/parallel/T04/A23-P081.md) |
| [A23-P082](A23-P082.md) | A23 · T04 | 2 | 1 | [fba6379645](https://github.com/datrab/kubeclaw/blob/fba6379645aa7a14c27aea615706dbda794a5325/docs/audit/phase2/parallel/T04/A23-P082.md) |
| [A23-P083](A23-P083.md) | A23 · T08 | 9 | 1 | [bdf16d2090](https://github.com/datrab/kubeclaw/blob/bdf16d2090c3224aaa56a4f955ab3b756c6a81e5/docs/audit/phase2/parallel/T08/A23-P083.md) |
| [A23-P084](A23-P084.md) | A23 · T09 | 10 | 1 | [6b790c0e10](https://github.com/datrab/kubeclaw/blob/6b790c0e1095039c209239686532c704ea5fc2f3/docs/audit/phase2/parallel/T09/A23-P084.md) |
| [A23-P085](A23-P085.md) | A23 · T10 | 12 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P085.md) |
| [A23-P086](A23-P086.md) | A23 · T08 | 10 | 1 | [bdf16d2090](https://github.com/datrab/kubeclaw/blob/bdf16d2090c3224aaa56a4f955ab3b756c6a81e5/docs/audit/phase2/parallel/T08/A23-P086.md) |
| [A23-P087](A23-P087.md) | A23 · T08 | 5 | 1 | [bdf16d2090](https://github.com/datrab/kubeclaw/blob/bdf16d2090c3224aaa56a4f955ab3b756c6a81e5/docs/audit/phase2/parallel/T08/A23-P087.md) |
| [A23-P088](A23-P088.md) | A23 · T03 | 1 | 1 | [677367aed7](https://github.com/datrab/kubeclaw/blob/677367aed769df3b0449d44eb52ec407d2ed234b/docs/audit/phase2/parallel/T03/A23-P088.md) |
| [A23-P089](A23-P089.md) | A23 · T05 | 4 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P089.md) |
| [A23-P090](A23-P090.md) | A23 · T05 | 8 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P090.md) |
| [A23-P091](A23-P091.md) | A23 · T05 | 8 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P091.md) |
| [A23-P092](A23-P092.md) | A23 · T06 | 1 | 9 | [0f0842c387](https://github.com/datrab/kubeclaw/blob/0f0842c387f591e37d84ba76244ce0d17be53575/docs/audit/phase2/parallel/T06/A23-P092.md) |
| [A23-P093](A23-P093.md) | A23 · T06 | 2 | 1 | [6dc838722e](https://github.com/datrab/kubeclaw/blob/6dc838722e94ea2827ca7e6e4140f7eac1dc6cf8/docs/audit/phase2/parallel/T06/A23-P093.md) |
| [A23-P094](A23-P094.md) | A23 · T09 | 3 | 1 | [ead285e8cf](https://github.com/datrab/kubeclaw/blob/ead285e8cf1bb668df0569b8b11f0c92414dbd4e/docs/audit/phase2/parallel/T09/A23-P094.md) |
| [A23-P095](A23-P095.md) | A23 · T09 | 1 | 5 | [ead285e8cf](https://github.com/datrab/kubeclaw/blob/ead285e8cf1bb668df0569b8b11f0c92414dbd4e/docs/audit/phase2/parallel/T09/A23-P095.md) |
| [A23-P096](A23-P096.md) | A23 · T09 | 3 | 1 | [ead285e8cf](https://github.com/datrab/kubeclaw/blob/ead285e8cf1bb668df0569b8b11f0c92414dbd4e/docs/audit/phase2/parallel/T09/A23-P096.md) |
| [A23-P097](A23-P097.md) | A23 · T06 | 1 | 1 | [6dc838722e](https://github.com/datrab/kubeclaw/blob/6dc838722e94ea2827ca7e6e4140f7eac1dc6cf8/docs/audit/phase2/parallel/T06/A23-P097.md) |
| [A23-P098](A23-P098.md) | A23 · T03 | 1 | 32 | [72fb92f25c](https://github.com/datrab/kubeclaw/blob/72fb92f25c29d34a336e6f9739cf653d976dabd2/docs/audit/phase2/parallel/T03/A23-P098.md) |
| [A23-P099](A23-P099.md) | A23 · T04 | 5 | 1 | [977b4b358c](https://github.com/datrab/kubeclaw/blob/977b4b358c3340558627fd221c73a4f16648b2fe/docs/audit/phase2/parallel/T04/A23-P099.md) |
| [A23-P100](A23-P100.md) | A23 · T06 | 4 | 1 | [5362dd027c](https://github.com/datrab/kubeclaw/blob/5362dd027c5a74b84a67b62762816fd03120d389/docs/audit/phase2/parallel/T06/A23-P100.md) |
| [A23-P101](A23-P101.md) | A23 · T10 | 1 | 4 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P101.md) |
| [A23-P102](A23-P102.md) | A23 · T03 | 1 | 1 | [4bca3fb6aa](https://github.com/datrab/kubeclaw/blob/4bca3fb6aa3f6f5712bf3ff252feb336f9f8723f/docs/audit/phase2/parallel/T03/A23-P102.md) |
| [A23-P103](A23-P103.md) | A23 · T06 | 1 | 3 | [5362dd027c](https://github.com/datrab/kubeclaw/blob/5362dd027c5a74b84a67b62762816fd03120d389/docs/audit/phase2/parallel/T06/A23-P103.md) |
| [A23-P104](A23-P104.md) | A23 · T08 | 1 | 1 | [bdf16d2090](https://github.com/datrab/kubeclaw/blob/bdf16d2090c3224aaa56a4f955ab3b756c6a81e5/docs/audit/phase2/parallel/T08/A23-P104.md) |
| [A23-P105](A23-P105.md) | A23 · T07 | 1 | 4 | [cbcb020591](https://github.com/datrab/kubeclaw/blob/cbcb02059136fd2496e4bf5e3e7950e9cf84ee4f/docs/audit/phase2/parallel/T07/A23-P105.md) |
| [A23-P106](A23-P106.md) | A23 · T03 | 5 | 1 | [72fb92f25c](https://github.com/datrab/kubeclaw/blob/72fb92f25c29d34a336e6f9739cf653d976dabd2/docs/audit/phase2/parallel/T03/A23-P106.md) |
| [A23-P107](A23-P107.md) | A23 · T08 | 1 | 5 | [bdf16d2090](https://github.com/datrab/kubeclaw/blob/bdf16d2090c3224aaa56a4f955ab3b756c6a81e5/docs/audit/phase2/parallel/T08/A23-P107.md) |
| [A23-P108](A23-P108.md) | A23 · T09 | 2 | 1 | [2be13e5c00](https://github.com/datrab/kubeclaw/blob/2be13e5c002f1ac6409d7cfb1a6feb6d421b9a68/docs/audit/phase2/parallel/T09/A23-P108.md) |
| [A23-P109](A23-P109.md) | A23 · T07 | 1 | 7 | [3e7d50c005](https://github.com/datrab/kubeclaw/blob/3e7d50c005bc137d9eb293d0066f3b7b66023a32/docs/audit/phase2/parallel/T07/A23-P109.md) |
| [A23-P110](A23-P110.md) | A23 · T10 | 7 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P110.md) |
| [A23-P111](A23-P111.md) | A23 · T10 | 6 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P111.md) |
| [A23-P112](A23-P112.md) | A23 · T03 | 2 | 1 | [3aa7e63b92](https://github.com/datrab/kubeclaw/blob/3aa7e63b92a8d735f33575e1d02359cdeed61fc9/docs/audit/phase2/parallel/T03/A23-P112.md) |
| [A23-P113](A23-P113.md) | A23 · T07 | 1 | 3 | [cbcb020591](https://github.com/datrab/kubeclaw/blob/cbcb02059136fd2496e4bf5e3e7950e9cf84ee4f/docs/audit/phase2/parallel/T07/A23-P113.md) |
| [A23-P114](A23-P114.md) | A23 · T07 | 2 | 1 | [cbcb020591](https://github.com/datrab/kubeclaw/blob/cbcb02059136fd2496e4bf5e3e7950e9cf84ee4f/docs/audit/phase2/parallel/T07/A23-P114.md) |
| [A23-P115](A23-P115.md) | A23 · T06 | 1 | 2 | [5362dd027c](https://github.com/datrab/kubeclaw/blob/5362dd027c5a74b84a67b62762816fd03120d389/docs/audit/phase2/parallel/T06/A23-P115.md) |
| [A23-P116](A23-P116.md) | A23 · T05 | 2 | 1 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P116.md) |
| [A23-P117](A23-P117.md) | A23 · T05 | 1 | 2 | [386b0a00d0](https://github.com/datrab/kubeclaw/blob/386b0a00d02657492565fdf91819b49dde689a06/docs/audit/phase2/parallel/T05/A23-P117.md) |
| [A23-P118](A23-P118.md) | A23 · T04 | 4 | 1 | [977b4b358c](https://github.com/datrab/kubeclaw/blob/977b4b358c3340558627fd221c73a4f16648b2fe/docs/audit/phase2/parallel/T04/A23-P118.md) |
| [A23-P119](A23-P119.md) | A23 · T09 | 3 | 1 | [c550ea3af6](https://github.com/datrab/kubeclaw/blob/c550ea3af664f865b27084b20a83ebfa19ae9691/docs/audit/phase2/parallel/T09/A23-P119.md) |
| [A23-P120](A23-P120.md) | A23 · T10 | 1 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P120.md) |
| [A23-P121](A23-P121.md) | A23 · T02 | 1 | 68 | [293200f31c](https://github.com/datrab/kubeclaw/blob/293200f31ce90757ad46c43fb8fcae87d66394e1/docs/audit/phase2/parallel/T02/A23-P121.md) |
| [A23-P122](A23-P122.md) | A23 · T10 | 8 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P122.md) |
| [A23-P123](A23-P123.md) | A23 · T09 | 1 | 6 | [b0440587d2](https://github.com/datrab/kubeclaw/blob/b0440587d2f77583f44da0e43e874650b6325709/docs/audit/phase2/parallel/T09/A23-P123.md) |
| [A23-P124](A23-P124.md) | A23 · T10 | 12 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P124.md) |
| [A23-P125](A23-P125.md) | A23 · T06 | 1 | 1 | [0f0842c387](https://github.com/datrab/kubeclaw/blob/0f0842c387f591e37d84ba76244ce0d17be53575/docs/audit/phase2/parallel/T06/A23-P125.md) |
| [A23-P126](A23-P126.md) | A23 · T10 | 1 | 2 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P126.md) |
| [A23-P127](A23-P127.md) | A23 · T10 | 7 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P127.md) |
| [A23-P128](A23-P128.md) | A23 · T07 | 2 | 1 | [3e7d50c005](https://github.com/datrab/kubeclaw/blob/3e7d50c005bc137d9eb293d0066f3b7b66023a32/docs/audit/phase2/parallel/T07/A23-P128.md) |
| [A23-P129](A23-P129.md) | A23 · T10 | 12 | 1 | [6d2cdb9a45](https://github.com/datrab/kubeclaw/blob/6d2cdb9a4518b262d71e4c3b70e7473fc8be6a69/docs/audit/phase2/parallel/T10/A23-P129.md) |
| [A23-P130](A23-P130.md) | A23 · T03 | 2 | 1 | [72fb92f25c](https://github.com/datrab/kubeclaw/blob/72fb92f25c29d34a336e6f9739cf653d976dabd2/docs/audit/phase2/parallel/T03/A23-P130.md) |
| [A23-P131](A23-P131.md) | A23 · T06 | 1 | 1 | [5362dd027c](https://github.com/datrab/kubeclaw/blob/5362dd027c5a74b84a67b62762816fd03120d389/docs/audit/phase2/parallel/T06/A23-P131.md) |
| [A23-P132](A23-P132.md) | A23 · T06 | 1 | 1 | [0f0842c387](https://github.com/datrab/kubeclaw/blob/0f0842c387f591e37d84ba76244ce0d17be53575/docs/audit/phase2/parallel/T06/A23-P132.md) |
| [A23-P133](A23-P133.md) | A23 · T09 | 2 | 1 | [6b790c0e10](https://github.com/datrab/kubeclaw/blob/6b790c0e1095039c209239686532c704ea5fc2f3/docs/audit/phase2/parallel/T09/A23-P133.md) |

## A24

Altbestände und Experimente · Heutige Verbraucher, Migrationsrest und Entfernungskriterium belegen

| Paket | Quelle | Pfade | Einheiten | Geprüfter Quellstand |
|---|---|---:|---:|---|
| [A24-P001](A24-P001.md) | A24 · T01 | 3 | 1 | [e5fea8ee7a](https://github.com/datrab/kubeclaw/blob/e5fea8ee7a06c2a2acaaee1d4d0d082094e80e16/docs/audit/phase2/parallel/T01/A24-P001.md) |
| [A24-P002](A24-P002.md) | A24 · T01 | 1 | 2 | [e5fea8ee7a](https://github.com/datrab/kubeclaw/blob/e5fea8ee7a06c2a2acaaee1d4d0d082094e80e16/docs/audit/phase2/parallel/T01/A24-P002.md) |
| [A24-P003](A24-P003.md) | A24 · T01 | 5 | 1 | [e5fea8ee7a](https://github.com/datrab/kubeclaw/blob/e5fea8ee7a06c2a2acaaee1d4d0d082094e80e16/docs/audit/phase2/parallel/T01/A24-P003.md) |
| [A24-P004](A24-P004.md) | A24 · T01 | 2 | 1 | [e5fea8ee7a](https://github.com/datrab/kubeclaw/blob/e5fea8ee7a06c2a2acaaee1d4d0d082094e80e16/docs/audit/phase2/parallel/T01/A24-P004.md) |
| [A24-P005](A24-P005.md) | A24 · T02 | 1 | 1 | [c894e89ac5](https://github.com/datrab/kubeclaw/blob/c894e89ac584f7345260bed412d6af86733d6e49/docs/audit/phase2/parallel/T02/A24-P005.md) |
| [A24-P006](A24-P006.md) | A24 · T03 | 1 | 1 | [a9985e63fe](https://github.com/datrab/kubeclaw/blob/a9985e63fedf1e63c553b52eaa66bf6b410e46d2/docs/audit/phase2/parallel/T03/A24-P006.md) |
| [A24-P007](A24-P007.md) | A24 · T03 | 1 | 1 | [a9985e63fe](https://github.com/datrab/kubeclaw/blob/a9985e63fedf1e63c553b52eaa66bf6b410e46d2/docs/audit/phase2/parallel/T03/A24-P007.md) |
| [A24-P008](A24-P008.md) | A24 · T02 | 1 | 1 | [c894e89ac5](https://github.com/datrab/kubeclaw/blob/c894e89ac584f7345260bed412d6af86733d6e49/docs/audit/phase2/parallel/T02/A24-P008.md) |
| [A24-P009](A24-P009.md) | A24 · T03 | 1 | 1 | [23aebb69ea](https://github.com/datrab/kubeclaw/blob/23aebb69ea84c06fefb2bc1d627c3c86f5a63a29/docs/audit/phase2/parallel/T03/A24-P009.md) |
| [A24-P010](A24-P010.md) | A24 · T03 | 1 | 1 | [23aebb69ea](https://github.com/datrab/kubeclaw/blob/23aebb69ea84c06fefb2bc1d627c3c86f5a63a29/docs/audit/phase2/parallel/T03/A24-P010.md) |
| [A24-P011](A24-P011.md) | A24 · T02 | 5 | 1 | [9c75a60132](https://github.com/datrab/kubeclaw/blob/9c75a60132e7bf49cb374d102e1aff3a2cacf487/docs/audit/phase2/parallel/T02/A24-P011.md) |
| [A24-P012](A24-P012.md) | A24 · T02 | 2 | 1 | [9c75a60132](https://github.com/datrab/kubeclaw/blob/9c75a60132e7bf49cb374d102e1aff3a2cacf487/docs/audit/phase2/parallel/T02/A24-P012.md) |
| [A24-P013](A24-P013.md) | A24 · T02 | 1 | 1 | [9c75a60132](https://github.com/datrab/kubeclaw/blob/9c75a60132e7bf49cb374d102e1aff3a2cacf487/docs/audit/phase2/parallel/T02/A24-P013.md) |
| [A24-P014](A24-P014.md) | A24 · T03 | 4 | 1 | [a9985e63fe](https://github.com/datrab/kubeclaw/blob/a9985e63fedf1e63c553b52eaa66bf6b410e46d2/docs/audit/phase2/parallel/T03/A24-P014.md) |
| [A24-P015](A24-P015.md) | A24 · T03 | 3 | 1 | [b29870a051](https://github.com/datrab/kubeclaw/blob/b29870a0519bbf8e332bd93a871fa82d18de6089/docs/audit/phase2/parallel/T03/A24-P015.md) |
| [A24-P016](A24-P016.md) | A24 · T03 | 1 | 1 | [b29870a051](https://github.com/datrab/kubeclaw/blob/b29870a0519bbf8e332bd93a871fa82d18de6089/docs/audit/phase2/parallel/T03/A24-P016.md) |
| [A24-P017](A24-P017.md) | A24 · T02 | 2 | 1 | [b667c5208c](https://github.com/datrab/kubeclaw/blob/b667c5208cbaa4afb9f4673531b4813ccbb75a28/docs/audit/phase2/parallel/T02/A24-P017.md) |
| [A24-P018](A24-P018.md) | A24 · T02 | 2 | 1 | [b667c5208c](https://github.com/datrab/kubeclaw/blob/b667c5208cbaa4afb9f4673531b4813ccbb75a28/docs/audit/phase2/parallel/T02/A24-P018.md) |
| [A24-P019](A24-P019.md) | A24 · T02 | 1 | 1 | [b667c5208c](https://github.com/datrab/kubeclaw/blob/b667c5208cbaa4afb9f4673531b4813ccbb75a28/docs/audit/phase2/parallel/T02/A24-P019.md) |
| [A24-P020](A24-P020.md) | A24 · T04 | 12 | 1 | [69ee93aaa4](https://github.com/datrab/kubeclaw/blob/69ee93aaa43325810a7f840a03a6294ce39c6272/docs/audit/phase2/parallel/T04/A24-P020.md) |
| [A24-P021](A24-P021.md) | A24 · T04 | 4 | 1 | [69ee93aaa4](https://github.com/datrab/kubeclaw/blob/69ee93aaa43325810a7f840a03a6294ce39c6272/docs/audit/phase2/parallel/T04/A24-P021.md) |
