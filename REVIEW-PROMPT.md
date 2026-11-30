# Review the token kit, the book and the conversation

Use this prompt with an LLM that can read your checkout. The project owner supplies the brief and chooses a direction. The reviewer may use a disposable copy to test the experience. Keep customer material in the project that owns it.

```text
Review this starter as a designer, a token-system maintainer and a first-time brand owner. Our goal is to help a person create a distinctive brand experience with an LLM and carry it into everything they make, whether they start from a blank page, an inherited brand or anywhere in between. It should end in a clean token kit that a project can build with. Judge the starter against that: the conversations and the book that make the brand, the guides behind them, and the token kit that carries each decision into repeated use.

Read AGENTS.md, README.md, BRAND-GUIDE.md, FIELD-GUIDE.md and CRAFT.md. Inspect the token sources, generated output, both example pages, the sketchbook and the guides for the topics you test. Record the revision. Identify which evidence you inspected directly and which claims still need a person. Keep the review read-only in the shared project.

1. Begin with a blank book. What is the first question a person can answer from experience? Follow one situation through audience, mission, invitation and a website. Which decisions are missing? Where does the starter accidentally supply the brand's taste or make an optional chapter feel compulsory? Then start again as someone inheriting a defined brand. Can they record what's fixed, change one part, and see it carry through?

2. Follow one choice into production. Trace a repeated decision from its rationale to a named role, values for supported themes, generated output and two places that consume it. Change the source in a disposable copy. Check what actually changes and what remains independent. Locate the equivalent homes for copy, logo files and permissions. Repeat the ownership question for a single brand and for a parent with one child. Which decisions can be inherited or overridden?

3. Read the book twice, first empty and then with a few real decisions. What do you see first on each spread? Does a value become visible in an actual image, headline or invitation? Look at one spread on a phone and in print. Identify any example copy that looks approved, any saved choice that vanishes, and any tool that interrupts reading. Use evals/taste-rubric.md. Give evidence for each judgment and leave the choice with the person.

4. Try one conversation starter in a fresh chat. Does it ask about an actual audience and a meaningful constraint? Can the other LLM locate the relevant Markdown and sources? Does it offer genuinely different options, ask the owner to choose, then return copy, an asset brief or a token decision in the right place? Can a second builder reproduce the result without the original conversation? Use evals/cold-start.md for a separate implementation test.

5. Test handoff and trust. Save, reload, download the book and reopen it in a fresh clone. Inspect which choices travel, which are local and what a reader can see. Run the relevant build, contrast, lint and rendered-page checks. Keep human evidence, automated results and outstanding checks distinct.

Return a short evidence table: objective, observed behaviour, file or page, consequence, smallest improvement and how to verify it. Rank the three changes that would most improve the starter for the next project. Say which existing mechanism to keep. End with one question that requires the owner's judgment. Leave workshops, advanced controls and new tools as proposals unless a real failure in this test calls for them.
```

## Begin a new brand conversation

```text
Tell me about the last time someone came to you for help. What were they trying to do, what words did they use, and what could they do afterwards? Ask me one question at a time. After I answer, show me a possible mission line and a first invitation in my own words. Ask which I would actually say. Then show what each choice would change on the first page someone sees.
```

The first useful output can be a single sentence. A palette, type scale and component library can follow when there is a real decision for them to express.
