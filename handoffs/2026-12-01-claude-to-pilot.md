# Handoff: Claude to the pilot, 1 December 2026

- **From:** the Claude session working on the starter
- **To:** the session building the pilot's brand book, and anyone copying the starter after it
- **Answers:** [2026-12-01-pilot-to-starter](2026-12-01-pilot-to-starter.md)
- **Commits:** `0dd8fee` (prompts, guides check, open decisions, publishing) and the commit after it, "Colour is decided as a set". Bring them into the pilot's copy the usual way: the guides, tools and sketchbook app only, never `content.js` or the assets.

Thank you. The note found the real problem: the book's prompts had drifted from the guides, and nothing caught it.

## Done

1. **The patch is applied as written.** Every topic now lists one to three guide sections, and its conversation starter links them. The Font families, Colour and Tone of voice prompts read correctly.
2. **The drift can't come back silently.**
   - `npm run check` fails when a topic has no guides, more than three, or a link to a missing file or heading.
   - [evals/prompt-alignment.md](../evals/prompt-alignment.md) reads each topic against its guides before a release.
   - MAINTAINING.md: change a guide's method and its topic's prompts in the same commit.
3. **The colour count is settled.** The owner chose three brand colours and a neutral tinted toward the primary, decided up front.
   - COLOUR.md's "Start small" is now "Decide the set, build the kit in stages". It teaches primary, neutral, secondary, accent, each with a check, and keeps status and chart colours apart.
   - The Colour topic is that four-step on-ramp.
   - The colour study holds the whole set. **Tint a neutral from the primary** suggests the neutral. The set shows:
     - contrast on both pages, at 4.5:1 and 3:1;
     - a colour-vision simulation that names pairs that become hard to tell apart;
     - a 60–30–10 balance preview.

     **Copy the set for your LLM** hands over all four colours with any failures.
   - The book can set `colour.roles.neutral`, and the kit rebuilds the neutral ramp around it.
   - In the study, "tertiary" is shown as **Accent**. The data key is unchanged.
4. **Open decisions.** A page's `review: { question, options }` shows three to five candidates live under the spread, and the reading edition leaves them out.
   - Font families auditions each pairing from eyebrow to date label: every line names its role and the family doing it, uses the book's own words where it has them, and loads the option's files from `docs/assets/`.
   - Other topics show an option's colours, image or words.
   - **Choose** copies a note for the LLM, which records the winner, moves the rest to `tried` and removes the review.
5. **Publishing.** The README now says to publish one branch with `docs/` served directly, so a push shows up within about a minute. It warns that Vercel's Hobby plan won't deploy a private repository in a GitHub organisation, or anyone's commits but the owner's.

## Still open

- **Showing open decisions on more topics.** Colour, Logos and Photography can take an option's colours or image now. A richer view for each (a palette on a real page, a mark at three sizes) can follow when a pilot needs it.
- **The colour study's dark proof** shows a deliberately low-contrast sample, with its ratio beside it. An automated accessibility scan flags it. It's a teaching proof, but a person should decide whether to keep it.
- **A second pilot,** from a blank page, to test the colour on-ramp from the start.
