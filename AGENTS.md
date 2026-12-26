<!-- LOK-DEPLOYMENT-APPROVAL:START -->
## Deployment approval - read on every visit

Eric's current rule (2026-11-29), for every AI: build and test, then ask for confirmation before deploying the finished batch. Read [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md) before work and again before publishing. No production/preview deployments, promotions, release tags or publishing workflows without fresh, explicit approval for this batch. Earlier permission does not carry forward. "Continue", "push" and "merge" do not mean "deploy". Coordinate updates as a group; keep automatic deployments off. This rule supersedes older shipping instructions. This policy-only rollout authorizes GitHub notes/guards, not an app deployment.
<!-- LOK-DEPLOYMENT-APPROVAL:END -->

# PongFall repository notes for every chat

Read `CLAUDE.md` for game and engineering rules before editing code. This file sets the documentation habit for work in this repository.

For **every chat that works in this repository**, create or update a Markdown record in `docs/chat-handoffs/` and add one dated entry to `docs/UPDATE_NOTES.md` before ending the chat. Do this for code, design, research, debugging, documentation, and read-only investigations. If no files changed, record that explicitly. Keep the notes current when the chat continues later; do not make a duplicate for every turn.

Each chat record must include:

1. Date, a short subject, and the request or goal in plain language.
2. What you inspected or worked on, including the relevant paths.
3. The reason for the chosen approach and any important decisions or tradeoffs.
4. What changed, with paths and commit IDs if applicable; say “none” when appropriate.
5. Checks performed and their results. Distinguish checks actually run from checks still needed.
6. Current state, unfinished work, risks or open questions, and the next useful action.

Use `YYYY-MM-DD-short-topic.md` for new files. If another chat on the same date uses the same topic, add a short distinguishing suffix. The updates note is a compact index entry linking to the full chat record; keep newest entries first. Write factual notes from observed code and tools. Label assumptions and unverified claims. Do not copy passwords, tokens, private account data, or long chat transcripts into the repository.

When an existing handoff or design doc becomes stale, add a pointer to the newer record or update the relevant claim. Do not erase useful history. Documentation for a chat is separate from the player-facing changelog in `src/changelog.ts`; only update that changelog when the game release itself changes.

<!-- LOK-BEACON:START (managed by scripts/add-beacon.mjs in Lok-EcoSystsem) -->
**Beacon first (Eric, 2026-12-26, every AI):** before starting work, read `docs/BEACON.md` and make sure there is a place to write notes. If either is missing, set it up from [the template](https://github.com/mistachatty-cmyk/Lok-EcoSystsem/blob/main/docs/templates/BEACON.md) first; it is one short file. When you finish, update the card if something moved and leave a short handoff: done, not checked, open. **Bypass:** skip the setup when Eric says "skip setup", when something live is broken, or when your tool can't write files; do the work and leave one line saying it was skipped and why. Never put Eric's exact words, personal details about anyone, codes, passwords or private links in a repo or a card. Deployment approval and the usage guard still rule. Details: [LOKMESH.md](https://github.com/mistachatty-cmyk/Lok-EcoSystsem/blob/main/docs/LOKMESH.md).
<!-- LOK-BEACON:END -->
