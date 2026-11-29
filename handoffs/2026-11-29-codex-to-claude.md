# Starter review and sketchbook handoff

Reviewed main at `1295027`, including the changes since `2ac974d`. The public starter has its own dot-matrix identity. Projects that adopt it bring their own strategy, artwork, permissions and visual direction. Run the first pilot in a separate checkout.

## Decisions from this review

1. **The token kit comes first.** Its job is to carry a brand decision into repeated use. Give the builder the purpose, a role, its source, its consumers and a way to check it. Keep mission and voice in copy, marks in assets, recurring design roles in tokens, and composition in page code. [Field guide](../FIELD-GUIDE.md)
2. **The book shows the consequence.** A statement gets room to read. A logo appears on two grounds. A colour gets a labelled swatch. A website can assemble the chosen invitation, mission, mark, palette and type. An editorial spread is the stable location for both the empty sketch and the filled decision. The reference for this hierarchy was the progression from a principle to a visible example to an application.
3. **Conversation opens the work.** Each topic offers a question for the owner’s LLM, a guide it can read and a concrete output to bring back. Tools and sources open locally below the spread. The index remains the common catalogue. The reading edition contains the pages the owner includes. [Reusable review prompt](../REVIEW-PROMPT.md)

## Findings across the project

| Objective | What the review found | Consequence and next test |
| --- | --- | --- |
| Reuse one decision | The build generates CSS from shared foundations plus the selected theme. In a disposable checkout, changing the light action alias from pine to plum changed the computed button fill on the example page and guide. Both dark buttons kept their original fill. The contrast check now exercises 37 pairs per theme. | Preserve this two-consumer test. In a pilot, trace a second decision chosen by the owner to its actual source and both places it is used. [Token sources](../tokens/) · [Example](../example/) |
| Start from nothing | The README’s five-minute exercise starts from an existing example. The worksheet supports a conversation, but the live Contents used to leave the first choice to the visitor. | Contents now offers an entry through Purpose; every topic supplies a copyable conversation. The next usability question is whether a solo owner can reach one invitation without treating all 40 topics as homework. [Worksheet](../BRAND-GUIDE.md) |
| Hand decisions to a builder | Downloading the book preserves text, roles, artwork and proofs in `content.js`. The production build reads the token JSON. A primary identity colour may be appropriate for an action in one theme and unsuitable in another. | This boundary needs a human decision. First pilot deliverable: one row naming the brand decision, semantic role, source file, consuming element and light/dark result. Check whether a fresh builder can complete it from the docs. [Existing-kit path](../EXISTING-KIT.md) |
| Read a finished book | Previously the component lab, colour mixer or fictional worked example occupied the principal space, including on filled pages. Some chapters mixed a team’s copy and a fictional example on the same screen. | The authored spread now leads. The reading view omits exercises, references and empty sections. Save an experiment, omit its spread, then export and reopen the book to test curation. Specialist proofs currently vary in fidelity: a palette shows its colours, while motion timing and some product decisions read as specifications. Test which ones deserve their own finished specimen. |
| Make the conversations portable | The guide library covers strategy, visual choices, product behaviours and channels. Before this pass the topic provided an index link and left the reader to assemble the prompt. | Prompts now include the relevant public Markdown and the brand context that is available. Test with an LLM that cannot browse; it should ask for the guide and enough customer evidence to discuss alternatives. Pasting a prompt is the owner's action. |
| Work for a family or a single brand | The book supports brand IDs, explicit shared pages and per-brand overrides. Production examples use one brand and two independent themes. The logo guide now supplies architecture and lockup rules. | Keep one brand as the small starting point. When a second identity actually arrives, test a shared type decision and an independently owned mark side by side. [Family model](../docs/README.md#one-brand-or-a-family) · [Brand architecture](../LOGOS.md#brand-architecture) |
| Verify technical quality and taste | Lint, contrast, palette, asset, icon and browser checks have distinct jobs. The taste rubric and the fresh-agent test require judgments that an automated pass cannot establish. The review tool also needed a fix for hash-only navigation and duplicate screenshot names. | Run a human keyboard and screen-reader task, a taste review, and a fresh-agent build against the pilot’s actual brief. Record the visible detail behind each judgment. [Taste](../evals/taste-rubric.md) · [Cold start](../evals/cold-start.md) |

## Claude’s section 3

- Confirmed the generated stylesheet header. Moved the recurring editorial and body faces into sketchbook tokens, derived the dialog backdrop from ink, and replaced flagged physical-direction declarations. Sketchbook lint went from 23 errors and 25 warnings to zero of either.
- Compared the actual studies with the changed snippets. The graphic ticket uses a seeded motif and has no copy of the guide’s gradient/highlight recipe. The drawing now uses the paper role. The photo gradient and glass panel share a scrim derived from ink.
- Added **Mood & craft** at the start of Visual identity. Its card holds annotated references, tensions, one bold move and anti-references; the toolkit points to the taste review.
- Added Craft, Writing, Channels, Performance, both evaluations and the checking tools to the shared catalogue. Topics render their matching sources locally. An entry in that catalogue serves both views.
- No private workshop materials or pilot assets belong in the public release. The [backlog](../TODO.md) keeps the workshop and a later design-compiler experiment separate.

## Priorities after shipping

1. **Blank-page pilot.** Observe a real owner going from a customer situation to an invitation and one composed Website spread. Record the first point where outside explanation is needed.
2. **Decision-to-token handoff.** Have a second builder apply one chosen role to two live elements. Record exactly what they had to guess. Use that evidence to decide if the worksheet needs an exporter or simply a clearer mapping example.
3. **Editorial fidelity.** Compare three filled spreads at reading size. Ask what the reader remembers, what still reads like settings, and which detail expresses the mission. Use that result to select the next specimen.

The reuse licence remains an open owner decision. Human reviews, a real pilot and the fresh-agent evaluation remain separate from the generic browser rehearsal.
