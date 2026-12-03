# RebalancePilot — current evidence, 2026-12-03 01:00 KST

> **Submission update — December 3, 2026, 12:15 KST:** Initial DoraHacks submission completed: [Build 53043](https://dorahacks.io/build/53043) · [Current demo video](https://youtu.be/6-Or6Y9YqRs).
> Selection, judging and award outcomes remain unconfirmed. Statements below about unsubmitted status, private visibility or excluded video work describe earlier checkpoints.
> Controlled-input allocation decisions and read-only quotes; no actual portfolio was rebalanced, no swap was submitted, and no mainnet deployment was completed.
> Implementation evidence remains at [dc5a782](https://github.com/Krako-Labs/RebalancePilot/commit/dc5a782938c30f42430b9e8a82f118a0f1f4b32a). This documentation update did not rerun tests.
> **Public access update — December 3, 2026, 12:33 KST:** The repository is PUBLIC. Unauthenticated requests for repository metadata, README.md and core.mjs returned HTTP 200.

Compare threshold rebalancing with a cost-aware allocation decision. Low-cost fixture → proposal; high cost or gas bound → HOLD.

## Reproduce

- `node --test --test-reporter=tap *.test.mjs`
- `node qa-preview.mjs` (Chrome required)
- `node preview.mjs` (loopback only)

Expected demonstration: Low cost → high cost → gas breaches bound.

Scenario changes clear the previous visible decision and proof; response scenario ID is checked against the selected input. The preview disables scenario changes during a request. No actual transaction is authorized.

Public HSKSwap quote reads and local AI review were previously recorded; HashKey Testnet RPC was verified. No swap or actual portfolio.

## Artifacts

- [Browser test](evidence/browser-preview-0100.json)
- [Regression test](evidence/tests-0100.tap)
- [Actual local preview screenshot](assets/judge-preview-0100.png)
- [Earlier browser recording](evidence/judge-2300.mp4) — internal sampled-frame capture, not final submission video

## Stage and approvals

Initial submission testnet permitted per prior official Q18. KM 13:00 records organizer confirmation: four distinct projects, two per track, independent prizes including within a track; one existing account. Selected Demo Day teams require mainnet; exact cutoff and current public rules still need verification. No guaranteed award.

Private repository and local preview only. No actual wallet use, funding, signing, HSP payment, mainnet deployment, public transition, or final submission authorized here. Final video filming/editing excluded per recorded 12/2 12:40 founder decision; internal proof capture only. Shared contest-authored preview pattern disclosed; shared-helper permission unresolved. No external runtime package imported by this preview, no new license grant; full license review pending.

