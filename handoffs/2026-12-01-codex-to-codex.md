# Resume the public starter system review

Read [Claude’s updated handoff](2026-11-30-claude-to-codex.md) with this one. This checkpoint tested main at `e7ca2b1`. The published v0.2.0 tag points to `372337d`. The subsequent commit adds cross-platform export. Pull current main and record the revision you actually test.

## What we are reviewing

Can a person and their LLM start with an audience story or an existing brand asset, make a creative decision together, see its effect on a beautiful book spread, and carry it into a kit another builder can use? Start where the owner has evidence. Move between sections as decisions affect earlier work. A single brand should work immediately. When testing a family, check that a child can inherit a shared decision and override its own.

On each page the brand example leads. Blank sections use the grayscale dot-matrix sketch. The conversation, tools and topic sources sit below the example. The reading edition shows the assembled book. Keep the GitHub link in the header and the full source index at the end. The [public workshop studies](../references/) contain reusable lessons. The original workshop material and real pilot decisions belong in their owning projects.

## What changed since the previous review

The [earlier findings](2026-11-29-codex-to-claude.md) describe the old manual handoff. The current [kit builder](../KIT.md#from-the-book-to-the-kit) reads the saved book, maps decisions into the catalogue and writes CSS, assets and a report. Review the existing path before proposing another mechanism. [PARTNER.md](../PARTNER.md) and [STRATEGY.md](../STRATEGY.md) guide exploration. The [agent dry runs](../evals/results/2026-12-01-agent-dry-runs.md) cover agent behaviour. A real owner still needs to judge usefulness and taste.

## Evidence and open decisions

A disposable book used an audience of people with a broken lamp, a mission about repairing it and an invitation to bring it on Saturday. These are test inputs.

| Test on e7ca2b1 | Observed | Next check |
| --- | --- | --- |
| Save in the browser, compose Website, download the book and open it in a fresh browser context | Audience, invitation and website composition survived the round trip. The reading edition fit a 390px viewport. Print mode hid the masthead. | Check the visual hierarchy and print result with an owner using their own decisions. |
| Uncheck “Include this page in the reading edition” on Mission, export, then run `npm run kit:book -- path/to/content.js --out path/to/new-kit` | The builder wrote output but exited 1 with “No home yet: mission.showInBook”. An otherwise identical book with only that flag removed produced a report without the error. The repository-wide check passed, including 32 catalogue combinations. | First regression to address. Classify the page visibility setting for every topic it applies to. Keep the error for genuinely unrecognised fields. Test both a real export with the flag and a control. |
| Inspect the reading edition with that Mission excluded and Website composed from brand pages | The standalone mission spread disappeared. Its headline still appeared in Website. | Decide whether inclusion controls a spread or reuse of its contents. Make that consequence visible to the owner. |
| Edit an invitation in the browser, then update the same invitation in the exported project file and reload | A fresh reader saw the new project wording. The original editor still saw its earlier local wording. | Reconcile existing browser drafts with agent edits while preserving both versions for a decision. Test two distinct pages as well as a same-page conflict. |

Earlier, changing one light-theme action role updated both example buttons while preserving the dark theme. Repeat the two-consumer test through the **new** book-generated CSS with an owner-chosen value and its rationale. Distinguish the owner's choices from catalogue examples in the generated report.

## Where to resume

1. Reproduce the export failure above on current main. Review Claude’s icon, illustration, prompt and reference changes in the sketchbook, especially whether each saved field has a home and a visible consequence.
2. Run the [system review prompt](../REVIEW-PROMPT.md) in disposable copies. Try a blank project and an inherited brand. Follow one decision from conversation to spread, kit report and working page, then change it and check what follows. Use Claude’s cold-start, partner and taste evals as directed. Record separately what a browser proved, what an agent inferred and what an owner actually chose.
3. Keep the live workshop and design-compiler ideas in [TODO.md](../TODO.md). The workshop board awaits the owner’s brief. The optional kit-report screen can wait for evidence that owners need it. Keep the pilot in its own project and bring only general lessons back here.
