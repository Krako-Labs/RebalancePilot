# RebalancePilot — Submission draft

> **Historical pre-submission draft.** The initial Build is submitted. The repository is public, and the demo video is available at the submitted link. The pending gates below describe the earlier draft, not current submission status. See [the current rules and implementation review](RULE_COMPLIANCE.md) for verified status and remaining work.

HSK Chain Horizon Hackathon Seoul 2026 · Track: Trading · Team Krako

Rebalance a portfolio only when modeled benefit exceeds quote costs and risk limits.

## Navigation

- [Problem and solution](#problem-and-solution)
- [Run the demo](#run-the-demo)
- [Evidence and limits](#evidence-and-limits)
- [Video outline](#video-outline)
- [Submission gates](#submission-gates)

<br />

## Problem and solution

Rebalance a portfolio only when modeled benefit exceeds quote costs and risk limits. The prototype shows the decision, its supporting evidence, and the reason a risky action is blocked.

## Run the demo

Node.js 26; Chrome for browser QA. Run from the repository root:

```sh
node --test --test-reporter=tap *.test.mjs
node interactive.mjs
```

Open the printed loopback address. Inspect live allocation routes. See the README for current evidence and requirements. Public network and local AI availability vary.

## Evidence and limits

Actual HSKSwap testnet (chain 133) independent forward/reverse quotes shown in Chrome on Dec 3, 04:00 KST. No actual holdings, rebalance or realized return. See [read-only sponsor UI evidence](evidence/sponsor-ui-0400.json).

Private fixture preview export: [instructions](JUDGE_BUNDLE.md). No public deployment.

Separate read-only chain data, synthetic inputs, actual local work, and settlement evidence. The event-authored presentation and transport patterns are shared across the four builds and must be disclosed; shared-helper eligibility remains subject to organizer rules. No copied prior winner implementation is claimed.

## Video outline

- 0–15s: explain the problem and decision.
- 15–45s: Compare the no-trade band and cost screen for two hypothetical benefit levels.
- 45–60s: show the actual evidence mode and remaining limits.

Use a recording of the running app. Do not depict a mock receipt as a real payment.

## Submission gates

- GitHub repository: private until owner approves public transition.
- Demo URL and video URL: pending verification.
- License: pending explicit selection and third-party review.
- Initial submission: testnet permitted per previously recorded official Q18; mainnet deployment for selected Demo Day teams and prize receipt is separate.
- Any actual transaction, payment, signature, deployment or final submission requires separate approval.
- Check organizer rules and final submission fields before submission.
