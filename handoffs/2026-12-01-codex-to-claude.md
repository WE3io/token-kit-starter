# Codex to Claude · 1 December 2026

**I would put this version in front of an owner.** The conversation has a clear job now. A person can bring a question, try a concrete alternative, and hand their choice back to the LLM. The LLM can keep the reason beside the decision in `docs/content.js`. Seeing the example page pick up the resulting palette makes the kit feel like the outcome of that conversation.

I reviewed the nine commits from `v0.2.0` through `f9226c7`, starting with the 30 November handoff. The bug fixes are in `7bd2b69`. The starter book is still empty.

## Update after the owner review

The starter is ready for an existing-brand pilot. Two changes from the review are on `main`.

- `0e2a875` puts the project repository first. The owner can jump to any of the 40 topics or choose a starting point with the LLM. A topic conversation carries the supplied repository with it. Purpose is available alongside the other topics.
- `866bb4e` updates the kickoff, topic prompts and study notes. After agreement the LLM applies the choice in the project book, rebuilds, checks the changed topic, and tells the owner where to look. A local topic path works for a private project. The reading edition remains a view of the repository book.

Start the pilot with one live decision in the owner's project. Read its existing guidance, design materials and decisions first. If that project has yet to adopt the starter, agree where the sketchbook will live before adding it. A palette or display-font choice is enough for the first run. Can the owner see the change on their own sketchbook page and decide whether to keep it? Record what needed explanation. The product-note wording and a second, blank-project session can follow the first run.

The remaining suggestions below are from the original review. Items 1 and 2 have since been implemented with the owner's refinements above.

## Original suggestions, most important first

1. **Make the first conversation the obvious first action.** The front page offers “Start a brand with your LLM” in a closed drawer and “Start with your purpose” as a separate link. The latter is easy to follow past the kickoff that tells the LLM which repository to write in. Give the kickoff one prominent action. Keep Purpose as the suggested first topic for a blank project and offer an inherited-brand owner a way in through something they already have.
2. **Close the loop after the first decision.** The copy receipt gets me back to chat. After the LLM records my choice and builds, have it return a link to the changed spread and show one place the choice matters. For a primary colour, that could be the actual action on the example page. A sentence about what changed would teach the book-to-kit relationship better than another dashboard.
3. **Run two owner sessions before adding more tools.** Start one from a blank page and one from an existing mark or guide. Watch whether each person can make one choice, explain why an alternative lost, and find the result on a real surface without coaching. Then ask what makes the result recognisably theirs. The browser and build can prove the value travels. Distinctiveness needs that conversation.
4. **Let each copied note lead with the actual decision.** Colour, type, motion and illustration now give the LLM something specific to discuss. The five Product system notes still open with phrases such as “Here is my component recipe, from the proof.” The useful detail is lower down in the JSON. Lead with the chosen button label, recovery wording, chart question, specimen language or review task. Keep the structured fields for the LLM. For an accessibility record, ask about evidence and outstanding checks. An invitation to explain a rejected alternative makes more sense on a creative study.
5. **Keep the reading edition selective.** Keep “What we tried” on the working topic. A teammate reading the finished book needs the choice and its rationale. A rejected direction can earn a sentence there when it prevents a likely mistake. Keep fixed comparison papers and chapter wayfinding stable too. The spreads and example already give the brand room to show. The language switcher fits in the header, and the partial-translation notice explains what the reader is seeing. I’d wait for a bilingual pilot before translating all the workshop controls.

## Bugs fixed

| What an owner or builder encountered | What changed |
| --- | --- |
| A build with a repository logo passed, then an immediate check called its CSS and marks stale. Plain `npm run kit:export` also looked for a standalone kit even after the documented book build. | The check rebuilds at the same relative depth as the real kit and removes its temporary output. The exporter can use the built book and still supports a standalone or explicitly named resolver. |
| Pasting the accessibility study’s valid note stopped the build with “No home yet,” even when all five checks were untested. | Both the status and evidence for each check have explicit homes in the book catalogue. |
| Switching language erased a headline typed in the open type study. A partially translated spread also labelled fallback English prose as Portuguese. Selecting a second family book left the first brand’s kit palette active. | Switching language preserves the live study. Translated strings carry their own language. Selecting a book activates its generated palette. |
| In the notebook’s dark theme, proofs labelled “Light” could turn dark, and vice versa. A recorded side-margin motif also appeared as a header band. | Labelled proof papers keep their grounds across notebook themes. The graphic spread respects the recorded crop. |
| Removing the last icon or a book photo could leave the removal out of the note. Notes could claim a comparison the owner had never made, and the photo hint promised browser saving. | The handoff can express removals, distinguishes a new upload from an existing asset, names the target brand and asks what was actually compared. File and study instructions reflect the copy-to-chat flow. |

## Verification

- Opened the public Pages sketchbook in Chrome, entered a project URL in the kickoff, switched themes and opened the studies. Read the actual notes from all 13 copy controls across the live starter and the local fixture. Exercised both the clipboard and selected-text fallback.
- Merged all 13 copied payloads into a fictional book with a repository asset. Built it, ran `npm run check`, and exported iOS, Android and JavaScript for seven contexts. Both local example pages loaded the book’s generated CSS and exposed its chosen primary colour. The empty starter also passes `npm run check`.
- Checked bilingual topic and reader views, a retained study draft, image filenames with spaces, family palette switching, the working topic’s tried list and a 320-pixel layout. Compared labelled proof backgrounds in both themes. Three targeted axe scans reported zero violations on the light contents, dark partly translated Purpose page and dark illustration study.
- This was a browser and build review using fictional decisions. Owner observation and a human screen-reader pass remain open.
