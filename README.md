# RebalancePilot

**Decide whether a portfolio rebalance is worth the trading cost.**

A portfolio moves away from its target allocation as prices change. A rule that reacts only to this drift can propose trading even when fees and price impact make the adjustment too costly.

RebalancePilot checks the quotes and costs for both trade legs, then returns a proposal or **HOLD** with a reason.

**[Watch the demo · 1:51](https://youtu.be/6-Or6Y9YqRs)** · **[DoraHacks entry](https://dorahacks.io/build/53043)** · **[Run the local demo](#run-the-local-demo)**

Built by Team Krako for the **AI Agent Trading** track of HSK Chain Horizon Hackathon · Seoul.

<br />

## Find what you need

- [See the difference](#see-the-difference) — proposal versus HOLD on the same allocation drift.
- [Run the local demo](#run-the-local-demo) — clone, start and try a scenario.
- [What is built and verified](#what-is-built-and-verified) — implementation and recorded evidence.
- [Prototype scope](#prototype-scope) — what the results do and do not establish.
- [Code and documentation](#code-and-documentation) — where to inspect the implementation.

<br />

## See the difference

The [video](https://youtu.be/6-Or6Y9YqRs) shows the running app at **00:47–01:21**. Each click executes the project's actual decision code with controlled test inputs.

| Scenario | Drift-only baseline | RebalancePilot |
| --- | --- | --- |
| Low cost | Propose | Propose |
| High cost | Propose | **HOLD** — `uneconomic` |
| Stale sell quote | Propose | **HOLD** — `quote` |

**The policy value is a configured preference, not a forecast of investment profit.** A proposal is a decision for a separate authorized execution step.

“Propose” is the app's `REBALANCE_PROPOSAL` result. The separate **Gas breaches bound** scenario also returns HOLD: quote-only cost fits the bound, but adding the modeled gas cost exceeds it. The preview also includes insufficient capacity, an allocation already at target and unknown gas.

At **01:21–01:36**, the video presents earlier HSKSwap testnet quote evidence. That slide is separate from the local app recording.

<br />

## Run the local demo

Install **Node.js 26**, then run:

```sh
git clone https://github.com/Krako-Labs/RebalancePilot.git
cd RebalancePilot
node --version
node preview.mjs
```

No `npm install` step is needed for this preview. It uses Node's built-in modules and local project files.

Open the exact loopback URL printed in your terminal.

1. Select **Low cost** and click **Run scenario**. Expect `REBALANCE_PROPOSAL`.
2. Select **High cost** and run again. Expect `HOLD` with reason `uneconomic`.
3. Open **Inspect actual result and input** to see the calculation and the synthetic input.

The preview runs locally and contacts no external service. It does not call a model, connect a wallet or submit a transaction. Press **Ctrl+C** in the terminal to stop it.

<br />

## What is built and verified

| Component | Implemented behavior and evidence |
| --- | --- |
| Allocation decision | Validates the policy and both trade legs, then proposes or holds. [Decision code](workflow.mjs) · [scenario inputs](demo-cases.mjs) |
| Local verification | **47/47 regression tests** rerun for the current rules review. Earlier **16/16 Chrome scenario checks** cover desktop and mobile widths. [Current TAP output](evidence/rule-audit-20261203-tests.tap) · [earlier browser results](evidence/browser-0800.json) |
| Testnet reads | Real forward and reverse HSKSwap quotes on **HashKey Chain testnet, chain 133**. These are independent reads at the same block. [Recorded result](evidence/sponsor-0800.json) |
| Separate AI review | A local Gemma 3 4B model through Ollama reviews a bounded quote screen. Strict output checks and deterministic rules keep execution at HOLD. [Review workflow](allocation-agent.mjs) |

The regression suite was rerun on December 3, 2026, for the current rules review, with no runtime change. The browser and testnet results remain earlier evidence from implementation checkpoint [`dc5a782`](https://github.com/Krako-Labs/RebalancePilot/commit/dc5a782938c30f42430b9e8a82f118a0f1f4b32a).

To run the local regression suite yourself:

```sh
node --test --test-reporter=tap *.test.mjs
```

Chrome is needed only for the separate browser checks. See [current evidence](CURRENT_STATUS.md) for commands and earlier checkpoints.

<br />

## Prototype scope

**No actual portfolio was rebalanced, no swap was submitted, and no investment return was measured.**

- The preview uses fixed synthetic allocations and cost inputs. It does not read wallet holdings or accept an arbitrary portfolio.
- Quote capacity is a modeled input. Gas scenarios are screening estimates, not wallet-specific transaction estimates.
- Forward and reverse testnet quotes are independent reads, not the result of sequential swaps.
- The separate live-data workflow remains at HOLD while complete portfolio evidence, independent valuation and executable transaction-cost verification are unresolved.
- The repository is public and the initial DoraHacks entry is submitted. Mainnet deployment, Demo Day selection and award outcomes are not complete or confirmed.

<br />

## Code and documentation

- [`workflow.mjs`](workflow.mjs) — allocation policy, quote checks and decision calculation.
- [`preview.mjs`](preview.mjs) and [`preview.html`](preview.html) — the local app.
- [`gas-cost.mjs`](gas-cost.mjs) — the separate total-cost screen.
- [Preview guide](PREVIEW.md) — loopback architecture and boundaries.
- [Testnet evidence guide](SPONSOR_CHAIN_CHECK.md) — read-only chain integration.
- [Rules and implementation review](RULE_COMPLIANCE.md) — official requirements, current evidence and remaining work.
- [Current evidence](CURRENT_STATUS.md) — recorded checks and implementation limits.
- [Development history](docs/README_HISTORY.md) — dated notes from the earlier README.

Presentation and local transport patterns are shared with other Team Krako contest entries. RebalancePilot's allocation policy, cost checks and scenarios are separate.
