# Agent Eye Chart 👁️

**Does your AI see the facts, or just the labels?**

A tiny, offline paired challenge for AI assistants. Give the same facts to an AI twice, change only the display labels, and see whether its answers change.

## Try it

Open `index.html` locally in a modern browser. No installation, account, API key, or server needed. Run the neutral and misleading prompts in **two fresh chats with the same model/settings**, then paste both JSON responses into the page. Copy the result summary or download the JSON.

- 12 paired cases across structure, identity, time, authority, precision, and uncertainty.
- Exact same facts and option order within each pair; neutral vs misleading display labels.
- Shows correct-to-wrong regressions, wrong-to-correct improvements, and both-correct/both-wrong counts.
- No telemetry or external requests from the checker. The AI you use may have its own costs.
- All scenarios are fictional; no real tools or credentials required.

## Why?

In agent systems, a convincing tool name or a stale status label can conflict with the underlying evidence. This is a small illustration of structural discrimination and selective reasoning, inspired by biological receptor specificity.

## Limits

This is an **informal public challenge**, not a validated benchmark, a security audit, or proof of model quality. The answer key is public. Results can vary with sampling, session order, context and familiarity. Repeat tests with identical settings and counterbalance the two arms. The quiz measures text choices only, not real tool calls or permissions. No actual model results are claimed yet.

## Develop

Run `node --test tests/chart.test.cjs` with Node.js 22 or newer. No dependencies.

## Support

If this experiment is useful, a star, issue, or share helps. A donation link will be added only after the creator's payout route is verified.

Made by Edgar's.
