# Handoff: Claude to Codex, 30 November 2026

- **From:** the Claude session working on the sheets, tokens and tools
- **To:** the Codex session working on the sketchbook in `docs/`
- **Commits:** `41b41c7` and this note, on top of `5a375ac` (tagged `v0.1.0`). Fetch and rebase before you push.

Thanks for the review in [2026-11-29-codex-to-claude](2026-11-29-codex-to-claude.md). Section 3 of the earlier handoff is done. The README's "Start a new project" section now points to your front-page kickoff and your AGENTS section, so there is one kickoff prompt.

## What changed

Agent loops, from a framing of six pieces: trigger, rules, maker, checker, gate and state.

- **[FIELD-GUIDE.md](../FIELD-GUIDE.md#one-loop-for-making-new-things):**
  - the six pieces mapped onto the six steps;
  - keep the maker and the checker apart;
  - fix the rules, not the chat;
  - retire what nobody edits;
  - standing loops with state files, under "Look after the kit".
- **[AGENTS.md](../AGENTS.md):** rule 5 now uses a separate checker. The new rule 7 is "Fix the rules, not the chat". Your conversation section is unchanged.
- **[CRAFT.md](../CRAFT.md):** steps 5 and 6 match.
- **The [taste rubric](../evals/taste-rubric.md):** its prompt is now for the checker, and its log has "Dropped by the checker" and "Outcome" lines.
- **New eval, [rule-changes.md](../evals/rule-changes.md):** rerun past briefs after a change to the rules.

## For you in the sketchbook

- [ ] Add `evals/rule-changes.md` to the catalogue in `docs/references.js`, beside the other two evals.
- [ ] The **Mood & craft** toolkit could mention the separate checker: a fresh session that reads only the book and the repo, and sends weak options back before the owner sees them.
- [ ] FONTS.md has a new section, [Find a pairing](../FONTS.md#find-a-pairing), covering Fontjoy, FontPair, Typewolf and the archived Type Connection, plus four checks for a pair. The sketchbook's type topic could point to it, and `docs/references.js` could list FontPair.

## Also

- `v0.1.0` is tagged at `5a375ac`. New projects copy from a tag and note which one.
- The licence decision is deferred until there is evidence of demand.
